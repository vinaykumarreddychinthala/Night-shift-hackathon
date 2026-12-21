import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync, type SpawnSyncOptions } from "node:child_process";

export interface SafeExecResult {
  status: number | null;
  stdout: string;
  stderr: string;
  error?: Error;
}

export type AllowedBinary = "git" | "npm" | "gh" | "tirion" | "node";

function findExecutable(names: string[]): string {
  const isWin = process.platform === "win32";
  const extensions = isWin ? [".cmd", ".bat", ".exe", ".ps1", ""] : [""];

  const extraDirs: string[] = [];
  if (isWin) {
    const programFiles = process.env.ProgramFiles || "C:\\Program Files";
    const programFilesX86 = process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)";
    const localAppData = process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || "", "AppData", "Local");
    const appData = process.env.APPDATA || path.join(process.env.USERPROFILE || "", "AppData", "Roaming");

    extraDirs.push(
      path.join(programFiles, "Git", "cmd"),
      path.join(programFiles, "Git", "bin"),
      path.join(programFiles, "GitHub CLI"),
      path.join(localAppData, "Programs", "GitHub CLI"),
      path.join(appData, "npm"),
      path.join(programFiles, "nodejs"),
      path.join(programFilesX86, "nodejs")
    );
  } else {
    extraDirs.push("/usr/local/bin", "/usr/bin", "/bin", "/usr/sbin", "/sbin");
  }

  const pathEnv = process.env.PATH || "";
  const pathDirs = pathEnv.split(path.delimiter).filter(Boolean);
  const searchDirs = [...extraDirs, ...pathDirs];

  for (const name of names) {
    for (const dir of searchDirs) {
      for (const ext of extensions) {
        const candidate = path.join(dir, name + ext);
        if (fs.existsSync(candidate)) {
          const stats = fs.statSync(candidate);
          if (stats.isFile()) {
            return path.resolve(candidate);
          }
        }
      }
    }
  }

  return names[0];
}

const resolvedBinaries: Record<AllowedBinary, string> = {
  git: findExecutable(["git"]),
  npm: findExecutable(["npm", "npm.cmd"]),
  gh: findExecutable(["gh", "gh.exe"]),
  tirion: findExecutable(["tirion", "tirion.cmd"]),
  node: findExecutable(["node", "node.exe"]),
};

export function getSafeBin(name: AllowedBinary): string {
  const bin = resolvedBinaries[name] || findExecutable([name]);
  if (!path.isAbsolute(bin) || !fs.existsSync(bin)) {
    const found = findExecutable([name]);
    if (path.isAbsolute(found) && fs.existsSync(found)) {
      resolvedBinaries[name] = found;
      return found;
    }
    throw new Error(`[SafeExec] Required binary '${name}' could not be resolved to a valid absolute path.`);
  }
  return bin;
}

function buildSafeEnv(): NodeJS.ProcessEnv {
  const isWin = process.platform === "win32";
  const parentDirs = new Set<string>();

  for (const binKey of Object.keys(resolvedBinaries) as AllowedBinary[]) {
    try {
      const p = getSafeBin(binKey);
      parentDirs.add(path.dirname(p));
    } catch {}
  }

  if (isWin) {
    const systemRoot = process.env.SystemRoot || "C:\\Windows";
    parentDirs.add(path.join(systemRoot, "System32"));
    parentDirs.add(systemRoot);
  } else {
    parentDirs.add("/usr/bin");
    parentDirs.add("/bin");
    parentDirs.add("/usr/local/bin");
  }

  const newPath = Array.from(parentDirs).join(path.delimiter);
  const cleanEnv: NodeJS.ProcessEnv = {
    ...process.env,
    PATH: newPath,
  };

  const preservedKeys = [
    "GH_TOKEN",
    "GITHUB_TOKEN",
    "USERPROFILE",
    "HOME",
    "APPDATA",
    "LOCALAPPDATA",
    "SystemRoot",
    "TEMP",
    "TMP",
    "SONAR_TOKEN",
    "SONAR_ORG",
    "SONAR_PROJECT_KEY",
    "TARGET_REPO_PATH",
  ];

  for (const key of preservedKeys) {
    if (process.env[key] !== undefined) {
      cleanEnv[key] = process.env[key];
    }
  }

  return cleanEnv;
}

function prepareExecutionCommand(
  binName: AllowedBinary,
  args: string[]
): { executable: string; finalArgs: string[]; useShell: boolean } {
  const bin = getSafeBin(binName);
  const isWin = process.platform === "win32";
  const ext = path.extname(bin).toLowerCase();
  const isCmdOrBat = isWin && (ext === ".cmd" || ext === ".bat");

  if (isCmdOrBat) {
    const comSpec = process.env.ComSpec || "C:\\Windows\\System32\\cmd.exe";
    return {
      executable: comSpec,
      finalArgs: ["/d", "/s", "/c", bin, ...args],
      useShell: false,
    };
  }

  return {
    executable: bin,
    finalArgs: args,
    useShell: false,
  };
}

export function safeExec(
  binName: AllowedBinary,
  args: string[],
  options: { cwd?: string; encoding?: BufferEncoding; stdio?: any; ignoreErrors?: boolean } = {}
): string {
  const { executable, finalArgs, useShell } = prepareExecutionCommand(binName, args);

  const execOptions: any = {
    cwd: options.cwd || process.cwd(),
    env: buildSafeEnv(),
    encoding: options.encoding || "utf-8",
    stdio: options.stdio || "pipe",
    shell: useShell,
    windowsVerbatimArguments: false,
  };

  try {
    const res = execFileSync(executable, finalArgs, execOptions);
    return typeof res === "string" ? res : (res ? res.toString() : "");
  } catch (err: any) {
    if (options.ignoreErrors) {
      return "";
    }
    throw err;
  }
}

export function safeSpawn(
  binName: AllowedBinary,
  args: string[],
  options: { cwd?: string; stdio?: any; encoding?: BufferEncoding } = {}
): SafeExecResult {
  const { executable, finalArgs, useShell } = prepareExecutionCommand(binName, args);

  const spawnOptions: SpawnSyncOptions = {
    cwd: options.cwd || process.cwd(),
    env: buildSafeEnv(),
    stdio: options.stdio || "inherit",
    encoding: options.encoding || "utf-8",
    shell: useShell,
    windowsVerbatimArguments: false,
  };

  const res = spawnSync(executable, finalArgs, spawnOptions);
  return {
    status: res.status,
    stdout: typeof res.stdout === "string" ? res.stdout : (res.stdout ? res.stdout.toString() : ""),
    stderr: typeof res.stderr === "string" ? res.stderr : (res.stderr ? res.stderr.toString() : ""),
    error: res.error || undefined,
  };
}
