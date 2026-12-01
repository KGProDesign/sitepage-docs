// Runs the monorepo's public leak check on dist/ (AC4.5, V4): no owner command, private package name or banned
// phrase in any built page, twin or llms*.txt. The checker lives outside this folder, so in the public mirror
// (DOCS_MIRROR=1) this step is skipped; everywhere else a missing checker is an error.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DOCS = fileURLToPath(new URL("..", import.meta.url));
const CHECK = join(DOCS, "../../scripts/public-check.mjs");

if (!existsSync(CHECK)) {
  if (process.env.DOCS_MIRROR === "1") {
    process.stdout.write("leak-check: skipped (DOCS_MIRROR=1)\n");
  } else {
    process.stderr.write("leak-check: run in the monorepo, or set DOCS_MIRROR=1\n");
    process.exitCode = 1;
  }
} else {
  const r = spawnSync(process.execPath, [CHECK, join(DOCS, "dist")], { stdio: "inherit" });
  process.exitCode = r.status ?? 1;
}
