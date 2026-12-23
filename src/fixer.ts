import fs from "node:fs";
import path from "node:path";
import { safeExec, safeSpawn } from "./safe-exec.js";
import { type SonarIssue } from "./scanner.js";

export interface FixResult {
  success: boolean;
  branchName: string;
  providerUsed?: string;
  error?: string;
  isRateLimited?: boolean;
  retryAfterMs?: number;
}

function parseRetryAfterMs(output: string): number | undefined {
  const retryMatch = output.match(/Please retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i);
  if (!retryMatch) {
    return undefined;
  }
  const hours = Number.parseInt(retryMatch[1] || "0", 10);
  const minutes = Number.parseInt(retryMatch[2] || "0", 10);
  const seconds = Math.ceil(Number.parseFloat(retryMatch[3] || "0"));
  const totalMs = (hours * 3600 + minutes * 60 + seconds) * 1000;
  return totalMs > 0 ? totalMs : undefined;
}

function isRateLimitOutput(output: string): boolean {
  return /RESOURCE_EXHAUSTED|Quota exceeded|rate.?limit|429/i.test(output);
}

function extractFailureReason(output: string, status: number | null): string {
  const errorLine = output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.startsWith("error:"));
  if (errorLine) {
    return errorLine.slice(0, 240);
  }
  return `Tirion exited with non-zero status ${status}`;
}

function trimTrailingSlashes(url: string): string {
  let end = url.length;
  while (end > 0 && url[end - 1] === "/") {
    end--;
  }
  return url.slice(0, end);
}

function extractCodeBlock(content: string): string {
  const fenced = content.match(/```[a-zA-Z0-9_-]*\r?\n([\s\S]*?)```/);
  return fenced ? fenced[1] : content;
}

export class FixerAgent {
  private targetRepoPath: string;

  constructor(targetRepoPath?: string) {
    this.targetRepoPath = targetRepoPath || process.env.TARGET_REPO_PATH || process.cwd();
  }

  private getBaseBranch(): string {
    try {
      safeExec("git", ["rev-parse", "--verify", "master"], { cwd: this.targetRepoPath, stdio: "ignore", ignoreErrors: false });
      return "master";
    } catch {
      return "main";
    }
  }

  private hasGitChanges(baseBranch: string): boolean {
    const postDiff = safeExec("git", ["status", "--porcelain"], { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
    const aheadStr = safeExec("git", ["rev-list", "--count", `${baseBranch}..HEAD`], { cwd: this.targetRepoPath, encoding: "utf-8" }).trim();
    const aheadCount = Number.parseInt(aheadStr || "0", 10);
    return Boolean(postDiff) || aheadCount > 0;
  }

  private runTirion(
    promptText: string,
    profile?: string,
    model?: string
  ): { ok: boolean; error?: string; isRateLimited?: boolean; retryAfterMs?: number } {
    const args = ["--access", "workspace", "--prompt-permission-mode", "auto-approve-ask"];
    if (profile) {
      args.push("--build-provider-profile", profile);
    }
    if (model) {
      args.push("--build-base-model", model);
    }
    args.push("--prompt", promptText);

    const result = safeSpawn("tirion", args, {
      cwd: this.targetRepoPath,
      stdio: "pipe",
      encoding: "utf-8",
    });

    if (result.stdout) {
      process.stdout.write(result.stdout);
    }
    if (result.stderr) {
      process.stderr.write(result.stderr);
    }

    if (result.error) {
      return { ok: false, error: result.error.message };
    }

    const combinedOutput = `${result.stdout || ""}\n${result.stderr || ""}`;
    if (result.status !== 0 && result.status !== null) {
      const rateLimited = isRateLimitOutput(combinedOutput);
      return {
        ok: false,
        error: extractFailureReason(combinedOutput, result.status),
        isRateLimited: rateLimited,
        retryAfterMs: rateLimited ? parseRetryAfterMs(combinedOutput) : undefined,
      };
    }

    return { ok: true };
  }

  private async applyOpenAICompatFix(
    issue: SonarIssue,
    filePath: string,
    relativeFile: string,
    baseUrl: string,
    model: string,
    apiKey?: string
  ): Promise<{ ok: boolean; error?: string; isRateLimited?: boolean }> {
    if (!fs.existsSync(filePath)) {
      return { ok: false, error: `Target file not found: ${relativeFile}` };
    }

    const originalContent = fs.readFileSync(filePath, "utf-8");
    const lines = originalContent.split("\n");
    if (lines.length > 500) {
      return { ok: false, error: `File ${relativeFile} exceeds 500 lines for direct fallback edit.` };
    }

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    try {
      const endpoint = `${trimTrailingSlashes(baseUrl)}/chat/completions`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model,
          temperature: 0.1,
          messages: [
            {
              role: "system",
              content:
                "You are a surgical code fixer. Return ONLY the complete updated file content inside a single code block, fixing only the specified SonarQube issue without changing unrelated code.",
            },
            {
              role: "user",
              content: `Fix SonarQube issue ${issue.key} (${issue.rule}, ${issue.type}): ${issue.message} in ${relativeFile} around line ${issue.line || 1}.\n\nCurrent file content:\n\`\`\`\n${originalContent}\n\`\`\``,
            },
          ],
        }),
      });

