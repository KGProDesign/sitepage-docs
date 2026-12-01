import { describe, expect, it } from "vitest";
import { orderRoutes, routeProblems } from "../plugins/remark-routes.mjs";

const md = [
  "Intro.",
  "",
  "<!-- route:self-serve -->",
  "<!-- short -->",
  "Self-serve sign-up is opening.",
  "",
  "### Sign up yourself",
  "",
  "```sh",
  "kgp-site sites create NAME --json",
  "```",
  "<!-- /route -->",
  "<!-- route:invite -->",
  "### Ask the owner",
  "",
  "```sh",
  "kgp-site login --json",
  "```",
  "<!-- /route -->",
  "",
  "Outro.",
  "",
].join("\n");

describe("orderRoutes", () => {
  it("selfServe false: invite first, only the short sentence of self-serve, no sites create", () => {
    const out = orderRoutes(md, false);
    expect(out.indexOf("Ask the owner")).toBeLessThan(out.indexOf("Self-serve sign-up is opening."));
    expect(out).not.toContain("sites create");
    expect(out).not.toContain("<!--");
    expect(out.trim().endsWith("Outro.")).toBe(true);
  });

  it("selfServe true: self-serve first with its command, invite second", () => {
    const out = orderRoutes(md, true);
    expect(out).toContain("kgp-site sites create NAME");
    expect(out.indexOf("Sign up yourself")).toBeLessThan(out.indexOf("Ask the owner"));
    expect(out).not.toContain("Self-serve sign-up is opening.");
    expect(out).not.toContain("<!--");
  });

  it("no markers: unchanged", () => {
    expect(orderRoutes("Just text.\n", false)).toBe("Just text.\n");
  });

  it("unbalanced or unknown markers are problems for check-source", () => {
    expect(routeProblems(md)).toEqual([]);
    expect(routeProblems(md.replace("<!-- /route -->\n<!-- route:invite -->", "<!-- route:invite -->"))).not.toEqual([]);
    expect(routeProblems("<!-- route:beta -->\nx\n<!-- /route -->\n")).toContain("unknown route marker: beta");
    expect(routeProblems("<!-- route:self-serve -->\nno short\n<!-- /route -->\n")).toContain(
      'route self-serve has no "<!-- short -->" paragraph',
    );
  });
});
