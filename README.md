# Omega Tech-Debt & Security Hotspot Night Crew

An autonomous overnight engineering crew powered by **Omega (`@future-agi/omega-core`, `@future-agi/omega-sdk`, `@future-agi/omega-memory`)** and **Tirion (by Sonar)** that scans a target Git repository for SonarQube Cloud vulnerabilities, bugs, and code smells, isolates fixes on feature branches, verifies them with linting and diff checks, opens GitHub Pull Requests, and compiles an executive Morning Report—built for **6+ consecutive hours** of crash-safe, unattended execution.

---

## Verified 6+ Hour Overnight Run Results

From [runs/morning-report.md](runs/morning-report.md) and [runs/night-shift.log](runs/night-shift.log) against target repository [`vinaykumarreddychinthala/juice-shop-repo`](https://github.com/vinaykumarreddychinthala/juice-shop-repo):

| Metric | Result |
| :--- | :--- |
| **Unattended Run Window** | `2026-12-23T07:43:56Z` → `2026-12-23T13:46:29Z` (**6h 2m 33s**) |
| **Issues Scanned** | **328** |
| **Verified PRs Opened** | **292** |
| **Safely Reverted / Skipped** | **36** (zero broken PRs pushed; `master` untouched) |
| **Verification Pass Rate** | **89.0%** |
| **Crash-Recovery Restarts** | **6** |

---

## System Architecture

`NightCrewOrchestrator` ([src/index.ts](src/index.ts)) registers four typed Omega Core tools (`tool(...)` + `jsonObjectSchema(...)` in [src/tools.ts](src/tools.ts)) into `ToolRegistry` and `OmegaRuntime`, logging `[OmegaMemory]` events and persisting state to `state/checkpoint.json` after every step.

```mermaid
flowchart TD
    Start["npm start (NightCrewOrchestrator)"] --> Init["Load .env + state/checkpoint.json\nInit OmegaRuntime, ToolRegistry & OmegaMemory"]
    Init --> Cap{"issuesProcessed < MAX_ISSUES_PER_RUN?"}

    Cap -- No --> Report["MorningReporterAgent\n(generate_morning_report)"]
    Cap -- Yes --> Scan["ScannerAgent (scan_sonar_issues)\nQuery SonarCloud API + filter processed-issues.json\nRank by Hybrid Priority Score"]

    Scan --> HasIssue{"Unprocessed issues found?"}
    HasIssue -- No --> Check6H{"Elapsed >= MIN_RUN_HOURS (6h)?"}
    Check6H -- No --> Wait6H["Sleep CYCLE_DELAY_MS & re-scan"] --> Scan
    Check6H -- Yes --> Report

    HasIssue -- Yes --> Fix["FixerAgent (apply_tirion_fix)\nCheckout nightshift/<key>\nTier 1: Tirion (Gemini) -> Tier 2: Ollama"]
    Fix --> FixOK{"Valid git diff?"}

    FixOK -- No --> Skip["Discard branch, reset master\nMark processed & sleep CYCLE_DELAY_MS"] --> Cap
    FixOK -- Yes --> Gate["GatekeeperAgent (verify_and_open_pr)\nRun lint -> Commit -> Push -> gh pr create"]

    Gate --> GateOK{"PR published?"}
    GateOK -- Yes --> SavePR["Record PR URL & priority in checkpoint.json"]
    GateOK -- No --> Discard["Reset master & record failure"]

    SavePR --> Next["Mark processed & sleep CYCLE_DELAY_MS"] --> Cap
    Discard --> Next

    Report --> Out["Write runs/morning-report.md\n& runs/morning-report.html"]
```

### The 4-Agent Closed Loop

1. **`ScannerAgent` ([src/scanner.ts](src/scanner.ts)) — `scan_sonar_issues`**
   - Queries `https://sonarcloud.io/api/issues/search` (`ps=100`, up to 20 pages) for open `VULNERABILITY`, `BUG`, and `CODE_SMELL` issues.
   - Filters out issue keys already recorded in `state/processed-issues.json`.
   - Ranks remaining issues using **Hybrid Priority Scoring**:
     - **Type weight:** `VULNERABILITY` (`+100`) > `BUG` (`+60`) > `CODE_SMELL` (`+20`)
     - **Severity weight:** `BLOCKER` (`+50`) > `CRITICAL` (`+40`) > `MAJOR` (`+25`) > `MINOR` (`+10`) > `INFO` (`+5`)
     - **Quick-win bonus:** `+15` when SonarQube `effort <= 15min`
     - **Optional AI Batch Re-Ranking:** When a non-`echo` `OMEGA_MODEL` and `OMEGA_MODEL_API_KEY` are configured, re-ranks the top 15 issues in a single batch call; falls back automatically to deterministic scoring when `OMEGA_MODEL=echo`.

2. **`FixerAgent` ([src/fixer.ts](src/fixer.ts)) — `apply_tirion_fix`**
   - Resets any dirty working-tree state on `master`/`main`, deletes any stale local branch, and checks out `nightshift/<issue-key>`.
   - **Tier 1 (Primary):** Invokes headless `tirion --access workspace --prompt-permission-mode auto-approve-ask --prompt "..."` with ±15 lines of context around the flagged line.
   - **Tier 2 (Local Fallback):** If Primary Tirion fails, exits with no changes, or hits cloud quota (`RESOURCE_EXHAUSTED` / `429`), automatically falls back to local **Ollama** (`qwen2.5-coder:7b` at `http://localhost:11434/v1/chat/completions`), guarded by a 500-line file limit and a >40% truncation guard.

3. **`GatekeeperAgent` ([src/gatekeeper.ts](src/gatekeeper.ts)) — `verify_and_open_pr`**
   - Verifies a non-empty git diff or ahead commit exists on `nightshift/<issue-key>`.
   - Runs `npm run lint` in the target repository.
   - Checks if a PR already exists for the branch; otherwise stages, commits (`fix(nightshift): resolve SonarQube <key> - <rule>`), pushes (`--force-with-lease` fallback on stale branches), and opens a GitHub PR via `gh pr create` with `stdio: "pipe"` + `gh pr view` fallback URL capture.
   - On any error, resets the working tree, switches back to `master`/`main`, and deletes the failed local branch.

4. **`MorningReporterAgent` ([src/reporter.ts](src/reporter.ts)) — `generate_morning_report`**
   - Enriches `state/checkpoint.json` with timestamp and file metadata parsed from `runs/night-shift.log`.
   - Outputs both [runs/morning-report.md](runs/morning-report.md) and a zero-dependency interactive dashboard [runs/morning-report.html](runs/morning-report.html) featuring a 5-KPI summary, Impact Breakdown by category/severity, searchable PR table, grouped failure summary, and safety audit footer.

---

## Crash-Safety & "Pull-the-Plug" Recovery

- **Step-level persistence:** `state/checkpoint.json` saves `restarts`, `prsOpened`, `failures`, `totalScanned`, and `startTime` after every transition.
- **Deduplication:** `state/processed-issues.json` records every completed or permanently skipped issue key immediately so restarting after `Ctrl+C` or `SIGKILL` never repeats issues or duplicates PRs.
- **Continuous 6-hour watch:** `MIN_RUN_HOURS=6` keeps `NightCrewOrchestrator` polling SonarQube Cloud every `CYCLE_DELAY_MS` even if the queue drains early.

---

## Project Structure

```text
my-night-shift/
├── src/
│   ├── index.ts             # NightCrewOrchestrator, OmegaRuntime, 6h loop & checkpointing
│   ├── tools.ts             # Omega Core tool(...) definitions & context.learn(...)
│   ├── scanner.ts           # SonarQube Cloud paginated search & Hybrid Priority Scoring
│   ├── fixer.ts             # Git branching + headless Tirion & local Ollama fallback
│   ├── gatekeeper.ts        # Diff/lint verification, git push & gh pr create
│   ├── reporter.ts          # Executive Markdown & HTML Morning Report generator
│   ├── generate-report.ts   # Standalone `npm run report` entrypoint
│   └── safe-exec.ts         # Validated absolute binary resolution & sanitized PATH
├── runs/
│   ├── night-shift.log      # Timestamped 6+ hour execution & OmegaMemory audit log
│   ├── morning-report.md    # Executive Markdown report
│   └── morning-report.html  # Offline interactive HTML Morning Report
├── state/
│   ├── checkpoint.json      # Crash-recovery state (PRs, failures, restarts)
│   └── processed-issues.json# Deduplicated issue key registry
├── omega.agent.json         # Omega agent specification
├── omega.workflow.json      # Omega workflow specification
├── .env.example             # Environment variable template (never commit .env)
└── package.json
```

---

## Prerequisites

- **Node.js** >= 20 and **npm**
- **Git** and **GitHub CLI (`gh`)** authenticated (`gh auth status`)
- **Tirion CLI (`tirion`)** installed and configured
- **Ollama** (optional, for local fallback, e.g. `ollama pull qwen2.5-coder:7b`)
- A **SonarQube Cloud** token (`SONAR_TOKEN`) with read access to your target project

---

## Setup & Configuration

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` from `.env.example`:**
   ```bash
   cp .env.example .env
   ```
   Fill in your values in `.env` (never commit `.env`):
   ```env
   OMEGA_MODEL=echo
   OMEGA_MODEL_BASE_URL=
   OMEGA_MODEL_API_KEY=

   SONAR_TOKEN=your_sonar_cloud_token
   SONAR_ORG=your_sonar_org
   SONAR_PROJECT_KEY=your_target_project_key
   TARGET_REPO_PATH="D:/path/to/target-repo"

   CYCLE_DELAY_MS=15000
   MAX_ISSUES_PER_RUN=500
   MIN_RUN_HOURS=6

   OLLAMA_BASE_URL=http://localhost:11434/v1
   OLLAMA_MODEL=qwen2.5-coder:7b
   ```

---

## Running & Verifying

| Command | Purpose |
| :--- | :--- |
| `npm start` | Run the overnight loop and write logs to `runs/night-shift.log` |
| `npm run report` | Regenerate `runs/morning-report.md` and `runs/morning-report.html` from `state/checkpoint.json` + `runs/night-shift.log` |
| `npm run typecheck` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm run validate` | Validate `omega.agent.json` with Omega CLI |
| `npm run workflow` | Execute `omega.workflow.json` via Omega CLI |

### Pull-the-Plug Crash-Recovery Test
1. Start `npm start` and watch `runs/night-shift.log`.
2. Press `Ctrl+C` mid-cycle while an issue is being processed.
3. Restart `npm start` and verify `Checkpoint loaded. Restarts count: ...` increments, the partial branch is cleaned up, and previously processed issues are skipped without duplicating PRs.

---

## Security & Quality Gate Compliance

- Subprocess binaries (`git`, `npm`, `gh`, `tirion`, `node`) are resolved to validated absolute paths with a sanitized `PATH` in [src/safe-exec.ts](src/safe-exec.ts).
- All HTML values in `MorningReporterAgent` are escaped via `escapeHtml(...)`.
- Linear-time string parsing is used across scanner, fixer, and reporter to avoid regex backtracking.
- `.env` is excluded via `.gitignore` so zero tokens or API keys are committed.
