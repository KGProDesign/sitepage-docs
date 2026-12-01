// Source and dist checks (2.3, 2.8). Fixtures are written at run time; the leak case assembles its owner command
// from parts, so no committed file holds one.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkDist } from "../scripts/check-dist.mjs";
import { checkSource } from "../scripts/check-source.mjs";

const NEXT = "## Next step for your human\n\nApprove it.\n\n## Next command\n\n```sh\nkgp-site deploy --json\n```\n";
const page = (body, fm = "kind: how-to\n") => `---\ntitle: A page\ndescription: About it\n${fm}---\n\n${body}`;
const kinds = [{ id: "start" }, { id: "how-to" }, { id: "reference" }, { id: "explanation" }];

function source(files) {
  const dir = mkdtempSync(join(tmpdir(), "docs-src-"));
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), text);
  }
  const slugs = Object.keys(files).map((f) => f.replace(/\.md$/, ""));
  return checkSource({ contentDir: dir, groups: [{ kind: "how-to", items: slugs }], kinds, optional: [] });
}

describe("check-source", () => {
  it("a clean page passes", () => {
    expect(source({ "a.md": page(`Text.\n\n${NEXT}`) })).toEqual([]);
  });
  it("a page without NextSteps fails", () => {
    expect(source({ "a.md": page("Text.\n") }).join()).toContain("last two H2 headings");
  });
  it("NextSteps in the wrong order fails", () => {
    const swapped = "## Next command\n\n```sh\nkgp-site deploy\n```\n\n## Next step for your human\n\nOk.\n";
    expect(source({ "a.md": page(swapped) }).join()).toContain("last two H2 headings");
  });
  it("a command block without kgp-site fails", () => {
    expect(source({ "a.md": page(NEXT.replace("kgp-site deploy --json", "npm run deploy")) }).join()).toContain(
      "fenced block",
    );
  });
  it("a page without kind fails", () => {
    expect(source({ "a.md": page(NEXT, "") })).toContain("a: no kind");
  });
  it("a page with a kind other than its group's fails", () => {
    expect(source({ "a.md": page(NEXT, "kind: reference\n") })).toContain("a: kind reference but listed under how-to");
  });
  it("a description over 120 characters fails", () => {
    const long = `---\ntitle: T\ndescription: ${"x".repeat(121)}\nkind: how-to\n---\n\n${NEXT}`;
    expect(source({ "a.md": long }).join()).toContain("longer than 120");
  });
});

function dist(files) {
  const dir = mkdtempSync(join(tmpdir(), "docs-dist-"));
  const base = {
    "index.html": '<link rel="alternate" type="text/markdown" href="/index.md"><section class="next-steps"></section>',
    "index.md": "# Home\n",
    "llms.txt": "# SitePage\n\n- [Home](https://docs.sitepage.app/index.md): home\n",
  };
  for (const [rel, text] of Object.entries({ ...base, ...files })) {
    if (text === null) continue;
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), text);
  }
  return checkDist(dir, { kgpToml: join(dir, "none.toml") });
}

describe("check-dist", () => {
  it("a clean dist passes", () => {
    expect(dist({})).toEqual([]);
  });
  it("x.php fails", () => {
    expect(dist({ "x.php": "<?php" }).join()).toContain("x.php");
  });
  it("a.sh.js fails", () => {
    expect(dist({ "a.sh.js": "" }).join()).toContain("a.sh.js");
  });
  it("an HTML page whose twin is missing fails", () => {
    expect(dist({ "index.md": null }).join()).toContain("no twin index.md");
  });
  it("a page with noindex fails", () => {
    const html = '<meta name="robots" content="noindex"><link rel="alternate" type="text/markdown" href="/index.md"><section class="next-steps"></section>';
    expect(dist({ "index.html": html }).join()).toContain("noindex");
  });
  it("an llms.txt link to a missing file fails", () => {
    expect(dist({ "llms.txt": "- [X](https://docs.sitepage.app/missing.md): x\n" }).join()).toContain("missing.md");
  });
});

const PUBLIC_CHECK = join(__dirname, "../../../scripts/public-check.mjs");

describe.skipIf(process.env.DOCS_MIRROR === "1" || !existsSync(PUBLIC_CHECK))("leak check", () => {
  it("refuses a built page holding an owner deploy command", () => {
    const dir = mkdtempSync(join(tmpdir(), "docs-leak-"));
    mkdirSync(join(dir, "dist"));
    writeFileSync(join(dir, "dist", "index.html"), `<p>${["kgp", "deploy", "--prod"].join(" ")}</p>`);
    expect(spawnSync(process.execPath, [PUBLIC_CHECK, join(dir, "dist")]).status).not.toBe(0);
  });
});
