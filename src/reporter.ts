import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface PrRecord {
  issueKey: string;
  prUrl: string;
  title: string;
  priorityScore?: number;
  priorityReason?: string;
}

export interface FailureRecord {
  issueKey: string;
  error: string;
}

export interface RunSummary {
  totalScanned: number;
  prsOpened: PrRecord[];
  failures: FailureRecord[];
  restarts: number;
  startTime: string;
  endTime: string;
  targetRepo?: string;
}

interface LogIssueMeta {
  rule?: string;
  category: string;
  severity: string;
  targetFile?: string;
  summary?: string;
}

interface LogEnrichment {
  firstTimestamp?: string;
  lastTimestamp?: string;
  issues: Map<string, LogIssueMeta>;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDurationParts(startIso: string, endIso: string): { formatted: string; isSixPlusHours: boolean } {
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs < startMs) {
    return { formatted: "0h 0m 0s", isSixPlusHours: false };
  }
  const totalSeconds = Math.floor((endMs - startMs) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    formatted: `${hours}h ${minutes}m ${seconds}s`,
    isSixPlusHours: totalSeconds >= 6 * 3600,
  };
}

function extractPrNumber(prUrl: string): string {
  const match = prUrl.match(/\/pull\/(\d+)/);
  return match ? `PR #${match[1]}` : "PR";
}

function mapCategory(rawTypeOrReason: string): string {
  if (/VULNERABILITY|secrets:|githubactions:|docker:|terraform:/i.test(rawTypeOrReason)) {
    return "Security / Vulnerability";
  }
  if (/BUG/i.test(rawTypeOrReason)) {
    return "Reliability / Bug";
  }
  if (/CODE_SMELL|typescript:|javascript:|Web:|yaml:|json:/i.test(rawTypeOrReason)) {
    return "Maintainability / Code Smell";
  }
  return "Other / General";
}

function extractSeverity(rawReason?: string): string {
  if (!rawReason) {
    return "STANDARD";
  }
  const match = rawReason.match(/\b(BLOCKER|CRITICAL|MAJOR|MINOR|INFO)\b/i);
  return match ? match[1].toUpperCase() : "STANDARD";
}

function toSingleLineSummary(raw?: string, rule?: string): string {
  if (raw && raw.trim()) {
    const cleaned = raw.replace(/\s+/g, " ").trim();
    return cleaned.length > 120 ? `${cleaned.slice(0, 117)}...` : cleaned;
  }
  if (rule) {
    return `Resolved SonarQube rule ${rule} with minimal surgical patch.`;
  }
  return "Resolved SonarQube issue on isolated feature branch.";
}

