import { describe, expect, it } from "vitest";
import { buildDocsLlmsTxt, twinPath } from "../scripts/postbuild.mjs";
import { groups, kinds, optional } from "../src/nav.mjs";
import { navProblems } from "../vendor/starlight-llms-recipe/src/postbuild.mjs";

const slugs = [...groups.flatMap((g) => g.items), ...optional];
const pages = new Map(slugs.map((s) => [s, { title: `T ${s}`, description: `D ${s}` }]));

describe("twins", () => {
  it("home is index.md, nested slugs keep their folder", () => {
    expect(twinPath("index")).toBe("index.md");
    expect(twinPath("migrate/netlify")).toBe("migrate/netlify.md");
  });
});

describe("llms.txt", () => {
  const txt = buildDocsLlmsTxt(pages, false);
  const lines = txt.split("\n");
  const nonEmpty = lines.filter(Boolean);
  const firstH2 = lines.findIndex((l) => l.startsWith("## "));

  it("opens with the H1, the summary and five bullets before the first section", () => {
    expect(lines[0]).toBe("# SitePage");
    expect(nonEmpty[1].startsWith("> ")).toBe(true);
    expect(lines.slice(0, firstH2).filter((l) => l.startsWith("- ")).length).toBe(5);
  });

  it("has one section per non-empty group in kind order, then the fixed sections", () => {
    const expected = [];
    for (const k of kinds) {
      for (const g of groups.filter((g) => g.kind === k.id)) {
        if (!g.items.some((s) => !optional.includes(s))) continue;
        expected.push(g.label === k.label ? k.label : `${k.label}: ${g.label}`);
      }
    }
    expected.push("Related hubs", "Documentation sets");
    if (optional.length) expected.push("Optional");
    expect(lines.filter((l) => l.startsWith("## ")).map((l) => l.slice(3))).toEqual(expected);
  });

  it("links every nav page's twin and both related hubs", () => {
    for (const s of slugs) expect(txt).toContain(`(https://docs.sitepage.app/${twinPath(s)})`);
    expect(txt).toContain("(https://churchai.sitepage.app/llms.txt)");
    expect(txt).toContain("(https://studytheword.app)");
  });

  it("the new-site line follows the selfServe flag", () => {
    expect(txt).toContain("new sites are requests the owner approves");
    expect(txt).not.toContain("sites create");
    expect(buildDocsLlmsTxt(pages, true)).toContain("`kgp-site sites create` makes your one free site");
  });

  it("a page missing from nav fails", () => {
    const problems = navProblems([...slugs.map((slug) => ({ slug })), { slug: "stray" }], groups, optional);
    expect(problems).toEqual(["stray: page is not in nav"]);
  });
});
