# SitePage docs

Source of https://docs.sitepage.app, the SitePage hosting and developer docs. It is an
[Astro Starlight](https://starlight.astro.build/) site, written for the reader's AI tool first: every page has a
Markdown twin at `/PATH.md`, `/llms.txt` lists them by kind and task, and every page ends with a "Next step for
you" and a "Next command".

## This repository is a mirror

The SitePage docs are built and edited in the KG ProDesign monorepo; https://github.com/KGProDesign/sitepage-docs is
a published, read-only copy. Issues are welcome here. If we accept a pull request, we apply the same change in the
monorepo, and the next sync overwrites this repository, so your change arrives with the next release.

## Build

The build needs Node 22.23.4 or later (Astro's floor); `.nvmrc` pins 24.

```sh
pnpm install
pnpm run build           # astro build, then scripts/postbuild.mjs (twins and llms.txt)
pnpm run check           # source, dist and leak checks
pnpm run build:checked   # both; this is the build command in kgp.toml
pnpm preview             # serve dist/ locally
pnpm test                # unit tests (no Astro needed)
```

## What is generated

Do not edit these by hand:

- `src/content/docs/reference/cli.md`, `src/content/docs/reference/ai-rules.md` and the exit-code table in
  `src/content/docs/troubleshooting.md` come from the CLI's README and AGENT-USAGE (`pnpm run gen`).
- `vendor/` is a copy of the two tools this site uses (`scripts/vendor-tools.mjs`).
- `eval/commands.json` comes from `kgp-site --help` (`node eval/gen-commands.mjs`).

## Pages

Every page is plain Markdown with `title`, `description` (at most 120 characters; it becomes the `llms.txt` note) and
`kind` (`start`, `how-to`, `reference` or `explanation`). `src/nav.mjs` is the one list of pages: it drives the
sidebar and `llms.txt`. Add a page there in the same change that creates it.

## Host facts

Observed on the SitePage platform that serves every `*.sitepage.app` site.

| Date | File | Result |
|---|---|---|
| 2026-11-30 | `.txt` | `text/plain` (a live `*.sitepage.app` site's `/assets/OFL.txt`, read-only GET). |
| 2026-11-30 | `/PATH` without a slash | Every site's generated rules turn MultiViews off, so `/start-here` never answers with `start-here.md`. |
| 2026-11-30 | `.md` | Not observed yet. The MIME probe waits on the probe site. Until it runs, the docs assume `.md` is served as text (no platform change). |
| 2026-12-01 | `.md` (probe) | **No `Content-Type` header at all** (200, `X-Content-Type-Options: nosniff`, GET and HEAD, with and without gzip). Branch A does not hold: the platform's shared rules need `AddType "text/markdown; charset=utf-8" .md` (branch B). |
| 2026-12-01 | `.txt` (probe) | `text/plain`. |
| 2026-12-01 | `/probe` (probe, `spa = false`) | 404 `text/html`; MultiViews stays off, so a missing slash never answers with Markdown. |
| 2026-12-01 | `.md` (probe, after branch B) | `text/markdown; charset=utf-8`. The platform's shared rules now carry the `AddType` line for every site. The probe site was deleted afterwards. |

### MIME probe (to run once)

A throwaway site `docs-probe` answers the `.md` question without touching `docs`. As the test client:

```sh
tmp=$(mktemp -d); mkdir -p "$tmp/dist"
printf '<!doctype html><title>probe</title>' > "$tmp/dist/index.html"
printf '# probe\n\nü, utf-8\n' > "$tmp/dist/probe.md"; printf 'probe ü\n' > "$tmp/dist/probe.txt"
cd "$tmp" && npx @kgprodesign/site-cli@1 link --site docs-probe --json
npx @kgprodesign/site-cli@1 deploy --prod --no-build --json
for f in probe.md probe.txt probe; do curl -sI "https://docs-probe.sitepage.app/$f" | grep -i -E '^HTTP|content-type'; done
```

If `.md` comes back as `text/markdown` or `text/plain`, record it above and change nothing. Anything else needs
`AddType "text/markdown; charset=utf-8" .md` in the platform's shared rules, which the platform owner applies.

## Deploy

The site's owner deploys the docs with the platform's owner tools (since 2026-12-04; the launch releases on
2026-12-01 went out through `kgp-site` as a test client account, which proved the customer path). The build command
in `kgp.toml` runs `build:checked`, so a failed check stops the deploy before upload. Use Node 24.

Before each deploy, check `selfServe` in `src/site.config.mjs`: `true` only when `sites create` is in
`eval/commands.json` and the self-serve sign-up page answers 200. Today it is `false`.

Live checks after publishing (record the results and the date here):

| Check | Expected |
|---|---|
| `curl -sI https://docs.sitepage.app/llms.txt` | 200, `content-type: text/plain` |
| `curl -s https://docs.sitepage.app/llms.txt \| head -1` | `# SitePage` |
| `curl -sI https://docs.sitepage.app/llms-full.txt` | 200 |
| `curl -sI https://docs.sitepage.app/start-here.md` and `/index.md` | 200, `text/markdown` or `text/plain` |
| `curl -sI https://docs.sitepage.app/` | 200, CSP present, no `x-robots-tag: noindex` |
| `curl -sI https://docs.sitepage.app/start-here` | 301 to `/start-here/` or 200 HTML, never Markdown |
| `curl -sI https://docs.sitepage.app/sitemap-index.xml` | 200 |
| `curl -s -o /dev/null -w '%{http_code}' https://docs.sitepage.app/nope/` | 404 |
| every `docs.sitepage.app` link in `llms.txt` | 200 |
| `https://churchai.sitepage.app/llms.txt`, `https://studytheword.app/` | record both codes |

Published 2026-12-01: release `01M8RY8WG2PDMTEJNJ5B6DS3EP` (a draft first, checked on its preview address, then
published). `selfServe` was `false`: `sites create` is in `eval/commands.json`, but the sign-up page says sign-ups
are not open. Live checks on 2026-12-01:

| Check | Result |
|---|---|
| `llms.txt` | 200, `text/plain`, first line `# SitePage`, one `## Related hubs` |
| `llms-full.txt` | 200, `text/plain` |
| `start-here.md`, `index.md` | 200, `text/markdown; charset=utf-8` |
| `/` | 200, CSP present, no `X-Robots-Tag`, no robots `noindex` meta |
| `/start-here` | 200 `text/html` (the Start here page) |
| `sitemap-index.xml` | 200 |
| `/nope/` | 404 |
| `docs.sitepage.app` links in `llms.txt` | 32 checked, all 200 |
| `churchai.sitepage.app/llms.txt`, `studytheword.app/` | 404 (the church hub went live right after), 200 |

Redeployed 2026-12-04 for PRP-CHURCH-07 (the docs speak to the person): release `01M91MKXWD78TW0XWW6WXNV70G`,
live. `llms.txt` has no "your human", the home page ends with "Next step for you", and the public mirror was synced
(commit `0d80a9b`) with its mirror notice.

Redeployed 2026-12-04 by the owner after the hub separation (PRP-CHURCH-06): release
`01M91186E5J1QK9EQGQ2P83W84`, live. `/churches/` and `/churches.md` answer 301 to
`https://churchai.sitepage.app/start/`, `/churches/church-template/` answers 301 to `/templates/church/`, the new
page and its `.md` twin answer 200, and `llms.txt` lists no `/churches` path.

Redeployed 2026-12-01 after the hosting-hint cleanup: release `01M8S7B6CT8NBVRCFEKTHHR543` (draft, preview, then
publish). The same checks pass: 32 of 32 `llms.txt` links answer 200, the migration guide for the old host 200, and
`churchai.sitepage.app/llms.txt` now 200.

## Public repository

This folder is published as https://github.com/KGProDesign/sitepage-docs with the monorepo's sync script, which
copies only git-tracked files, adds `LICENSE` (MIT) and the DCO workflow, and runs the leak check. How the mirror
takes issues and pull requests: [This repository is a mirror](#this-repository-is-a-mirror).

```sh
node scripts/public-sync.mjs sitepage-docs --out "$(mktemp -d)/x"   # check only
node scripts/public-sync.mjs sitepage-docs --push --tag v1.0.0      # the owner publishes
```

In the public repository the generated sources are absent, so its CI sets `DOCS_MIRROR=1`: the drift tests and the
leak check skip, and the build and the other checks run as here.

## Shared with the church hub

https://churchai.sitepage.app (`sites/churchai/`) is the second hub on the same docs system (charter C11, D18).
What it reuses from here:

- The Starlight setup: the exact pins in `package.json` (Astro 7.4.13, Starlight 0.43.2, starlight-llms-txt 0.12.0,
  starlight-links-validator 0.27.1), Node 24 from `.nvmrc`, and the theme tokens in `DESIGN.md` and
  `src/styles/theme.css`.
- The four kinds of page: `kind` in front matter (`src/content.config.ts`), the sidebar grouped by kind, and
  `checkKinds` from `starlight-llms-recipe`.
- Markdown twins at `/PATH.md`, the alternate link, and the `llms.txt` shape (H1, summary, five facts, one section
  per group, Related hubs, Documentation sets, Optional), all from `starlight-llms-recipe`.
- The next-steps pattern (`rehypeNextSteps`, `checkNextSteps`) with that hub's own heading names.
- `llms-eval` for its followability eval, with its own `commands.json`.

Both tools live in `tools/starlight-llms-recipe/` and `tools/llms-eval/` in the monorepo and are published as
`KGProDesign/starlight-llms-recipe` and `KGProDesign/llms-eval`. Each hub uses a copy in its own `vendor/` folder,
written by `scripts/vendor-tools.mjs`. Edit shared code in `tools/`, never in a hub's `vendor/` copy. The
cross-hub URLs are in `src/hubs.mjs`.