function parseTargetRepoFromEnvOrUrl(prs: PrRecord[]): string {
  if (prs.length > 0) {
    const match = prs[0].prUrl.match(/github\.com\/([^/]+\/[^/]+)\/pull\//i);
    if (match && match[1]) {
      return match[1];
    }
  }
  return process.env.TARGET_REPO_PATH || "vinaykumarreddychinthala/juice-shop-repo";
}

function parseSelectedIssueLine(line: string): { key: string; rule: string; message: string } | undefined {
  const marker = "[ScannerAgent] Selected issue ";
  const start = line.indexOf(marker);
  if (start === -1) {
    return undefined;
  }
  const rest = line.slice(start + marker.length);
  const openParen = rest.indexOf(" (");
  const closeParen = openParen === -1 ? -1 : rest.indexOf(")", openParen + 2);
  const colonIdx = closeParen === -1 ? -1 : rest.indexOf(": ", closeParen + 1);
  if (openParen === -1 || closeParen === -1 || colonIdx === -1) {
    return undefined;
  }
  const key = rest.slice(0, openParen).trim();
  const rule = rest.slice(openParen + 2, closeParen).trim();
  const message = rest.slice(colonIdx + 2).trim();
  return key && rule ? { key, rule, message } : undefined;
}

function parseToolFileLine(line: string): string | undefined {
  if (!line.startsWith("tool:")) {
    return undefined;
  }
  if (!line.includes("apply_patch,") && !line.includes("read_slice,")) {
    return undefined;
  }
  const commaIdx = line.indexOf(",");
  if (commaIdx === -1) {
    return undefined;
  }
  const target = line.slice(commaIdx + 1).trim();
  return target || undefined;
}

function extractRuleFromTitle(title: string): string {
  const dashIdx = title.lastIndexOf(" - ");
  if (dashIdx === -1) {
    return "";
  }
  return title.slice(dashIdx + 3).trim();
}

function parseLogFile(logPath: string): LogEnrichment {
  const issues = new Map<string, LogIssueMeta>();
  if (!fs.existsSync(logPath)) {
    return { issues };
  }

  const raw = fs.readFileSync(logPath, "utf-8").replace(/\0/g, "");
  const lines = raw.split(/\r?\n/);
  let firstTimestamp: string | undefined;
  let lastTimestamp: string | undefined;
  let activeIssueKey: string | undefined;

  for (const line of lines) {
    const tsMatch = line.match(/^\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\]/);
    if (tsMatch) {
      const iso = tsMatch[1].replace(" ", "T") + "Z";
      if (!firstTimestamp) {
        firstTimestamp = iso;
      }
      lastTimestamp = iso;
    }

    const selected = parseSelectedIssueLine(line);
    if (selected) {
      activeIssueKey = selected.key;
      issues.set(selected.key, {
        rule: selected.rule,
        category: mapCategory(selected.rule),
        severity: "STANDARD",
        summary: toSingleLineSummary(selected.message, selected.rule),
      });
      continue;
    }

    if (activeIssueKey) {
      const targetFile = parseToolFileLine(line);
      if (targetFile) {
        const meta = issues.get(activeIssueKey);
        if (meta && !meta.targetFile) {
          meta.targetFile = targetFile;
        }
      }
    }
  }

  return { firstTimestamp, lastTimestamp, issues };
}

function buildImpactBreakdown(
  prs: PrRecord[],
  logIssues: Map<string, LogIssueMeta>
): { category: string; severity: string; count: number }[] {
  const buckets = new Map<string, { category: string; severity: string; count: number }>();
  for (const pr of prs) {
    const logMeta = logIssues.get(pr.issueKey);
    const rule = logMeta?.rule || extractRuleFromTitle(pr.title);
    const category = mapCategory(pr.priorityReason || rule);
    const severity = extractSeverity(pr.priorityReason);
    const bucketKey = `${category}::${severity}`;
    const existing = buckets.get(bucketKey);
    if (existing) {
      existing.count += 1;
    } else {
      buckets.set(bucketKey, { category, severity, count: 1 });
    }
  }
  return Array.from(buckets.values()).sort((a, b) => b.count - a.count);
}

function groupFailures(failures: FailureRecord[]): { reason: string; count: number; sampleKeys: string[] }[] {
  const grouped = new Map<string, { reason: string; count: number; sampleKeys: string[] }>();
  for (const f of failures) {
    const reason = toSingleLineSummary(f.error || "Unknown verification error");
    const existing = grouped.get(reason);
    if (existing) {
      existing.count += 1;
      if (existing.sampleKeys.length < 3) {
        existing.sampleKeys.push(f.issueKey);
      }
    } else {
      grouped.set(reason, { reason, count: 1, sampleKeys: [f.issueKey] });
    }
  }
  return Array.from(grouped.values()).sort((a, b) => b.count - a.count);
}

export class MorningReporterAgent {
  private runsDir: string;

  constructor() {
    this.runsDir = path.join(__dirname, "../runs");
    if (!fs.existsSync(this.runsDir)) {
      fs.mkdirSync(this.runsDir, { recursive: true });
    }
  }

