import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import {
  EchoModelProvider,
  OmegaRuntime,
  ProviderRegistry,
  SkillRegistry,
  ToolRegistry,
  type JsonObject,
} from "@future-agi/omega-core";
import { ScannerAgent, type SonarIssue } from "./scanner.js";
import { createOmegaTools } from "./tools.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface CheckpointState {
  restarts: number;
  lastProcessedIssueKey?: string;
  prsOpened: {
    issueKey: string;
    prUrl: string;
    title: string;
    priorityScore?: number;
    priorityReason?: string;
  }[];
  failures: { issueKey: string; error: string }[];
  totalScanned: number;
  startTime: string;
}

class NightCrewOrchestrator {
  private stateDir: string;
  private checkpointPath: string;
  private logPath: string;
  private scanner: ScannerAgent;
  private toolRegistry: ToolRegistry;
  private omegaRuntime: OmegaRuntime;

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

    // Wire Omega Core runtime & ToolRegistry
    this.toolRegistry = new ToolRegistry();
    for (const omegaTool of createOmegaTools()) {
      this.toolRegistry.register(omegaTool);
    }
    const providers = new ProviderRegistry().register(new EchoModelProvider());
    const skills = new SkillRegistry();
    this.omegaRuntime = new OmegaRuntime({
      providers,
      tools: this.toolRegistry,
      skills,
    });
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

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private async callOmegaTool(toolName: string, args: any): Promise<any> {
    const omegaTool = this.toolRegistry.get(toolName);
    if (!omegaTool) {
      throw new Error(`Omega tool not found in ToolRegistry: ${toolName}`);
    }
    const context = {
      agentId: "night-crew-orchestrator",
      sessionId: "overnight-session",
      learn: async (entry: { kind: string; content: string }) => {
        this.log("OmegaMemory", `[${entry.kind}] ${entry.content}`);
      },
    };
    return await omegaTool.execute(args as JsonObject, context as any);
  }

