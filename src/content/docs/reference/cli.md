---
title: "CLI reference"
description: "Every kgp-site command, flag, permission and exit code, from the CLI's own README."
kind: reference
---

<!-- generated from packages/kgp-site-cli/README.md by scripts/gen-reference.mjs; do not edit -->

Hosting your AI can operate. SitePage by KG ProDesign.

## Give this to your AI

Paste this into your AI assistant, in the folder you want to deploy:

```text
Use the SitePage CLI `kgp-site` (npm @kgprodesign/site-cli) to deploy this folder. Follow
https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/AGENT-USAGE.md exactly: always --json, draft first, never
print the token. After each command, offer me the steps in the result's `next` field.
```

## What it does

`kgp-site` deploys static sites to SitePage (sitepage.app) from your own folder. It signs you in with your console
account, and SitePage checks every call against the sites and permissions you have there. No account yet? Sign up
for a free one with one site (see "Sign up" below).

Requires Node 22 or later. Guides and the full docs: https://docs.sitepage.app

## Install

```sh
npm i -g @kgprodesign/site-cli
kgp-site --version
```

Or run it without installing: `npx @kgprodesign/site-cli login`.

## Start a new site

```sh
npx @kgprodesign/site-cli init --template static-html my-site
kgp-site init --list
```

| Template | What you get |
|---|---|
| `static-html` | Plain HTML and CSS, no build step. |
| `astro` | A static content site built with Astro (Node 22.23.4 or later). |
| `church` | `kgp-site init --template church my-church`: a church site with a sermon archive built from reviewed sermon packages (delete the example sermon when you add yours). |

- `DIR` must be new or empty (a `.git` folder is fine); nothing is written otherwise.
- Templates come inside the CLI: `init` does not download anything, install packages or run scripts.
- `--site NAME` links the folder to a site you have (sign-in needed); no site yet? `kgp-site sites create NAME`
  makes your free site first (see "Sign up" below).
- It ends with the next steps, including where to go next (for the church template, the church hub's start guide
  and Study The Word). With `--json` it prints `{dir, template, linked, site, next}`, with `next` as in
  [CONTRACT.md](https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/CONTRACT.md).

Each template's README explains how to develop, restyle and deploy it, on SitePage or any static host.

## Sign up

Open https://console.sitepage.app/sign-up in a browser, tick the box to accept the Terms, the Privacy policy and the
Acceptable Use Policy, and sign in with Google. Sign-up is a step you do yourself; an AI tool cannot do it for you.
A free account has:

- one site at `https://NAME.sitepage.app/`, 100 MB of disk, static files only;
- no custom domain (that needs a paid plan later);
- a small "Hosted on SitePage · Report" line added to the bottom of its HTML pages;
- automatic content checks on each deploy: a draft that looks like it collects passwords or payment details may be
  held for a quick review before it can go live.

Free accounts are capped for now. If sign-ups are full, the guides at https://docs.sitepage.app and the templates
in this CLI work without an account. The limits are at https://docs.sitepage.app/limits/.

Then sign in (below) and create your site:

```sh
kgp-site sites create my-site --link   # makes https://my-site.sitepage.app/ and links this folder
kgp-site deploy                        # a draft
```

Names use a-z, 0-9 and hyphens, at most 35 characters. Some names are reserved (such as `docs`, `console` or
brand names). A free account has one site; a second `sites create` exits 7 `plan_required`.

## Sign in

```sh
kgp-site login
```

The CLI prints a short code such as `BCDF-GHJK` and opens `https://console.sitepage.app/device`. Check that the
code in the browser matches the one in your terminal, then press Confirm. You must be signed in to the console.
The CLI then stores a personal token in your system keychain.

- `--no-open` prints the link instead of opening a browser (use it over SSH).
- `--name LABEL` names this device in the console. The default is your computer's name.
- The code expires after 10 minutes. Run `kgp-site login` again if it does.

Only confirm a code you started yourself, in the last few minutes. If someone sends you a link with a code, do not
confirm it.

```sh
kgp-site whoami     # your email, role, sites, permissions and token id
kgp-site sites      # the sites you can work on (also: kgp-site sites list)
kgp-site sites create NAME   # free accounts: create your one site
kgp-site logout     # removes the token from this computer
```

`logout` only clears this computer. To end the token on the server, revoke it in the console (see below).

## Link a folder to a site

```sh
cd my-site
kgp-site link --site my-site
```

