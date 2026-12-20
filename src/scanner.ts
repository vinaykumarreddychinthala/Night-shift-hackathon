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
}

export class ScannerAgent {
  private sonarToken: string;
  private sonarOrg: string;
  private projectKey: string;
  private stateDir: string;
  private processedIssuesPath: string;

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

    const url = `https://sonarcloud.io/api/issues/search?componentKeys=${encodeURIComponent(
      this.projectKey
    )}&types=CODE_SMELL,BUG&severities=MINOR,MAJOR&statuses=OPEN&ps=20`;

    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${this.sonarToken}`,
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`SonarQube API error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as { issues?: SonarIssue[] };
      const rawIssues = data.issues || [];

      // Filter out already processed issues
      const processedKeys = this.loadProcessedIssueKeys();
      const freshIssues = rawIssues.filter((issue) => !processedKeys.has(issue.key));

      return freshIssues;
    } catch (error) {
      console.error("[ScannerAgent] Error fetching issues from SonarQube Cloud:", error);
      return [];
    }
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
