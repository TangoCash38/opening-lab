import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import { join } from "node:path";

const FILE_FOR_PREFIX = [
  ["/openings/", "src/data/packs.ts"],
  ["/openings", "src/lib/seo.ts"],
  ["/square-memory", "src/routes/square-memory.tsx"],
  ["/grandmaster-vision", "src/routes/grandmaster-vision.tsx"],
  ["/privacy", "src/routes/privacy.tsx"],
  ["/terms", "src/routes/terms.tsx"],
  ["/", "src/routes/__root.tsx"],
];

export function sourceFileForPath(path) {
  const hit = FILE_FOR_PREFIX.find(([prefix]) =>
    prefix === "/" ? path === "/" : path === prefix || path.startsWith(prefix),
  );
  return hit?.[1] ?? "src/data/packs.ts";
}

export function gitLastmod(repoRoot, file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {
    /* new file, or git unavailable in the build image */
  }
  try {
    return statSync(join(repoRoot, file)).mtime.toISOString().slice(0, 10);
  } catch {
    return "2026-01-01";
  }
}

export function lastmodForPath(repoRoot, path) {
  return gitLastmod(repoRoot, sourceFileForPath(path));
}
