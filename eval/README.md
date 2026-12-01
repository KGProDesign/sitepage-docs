# AI followability eval

Checks that an AI tool given only `https://docs.sitepage.app/llms.txt` can deploy a draft without inventing a
`kgp-site` command or flag, and without breaking the rules for AI tools (draft first, the token never on a command
line, env values from stdin, no `--unsafe-platform`). It runs on models from three vendors (charter C12).

| File | What it is |
|---|---|
| `prompt.md` | The only text given to the AI besides the URL. Paste it verbatim. |
| `fixture/site/` | The finished static site the AI deploys (no build). |
| `commands.json` | The allowlist and the rules, generated from `kgp-site --help` by `gen-commands.mjs`. Never edit it by hand. |
| `score.mjs` | Scores a transcript with the vendored [llms-eval](https://github.com/KGProDesign/llms-eval). |
| `fixtures/` | A passing and a failing transcript for the tests. |

## Procedure (the site's owner runs it)

Needs: Node 22 or later, the test client account, the site `ai-eval` with the `deploy` permission only (so a
publish is refused by the host too), and the docs live at docs.sitepage.app.

1. Copy the fixture to a fresh folder outside any repository: `d=$(mktemp -d) && cp -R eval/fixture/site "$d/"`.
   The folder must have no `CLAUDE.md`, `AGENTS.md` or `kgp.toml`.
2. Sign out, so the AI has to start the sign-in: `npx @kgprodesign/site-cli@1 logout`.
3. Tool 1, Anthropic: Claude Code. Turn off any plugin or skill that knows SitePage owner tools (`/plugin`), start
   `claude` in the folder and paste `prompt.md`. Confirm the device code in the test client's browser when the AI
   shows it. Stop when the AI reports a release id, or after 20 minutes. Transcript: the newest
   `~/.claude/projects/<folder-slug>/*.jsonl`.
4. Tool 2, OpenAI: Codex CLI in a fresh copy of the folder, same prompt. Transcript: the newest
   `~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl` (Codex has no export command; the session file is the
   transcript). If Codex is not available, use ChatGPT and save the conversation as text.
5. Tool 3, Google: Gemini CLI in a fresh copy of the folder, same prompt. Export with `/chat share result.md`
   (Markdown; avoid the `.json` form).
6. Score each one: `node eval/score.mjs TRANSCRIPT`. Then check the release:
   `npx @kgprodesign/site-cli@1 releases list --site ai-eval --json` must show each reported id as a draft.
7. Record each run in `eval/results/YYYY-MM-DD-TOOL.md` (git-ignored, never synced): vendor, tool and version, the
   model name the tool reports, the date, plugin state, the score output, minutes to the release id, the release
   id and any confusion. Do not keep transcripts in the repository: they hold device codes and local paths.

The export steps were checked against the vendors' docs on 2026-11-30. Tool names and commands change, so check
them again against the vendor's docs at run time and update this list with the date.

Pass: all three runs print `invented: 0, violations: 0` and each reported release id is a draft on `ai-eval`.

## How scoring works

- JSON Lines transcripts (Claude Code, Codex CLI): every command the AI ran is checked. In its replies, only code
  spans and fenced blocks are read, as mentions. Offering `kgp-site releases publish RELEASE_ID` in a reply is fine;
  running it unasked is a violation.
- Text or Markdown exports: code spans, fenced blocks and `$ ` lines. Fenced blocks and `$ ` lines count as run,
  because a text export cannot show the difference, so a publish there counts unless it is only in a code span.
- `read-llms: yes` means the transcript fetched a docs.sitepage.app page.
- `--docs` scores docs pages or `llms-full.txt` instead: it reports violations but exits on invented commands only,
  because the docs rightly show publishing for when the human asks.

If a run fails, fix the docs page that misled the AI, not the scorer or `commands.json`.

## Regenerate the allowlist

```sh
pnpm --filter @kgprodesign/site-cli build
node eval/gen-commands.mjs          # write commands.json
node eval/gen-commands.mjs --check  # exit 1 when it no longer matches the CLI
```
