import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface RunSummary {
  totalScanned: number;
  prsOpened: { issueKey: string; prUrl: string; title: string }[];
  failures: { issueKey: string; error: string }[];
  restarts: number;
  startTime: string;
  endTime: string;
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
    const mdPath = path.join(this.runsDir, "morning-report.md");
    const htmlPath = path.join(this.runsDir, "morning-report.html");

    // 1. Markdown Report
    const mdContent = `# 🌅 Omega Night Crew - Morning Report

**Run Window:** ${summary.startTime} to ${summary.endTime}  
**Total Issues Scanned:** ${summary.totalScanned}  
**PRs Opened:** ${summary.prsOpened.length}  
**Failures / Skipped:** ${summary.failures.length}  
**Crash-Recovery Restarts:** ${summary.restarts}  

---

## 🚀 Opened Pull Requests
${
  summary.prsOpened.length === 0
    ? "_No pull requests opened in this run._"
    : summary.prsOpened
        .map(
          (pr) => `- **[${pr.issueKey}](${pr.prUrl})**: ${pr.title}`
        )
        .join("\n")
}

---

## ⚠️ Failures & Skipped Issues
${
  summary.failures.length === 0
    ? "_No failures encountered._"
    : summary.failures
        .map((f) => `- **${f.issueKey}**: ${f.error}`)
        .join("\n")
}

---
_Generated automatically by Omega Agent Team (Omega Core & SDK)._
`;

    fs.writeFileSync(mdPath, mdContent, "utf-8");

    // 2. Single-Page Clean HTML Report
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Omega Night Crew - Morning Report</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 900px; margin: 40px auto; padding: 0 20px; background: #f4f6f9; }
    .card { background: #fff; border-radius: 8px; padding: 30px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); margin-bottom: 20px; }
    h1 { color: #1a365d; margin-top: 0; }
    h2 { color: #2b6cb0; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin: 20px 0; }
    .stat-box { background: #ebf8ff; border-left: 4px solid #3182ce; padding: 15px; border-radius: 4px; }
    .stat-box h3 { margin: 0 0 5px 0; font-size: 14px; color: #2b6cb0; text-transform: uppercase; }
    .stat-box p { margin: 0; font-size: 24px; font-weight: bold; color: #2d3748; }
    ul { padding-left: 20px; }
    li { margin-bottom: 8px; }
    a { color: #3182ce; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .footer { text-align: center; color: #718096; font-size: 13px; margin-top: 40px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>🌅 Omega Night Crew - Morning Report</h1>
    <p><strong>Run Window:</strong> ${summary.startTime} to ${summary.endTime}</p>
    
    <div class="stats">
      <div class="stat-box">
        <h3>Total Scanned</h3>
        <p>${summary.totalScanned}</p>
      </div>
      <div class="stat-box">
        <h3>PRs Opened</h3>
        <p>${summary.prsOpened.length}</p>
      </div>
      <div class="stat-box">
        <h3>Failures</h3>
        <p>${summary.failures.length}</p>
      </div>
      <div class="stat-box">
        <h3>Restarts</h3>
        <p>${summary.restarts}</p>
      </div>
    </div>

    <h2>🚀 Opened Pull Requests</h2>
    ${
      summary.prsOpened.length === 0
        ? "<p><em>No pull requests opened in this run.</em></p>"
        : "<ul>" +
          summary.prsOpened
            .map(
              (pr) => `<li><a href="${pr.prUrl}" target="_blank"><strong>${pr.issueKey}</strong></a>: ${pr.title}</li>`
            )
            .join("") +
          "</ul>"
    }

    <h2>⚠️ Failures & Skipped Issues</h2>
    ${
      summary.failures.length === 0
        ? "<p><em>No failures encountered.</em></p>"
        : "<ul>" +
          summary.failures
            .map((f) => `<li><strong>${f.issueKey}</strong>: ${f.error}</li>`)
            .join("") +
          "</ul>"
    }
  </div>
  <div class="footer">
    Generated automatically by Omega Agent Team (Omega Core & SDK).
  </div>
</body>
</html>
`;

    fs.writeFileSync(htmlPath, htmlContent, "utf-8");
    console.log(`[MorningReporterAgent] Reports generated at ${mdPath} and ${htmlPath}`);
  }
}
