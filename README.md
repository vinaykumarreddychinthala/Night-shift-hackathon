# Omega Tech-Debt & Security Hotspot Night Crew

An autonomous overnight Node.js (TypeScript) agent crew powered by **Omega Core & SDK** that scans a target Git repository for SonarQube Cloud code smells and bugs, creates feature branches, invokes `tirion` to fix them cleanly, runs verification checks, and publishes GitHub Pull Requests automatically while persisting state for crash-safety.

---

## 🏗️ Architecture & Agent Crew

1. **ScannerAgent**: Queries the SonarQube Cloud REST API (`GET https://sonarcloud.io/api/issues/search`) filtering out already processed issues recorded in `state/processed-issues.json`.
2. **FixerAgent**: Ensures a clean working tree on `master`/`main`, creates a branch `nightshift/${issueKey}`, reads the affected file context around the reported line number, and invokes `tirion --prompt "..."` to perform a minimal, targeted fix.
3. **GatekeeperAgent**: Validates changes (running lint and tests), commits the changes, pushes the branch to origin, and opens a GitHub Pull Request using `gh pr create`. If verification fails, it safely resets and marks the issue attempted so the loop never stalls.
4. **MorningReporterAgent**: Compiles a comprehensive `runs/morning-report.md` and a clean single-page HTML report `runs/morning-report.html` summarizing scanned issues, opened PRs, failures, and crash-recovery restarts.

---

## ⚙️ Setup & Configuration

1. Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   SONAR_TOKEN=your_sonar_cloud_token
   SONAR_ORG=your_organization_key
   SONAR_PROJECT_KEY=your_project_key
   TARGET_REPO_PATH=.
   CYCLE_DELAY_MS=60000
   MAX_ISSUES_PER_RUN=10
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## ▶️ Running the Night Crew

- **Start overnight loop:**
  ```bash
  npm start
  ```
- **Typecheck code:**
  ```bash
  npm run typecheck
  ```

---

## 🔌 Crash-Safety & Pull-the-Plug Test

- **Crash-Safety**: Workflow checkpoint state is persisted after every single step to `state/checkpoint.json`. If interrupted or killed (e.g. power loss or SIGKILL), restarting `npm start` resumes seamlessly from the exact state without repeating completed issues.
- **Pull-the-Plug Test Instruction**:
  1. Start `npm start`.
  2. While an issue is being fixed or verified, terminate the process (`Ctrl+C` or kill the node process).
  3. Inspect `state/checkpoint.json` and `runs/night-shift.log`.
  4. Restart `npm start` and observe that it logs the restart count increment and picks up precisely where it left off.

