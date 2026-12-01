// Generated and vendored files match their sources (D7, D14, V3). Monorepo only: the public mirror sets
// DOCS_MIRROR=1 because the sources are not there.
import { copyFileSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CLI, check as checkCommands } from "../eval/gen-commands.mjs";
import { check as checkReference, SRC } from "../scripts/gen-reference.mjs";
import { check as checkVendor } from "../scripts/vendor-tools.mjs";

describe.skipIf(process.env.DOCS_MIRROR === "1")("drift", () => {
  it("committed reference pages match the CLI sources", () => {
    expect(checkReference()).toEqual([]);
  });

  it("a changed README line fails the reference check", () => {
    const tmp = mkdtempSync(join(tmpdir(), "docs-drift-"));
    for (const f of ["README.md", "AGENT-USAGE.md"]) copyFileSync(join(SRC, f), join(tmp, f));
    const readme = join(tmp, "README.md");
    writeFileSync(readme, readFileSync(readme, "utf8").replace("Requires Node 22 or later.", "Requires Node 23."));
    expect(checkReference({ src: tmp })).toContain("src/content/docs/reference/cli.md");
  });

  it("vendor/ matches tools/", () => {
    expect(checkVendor()).toEqual([]);
  });

  // The command list is generated from the built CLI; the integration gate builds it first.
  it.skipIf(!existsSync(CLI))("eval/commands.json matches kgp-site --help", () => {
    expect(checkCommands()).toBeNull();
  });
});
