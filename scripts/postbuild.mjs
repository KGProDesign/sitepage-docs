// Runs after `astro build` (D5, D6): writes a Markdown twin next to every page and overwrites dist/llms.txt
// (starlight-llms-txt's own lists only its documentation sets). The generic work is the vendored recipe; this file
// holds only the SitePage inputs. starlight-llms-txt keeps writing llms-full.txt and llms-small.txt.
//
//   node scripts/postbuild.mjs [--dist DIR]
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { orderRoutes } from "../plugins/remark-routes.mjs";
import { hubs } from "../src/hubs.mjs";
import { groups, kinds, optional } from "../src/nav.mjs";
import { selfServe } from "../src/site.config.mjs";
import { SITE } from "../src/site.mjs";
import { buildLlmsTxt } from "../vendor/starlight-llms-recipe/src/llms-txt.mjs";
import { navProblems } from "../vendor/starlight-llms-recipe/src/postbuild.mjs";
import { readPages, twinPath, writeTwins } from "../vendor/starlight-llms-recipe/src/twins.mjs";

export { twinPath };

export const DOCS = fileURLToPath(new URL("..", import.meta.url));
export const ORIGIN = SITE;

export const SUMMARY =
  "Static site hosting at NAME.sitepage.app, run with the kgp-site CLI, built so an AI tool can deploy for the person it works for.";

/** The five-line block under the summary (D6 item 3). The new-site line follows the selfServe flag (D17). */
export function details(self = selfServe) {
  return [
    "SitePage by KG ProDesign hosts static files only: HTML, CSS, JavaScript, images, fonts. No server code.",
    "The user signs in once in a browser (`kgp-site login`); you never see or handle the token.",
    `Always pass \`--json\` and decide by the exit code. Rules: ${ORIGIN}/reference/ai-rules.md`,
    "Deploy a draft first (`kgp-site deploy --json`); publish only when the user asks.",
    self
      ? "`kgp-site sites create` makes your one free site (100 MB, no custom domain). Sign-up itself is a browser step for the user."
      : "Custom domains and new sites are requests the owner approves (`kgp-site requests create`).",
  ];
}

export const RELATED = [
  {
    title: "Church AI tools hub",
    url: `${hubs.churchHub}/llms.txt`,
    note: "church start, prompts, sermon package format",
  },
  { title: "Study The Word", url: hubs.studyTheWord, note: "groups, members and events for churches" },
];

export const SETS = [
  { title: "Complete docs", path: "/llms-full.txt", note: "every page in one file" },
  { title: "Abridged docs", path: "/llms-small.txt", note: "shorter, asides removed" },
];

/** llms.txt text from a Map slug → { title, description }. */
export function buildDocsLlmsTxt(pages, self = selfServe) {
  return buildLlmsTxt({
    name: "SitePage",
    summary: SUMMARY,
    details: details(self),
    kinds,
    groups,
    optional,
    origin: ORIGIN,
    pages,
    related: RELATED,
    relatedTitle: "Related hubs",
    sets: SETS,
  });
}

export function main(dist = join(DOCS, "dist")) {
  if (!existsSync(join(dist, "index.html"))) throw new Error(`no build in ${dist}; run astro build first`);
  const contentDir = join(DOCS, "src/content/docs");
  const pages = readPages(contentDir);
  const problems = navProblems(pages, groups, optional);
  if (problems.length) throw new Error(problems.join("\n"));
  writeTwins({ contentDir, distDir: dist, origin: ORIGIN, pages, transform: (body) => orderRoutes(body, selfServe) });
  const map = new Map(pages.map((p) => [p.slug, p.data]));
  writeFileSync(join(dist, "llms.txt"), buildDocsLlmsTxt(map));
  return pages.length;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    const i = process.argv.indexOf("--dist");
    const n = main(i > 0 ? process.argv[i + 1] : undefined);
    process.stdout.write(`postbuild: ${n} twins, llms.txt written\n`);
  } catch (e) {
    process.stderr.write(`postbuild: ${e.message}\n`);
    process.exitCode = 1;
  }
}
