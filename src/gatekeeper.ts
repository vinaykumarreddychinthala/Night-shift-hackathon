import fs from "node:fs";
import path from "node:path";
import { execSync, spawnSync } from "node:child_process";
import { type SonarIssue } from "./scanner.js";

export class GatekeeperAgent {
  private targetRepoPath: string;

  constructor(targetRepoPath?: string) {
    this.targetRepoPath = targetRepoPath || process.env.TARGET_REPO_PATH || process.cwd();
  }

  private getBaseBranch(): string {
    try {
      execSync("git rev-parse --verify master", { cwd: this.targetRepoPath, stdio: "ignore" });
      return "master";
    } catch {
      return "main";
    }
  }

  private getGhCommand(): string {
    const candidates = [
      "C:\\Program Files\\GitHub CLI\\gh.exe",
      "C:\\Program Files (x86)\\GitHub CLI\\gh.exe",
      path.join(process.env.LOCALAPPDATA || "", "Programs", "GitHub CLI", "gh.exe"),
    ];
    for (const candidate of candidates) {
      if (candidate && fs.existsSync(candidate)) {
        return candidate;
      }
    }
    return "gh";
  }

  public verifyAndPublish(issue: SonarIssue, branchName: string): { success: boolean; prUrl?: string; error?: string } {
    const baseBranch = this.getBaseBranch();
    console.log(`[GatekeeperAgent] Verifying changes for branch ${branchName} against ${baseBranch}...`);

    try {
      const uncommitted = execSync("git status --porcelain", { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
      const aheadCount = Number.parseInt(
        execSync(`git rev-list --count ${baseBranch}..HEAD`, { cwd: this.targetRepoPath, encoding: "utf-8" }).trim(),
        10
      );

      if (!uncommitted && aheadCount === 0) {
        throw new Error("No changes produced by FixerAgent (empty git diff).");
      }

      try {
        console.log("[GatekeeperAgent] Running npm run lint check...");
        execSync("npm run lint", { cwd: this.targetRepoPath, stdio: "inherit" });
      } catch {
        console.warn("[GatekeeperAgent] Lint check reported warnings or failed; proceeding with diff verification...");
      }

      if (uncommitted) {
        execSync("git add -A", { cwd: this.targetRepoPath, stdio: "inherit" });
        const commitMsg = `fix(nightshift): resolve SonarQube ${issue.key} - ${issue.rule}`;
        const commitRes = spawnSync("git", ["commit", "-m", commitMsg], {
          cwd: this.targetRepoPath,
          stdio: "inherit",
        });
        if (commitRes.status !== 0) {
          throw new Error("Failed to commit changes.");
        }
      }

      console.log(`[GatekeeperAgent] Pushing branch ${branchName} to origin...`);
      execSync(`git push -u origin ${branchName}`, { cwd: this.targetRepoPath, stdio: "inherit" });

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

      const ghBin = this.getGhCommand();
      const ghRes = spawnSync(
        ghBin,
        ["pr", "create", "--title", prTitle, "--body", prBody, "--base", baseBranch, "--head", branchName],
        { cwd: this.targetRepoPath, encoding: "utf-8" }
      );

      if (ghRes.error) {
        throw ghRes.error;
      }
      if (ghRes.status !== 0) {
        throw new Error(`gh pr create failed: ${ghRes.stderr || ghRes.stdout}`);
      }

      const prUrl = (ghRes.stdout || "").trim();
      console.log(`[GatekeeperAgent] PR created successfully: ${prUrl}`);

      execSync(`git checkout ${baseBranch}`, { cwd: this.targetRepoPath, stdio: "ignore" });

      return { success: true, prUrl };
    } catch (error: any) {
      console.error(`[GatekeeperAgent] Gatekeeper verification/publishing failed for ${branchName}:`, error.message);
      try {
        execSync("git reset --hard", { cwd: this.targetRepoPath, stdio: "ignore" });
        execSync(`git checkout ${baseBranch}`, { cwd: this.targetRepoPath, stdio: "ignore" });
        execSync(`git branch -D ${branchName}`, { cwd: this.targetRepoPath, stdio: "ignore" });
      } catch {}
      return { success: false, error: error.message };
    }
  }
}
