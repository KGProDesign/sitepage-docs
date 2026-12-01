// Orders the two routes on Start here by the selfServe flag (D17). One function, orderRoutes, serves the HTML (this
// remark plugin) and the twins (scripts/postbuild.mjs), so a person and an AI read the same text.
//
// Source shape:
//   <!-- route:self-serve -->
//   <!-- short -->
//   One sentence shown while self-serve is off (no command, no link).
//
//   ...the full self-serve steps...
//   <!-- /route -->
//   <!-- route:invite -->
//   ...the invite steps...
//   <!-- /route -->
import { selfServe as flag } from "../src/site.config.mjs";

const BLOCK = /<!-- route:([a-z-]+) -->\n([\s\S]*?)<!-- \/route -->\n?/g;
const SHORT = /<!-- short -->\n([\s\S]*?)(?:\n\n|$)/;

/** The markdown with the lead route first and the other second, markers removed. No markers: unchanged. */
export function orderRoutes(md, selfServe) {
  const blocks = [...md.matchAll(BLOCK)];
  if (!blocks.length) return md;
  const body = Object.fromEntries(blocks.map((m) => [m[1], m[2]]));
  const short = body["self-serve"]?.match(SHORT);
  const self = selfServe
    ? (body["self-serve"] ?? "").replace(SHORT, "")
    : short
      ? `${short[1].trim()}\n`
      : "";
  const invite = body.invite ?? "";
  const ordered = (selfServe ? [self, invite] : [invite, self]).map((t) => t.trim()).filter(Boolean);
  const start = blocks[0].index;
  const rest = md.slice(start).replace(BLOCK, "");
  return `${md.slice(0, start)}${ordered.join("\n\n")}\n\n${rest.replace(/^\n+/, "")}`;
}

/** Problems with the route markers in one source file (check-source.mjs). */
export function routeProblems(md) {
  const problems = [];
  const opens = [...md.matchAll(/<!-- route:([a-z-]+) -->/g)];
  const closes = md.match(/<!-- \/route -->/g) ?? [];
  if (opens.length !== closes.length) problems.push("route markers are not balanced");
  for (const m of opens) {
    if (!["self-serve", "invite"].includes(m[1])) problems.push(`unknown route marker: ${m[1]}`);
  }
  for (const m of md.matchAll(BLOCK)) {
    if (m[2].includes("<!-- route:")) problems.push(`route ${m[1]} is not closed before the next one`);
    if (m[1] === "self-serve" && !SHORT.test(m[2])) problems.push('route self-serve has no "<!-- short -->" paragraph');
  }
  return problems;
}

/** Remark plugin: re-parse a page that has route markers with its routes in order. */
export default function remarkRoutes() {
  const processor = this;
  return (tree, file) => {
    const src = String(file.value ?? "");
    if (!src.includes("<!-- route:")) return;
    const body = src.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
    tree.children = processor.parse(orderRoutes(body, flag)).children;
  };
}
