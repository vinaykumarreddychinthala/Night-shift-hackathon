import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { ScannerAgent, type SonarIssue } from "./scanner.js";

import { FixerAgent } from "./fixer.js";
import { GatekeeperAgent } from "./gatekeeper.js";
import { MorningReporterAgent } from "./reporter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface CheckpointState {
  restarts: number;
  lastProcessedIssueKey?: string;
  prsOpened: { issueKey: string; prUrl: string; title: string }[];
  failures: { issueKey: string; error: string }[];
  totalScanned: number;
  startTime: string;
}

class NightCrewOrchestrator {
  private stateDir: string;
  private checkpointPath: string;
  private logPath: string;
  private scanner: ScannerAgent;
  private fixer: FixerAgent;
  private gatekeeper: GatekeeperAgent;
  private reporter: MorningReporterAgent;

  constructor() {
    dotenv.config();
    this.stateDir = path.join(__dirname, "../state");
    this.checkpointPath = path.join(this.stateDir, "checkpoint.json");
    this.logPath = path.join(__dirname, "../runs/night-shift.log");

    if (!fs.existsSync(this.stateDir)) {
      fs.mkdirSync(this.stateDir, { recursive: true });
    }
    const runsDir = path.join(__dirname, "../runs");
    if (!fs.existsSync(runsDir)) {
      fs.mkdirSync(runsDir, { recursive: true });
    }

    this.scanner = new ScannerAgent();
    this.fixer = new FixerAgent();
    this.gatekeeper = new GatekeeperAgent();
    this.reporter = new MorningReporterAgent();
  }

  private log(agent: string, message: string): void {
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);
    const logLine = `[${timestamp}] [${agent}] ${message}\n`;
    console.log(logLine.trim());
    try {
      fs.appendFileSync(this.logPath, logLine, "utf-8");
    } catch {}
  }

  private loadCheckpoint(): CheckpointState {
    if (fs.existsSync(this.checkpointPath)) {
      try {
        const data = fs.readFileSync(this.checkpointPath, "utf-8");
        const parsed = JSON.parse(data) as CheckpointState;
        parsed.restarts += 1;
        return parsed;
      } catch {}
    }
    return {
      restarts: 0,
      prsOpened: [],
      failures: [],
      totalScanned: 0,
      startTime: new Date().toISOString(),
    };
  }

  private saveCheckpoint(state: CheckpointState): void {
    fs.writeFileSync(this.checkpointPath, JSON.stringify(state, null, 2), "utf-8");
  }

  public async runOvernightLoop(): Promise<void> {
    this.log("Orchestrator", "Starting Omega Tech-Debt & Security Hotspot Night Crew...");
    const state = this.loadCheckpoint();
    this.log("Orchestrator", `Checkpoint loaded. Restarts count: ${state.restarts}`);

    const cycleDelayMs = Number.parseInt(process.env.CYCLE_DELAY_MS || "60000", 10);
    const maxIssuesPerRun = Number.parseInt(process.env.MAX_ISSUES_PER_RUN || "10", 10);

    let issuesProcessedCount = 0;

    while (issuesProcessedCount < maxIssuesPerRun) {
      this.log("ScannerAgent", "Scanning SonarQube Cloud for open issues...");
      const issues = await this.scanner.scanIssues();
      state.totalScanned += issues.length;
      this.saveCheckpoint(state);

      if (issues.length === 0) {
        this.log("ScannerAgent", "No unprocessed issues found. Entering cooldown before next scan...");
        break;
      }

      const issue = issues[0];
      this.log("ScannerAgent", `Selected issue ${issue.key} (${issue.rule}): ${issue.message}`);

      // 1. Fixer Agent step
      this.log("FixerAgent", `Attempting fix for issue ${issue.key}...`);
      const fixResult = this.fixer.fixIssue(issue);
      this.saveCheckpoint(state);

      if (!fixResult.success) {
        this.log("FixerAgent", `Failed to fix issue ${issue.key}: ${fixResult.error}`);
        state.failures.push({ issueKey: issue.key, error: fixResult.error || "Unknown fixer error" });
        this.scanner.markIssueProcessed(issue.key);
        this.saveCheckpoint(state);
        issuesProcessedCount++;
        continue;
      }

      // 2. Gatekeeper Agent step
      this.log("GatekeeperAgent", `Verifying and publishing fix for issue ${issue.key}...`);
      const gateResult = this.gatekeeper.verifyAndPublish(issue, fixResult.branchName);
      this.scanner.markIssueProcessed(issue.key);

      if (gateResult.success && gateResult.prUrl) {
        this.log("GatekeeperAgent", `Successfully published PR for ${issue.key}: ${gateResult.prUrl}`);
        state.prsOpened.push({
          issueKey: issue.key,
          prUrl: gateResult.prUrl,
          title: `Fix SonarQube ${issue.key} - ${issue.rule}`,
        });
      } else {
        this.log("GatekeeperAgent", `Gatekeeper check/publish failed for ${issue.key}: ${gateResult.error}`);
        state.failures.push({ issueKey: issue.key, error: gateResult.error || "Gatekeeper verification failed" });
      }

      this.saveCheckpoint(state);
      issuesProcessedCount++;

      this.log("Orchestrator", `Completed cycle for issue ${issue.key}. Cooldown for ${cycleDelayMs}ms...`);
      await new Promise((resolve) => setTimeout(resolve, cycleDelayMs));
    }

    // Generate Morning Report
    this.log("MorningReporterAgent", "Generating final morning report...");
    const endTime = new Date().toISOString();
    this.reporter.generateReport({
      totalScanned: state.totalScanned,
      prsOpened: state.prsOpened,
      failures: state.failures,
      restarts: state.restarts,
      startTime: state.startTime,
      endTime,
    });

    this.log("Orchestrator", "Night Crew run completed successfully.");
  }
}

// Execute if run directly
const orchestrator = new NightCrewOrchestrator();
orchestrator.runOvernightLoop().catch((err) => {
  console.error("[Orchestrator] Fatal error in overnight loop:", err);
  process.exit(1);
});
