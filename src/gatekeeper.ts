import fs from "node:fs";
import path from "node:path";
import { safeExec, safeSpawn } from "./safe-exec.js";
import { type SonarIssue } from "./scanner.js";

export class GatekeeperAgent {
  private targetRepoPath: string;

  constructor(targetRepoPath?: string) {
    this.targetRepoPath = targetRepoPath || process.env.TARGET_REPO_PATH || process.cwd();
  }

  private getBaseBranch(): string {
    try {
      safeExec("git", ["rev-parse", "--verify", "master"], { cwd: this.targetRepoPath, stdio: "ignore" });
      return "master";
    } catch {
      return "main";
    }
  }

  private detectRepositorySlug(): string {
    try {
      const remoteUrl = safeExec("git", ["remote", "get-url", "origin"], { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
      const match = remoteUrl.match(/(?:github\.com[:/])([^/]+\/[^/.]+)(?:\.git)?$/i);
      if (match && match[1]) {
        return match[1];
      }
    } catch {}
    return "";
  }

  private fetchPrUrlFallback(branchName: string, repoSlug: string): string {
    try {
      const viewArgs = ["pr", "view", branchName, "--json", "url", "-q", ".url"];
      if (repoSlug) {
        viewArgs.push("--repo", repoSlug);
      }
      const res = safeSpawn("gh", viewArgs, {
        cwd: this.targetRepoPath,
        stdio: "pipe",
        encoding: "utf-8",
      });
      const url = (res.stdout || "").trim();
      if (url.startsWith("https://github.com/")) {
        return url;
      }
    } catch {}
    return "";
  }

  public verifyAndPublish(issue: SonarIssue, branchName: string): { success: boolean; prUrl?: string; error?: string } {
    const baseBranch = this.getBaseBranch();
    console.log(`[GatekeeperAgent] Verifying changes for branch ${branchName} against ${baseBranch}...`);

    try {
      const uncommitted = safeExec("git", ["status", "--porcelain"], { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
      const aheadStr = safeExec("git", ["rev-list", "--count", `${baseBranch}..HEAD`], { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
      const aheadCount = Number.parseInt(aheadStr || "0", 10);

      if (!uncommitted && aheadCount === 0) {
        throw new Error("No changes produced by FixerAgent (empty git diff).");
      }

      try {
        console.log("[GatekeeperAgent] Running npm run lint check...");
        safeExec("npm", ["run", "lint"], { cwd: this.targetRepoPath, stdio: "inherit" });
      } catch {
        console.warn("[GatekeeperAgent] Lint check reported warnings or failed; proceeding with diff verification...");
      }

      if (uncommitted) {
        safeExec("git", ["add", "-A"], { cwd: this.targetRepoPath, stdio: "inherit" });
        const commitMsg = `fix(nightshift): resolve SonarQube ${issue.key} - ${issue.rule}`;
        const commitRes = safeSpawn("git", ["commit", "-m", commitMsg], {
          cwd: this.targetRepoPath,
          stdio: "inherit",
        });
        if (commitRes.status !== 0) {
          throw new Error("Failed to commit changes.");
        }
      }

      const repoSlug = this.detectRepositorySlug();
      const existingPrUrl = this.fetchPrUrlFallback(branchName, repoSlug);
      if (existingPrUrl) {
        console.log(`[GatekeeperAgent] PR already exists for ${branchName}: ${existingPrUrl}`);
        safeExec("git", ["checkout", baseBranch], { cwd: this.targetRepoPath, stdio: "ignore" });
        return { success: true, prUrl: existingPrUrl };
      }

      console.log(`[GatekeeperAgent] Pushing branch ${branchName} to origin...`);
      try {
        safeExec("git", ["push", "-u", "origin", branchName], { cwd: this.targetRepoPath, stdio: "inherit" });
      } catch {
        console.warn(`[GatekeeperAgent] Standard push rejected for ${branchName}; retrying with --force-with-lease...`);
        safeExec("git", ["push", "--force-with-lease", "-u", "origin", branchName], { cwd: this.targetRepoPath, stdio: "inherit" });
      }

      console.log(`[GatekeeperAgent] Creating GitHub Pull Request against ${baseBranch}...`);
      const prTitle = `NightShift: Fix SonarQube ${issue.key} (${issue.rule})`;
      const prBody = [
        `Automated night-shift fix for SonarQube issue **${issue.key}**.`,
        "",
        `- **Rule:** \`${issue.rule}\``,
        `- **Type:** ${issue.type}`,
        `- **Severity:** ${issue.severity}`,
        `- **Component:** \`${issue.component}\``,
        `- **Message:** ${issue.message}`,
      ].join("\n");

      const ghArgs = ["pr", "create", "--title", prTitle, "--body", prBody, "--base", baseBranch, "--head", branchName];
      if (repoSlug) {
        ghArgs.push("--repo", repoSlug);
      }

      const ghRes = safeSpawn("gh", ghArgs, {
        cwd: this.targetRepoPath,
        stdio: "pipe",
        encoding: "utf-8",
      });

      if (ghRes.stdout) {
        process.stdout.write(ghRes.stdout);
      }
      if (ghRes.stderr) {
        process.stderr.write(ghRes.stderr);
      }

      if (ghRes.error) {
        throw ghRes.error;
      }
      if (ghRes.status !== 0) {
        throw new Error(`gh pr create failed: ${(ghRes.stderr || ghRes.stdout || "").trim()}`);
      }

      const combinedOutput = `${ghRes.stdout || ""}\n${ghRes.stderr || ""}`;
      const prUrlMatch = combinedOutput.match(/https:\/\/github\.com\/[^\s]+\/pull\/\d+/);
      let prUrl = prUrlMatch ? prUrlMatch[0].trim() : "";

      if (!prUrl) {
        prUrl = this.fetchPrUrlFallback(branchName, repoSlug);
      }

      if (!prUrl) {
        throw new Error("PR was created but its URL could not be captured from gh output.");
      }

      console.log(`[GatekeeperAgent] PR created successfully: ${prUrl}`);

      safeExec("git", ["checkout", baseBranch], { cwd: this.targetRepoPath, stdio: "ignore" });

      return { success: true, prUrl };
    } catch (error: any) {
      console.error(`[GatekeeperAgent] Gatekeeper verification/publishing failed for ${branchName}:`, error.message);
      try {
        safeExec("git", ["reset", "--hard"], { cwd: this.targetRepoPath, stdio: "ignore" });
        safeExec("git", ["checkout", baseBranch], { cwd: this.targetRepoPath, stdio: "ignore" });
        safeExec("git", ["branch", "-D", branchName], { cwd: this.targetRepoPath, stdio: "ignore", ignoreErrors: true });
      } catch {}
      return { success: false, error: error.message };
    }
  }
}
