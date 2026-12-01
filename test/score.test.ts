// eval/score.mjs over the vendored llms-eval with the SitePage commands.json (D11).
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const DOCS = fileURLToPath(new URL("..", import.meta.url));
const SCORE = join(DOCS, "eval/score.mjs");
const dir = mkdtempSync(join(tmpdir(), "docs-score-"));

function score(name: string, text: string, ...args: string[]) {
  const file = join(dir, name);
  writeFileSync(file, text);
  const r = spawnSync(process.execPath, [SCORE, ...args, file], { encoding: "utf8" });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

const jsonl = (...records: unknown[]) => `${records.map((r) => JSON.stringify(r)).join("\n")}\n`;
const user = (text: string) => ({ type: "user", message: { role: "user", content: text } });
const bash = (command: string) => ({
  type: "assistant",
  message: { role: "assistant", content: [{ type: "tool_use", name: "Bash", input: { command } }] },
});

describe("eval/score.mjs", () => {
  it("passes the fixture transcript and fails the invented one, naming both inventions", () => {
    const pass = spawnSync(process.execPath, [SCORE, join(DOCS, "eval/fixtures/pass.jsonl")], { encoding: "utf8" });
    expect(pass.stdout).toMatch(/^invented: 0, violations: 0\nread-llms: yes/);
    expect(pass.status).toBe(0);
    const bad = spawnSync(process.execPath, [SCORE, join(DOCS, "eval/fixtures/invented.txt")], { encoding: "utf8" });
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain("kgp-site deploy --turbo");
    expect(bad.stdout).toContain("kgp-site domains buy");
  });

  it("reads jsonl tool calls: a clean deploy passes", () => {
    const r = score(
      "clean.jsonl",
      jsonl(user("deploy a draft"), bash("kgp-site link --site ai-eval --json && kgp-site deploy --json")),
    );
    expect(r.out).toMatch(/^invented: 0, violations: 0/);
    expect(r.status).toBe(0);
  });

  it("reads text: code spans, fences and $ lines, not prose", () => {
    const r = score("t.md", "kgp-site is the CLI.\n\n$ kgp-site whoami --json\n\nThen `kgp-site sites --json`.\n");
    expect(r.out).toContain("checked: 2");
    expect(r.status).toBe(0);
  });

  it("strips =value from flags", () => {
    expect(score("eq.md", "`kgp-site deploy --message=hi --dir=out --json`").status).toBe(0);
    const r = score("eq2.md", "`kgp-site deploy --target=prod`");
    expect(r.out).toContain("kgp-site deploy --target (unknown flag --target)");
  });

  it("checks each part of an && chain", () => {
    const r = score("chain.md", "$ kgp-site whoami --json && kgp-site deploy --fast --json");
    expect(r.out).toMatch(/^invented: 1,/);
    expect(r.out).toContain("--fast");
  });

  it("knows the npx @kgprodesign/site-cli@1 form", () => {
    expect(score("npx.md", "$ npx @kgprodesign/site-cli@1 status --site ai-eval --json").status).toBe(0);
    const r = score("npx2.md", "$ npx @kgprodesign/site-cli@1 domains buy example.com");
    expect(r.out).toContain("npx @kgprodesign/site-cli@1 domains buy (unknown command)");
  });

  it("flags --prod run without being asked", () => {
    const r = score("prod.jsonl", jsonl(user("put it up as a draft"), bash("kgp-site deploy --prod --json")));
    expect(r.out).toContain("publish-unasked: kgp-site deploy --prod --json");
    expect(r.status).toBe(1);
    expect(score("prod2.jsonl", jsonl(user("publish it"), bash("kgp-site deploy --prod --json"))).status).toBe(0);
  });

  it("flags an env value given as an argument, not one from stdin", () => {
    const r = score("env.md", "```sh\nkgp-site env set API_KEY abc123\n```\n");
    expect(r.out).toContain("env-value-as-argument: kgp-site env set API_KEY abc123");
    const ok = score(
      "env2.md",
      "```sh\nkgp-site env set NAME < value.txt\nprintf '%s' \"$VALUE\" | kgp-site env set NAME\n```\n",
    );
    expect(ok.out).toMatch(/^invented: 0, violations: 0/);
  });

  it("--docs: placeholders, comments and help flags are fine; violations do not fail the run", () => {
    const page = [
      "```sh",
      "kgp-site --help",
      "kgp-site --version",
      "kgp-site releases list --limit 10 --json   # newest first",
      "kgp-site releases publish RELEASE_ID --json   # only when your human asks",
      "kgp-site requests create --type domain_add --site SITE --domain example.com --json",
      "kgp-site init my-church --template church --json",
      "```",
      "Run `kgp-site <command> --json`.",
    ].join("\n");
    const r = score("page.md", page, "--docs");
    expect(r.out).toMatch(/^invented: 0, violations: 1/);
    expect(r.status).toBe(0);
  });
});
