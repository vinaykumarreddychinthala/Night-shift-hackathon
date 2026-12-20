import fs from "node:fs";
import path from "node:path";
import { execSync, spawnSync } from "node:child_process";
import { type SonarIssue } from "./scanner.js";

export class FixerAgent {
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

  public fixIssue(issue: SonarIssue): { success: boolean; branchName: string; error?: string } {
    const branchName = `nightshift/${issue.key.toLowerCase().replace(/[^a-z0-9_-]/g, "_")}`;
    const baseBranch = this.getBaseBranch();
    console.log(`[FixerAgent] Starting fix for issue ${issue.key} on branch ${branchName} (base: ${baseBranch})`);

    try {
      execSync(`git checkout ${baseBranch}`, { cwd: this.targetRepoPath, stdio: "ignore" });
      const status = execSync("git status --porcelain", { cwd: this.targetRepoPath, encoding: "utf-8" });
      if (status.trim() !== "") {
        console.warn("[FixerAgent] Working tree has uncommitted changes. Resetting...");
        execSync("git reset --hard", { cwd: this.targetRepoPath, stdio: "ignore" });
      }

      execSync(`git checkout -b ${branchName}`, { cwd: this.targetRepoPath, stdio: "inherit" });

      let fileContext = "";
      const relativeFile = issue.component.replace(/^[^:]+:/, "");
      const filePath = path.resolve(this.targetRepoPath, relativeFile);
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const lines = fileContent.split("\n");
        const targetLine = issue.line || 1;
        const start = Math.max(0, targetLine - 15);
        const end = Math.min(lines.length, targetLine + 15);
        fileContext = lines.slice(start, end).join("\n");
      }

      const promptText = `Fix SonarQube issue ${issue.key} (${issue.type}): ${issue.message} in file ${relativeFile} around line ${issue.line || 1}.\nContext snippet:\n${fileContext}\nInstructions: Make a clean, minimal code modification in ${relativeFile} fixing only this specific issue without changing unrelated behavior. Do NOT run npm scripts, eslint, git commit, or git pushâ€”only edit the file directly.`;

      console.log(`[FixerAgent] Invoking Tirion for issue ${issue.key}...`);
      const result = spawnSync(
        "tirion",
        ["--access", "workspace", "--prompt-permission-mode", "auto-approve-ask", "--prompt", promptText],
        { cwd: this.targetRepoPath, stdio: "inherit" }
      );

      if (result.error) {
        throw result.error;
      }

      const postDiff = execSync("git status --porcelain", { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
      const aheadCount = Number.parseInt(
        execSync(`git rev-list --count ${baseBranch}..HEAD`, { cwd: this.targetRepoPath, encoding: "utf-8" }).trim(),
        10
      );

      if (!postDiff && aheadCount === 0) {
        throw new Error(`Tirion exited with code ${result.status} without modifying any files.`);
      }

      return { success: true, branchName };
    } catch (error: any) {
      console.error(`[FixerAgent] Failed to fix issue ${issue.key}:`, error.message);
      try {
        execSync("git reset --hard", { cwd: this.targetRepoPath, stdio: "ignore" });
        execSync(`git checkout ${baseBranch}`, { cwd: this.targetRepoPath, stdio: "ignore" });
        execSync(`git branch -D ${branchName}`, { cwd: this.targetRepoPath, stdio: "ignore" });
      } catch {}
      return { success: false, branchName, error: error.message };
    }
  }
}