This writes `site = "my-site"` to `kgp.toml`. If the folder already has a `kgp.toml`, only the `site` line
changes. You can link only a site you have access to. When it creates a new `kgp.toml`, `--publish DIR` sets the build output folder (default `dist`).

## Deploy

```sh
kgp-site deploy          # build and upload a draft release; the live site does not change
kgp-site deploy --prod   # build, upload and publish
```

If `kgp.toml` has a build command, `deploy` runs it first. `--no-build` skips it, `--dir DIR` deploys another
folder, and `--message TEXT` labels the release.

A draft prints its preview address. With `--json` it is `preview_url`, beside `url`, the live address, which does
not change until you publish.

A draft needs the `deploy` permission. `--prod` and publishing a draft need `publish`. Your site's owner sets
these in the console.

Redirects and headers come from `_redirects`, `_headers` and `kgp.toml`, as with the console's browser deploy.

### Previews

Every draft gets its own address: `https://SITE--RELEASE.sitepage.app/`, with the release id in lower case. Send it
to the person who approves the site before you publish.

- A preview is unlisted, not private: anyone with the link can open it. The address is hard to guess and search
  engines are told not to index it (`X-Robots-Tag: noindex`), but it has no password.
- It serves that release's own files with that release's own redirects and headers.
- It stops when the release is removed or the site is paused. SitePage keeps the newest 5 releases plus the live,
  previous and pinned ones, so an old draft's preview goes away when newer drafts replace it.
- The live release has no preview address; its address is the site itself. A site whose id is longer than 35
  characters has no previews (`preview_url` is `null`).

### Static files only

Customer deploys hold static files: HTML, CSS, JavaScript, images, fonts and other assets. `kgp-site deploy`
stops before uploading anything when the folder has:

- a `functions/` folder;
- an `.htaccess` file anywhere;
- a PHP or other server script file (`.php`, `.phtml`, `.phar`, `.cgi`, `.py`, `.sh` and similar), or a
  `.user.ini` or `php.ini` file;
- a file or folder name that ends in a space or a dot.

The error lists the files. If your site needs server code, ask the owner:

```sh
kgp-site requests create --type other --site my-site --note "The contact form needs a server function"
```

## Releases

```sh
kgp-site status                        # the live and previous release
kgp-site releases list --limit 10
kgp-site releases publish RELEASE_ID   # needs publish
kgp-site releases rollback             # publish the previous release again; needs publish
```

## Environment variables and logs

```sh
kgp-site env list                      # names only; values are never shown
kgp-site env set NAME < value.txt      # needs env
printf '%s' "$VALUE" | kgp-site env set NAME
kgp-site env unset NAME
kgp-site logs --tail 50                # needs logs
```

`env set` keeps only the first line of stdin; `--multiline` keeps all of it, for keys and certificates.

`env set` reads the value from stdin, or asks for it without echoing it. It refuses a value given as an
argument, so it never lands in your shell history. Names starting with `KGP_` are reserved.

Every command that acts on a site uses the `site` in `kgp.toml`; `--site NAME` picks another site you have access to.

## Domains and anything else

For sites set up by KG ProDesign, domains, new sites and certificates are set up by the owner. Ask through a
request (free sites have no custom domain, so their domain requests answer `plan_required`):

```sh
kgp-site requests create --type domain_add --site my-site --domain example.com
kgp-site requests create --type domain_primary --site my-site --domain example.com
kgp-site requests create --type domain_remove --site my-site --domain old.example.com
kgp-site requests create --type other --site my-site --note "What you need"
kgp-site requests list --site my-site --status open
```

`requests list` shows each request's status: open, approved, running, done, failed or declined.

## CI

Use a deploy token. In the console, open your site's Deploy tokens tab and create one: give it a label, choose
`deploy` (and `publish` if CI should publish), and choose a lifetime of 30, 90 or 365 days. The token is shown once.
Store it as a secret in your CI system, never in the repository, and set `KGP_SITE_TOKEN` to it. It takes the
place of the keychain.

- A deploy token works for that one site only. It deploys and, if you gave it `publish`, publishes; `status`,
  `releases list`, `link` and `whoami` work too. Anything else answers exit 3 `deploy_token_scope`: sign in with
  `kgp-site login` on your own machine for that.
- It stops at once when you revoke it on the Deploy tokens tab, when it expires, or when you lose the permission
  it carries.