  public generateReport(summary: RunSummary): void {
    const logPath = path.join(this.runsDir, "night-shift.log");
    const enrichment = parseLogFile(logPath);

    const startTime = enrichment.firstTimestamp || summary.startTime;
    const endTime = enrichment.lastTimestamp || summary.endTime;
    const duration = formatDurationParts(startTime, endTime);
    const targetRepo = summary.targetRepo || parseTargetRepoFromEnvOrUrl(summary.prsOpened);

    const prsCount = summary.prsOpened.length;
    const failuresCount = summary.failures.length;
    const totalAttempted = prsCount + failuresCount;
    const passRate = totalAttempted > 0 ? ((prsCount / totalAttempted) * 100).toFixed(1) : "0.0";
    const impactRows = buildImpactBreakdown(summary.prsOpened, enrichment.issues);

    const mdContent = this.buildMarkdownReport({
      summary,
      startTime,
      endTime,
      durationFormatted: duration.formatted,
      isSixPlusHours: duration.isSixPlusHours,
      targetRepo,
      passRate,
      impactRows,
      logIssues: enrichment.issues,
    });

    const htmlContent = this.buildHtmlReport({
      summary,
      startTime,
      endTime,
      durationFormatted: duration.formatted,
      isSixPlusHours: duration.isSixPlusHours,
      targetRepo,
      passRate,
      impactRows,
      logIssues: enrichment.issues,
    });

    const mdPath = path.join(this.runsDir, "morning-report.md");
    const htmlPath = path.join(this.runsDir, "morning-report.html");
    fs.writeFileSync(mdPath, mdContent, "utf-8");
    fs.writeFileSync(htmlPath, htmlContent, "utf-8");
    console.log(`[MorningReporterAgent] Reports generated at ${mdPath} and ${htmlPath}`);
  }

  private buildMarkdownReport(ctx: {
    summary: RunSummary;
    startTime: string;
    endTime: string;
    durationFormatted: string;
    isSixPlusHours: boolean;
    targetRepo: string;
    passRate: string;
    impactRows: { category: string; severity: string; count: number }[];
    logIssues: Map<string, LogIssueMeta>;
  }): string {
    const { summary, startTime, endTime, durationFormatted, isSixPlusHours, targetRepo, passRate, impactRows, logIssues } = ctx;
    const durationLabel = isSixPlusHours ? `${durationFormatted} (6+ Hours Unattended)` : durationFormatted;

    const impactTable =
      impactRows.length === 0
        ? "_No resolved issues to categorize._"
        : [
            "| Category | Severity | Resolved PRs |",
            "| :--- | :--- | ---: |",
            ...impactRows.map((r) => `| ${r.category} | ${r.severity} | ${r.count} |`),
          ].join("\n");

    const prTable =
      summary.prsOpened.length === 0
        ? "_No pull requests opened in this run._"
        : [
            "| # | Pull Request | SonarQube Issue & Rule | Target File | What Changed |",
            "| ---: | :--- | :--- | :--- | :--- |",
            ...summary.prsOpened.map((pr, idx) => {
              const meta = logIssues.get(pr.issueKey);
              const rule = meta?.rule || extractRuleFromTitle(pr.title) || "SonarQube";
              const file = meta?.targetFile || "—";
              const whatChanged = toSingleLineSummary(meta?.summary || pr.priorityReason, rule);
              return `| ${idx + 1} | [${extractPrNumber(pr.prUrl)}](${pr.prUrl}) | \`${pr.issueKey}\` (\`${rule}\`) | \`${file}\` | ${whatChanged} |`;
            }),
          ].join("\n");

    const failureSection = this.buildMarkdownFailureSection(summary.failures);

    return `# Night Crew Morning Report

**Status:** COMPLETED  
**Target Repository:** \`${targetRepo}\`  
**Start Time:** ${startTime}  
**End Time:** ${endTime}  
**Total Unattended Duration:** ${durationLabel}  

> **TL;DR:** Out of **${summary.totalScanned}** scanned SonarQube issues, the Night Crew autonomously opened **${summary.prsOpened.length}** verified Pull Requests and safely reverted **${summary.failures.length}** unverified or skipped items with zero manual intervention. Every change was isolated on its own branch and verified before publishing.

---

## At-a-Glance KPI Summary

| Metric | Value |
| :--- | ---: |
| Issues Scanned | ${summary.totalScanned} |
| Verified PRs Opened | ${summary.prsOpened.length} |
| Safely Reverted / Skipped | ${summary.failures.length} |
| Verification Pass Rate | ${passRate}% |
| Crash-Recovery Checkpoints / Restarts | ${summary.restarts} |

---

## Impact Breakdown (By Type & Severity)

${impactTable}

---

## Pull Requests Ready for Review

${prTable}

---

## Needs Human Attention

${failureSection}

---

## Agent Architecture & Safety Audit

- **Omega Crash-Safe Checkpointing:** Every state transition is persisted to \`state/checkpoint.json\` and deduplicated via \`state/processed-issues.json\`.
- **Tirion Autonomous Headless Patching:** Code edits are generated headlessly via \`tirion --prompt\` on isolated \`nightshift/*\` branches.
- **Gatekeeper Lint & Diff Verification:** Every branch passes diff verification and \`npm run lint\` before committing or opening a GitHub PR.
- **Full Audit Log:** Complete timestamped execution trace recorded in [runs/night-shift.log](night-shift.log).
`;
  }

