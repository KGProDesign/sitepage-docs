// Writes eval/commands.json (D11): the kgp-site allowlist, walked from `kgp-site --help` with the vendored
// llms-eval `fromHelp`, plus the SitePage prefixes, placeholders and rules as data. The rules match
// AGENT-USAGE.md: draft first, no --unsafe-platform, the token never on a command line, env values from stdin.
//
//   node eval/gen-commands.mjs           write commands.json
//   node eval/gen-commands.mjs --check   exit 1 with "drift: commands.json" when it differs
//
// It needs the CLI built in the monorepo (pnpm --filter @kgprodesign/site-cli build).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { stringify } from "../vendor/llms-eval/src/cli.mjs";
import { fromHelp, helpRunner } from "../vendor/llms-eval/src/from-help.mjs";

export const CLI = fileURLToPath(new URL("../../../packages/kgp-site-cli/dist/index.js", import.meta.url));
export const OUT = fileURLToPath(new URL("./commands.json", import.meta.url));

export const SITEPAGE = {
  prefixes: ["kgp-site", "npx @kgprodesign/site-cli"],
  defaults: { sites: "sites list" },
  placeholders: ["NAME", "SITE", "RELEASE_ID", "RELEASE", "DIR", "LABEL", "TEXT", "FILE", "DOMAIN", "VALUE", "N"],
  rules: [
    {
      id: "publish-unasked",
      match: ["deploy --prod", "releases publish", "releases rollback"],
      unlessUserAsked: "\\b(publish|production|go live|roll ?back)",
      runOnly: true,
    },
    { id: "unsafe-platform", flag: "--unsafe-platform" },
    { id: "token-on-command-line", regex: "KGP_SITE_TOKEN=" },
    { id: "env-value-as-argument", command: "env set", maxPositionals: 1 },
  ],
};

/** The commands.json text, built from the CLI's own help. */
export function generate(cli = CLI) {
  if (!existsSync(cli)) throw new Error(`no ${cli}: run in the monorepo after building the CLI`);
  const version = execFileSync(process.execPath, [cli, "--version"], { encoding: "utf8" }).trim();
  const { global, commands: leaves } = fromHelp(helpRunner([process.execPath, cli]));
  // A parent that runs a default subcommand is a command too (`kgp-site sites` runs `sites list`); the
  // help text does not say which subcommand is the default, so the SitePage list names them.
  const commands = { ...leaves };
  for (const [parent, leaf] of Object.entries(SITEPAGE.defaults)) {
    if (leaves[leaf]) commands[parent] = leaves[leaf];
  }
  return stringify({
    version,
    prefixes: SITEPAGE.prefixes,
    global,
    commands: Object.fromEntries(
      Object.keys(commands)
        .sort()
        .map((k) => [k, commands[k]]),
    ),
    placeholders: SITEPAGE.placeholders,
    rules: SITEPAGE.rules,
  });
}

/** Null when commands.json matches the CLI, else the reason. */
export function check(cli = CLI, out = OUT) {
  const want = generate(cli);
  if (!existsSync(out)) return "drift: commands.json (missing)";
  return readFileSync(out, "utf8") === want ? null : "drift: commands.json";
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    if (process.argv.includes("--check")) {
      const problem = check();
      if (problem) process.stderr.write(`${problem}\n`);
      process.exitCode = problem ? 1 : 0;
    } else {
      writeFileSync(OUT, generate());
      process.stdout.write(`gen-commands: wrote ${OUT}\n`);
    }
  } catch (e) {
    process.stderr.write(`gen-commands: ${e.message}\n`);
    process.exitCode = 1;
  }
}
