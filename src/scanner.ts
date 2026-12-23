import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface SonarIssue {
  key: string;
  rule: string;
  severity: string;
  component: string;
  line?: number;
  message: string;
  type: string;
  effort?: string;
  priorityScore?: number;
  priorityReason?: string;
}

const TYPE_WEIGHTS: Record<string, number> = {
  VULNERABILITY: 100,
  BUG: 60,
  CODE_SMELL: 20,
};

const SEVERITY_WEIGHTS: Record<string, number> = {
  BLOCKER: 50,
  CRITICAL: 40,
  MAJOR: 25,
  MINOR: 10,
  INFO: 5,
};

function extractUnitNumber(effort: string, suffix: string): number {
  const idx = effort.indexOf(suffix);
  if (idx <= 0) {
    return 0;
  }
  let start = idx - 1;
  while (start >= 0 && effort[start] >= "0" && effort[start] <= "9") {
    start--;
  }
  const numStr = effort.slice(start + 1, idx);
  return numStr ? Number.parseInt(numStr, 10) : 0;
}

function parseEffortMinutes(effort?: string): number | undefined {
  if (!effort) {
    return undefined;
  }
  const days = extractUnitNumber(effort, "d");
  const hours = extractUnitNumber(effort, "h");
  const mins = extractUnitNumber(effort, "min");
  const total = days * 8 * 60 + hours * 60 + mins;
  return total > 0 ? total : undefined;
}

function scoreIssueDeterministically(issue: SonarIssue): SonarIssue {
  const typeScore = TYPE_WEIGHTS[issue.type] ?? 0;
  const severityScore = SEVERITY_WEIGHTS[issue.severity] ?? 0;
  const effortMinutes = parseEffortMinutes(issue.effort);
  const quickWinBonus = effortMinutes !== undefined && effortMinutes <= 15 ? 15 : 0;
  const priorityScore = typeScore + severityScore + quickWinBonus;

  const reasonParts = [issue.type, issue.severity];
  if (quickWinBonus > 0 && issue.effort) {
    reasonParts.push(`Quick win (${issue.effort})`);
  } else if (issue.effort) {
    reasonParts.push(`Effort ${issue.effort}`);
  }

  return {
    ...issue,
    priorityScore,
    priorityReason: reasonParts.join(" · "),
  };
}

export class ScannerAgent {
  private sonarToken: string;
  private sonarOrg: string;
  private projectKey: string;
  private stateDir: string;
  private processedIssuesPath: string;
  private cachedBatchKey = "";
  private cachedAiReasons = new Map<string, { rank: number; reason: string }>();

  constructor() {
    this.sonarToken = process.env.SONAR_TOKEN || "";
    this.sonarOrg = process.env.SONAR_ORG || "";
    this.projectKey = process.env.SONAR_PROJECT_KEY || "";
    this.stateDir = path.join(__dirname, "../state");
    this.processedIssuesPath = path.join(this.stateDir, "processed-issues.json");

    if (!fs.existsSync(this.stateDir)) {
      fs.mkdirSync(this.stateDir, { recursive: true });
    }
  }

