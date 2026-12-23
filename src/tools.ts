import { jsonObjectSchema, tool, type JsonObject } from "@future-agi/omega-core";
import { ScannerAgent, type SonarIssue } from "./scanner.js";
import { FixerAgent } from "./fixer.js";
import { GatekeeperAgent } from "./gatekeeper.js";
import { MorningReporterAgent, type RunSummary } from "./reporter.js";

const emptySchema = jsonObjectSchema({}, { additionalProperties: false });

const issueSchema = jsonObjectSchema(
  {
    key: { type: "string" },
    rule: { type: "string" },
    severity: { type: "string" },
    component: { type: "string" },
    line: { type: "number" },
    message: { type: "string" },
    type: { type: "string" },
  },
  { additionalProperties: true }
);

const verifyPrSchema = jsonObjectSchema(
  {
    key: { type: "string" },
    rule: { type: "string" },
    severity: { type: "string" },
    component: { type: "string" },
    line: { type: "number" },
    message: { type: "string" },
    type: { type: "string" },
    branchName: { type: "string" },
  },
  { additionalProperties: true }
);

const reportSchema = jsonObjectSchema(
  {
    totalScanned: { type: "number" },
    restarts: { type: "number" },
    startTime: { type: "string" },
    endTime: { type: "string" },
  },
  { additionalProperties: true }
);

export function createOmegaTools() {
  const scanner = new ScannerAgent();
  const fixer = new FixerAgent();
  const gatekeeper = new GatekeeperAgent();
  const reporter = new MorningReporterAgent();

  return [
    tool({
      name: "scan_sonar_issues",
      description: "Scan SonarQube Cloud for open code smells, bugs, and vulnerabilities.",
      inputSchema: emptySchema,
      annotations: {
        title: "Scan SonarQube Issues",
        readOnly: true,
        destructive: false,
        idempotent: true,
        risk: "low",
        approval: { mode: "never", reason: "Read-only SonarQube Cloud API query." },
        provenance: { kind: "local", source: "night-crew-scanner" },
      },
      async execute(_input, context) {
        const issues = await scanner.scanIssues();
        await context.learn({
          kind: "tool_success",
          content: `Scanned SonarQube Cloud and found ${issues.length} unprocessed issues.`,
          confidence: 1.0,
          source: "scan_sonar_issues",
          tags: ["scanner", "sonarqube"],
        });
        return { issuesCount: issues.length, issues } as unknown as JsonObject;
      },
    }),

    tool({
      name: "apply_tirion_fix",
      description: "Apply an automated Tirion fix for a specific SonarQube issue.",
      inputSchema: issueSchema,
      annotations: {
        title: "Apply Tirion Fix",
        readOnly: false,
        destructive: false,
        idempotent: false,
        risk: "medium",
        approval: { mode: "never", reason: "Isolated feature branch edit via Tirion." },
        provenance: { kind: "local", source: "night-crew-fixer" },
      },
      async execute(input, context) {
        const issue = input as unknown as SonarIssue;
        const result = await fixer.fixIssue(issue);
        await context.learn({
          kind: result.success ? "tool_success" : "tool_failure",
          content: `Tirion fix for ${issue.key}: ${result.success ? `success (${result.providerUsed || "tirion"})` : result.error}`,
          confidence: result.success ? 1.0 : 0.4,
          source: "apply_tirion_fix",
          tags: ["fixer", "tirion", issue.rule],
        });
        return result as unknown as JsonObject;
      },
    }),

    tool({
      name: "verify_and_open_pr",
      description: "Verify changes, run lint, commit, push, and open a GitHub Pull Request.",
      inputSchema: verifyPrSchema,
      annotations: {
        title: "Verify & Open PR",
        readOnly: false,
        destructive: false,
        idempotent: false,
        risk: "medium",
        approval: { mode: "never", reason: "Automated lint-verified PR creation." },
        provenance: { kind: "local", source: "night-crew-gatekeeper" },
      },
      async execute(input, context) {
        const args = input as unknown as SonarIssue & { branchName: string };
        const result = gatekeeper.verifyAndPublish(args, args.branchName);
        scanner.markIssueProcessed(args.key);
        await context.learn({
          kind: result.success ? "tool_success" : "tool_failure",
          content: `Gatekeeper for ${args.key}: ${result.success ? result.prUrl : result.error}`,
          confidence: result.success ? 1.0 : 0.3,
          source: "verify_and_open_pr",
          tags: ["gatekeeper", "github-pr"],
        });
        return result as unknown as JsonObject;
      },
    }),

    tool({
      name: "generate_morning_report",
      description: "Generate markdown and HTML morning reports for the night crew run.",
      inputSchema: reportSchema,
      annotations: {
        title: "Generate Morning Report",
        readOnly: false,
        destructive: false,
        idempotent: true,
        risk: "low",
        approval: { mode: "never", reason: "Writes summary reports to runs/." },
        provenance: { kind: "local", source: "night-crew-reporter" },
      },
      async execute(input, context) {
        const metrics = input as unknown as RunSummary;
        reporter.generateReport(metrics);
        await context.learn({
          kind: "tool_success",
          content: `Generated morning report: ${metrics.prsOpened.length} PRs, ${metrics.failures.length} failures.`,
          confidence: 1.0,
          source: "generate_morning_report",
          tags: ["reporter", "morning-report"],
        });
        return { success: true } as unknown as JsonObject;
      },
    }),
  ];
}
