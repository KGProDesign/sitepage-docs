// Generated reference pages (D7, U5, V3, AC4.4). The CLI package is the single source of these pages:
// - src/content/docs/reference/cli.md       from packages/kgp-site-cli/README.md
// - src/content/docs/reference/ai-rules.md  from packages/kgp-site-cli/AGENT-USAGE.md
// - the exit-code table in src/content/docs/troubleshooting.md, between the BEGIN/END GENERATED markers, from
//   AGENT-USAGE.md's "Exit codes" table
//
//   node scripts/gen-reference.mjs [--src DIR] [--docs DIR]           write
//   node scripts/gen-reference.mjs --check [--src DIR] [--docs DIR]   exit 1 with "drift: FILE" when anything differs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const DOCS = fileURLToPath(new URL("..", import.meta.url));
export const SRC = join(DOCS, "../../packages/kgp-site-cli");
const NPM = "https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli";
export const BEGIN = "<!-- BEGIN GENERATED exit-codes -->";
export const END = "<!-- END GENERATED exit-codes -->";

const NEXT = {
  "reference/cli": {
    human: "Keep this page open while your AI works, and check each command it runs against the list here.",
    command: "kgp-site --help",
  },
  "reference/ai-rules": {
    human: "Give your AI this page's address and ask it to follow these rules exactly.",
    command: "kgp-site whoami --json",
  },
};

const PAGES = {
  "reference/cli": {
    file: "README.md",
    title: "CLI reference",
    description: "Every kgp-site command, flag, permission and exit code, from the CLI's own README.",
  },
  "reference/ai-rules": {
    file: "AGENT-USAGE.md",
    title: "Rules for AI tools",
    description: "The rules an AI tool follows when it runs kgp-site: --json, draft first, no tokens, no probing.",
  },
};

/** Point the package's relative links at pages here, or at the published package files. */
function relink(md) {
  return md
    .replace(/\[AGENT-USAGE\.md\]\(AGENT-USAGE\.md\)/g, "[AI rules](/reference/ai-rules/)")
    .replace(/\]\((?!https?:|\/|#)([^)\s]+)\)/g, (m, path) => `](${NPM}/${path})`);
}

function page(slug, source) {
  const p = PAGES[slug];
  const n = NEXT[slug];
  const body = relink(source.replace(/^# .*\n+/, "")).trim();
  return [
    "---",
    `title: ${JSON.stringify(p.title)}`,
    `description: ${JSON.stringify(p.description)}`,
    "kind: reference",
    "---",
    "",
    `<!-- generated from packages/kgp-site-cli/${p.file} by scripts/gen-reference.mjs; do not edit -->`,
    "",
    body,
    "",
    "## Next step for your human",
    "",
    n.human,
    "",
    "## Next command",
    "",
    "```sh",
    n.command,
    "```",
    "",
  ].join("\n");
}

/** The "## Exit codes" table of AGENT-USAGE.md (header, separator and rows). */
export function exitTable(agentUsage) {
  const sec = agentUsage.split(/^## Exit codes\s*$/m)[1];
  if (!sec) throw new Error('AGENT-USAGE.md has no "## Exit codes" section');
  const lines = sec.split("\n").filter((l) => l.startsWith("|"));
  const end = lines.findIndex((l, i) => i > 0 && !l.startsWith("|"));
  return (end < 0 ? lines : lines.slice(0, end)).join("\n");
}

export function spliceExitCodes(troubleshooting, table) {
  const a = troubleshooting.indexOf(BEGIN);
  const b = troubleshooting.indexOf(END);
  if (a < 0 || b < a) throw new Error("troubleshooting.md has no BEGIN/END GENERATED exit-codes markers");
  return `${troubleshooting.slice(0, a + BEGIN.length)}\n\n${table}\n\n${troubleshooting.slice(b)}`;
}

/** Map of docs-relative path → expected text. */
export function render({ src = SRC, docs = DOCS } = {}) {
  if (!existsSync(join(src, "README.md"))) throw new Error(`no ${src}/README.md: run in the monorepo`);
  const readme = readFileSync(join(src, "README.md"), "utf8");
  const usage = readFileSync(join(src, "AGENT-USAGE.md"), "utf8");
  const out = new Map();
  out.set("src/content/docs/reference/cli.md", page("reference/cli", readme));
  out.set("src/content/docs/reference/ai-rules.md", page("reference/ai-rules", usage));
  const ts = join(docs, "src/content/docs/troubleshooting.md");
  out.set("src/content/docs/troubleshooting.md", spliceExitCodes(readFileSync(ts, "utf8"), exitTable(usage)));
  return out;
}

export function check(opts) {
  const docs = opts?.docs ?? DOCS;
  return [...render(opts)].filter(([rel, text]) => {
    const f = join(docs, rel);
    return !existsSync(f) || readFileSync(f, "utf8") !== text;
  }).map(([rel]) => rel);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const arg = (n) => {
    const i = process.argv.indexOf(n);
    return i > 0 ? process.argv[i + 1] : undefined;
  };
  const opts = { src: arg("--src") ?? SRC, docs: arg("--docs") ?? DOCS };
  try {
    if (process.argv.includes("--check")) {
      const drift = check(opts);
      for (const d of drift) process.stderr.write(`drift: ${d}\n`);
      process.exitCode = drift.length ? 1 : 0;
    } else {
      for (const [rel, text] of render(opts)) writeFileSync(join(opts.docs, rel), text);
      process.stdout.write("gen-reference: 3 files written\n");
    }
  } catch (e) {
    process.stderr.write(`gen-reference: ${e.message}\n`);
    process.exitCode = 1;
  }
}