  public async scanIssues(): Promise<SonarIssue[]> {
    if (!this.sonarToken || !this.projectKey) {
      console.warn("[ScannerAgent] SONAR_TOKEN or SONAR_PROJECT_KEY not set. Returning mock/empty issues for dry run/testing.");
      return [];
    }

    const allIssues: SonarIssue[] = [];
    const maxPages = 20;
    const pageSize = 100;

    try {
      for (let page = 1; page <= maxPages; page++) {
        const url = `https://sonarcloud.io/api/issues/search?componentKeys=${encodeURIComponent(
          this.projectKey
        )}&types=CODE_SMELL,BUG,VULNERABILITY&severities=INFO,MINOR,MAJOR,CRITICAL,BLOCKER&statuses=OPEN&ps=${pageSize}&p=${page}`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${this.sonarToken}`,
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`SonarQube API error: ${response.status} ${response.statusText}`);
        }

        const data = (await response.json()) as {
          issues?: SonarIssue[];
          paging?: { total?: number; page?: number; pageSize?: number };
        };
        const pageIssues = data.issues || [];
        allIssues.push(...pageIssues);

        if (pageIssues.length < pageSize) {
          break;
        }
      }

      const processedKeys = this.loadProcessedIssueKeys();
      const freshIssues = allIssues
        .filter((issue) => !processedKeys.has(issue.key))
        .map(scoreIssueDeterministically)
        .sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));

      return await this.applyAiBatchRerank(freshIssues);
    } catch (error) {
      console.error("[ScannerAgent] Error fetching issues from SonarQube Cloud:", error);
      return [];
    }
  }

  private async applyAiBatchRerank(issues: SonarIssue[]): Promise<SonarIssue[]> {
    if (issues.length === 0) {
      return issues;
    }

    const omegaModel = (process.env.OMEGA_MODEL || "echo").trim();
    const apiKey = (process.env.OMEGA_MODEL_API_KEY || "").trim();
    if (!omegaModel || omegaModel.toLowerCase() === "echo" || !apiKey) {
      return issues;
    }

    const topSlice = issues.slice(0, 15);
    const batchKey = topSlice.map((i) => i.key).join(",");

    if (batchKey !== this.cachedBatchKey) {
      this.cachedBatchKey = batchKey;
      this.cachedAiReasons = await this.fetchAiRerank(topSlice, omegaModel, apiKey);
    }

    if (this.cachedAiReasons.size === 0) {
      return issues;
    }

    const rerankedTop = topSlice
      .map((issue) => {
        const ai = this.cachedAiReasons.get(issue.key);
        return ai ? { ...issue, priorityReason: ai.reason } : issue;
      })
      .sort((a, b) => {
        const rankA = this.cachedAiReasons.get(a.key)?.rank ?? Number.MAX_SAFE_INTEGER;
        const rankB = this.cachedAiReasons.get(b.key)?.rank ?? Number.MAX_SAFE_INTEGER;
        return rankA - rankB;
      });

    return [...rerankedTop, ...issues.slice(15)];
  }

  private async fetchAiRerank(
    topIssues: SonarIssue[],
    model: string,
    apiKey: string
  ): Promise<Map<string, { rank: number; reason: string }>> {
    const result = new Map<string, { rank: number; reason: string }>();
    let baseUrl = process.env.OMEGA_MODEL_BASE_URL || "https://api.openai.com/v1";
    while (baseUrl.endsWith("/")) {
      baseUrl = baseUrl.slice(0, -1);
    }

    const compactIssues = topIssues.map((i) => ({
      key: i.key,
      type: i.type,
      severity: i.severity,
      rule: i.rule,
      effort: i.effort || "unknown",
      component: i.component.replace(/^[^:]+:/, ""),
      message: i.message,
      baseScore: i.priorityScore,
    }));

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.1,
          messages: [
            {
              role: "system",
              content:
                "You triage SonarQube issues for an overnight autonomous PR agent. Order the given issues by real-world exploitability and surgical fix safety. Return ONLY a JSON array of objects: [{\"key\":\"...\",\"priorityReason\":\"short <=12 word reason\"}].",
            },
            { role: "user", content: JSON.stringify(compactIssues) },
          ],
        }),
      });

      if (!response.ok) {
        return result;
      }

      const payload = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const raw = payload.choices?.[0]?.message?.content || "";
      const startIdx = raw.indexOf("[");
      const endIdx = raw.lastIndexOf("]");
      if (startIdx === -1 || endIdx <= startIdx) {
        return result;
      }

      const parsed = JSON.parse(raw.slice(startIdx, endIdx + 1)) as { key?: string; priorityReason?: string }[];
      parsed.forEach((item, idx) => {
        if (item.key && item.priorityReason) {
          result.set(item.key, { rank: idx, reason: item.priorityReason.slice(0, 120) });
        }
      });
    } catch {
      // Automatic fallback to deterministic ranking
    }

    return result;
  }

  public loadProcessedIssueKeys(): Set<string> {
    if (!fs.existsSync(this.processedIssuesPath)) {
      return new Set();
    }
    try {
      const content = fs.readFileSync(this.processedIssuesPath, "utf-8");
      const keys = JSON.parse(content) as string[];
      return new Set(keys);
    } catch {
      return new Set();
    }
  }

  public markIssueProcessed(issueKey: string): void {
    const keys = this.loadProcessedIssueKeys();
    keys.add(issueKey);
    fs.writeFileSync(this.processedIssuesPath, JSON.stringify(Array.from(keys), null, 2), "utf-8");
  }
}
