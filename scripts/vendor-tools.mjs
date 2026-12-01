// Copies the two host-agnostic tools from tools/NAME into vendor/NAME (D14), so this folder builds on its own in
// the public mirror and the tools keep one implementation. Edit the tools in tools/, never in vendor/.
//
//   node scripts/vendor-tools.mjs           write vendor/
//   node scripts/vendor-tools.mjs --check   exit 1 with "drift: FILE" when vendor/ differs
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const DOCS = fileURLToPath(new URL("..", import.meta.url));
export const NAMES = ["starlight-llms-recipe", "llms-eval"];
const PARTS = ["src", "bin", "examples", "README.md", "CHANGELOG.md", "package.json"];
const UPSTREAM = (name) => `https://github.com/KGProDesign/${name}`;

const header = (name) => `generated from tools/${name} by scripts/vendor-tools.mjs; do not edit`;

/** The vendored text of one file: a "generated" comment where the format allows one. */
export function stamp(name, rel, text) {
  const h = header(name);
  if (/\.(mjs|js)$/.test(rel)) {
    if (text.startsWith("#!")) {
      const nl = text.indexOf("\n") + 1;
      return `${text.slice(0, nl)}// ${h}\n${text.slice(nl)}`;
    }
    return `// ${h}\n${text}`;
  }
  if (rel.endsWith(".astro") && text.startsWith("---\n")) return `---\n// ${h}\n${text.slice(4)}`;
  return text; // package.json, README.md, CHANGELOG.md verbatim
}

function* files(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (e.isFile()) yield p;
  }
}

/** Map of vendor-relative path → expected text, built from tools/. */
export function expected(toolsDir = join(DOCS, "../../tools")) {
  if (!existsSync(toolsDir)) throw new Error(`no ${toolsDir}: run in the monorepo`);
  const out = new Map();
  for (const name of NAMES) {
    const root = join(toolsDir, name);
    if (!existsSync(root)) throw new Error(`no tools/${name}`);
    for (const part of PARTS) {
      const p = join(root, part);
      if (!existsSync(p)) continue;
      const list = statSync(p).isDirectory() ? [...files(p)] : [p];
      for (const f of list) {
        const rel = relative(root, f).split(sep).join("/");
        out.set(`${name}/${rel}`, stamp(name, rel, readFileSync(f, "utf8")));
      }
    }
  }
  out.set(
    "README.md",
    [
      "# vendor",
      "",
      "Copies of the two tools this site uses, written by `scripts/vendor-tools.mjs`. Do not edit them here: change",
      "the tool in its own repository and copy it again.",
      "",
      ...NAMES.map((n) => `- \`${n}/\`: ${UPSTREAM(n)}`),
      "",
    ].join("\n"),
  );
  return out;
}

export function check(vendorDir = join(DOCS, "vendor"), toolsDir) {
  const want = expected(toolsDir);
  const problems = [];
  for (const [rel, text] of want) {
    const f = join(vendorDir, rel);
    if (!existsSync(f) || readFileSync(f, "utf8") !== text) problems.push(rel);
  }
  if (existsSync(vendorDir)) {
    for (const f of files(vendorDir)) {
      const rel = relative(vendorDir, f).split(sep).join("/");
      if (!want.has(rel)) problems.push(rel);
    }
  }
  return problems;
}

export function write(vendorDir = join(DOCS, "vendor"), toolsDir) {
  const want = expected(toolsDir);
  rmSync(vendorDir, { recursive: true, force: true });
  for (const [rel, text] of want) {
    const f = join(vendorDir, rel);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, text);
  }
  return want.size;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    if (process.argv.includes("--check")) {
      const problems = check();
      for (const p of problems) process.stderr.write(`drift: vendor/${p}\n`);
      process.exitCode = problems.length ? 1 : 0;
    } else {
      process.stdout.write(`vendor-tools: ${write()} files\n`);
    }
  } catch (e) {
    process.stderr.write(`vendor-tools: ${e.message}\n`);
    process.exitCode = 1;
  }
}