      if (response.status === 429) {
        return { ok: false, error: `Fallback provider rate limited (429)`, isRateLimited: true };
      }
      if (!response.ok) {
        return { ok: false, error: `Fallback provider HTTP ${response.status}` };
      }

      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const raw = data.choices?.[0]?.message?.content || "";
      const updated = extractCodeBlock(raw);
      if (!updated.trim() || updated === originalContent) {
        return { ok: false, error: "Fallback provider returned no file changes." };
      }
      const origLines = originalContent.split("\n").length;
      const newLines = updated.split("\n").length;
      if (origLines > 20 && newLines < origLines * 0.6) {
        return { ok: false, error: `Fallback provider truncated file (${origLines} -> ${newLines} lines).` };
      }

      fs.writeFileSync(filePath, updated, "utf-8");
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || "Fallback provider request failed." };
    }
  }

  public async fixIssue(issue: SonarIssue): Promise<FixResult> {
    const branchName = `nightshift/${issue.key.toLowerCase().replace(/[^a-z0-9_-]/g, "_")}`;
    const baseBranch = this.getBaseBranch();
    console.log(`[FixerAgent] Starting fix for issue ${issue.key} on branch ${branchName} (base: ${baseBranch})`);

    try {
      safeExec("git", ["checkout", baseBranch], { cwd: this.targetRepoPath, stdio: "ignore" });
      const status = safeExec("git", ["status", "--porcelain"], { cwd: this.targetRepoPath, encoding: "utf-8" });
      if (status.trim() !== "") {
        console.warn("[FixerAgent] Working tree has uncommitted changes. Resetting...");
        safeExec("git", ["reset", "--hard"], { cwd: this.targetRepoPath, stdio: "ignore" });
      }

      safeExec("git", ["branch", "-D", branchName], { cwd: this.targetRepoPath, stdio: "ignore", ignoreErrors: true });
      safeExec("git", ["checkout", "-b", branchName], { cwd: this.targetRepoPath, stdio: "inherit" });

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

      const promptText = `Fix SonarQube issue ${issue.key} (${issue.type}): ${issue.message} in file ${relativeFile} around line ${issue.line || 1}.\nContext snippet:\n${fileContext}\nInstructions: Make a clean, minimal code modification in ${relativeFile} fixing only this specific issue without changing unrelated behavior. Do NOT run npm scripts, eslint, git commit, or git push—only edit the file directly.`;

      // Tier 1: Primary Provider (Tirion / Gemini)
      console.log(`[FixerAgent] Invoking Primary Tirion for issue ${issue.key}...`);
      const primaryRes = this.runTirion(
        promptText,
        process.env.TIRION_PRIMARY_PROFILE,
        process.env.TIRION_PRIMARY_MODEL
      );

      if (primaryRes.ok && this.hasGitChanges(baseBranch)) {
        return { success: true, branchName, providerUsed: "tirion-primary" };
      }

      // Tier 2: Local Ollama fallback whenever Primary fails, hits rate limit, or makes no changes
      const ollamaModel = process.env.OLLAMA_MODEL;
      const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434/v1";
      let fallbackError: string | undefined;
      if (ollamaModel) {
        console.log(`[FixerAgent] Primary Tirion did not complete fix. Falling back to Local Ollama (${ollamaModel} at ${ollamaBaseUrl})...`);
        const localRes = await this.applyOpenAICompatFix(issue, filePath, relativeFile, ollamaBaseUrl, ollamaModel);
        if (localRes.ok && this.hasGitChanges(baseBranch)) {
          return { success: true, branchName, providerUsed: `ollama-${ollamaModel}` };
        }
        fallbackError = localRes.error;
      }

      const finalError = fallbackError || (primaryRes.ok ? "Tirion exited without modifying any files." : primaryRes.error);
      this.cleanupBranch(baseBranch, branchName);
      return {
        success: false,
        branchName,
        error: finalError,
        isRateLimited: ollamaModel ? false : primaryRes.isRateLimited,
        retryAfterMs: ollamaModel ? undefined : primaryRes.retryAfterMs,
      };
    } catch (error: any) {
      console.error(`[FixerAgent] Failed to fix issue ${issue.key}:`, error.message);
      this.cleanupBranch(baseBranch, branchName);
      return { success: false, branchName, error: error.message };
    }
  }

  private cleanupBranch(baseBranch: string, branchName: string): void {
    try {
      safeExec("git", ["reset", "--hard"], { cwd: this.targetRepoPath, stdio: "ignore" });
      safeExec("git", ["checkout", baseBranch], { cwd: this.targetRepoPath, stdio: "ignore" });
      safeExec("git", ["branch", "-D", branchName], { cwd: this.targetRepoPath, stdio: "ignore", ignoreErrors: true });
    } catch {}
  }
}