  private buildMarkdownFailureSection(failures: FailureRecord[]): string {
    if (failures.length === 0) {
      return "_All attempted issues passed verification._";
    }
    const rows = failures.map(
      (f) => `| \`${f.issueKey}\` | ${toSingleLineSummary(f.error)} | Branch discarded; base branch untouched |`
    );
    const table = [
      "| Issue Key | Reason (1-Line Summary) | Safety Action Taken |",
      "| :--- | :--- | :--- |",
      ...rows,
    ].join("\n");

    if (failures.length > 15) {
      const grouped = groupFailures(failures)
        .map((g) => `- **${g.count}x** — ${g.reason}`)
        .join("\n");
      return `${grouped}\n\n<details>\n<summary>View all ${failures.length} skipped/reverted issues</summary>\n\n${table}\n\n</details>`;
    }
    return table;
  }

  private buildHtmlReport(ctx: {
    summary: RunSummary;
    startTime: string;
    endTime: string;
    durationFormatted: string;
    isSixPlusHours: boolean;
    targetRepo: string;
    passRate: string;
    impactRows: { category: string; severity: string; count: number }[];
    logIssues: Map<string, LogIssueMeta>;
  }): string {
    const { summary, startTime, endTime, durationFormatted, isSixPlusHours, targetRepo, passRate, impactRows, logIssues } = ctx;

    const impactHtml =
      impactRows.length === 0
        ? `<p class="empty">No resolved issues to categorize.</p>`
        : `<table>
            <thead><tr><th>Category</th><th>Severity</th><th class="num">Resolved PRs</th></tr></thead>
            <tbody>${impactRows
              .map(
                (r) =>
                  `<tr><td>${escapeHtml(r.category)}</td><td><span class="pill pill-info">${escapeHtml(r.severity)}</span></td><td class="num"><strong>${r.count}</strong></td></tr>`
              )
              .join("\n")}</tbody>
          </table>`;

    const prHtml =
      summary.prsOpened.length === 0
        ? `<p class="empty">No pull requests opened in this run.</p>`
        : `<div class="table-toolbar">
            <input id="prSearch" type="search" placeholder="Filter PRs by #number, rule, or filename..." aria-label="Filter pull requests" />
          </div>
          <div class="table-wrap">
            <table id="prTable">
              <thead>
                <tr><th>#</th><th>Pull Request</th><th>SonarQube Issue &amp; Rule</th><th>Target File</th><th>What Changed</th></tr>
              </thead>
              <tbody>
                ${summary.prsOpened
                  .map((pr, idx) => {
                    const meta = logIssues.get(pr.issueKey);
                    const rule = meta?.rule || extractRuleFromTitle(pr.title) || "SonarQube";
                    const file = meta?.targetFile || "—";
                    const summaryText = toSingleLineSummary(meta?.summary || pr.priorityReason, rule);
                    return `<tr>
                      <td>${idx + 1}</td>
                      <td><a class="pill pill-green" href="${escapeHtml(pr.prUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(extractPrNumber(pr.prUrl))}</a></td>
                      <td><code>${escapeHtml(pr.issueKey)}</code><br><span class="sub">${escapeHtml(rule)}</span></td>
                      <td><code>${escapeHtml(file)}</code></td>
                      <td>${escapeHtml(summaryText)}</td>
                    </tr>`;
                  })
                  .join("\n")}
              </tbody>
            </table>
          </div>`;

    const failureHtml = this.buildHtmlFailureSection(summary.failures);
    const sixHourBadge = isSixPlusHours ? `<span class="pill pill-info">6+ Hours Unattended</span>` : "";

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Night Crew Morning Report</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 28px 20px; background: #f8fafc; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.5; }
    .container { max-width: 1120px; margin: 0 auto; }
    .card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 20px; }
    .header-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
    h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
    h2 { margin: 0 0 14px 0; font-size: 18px; color: #0f172a; }
    .meta { font-size: 14px; color: #475569; margin-bottom: 12px; }
    .tldr { margin: 0; padding: 12px 16px; background: #f8fafc; border-left: 4px solid #2563eb; border-radius: 6px; font-size: 14px; color: #1e293b; }
    .badges { display: flex; flex-wrap: wrap; gap: 8px; }
    .pill { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; text-decoration: none; }
    .pill-green { background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0; }
    .pill-amber { background: #fef3c7; color: #d97706; border: 1px solid #fde68a; }
    .pill-info { background: #dbeafe; color: #2563eb; border: 1px solid #bfdbfe; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 14px; margin-bottom: 20px; }
    .kpi { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px 18px; }
    .kpi-label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 6px; }
    .kpi-value { font-size: 28px; font-weight: 700; color: #0f172a; }
    .kpi-green .kpi-value { color: #16a34a; }
    .kpi-amber .kpi-value { color: #d97706; }
    .table-toolbar { margin-bottom: 12px; }
    .table-toolbar input { width: 100%; max-width: 380px; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
    .table-wrap { max-height: 520px; overflow: auto; border: 1px solid #e2e8f0; border-radius: 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    thead th { position: sticky; top: 0; background: #f8fafc; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; z-index: 1; }
    .num { text-align: right; }
    code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 12px; color: #0f172a; }
    .sub { font-size: 12px; color: #64748b; }
    .empty { color: #64748b; font-style: italic; margin: 0; }
    details summary { cursor: pointer; color: #2563eb; font-weight: 600; font-size: 14px; margin: 10px 0; }
    ul.audit { margin: 0; padding-left: 20px; color: #334155; font-size: 14px; }
    ul.audit li { margin-bottom: 6px; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="header-top">
        <h1>Night Crew Morning Report</h1>
        <div class="badges">
          ${sixHourBadge}
          <span class="pill pill-green">COMPLETED</span>
        </div>
      </div>
      <div class="meta">
        <strong>Target Repository:</strong> <code>${escapeHtml(targetRepo)}</code> &middot;
        <strong>Start:</strong> ${escapeHtml(startTime)} &middot;
        <strong>End:</strong> ${escapeHtml(endTime)} &middot;
        <strong>Duration:</strong> ${escapeHtml(durationFormatted)}
      </div>
      <p class="tldr">
        Out of <strong>${summary.totalScanned}</strong> scanned SonarQube issues, the Night Crew autonomously opened
        <strong>${summary.prsOpened.length}</strong> verified Pull Requests and safely reverted
        <strong>${summary.failures.length}</strong> unverified or skipped items with zero manual intervention.
      </p>
    </div>

    <div class="kpi-grid">
      <div class="kpi"><div class="kpi-label">Issues Scanned</div><div class="kpi-value">${summary.totalScanned}</div></div>
      <div class="kpi kpi-green"><div class="kpi-label">Verified PRs Opened</div><div class="kpi-value">${summary.prsOpened.length}</div></div>
      <div class="kpi kpi-amber"><div class="kpi-label">Safely Reverted / Skipped</div><div class="kpi-value">${summary.failures.length}</div></div>
      <div class="kpi"><div class="kpi-label">Verification Pass Rate</div><div class="kpi-value">${passRate}%</div></div>
      <div class="kpi"><div class="kpi-label">Crash-Recovery Restarts</div><div class="kpi-value">${summary.restarts}</div></div>
    </div>

    <div class="card">
      <h2>Impact Breakdown (By Type &amp; Severity)</h2>
      ${impactHtml}
    </div>

    <div class="card">
      <h2>Pull Requests Ready for Review (${summary.prsOpened.length})</h2>
      ${prHtml}
    </div>

    <div class="card">
      <h2>Needs Human Attention (${summary.failures.length})</h2>
      ${failureHtml}
    </div>

    <div class="card">
      <h2>Agent Architecture &amp; Safety Audit</h2>
      <ul class="audit">
        <li><strong>Omega Crash-Safe Checkpointing:</strong> State persisted after every step to <code>state/checkpoint.json</code> and deduplicated in <code>state/processed-issues.json</code>.</li>
        <li><strong>Tirion Autonomous Headless Patching:</strong> Minimal code edits generated via <code>tirion --prompt</code> on isolated <code>nightshift/*</code> branches.</li>
        <li><strong>Gatekeeper Lint &amp; Diff Verification:</strong> Every branch passes diff verification and <code>npm run lint</code> before opening a PR.</li>
        <li><strong>Full Audit Log:</strong> Complete timestamped trace available in <a href="night-shift.log">runs/night-shift.log</a>.</li>
      </ul>
    </div>
  </div>

  <script>
    (function () {
      var input = document.getElementById("prSearch");
      var table = document.getElementById("prTable");
      if (!input || !table) return;
      input.addEventListener("input", function () {
        var q = input.value.toLowerCase();
        var rows = table.querySelectorAll("tbody tr");
        for (var i = 0; i < rows.length; i++) {
          var text = rows[i].textContent.toLowerCase();
          rows[i].style.display = text.indexOf(q) !== -1 ? "" : "none";
        }
      });
    })();
  </script>
</body>
</html>
`;
  }

  private buildHtmlFailureSection(failures: FailureRecord[]): string {
    if (failures.length === 0) {
      return `<p class="empty">All attempted issues passed verification.</p>`;
    }

    const tableHtml = `<div class="table-wrap">
      <table>
        <thead><tr><th>Issue Key</th><th>Reason (1-Line Summary)</th><th>Safety Action Taken</th></tr></thead>
        <tbody>${failures
          .map(
            (f) =>
              `<tr><td><code>${escapeHtml(f.issueKey)}</code></td><td>${escapeHtml(toSingleLineSummary(f.error))}</td><td><span class="pill pill-amber">Branch discarded; base branch untouched</span></td></tr>`
          )
          .join("\n")}</tbody>
      </table>
    </div>`;

    if (failures.length > 15) {
      const groupedHtml = groupFailures(failures)
        .map((g) => `<span class="pill pill-amber">${g.count}x ${escapeHtml(g.reason)}</span>`)
        .join(" ");
      return `<div class="badges" style="margin-bottom:10px;">${groupedHtml}</div>
        <details><summary>Show all ${failures.length} skipped/reverted issues</summary>${tableHtml}</details>`;
    }

    return tableHtml;
  }
}
