// Checks on the source pages (D4, D16, D17, AC4.3): front matter title, description (at most 120 characters) and
// kind; the kind matches the page's nav group; the page ends with the NextSteps pair and its command is a kgp-site
// command; every page is in nav exactly once; route markers are well formed; the church template page links both
// hubs; church words stay on the pages in CHURCH_PAGES (PRP-CHURCH-06 D4: church topics live on the church hub); no
// page says "your human" (PRP-CHURCH-07 D16: speak to the person as "you", or "the user" when an AI must wait).
//
//   node scripts/check-source.mjs [--content DIR]      exit 1 listing "<slug>: <problem>"
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { NEXT_HEADINGS } from "../plugins/rehype-next-steps.mjs";
import { routeProblems } from "../plugins/remark-routes.mjs";
import { hubs } from "../src/hubs.mjs";
import { groups as navGroups, kinds as navKinds, optional as navOptional } from "../src/nav.mjs";
import { checkKinds } from "../vendor/starlight-llms-recipe/src/kinds.mjs";
import { checkNextSteps } from "../vendor/starlight-llms-recipe/src/next-steps.mjs";
import { readPages } from "../vendor/starlight-llms-recipe/src/twins.mjs";

export const DOCS = fileURLToPath(new URL("..", import.meta.url));
export const COMMAND = /^(npx @kgprodesign\/site-cli(@\S+)? |kgp-site( |$))/;

// Words that mark church content. Outside fenced code, only the pages below may use them, each for its reason.
export const CHURCH_WORDS = /\b(sermons?|congregations?|congregants?|pastors?|prayer requests?)\b/i;
export const YOUR_HUMAN = /\byour\s+human\b/i;
export const CHURCH_PAGES = {
  "templates/church": "the church template reference",
  "templates-and-init": "the church row in the template table",
  "reference/cli": "the church row in the init template table",
  showcase: "the listing consent rule for church sites",
};

/** Text outside fenced code blocks: title, description and body prose. */
export function proseOf(page) {
  const body = page.body.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
  return [page.data.title, page.data.description, body].filter(Boolean).join("\n");
}

export function checkSource({
  contentDir = join(DOCS, "src/content/docs"),
  groups = navGroups,
  kinds = navKinds,
  optional = navOptional,
} = {}) {
  const pages = readPages(contentDir);
  const problems = [];
  // Optional pages (llms.txt "## Optional") also sit in a nav group, which gives them their sidebar place and kind.
  const listed = groups.flatMap((g) => g.items);
  for (const s of optional) if (!listed.includes(s)) problems.push(`${s}: optional but in no nav group`);
  for (const p of pages) {
    const at = (msg) => problems.push(`${p.slug}: ${msg}`);
    if (!p.data.title) at("no title");
    if (!p.data.description) at("no description");
    else if (String(p.data.description).length > 120) at("description is longer than 120 characters");
    for (const m of checkNextSteps(p.body, { headings: NEXT_HEADINGS, commandPattern: COMMAND })) at(m);
    const n = listed.filter((s) => s === p.slug).length;
    if (n !== 1) at(n ? `listed in nav ${n} times` : "not in nav");
    for (const m of routeProblems(p.body)) at(m);
    if (p.slug === "templates/church") {
      for (const url of [`${hubs.churchHub}/`, hubs.studyTheWord]) {
        if (!p.body.includes(url)) at(`must link ${url}`);
      }
    }
    const raw = [p.data.title, p.data.description, p.body].filter(Boolean).join("\n");
    if (YOUR_HUMAN.test(raw)) {
      at('says "your human": speak to the person ("you"), or "the user" when an AI must wait (PRP-CHURCH-07 D16)');
    }
    if (!(p.slug in CHURCH_PAGES)) {
      const m = proseOf(p).match(CHURCH_WORDS);
      if (m) at(`church word "${m[0]}": church topics belong on ${hubs.churchHub}`);
    }
  }
  const have = new Set(pages.map((p) => p.slug));
  for (const s of listed) if (!have.has(s)) problems.push(`${s}: in nav but has no page`);
  problems.push(...checkKinds({ pages: pages.map((p) => ({ slug: p.slug, kind: p.data.kind })), groups, kinds }));
  return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const i = process.argv.indexOf("--content");
  const problems = checkSource(i > 0 ? { contentDir: process.argv[i + 1] } : {});
  for (const p of problems) process.stderr.write(`check-source: ${p}\n`);
  if (!problems.length) process.stdout.write("check-source: ok\n");
  process.exitCode = problems.length ? 1 : 0;
}