- Deploys with a deploy token, from GitHub Actions or from a CI job are recorded as deployed from CI.
- When the token has 14 days or less left, `deploy` prints a warning on stderr, and `deploy --json` always reports
  `token_expires_at`. Create a new token before then and replace the secret.
- `kgp-site login` never stores a deploy token.

On GitHub, the official Action does all of this and comments the preview address on each pull request:
https://github.com/KGProDesign/sitepage-deploy

Any other CI system runs the same commands with `KGP_SITE_TOKEN` set:

```sh
npx -y @kgprodesign/site-cli deploy --json          # a draft, with preview_url
npx -y @kgprodesign/site-cli deploy --prod --json   # needs a token with publish
```

Where no keychain exists, such as some containers, the CLI stores the token in
`~/.config/kgp-site/credentials.json` with mode 0600 and prints a warning. `KGP_SITE_CONFIG_DIR` changes the
folder.

## Revoking a device

In the console, open Account → CLI devices and press Revoke next to the device. The token stops working at once.
Revoke a device you lost, a token you pasted somewhere by mistake, or a CI token you no longer use. The site's
owner can also revoke all of your devices.

Personal tokens from `kgp-site login` expire after 90 days. Run `kgp-site login` again then. Deploy tokens are
listed and revoked on each site's Deploy tokens tab instead.

## Output and exit codes

Every command takes `--json`. Then stdout holds one JSON object: the result, or `{error, message, details, hint}`
on failure. Progress goes to stderr. The token never appears in any output.

Every result ends with `next`: the next useful steps, in order, each a `label` with a `command` to run or a `url`
to read. Human output ends with the same steps under "Next:". Placeholders such as `SITE` and `RELEASE` stand for
your own values.

[CONTRACT.md](https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/CONTRACT.md) is the source of truth for the result keys of every command, the error shape, the exit
codes and the stable error codes. From 1.0.0 they change only in a major release.

| Code | Meaning |
|---|---|
| 0 | Success |
| 1 | Other failure |
| 2 | Usage error, including a deploy that is not static only |
| 3 | Not signed in, token revoked or expired, or not allowed |
| 4 | The build command failed |
| 5 | Upload failed; run the same deploy again to resume |
| 6 | Publish failed |
| 7 | Configuration, quota or plan: an error in `kgp.toml` (`no_site_line`: run `kgp-site link --site SITE`), the site's disk quota, a free plan limit (`plan_required`), paused sign-ups (`self_serve_paused`), a site on hold (`site_on_hold`) or a draft held for review (`content_held`) |

When the host is busy (`too_many_in_flight`, `rate_limited`, `locked`), the CLI waits and retries by itself.

## Use from an MCP client

`kgp-site mcp` runs an MCP server on stdio, so an AI app that speaks MCP can use SitePage without a terminal of
its own. Add it to your app's MCP settings with this command:

```sh
npx -y @kgprodesign/site-cli@1 mcp
```

Sign in first with `kgp-site login` in a terminal (or set `KGP_SITE_TOKEN`). The server uses the same sign-in,
permissions and refusals as the CLI, and each tool returns the same JSON as the matching command, including `next`.

| Tool | Does |
|---|---|
| `whoami`, `sites_list` | Your account, sites and permissions |
| `status`, `releases_list`, `logs`, `requests_list` | Read a site's releases, logs and your requests |
| `link` | Link a folder to a site (`dir`, `site`) |
| `deploy` | Build and upload a draft from `dir`; it reports `preview_url` and never publishes |
| `releases_publish`, `releases_rollback` | Publish or roll back (needs `publish`); only when you ask |
| `requests_create` | Ask for a domain to be added, made primary or removed |

What it leaves out, and why:

- No login or logout: signing in needs you to confirm a code in your browser, in a terminal you can see.
- No `env set` or `env unset`: secret values must not pass through an AI chat. Set them in a terminal.
- No production deploy: `deploy` is always a draft, and publishing is its own tool.

Config snippets for each AI app: https://docs.sitepage.app/ai/any-ai/

## Using kgp-site from an AI tool

See [AI rules](/reference/ai-rules/).

## License

MIT © KG ProDesign LLC. See [LICENSE](https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/LICENSE). The CLI is open tooling; the SitePage platform it deploys to is a
hosted service.

## Next step for your human

Keep this page open while your AI works, and check each command it runs against the list here.

## Next command

```sh
kgp-site --help
```
