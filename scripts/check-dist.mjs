// Checks on the build output (AC4.3, AC4.5, D8): static-only paths; every HTML page has its twin, an alternate
// link to a file that exists, and the next-steps section; no noindex anywhere; every same-origin link in llms.txt
// resolves to a file; kgp.toml sets no robots header.
//
//   node scripts/check-dist.mjs [--dist DIR]      exit 1 listing problems
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "../src/site.mjs";
import { problems as staticProblems } from "./static-rules.mjs";

export const DOCS = fileURLToPath(new URL("..", import.meta.url));

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name === "index.html") yield p;
  }
}

export function checkDist(dist = join(DOCS, "dist"), { origin = SITE, kgpToml = join(DOCS, "kgp.toml") } = {}) {
  const problems = [];
  if (!existsSync(join(dist, "index.html"))) return [`${dist}: no index.html (build first)`];
  problems.push(...staticProblems(dist));
  for (const file of htmlFiles(dist)) {
    const rel = relative(dist, file).split(sep).join("/");
    if (rel.startsWith("pagefind/")) continue;
    const slug = rel === "index.html" ? "index" : rel.replace(/\/index\.html$/, "");
    const html = readFileSync(file, "utf8");
    const twin = `${slug}.md`;
    if (!existsSync(join(dist, twin))) problems.push(`${rel}: no twin ${twin}`);
    const alt = html.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/);
    if (!alt) problems.push(`${rel}: no alternate markdown link`);
    else if (!existsSync(join(dist, alt[1]))) problems.push(`${rel}: alternate link ${alt[1]} does not exist`);
    if (!html.includes('class="next-steps"')) problems.push(`${rel}: no next-steps section`);
    if (/<meta[^>]+noindex/i.test(html)) problems.push(`${rel}: noindex`);
  }
  if (existsSync(join(dist, "404.html")) && /<meta[^>]+noindex/i.test(readFileSync(join(dist, "404.html"), "utf8"))) {
    problems.push("404.html: noindex");
  }
  const llms = join(dist, "llms.txt");
  if (!existsSync(llms)) problems.push("llms.txt: missing");
  else {
    const esc = origin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    for (const m of readFileSync(llms, "utf8").matchAll(new RegExp(`\\(${esc}(/[^)\\s]*)\\)`, "g"))) {
      const path = m[1].endsWith("/") ? `${m[1]}index.html` : m[1];
      if (!existsSync(join(dist, path))) problems.push(`llms.txt: ${m[1]} does not exist`);
    }
  }
  if (existsSync(kgpToml) && /X-Robots-Tag/i.test(readFileSync(kgpToml, "utf8"))) {
    problems.push("kgp.toml: sets X-Robots-Tag");
  }
  return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const i = process.argv.indexOf("--dist");
  const problems = checkDist(i > 0 ? process.argv[i + 1] : undefined);
  for (const p of problems) process.stderr.write(`check-dist: ${p}\n`);
  if (!problems.length) process.stdout.write("check-dist: ok\n");
  process.exitCode = problems.length ? 1 : 0;
}
