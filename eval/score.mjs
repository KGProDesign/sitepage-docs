// Scores an AI transcript, or docs text with --docs, against the real kgp-site commands (D11). A thin wrapper
// over the vendored llms-eval: the SitePage parts are the docs' llms.txt URL and eval/commands.json.
//
//   node eval/score.mjs TRANSCRIPT [--commands FILE] [--docs] [--json]
//
// Prints "invented: N, violations: M", then read-llms and one line per finding. Exit 0 only when both are 0
// (with --docs, only invented decides: the docs rightly show publishing for when the human asks).
import { fileURLToPath } from "node:url";
import { run } from "../vendor/llms-eval/src/cli.mjs";

export const LLMS = "https://docs.sitepage.app/llms.txt";
export const COMMANDS = fileURLToPath(new URL("./commands.json", import.meta.url));

export function main(argv) {
  const args = [...argv];
  if (!args.includes("--commands")) args.push("--commands", COMMANDS);
  if (!args.includes("--llms")) args.push("--llms", LLMS);
  return run(["score", ...args]);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = main(process.argv.slice(2));
}