  public async runOvernightLoop(): Promise<void> {
    const runStartTime = new Date();
    this.log("Orchestrator", `========================================`);
    this.log("Orchestrator", `AGENTS START WORK AT: ${runStartTime.toISOString()}`);
    this.log("Orchestrator", `========================================`);
    this.log("Orchestrator", "Starting Omega Tech-Debt & Security Hotspot Night Crew (Omega Runtime Connected)...");
    
    const state = this.loadCheckpoint();
    this.log("Orchestrator", `Checkpoint loaded. Restarts count: ${state.restarts}`);

    const cycleDelayMs = Number.parseInt(process.env.CYCLE_DELAY_MS || "60000", 10);
    const maxIssuesPerRun = Number.parseInt(process.env.MAX_ISSUES_PER_RUN || "10", 10);
    const minRunHours = Number.parseFloat(process.env.MIN_RUN_HOURS || "6");
    const minRunMs = Math.max(0, minRunHours) * 60 * 60 * 1000;

    let issuesProcessedCount = 0;

    while (issuesProcessedCount < maxIssuesPerRun) {
      this.log("ScannerAgent", "Scanning SonarQube Cloud for open issues via Omega tool scan_sonar_issues...");
      const scanRes = await this.callOmegaTool("scan_sonar_issues", {});
      const issues: SonarIssue[] = scanRes.issues || [];
      if (state.totalScanned === 0 && issues.length > 0) {
        state.totalScanned = issues.length;
        this.saveCheckpoint(state);
      }

      if (issues.length === 0) {
        const elapsedMs = Date.now() - runStartTime.getTime();
        if (elapsedMs < minRunMs) {
          const remainingMin = ((minRunMs - elapsedMs) / 60000).toFixed(1);
          this.log("ScannerAgent", `No unprocessed issues found. Waiting ${cycleDelayMs}ms before next scan (${remainingMin} min remaining to reach ${minRunHours}h target)...`);
          await this.sleep(cycleDelayMs);
          continue;
        }
        this.log("ScannerAgent", "No unprocessed issues found and minimum run duration reached. Finishing run...");
        break;
      }

      const issue = issues[0];
      const priorityInfo =
        issue.priorityScore !== undefined
          ? ` [score=${issue.priorityScore}${issue.priorityReason ? `, ${issue.priorityReason}` : ""}]`
          : "";
      this.log("ScannerAgent", `Selected issue ${issue.key} (${issue.rule})${priorityInfo}: ${issue.message}`);

      // 1. Fixer Agent step via Omega tool apply_tirion_fix
      this.log("FixerAgent", `Attempting fix for issue ${issue.key} via Omega tool...`);
      const fixResult = await this.callOmegaTool("apply_tirion_fix", issue);
      this.saveCheckpoint(state);

      if (!fixResult.success) {
        if (fixResult.isRateLimited) {
          const backoffMs = Math.min(Math.max(fixResult.retryAfterMs || 300_000, cycleDelayMs), 1_800_000);
          this.log("FixerAgent", `Rate limit / quota hit for ${issue.key}. Leaving issue unprocessed and backing off for ${Math.round(backoffMs / 1000)}s...`);
          await this.sleep(backoffMs);
          continue;
        }

        this.log("FixerAgent", `Failed to fix issue ${issue.key}: ${fixResult.error}`);
        state.failures.push({ issueKey: issue.key, error: fixResult.error || "Unknown fixer error" });
        this.scanner.markIssueProcessed(issue.key);
        this.saveCheckpoint(state);
        issuesProcessedCount++;
        this.log("Orchestrator", `Cooldown for ${cycleDelayMs}ms after fixer failure...`);
        await this.sleep(cycleDelayMs);
        continue;
      }

      // 2. Gatekeeper Agent step via Omega tool verify_and_open_pr
      this.log("GatekeeperAgent", `Verifying and publishing fix for issue ${issue.key} via Omega tool...`);
      const gateResult = await this.callOmegaTool("verify_and_open_pr", {
        ...issue,
        branchName: fixResult.branchName,
      });

      if (gateResult.success && gateResult.prUrl) {
        this.log("GatekeeperAgent", `Successfully published PR for ${issue.key}: ${gateResult.prUrl}`);
        state.prsOpened.push({
          issueKey: issue.key,
          prUrl: gateResult.prUrl,
          title: `Fix SonarQube ${issue.key} - ${issue.rule}`,
          priorityScore: issue.priorityScore,
          priorityReason: issue.priorityReason,
        });
      } else {
        this.log("GatekeeperAgent", `Gatekeeper check/publish failed for ${issue.key}: ${gateResult.error}`);
        state.failures.push({ issueKey: issue.key, error: gateResult.error || "Gatekeeper verification failed" });
      }

      this.saveCheckpoint(state);
      issuesProcessedCount++;

      this.log("Orchestrator", `Completed cycle for issue ${issue.key}. Cooldown for ${cycleDelayMs}ms...`);
      await this.sleep(cycleDelayMs);
    }

    // Generate Morning Report via Omega tool generate_morning_report
    this.log("MorningReporterAgent", "Generating final morning report via Omega tool...");
    const endTime = new Date().toISOString();
    await this.callOmegaTool("generate_morning_report", {
      totalScanned: state.totalScanned,
      prsOpened: state.prsOpened,
      failures: state.failures,
      restarts: state.restarts,
      startTime: state.startTime,
      endTime,
    });

    const runEndTime = new Date();
    const durationMs = runEndTime.getTime() - runStartTime.getTime();
    const durationMinutes = (durationMs / (1000 * 60)).toFixed(2);
    const durationHours = (durationMs / (1000 * 60 * 60)).toFixed(2);

    this.log("Orchestrator", `========================================`);
    this.log("Orchestrator", `AGENTS COMPLETE WORK AT: ${runEndTime.toISOString()}`);
    this.log("Orchestrator", `TOTAL RUN DURATION: ${durationMinutes} minutes (${durationHours} hours)`);
    this.log("Orchestrator", `========================================`);
  }
}

// Execute if run directly
const orchestrator = new NightCrewOrchestrator();
orchestrator.runOvernightLoop().catch((err) => {
  console.error("[Orchestrator] Fatal error in overnight loop:", err);
  process.exit(1);
});
