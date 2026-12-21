import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync, type SpawnSyncOptions } from "node:child_process";

export interface SafeExecResult {
  status: number | null;
  stdout: string;
  stderr: string;
  error?: Error;
}

function findExecutable(names: string[]): string {
  const isWin = process.platform === "win32";
  const extensions = isWin ? [".cmd", ".bat", ".exe", ".ps1", ""] : [""];

  // Common locations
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

  // Fallback to name if not found in specific dirs, but will fail check below
  return names[0];
}

const resolvedBinaries: Record<string, string> = {
  git: findExecutable(["git"]),
  npm: findExecutable(["npm", "npm.cmd"]),
  gh: findExecutable(["gh", "gh.exe"]),
  tirion: findExecutable(["tirion", "tirion.cmd"]),
};

export function getSafeBin(name: "git" | "npm" | "gh" | "tirion"): string {
  const bin = resolvedBinaries[name] || findExecutable([name]);
  if (!path.isAbsolute(bin) || !fs.existsSync(bin)) {
    // If not absolute or missing, try standard fallback locations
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

  for (const binKey of Object.keys(resolvedBinaries) as Array<keyof typeof resolvedBinaries>) {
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

  if (isWin && process.env.SystemRoot) {
    cleanEnv.SystemRoot = process.env.SystemRoot;
  }
  if (isWin && process.env.USERPROFILE) {
    cleanEnv.USERPROFILE = process.env.USERPROFILE;
  }
  if (isWin && process.env.LOCALAPPDATA) {
    cleanEnv.LOCALAPPDATA = process.env.LOCALAPPDATA;
  }

  return cleanEnv;
}

export function safeExec(
  binName: "git" | "npm" | "gh" | "tirion",
  args: string[],
  options: { cwd?: string; encoding?: BufferEncoding; stdio?: any; ignoreErrors?: boolean } = {}
): string {
  const bin = getSafeBin(binName);
  const isWin = process.platform === "win32";
  const useShell = isWin && (bin.endsWith(".cmd") || bin.endsWith(".bat") || bin.endsWith(".ps1"));

  const execOptions: any = {
    cwd: options.cwd || process.cwd(),
    env: buildSafeEnv(),
    encoding: options.encoding || "utf-8",
    stdio: options.stdio || "pipe",
    shell: useShell,
  };

  try {
    // Pass args as discrete array elements for execFileSync
    const res = execFileSync(bin, args, execOptions);
    return typeof res === "string" ? res : (res ? res.toString() : "");
  } catch (err: any) {
    if (options.ignoreErrors) {
      return "";
    }
    throw err;
  }
}

export function safeSpawn(
  binName: "git" | "npm" | "gh" | "tirion",
  args: string[],
  options: { cwd?: string; stdio?: any; encoding?: BufferEncoding } = {}
): SafeExecResult {
  const bin = getSafeBin(binName);
  const isWin = process.platform === "win32";
  const useShell = isWin && (bin.endsWith(".cmd") || bin.endsWith(".bat") || bin.endsWith(".ps1"));

  const spawnOptions: SpawnSyncOptions = {
    cwd: options.cwd || process.cwd(),
    env: buildSafeEnv(),
    stdio: options.stdio || "inherit",
    encoding: options.encoding || "utf-8",
    shell: useShell,
  };

  const res = spawnSync(bin, args, spawnOptions);
  return {
    status: res.status,
    stdout: typeof res.stdout === "string" ? res.stdout : (res.stdout ? res.stdout.toString() : ""),
    stderr: typeof res.stderr === "string" ? res.stderr : (res.stderr ? res.stderr.toString() : ""),
    error: res.error || undefined,
  };
}
