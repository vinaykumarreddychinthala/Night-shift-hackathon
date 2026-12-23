import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MorningReporterAgent, type RunSummary } from "./reporter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const checkpointPath = path.join(__dirname, "../state/checkpoint.json");

if (!fs.existsSync(checkpointPath)) {
  console.error(`[generate-report] Checkpoint file not found at ${checkpointPath}`);
  process.exit(1);
}

const raw = fs.readFileSync(checkpointPath, "utf-8");
const checkpoint = JSON.parse(raw) as Partial<RunSummary>;

const summary: RunSummary = {
  totalScanned: checkpoint.totalScanned ?? 0,
  prsOpened: checkpoint.prsOpened ?? [],
  failures: checkpoint.failures ?? [],
  restarts: checkpoint.restarts ?? 0,
  startTime: checkpoint.startTime ?? new Date().toISOString(),
  endTime: new Date().toISOString(),
};

const reporter = new MorningReporterAgent();
reporter.generateReport(summary);
