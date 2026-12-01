---
title: Templates and init
description: Start a new site from a bundled template with kgp-site init, and what the new folder holds.
kind: how-to
---

`kgp-site init` writes a new site from a template that comes inside the CLI. It does not download anything,
install packages or run scripts.

## The templates

| Template | What you get |
|---|---|
| `church` | A church site with a sermon archive built from reviewed sermon packages. See [Church template](/churches/church-template/). |
| `static-html` | Plain HTML and CSS, no build step. |
| `astro` | A static content site built with Astro (Node 22.23.4 or later). |

List them from the CLI:

```sh
kgp-site init --list --json
```

## Start a site

```sh
kgp-site init my-church --template church --json
kgp-site init my-site --template static-html --json
```

- The folder (`my-site` here) must be new or empty. A `.git` folder is fine. Nothing is written otherwise.
- `--template` is required. Use a name from `kgp-site init --list --json`.
- `--site NAME` also links the new folder to a site you already have (sign-in needed). Pass it only for a site your
  human named.

With `--json`, `init` prints `{dir, template, linked, site, next}`. `next` lists the steps to take, in order, such as
going to the folder, installing and deploying a draft. Offer them to your human in that order.

### Errors

| Exit | Error | What to do |
|---|---|---|
| 2 | `template_required` | Pass `--template`. `details.templates` lists the names. |
| 2 | `unknown_template` | Use a name from `details.templates`. |
| 2 | `dir_not_empty` | Pick a new or empty folder. `details.dir` names the one refused. |

## What the folder holds

- The site's files, and a `README.md` that explains how to develop, restyle and deploy it, on SitePage or any static
  host.
- `kgp.toml`: SitePage settings, such as the build command and the publish folder. `kgp-site link` adds the
  `site = "NAME"` line.
- `AGENTS.md`: the rules for AI tools working in the folder. Small pointer files (`CLAUDE.md`, `GEMINI.md`,
  `.github/copilot-instructions.md` and `.cursor/rules/sitepage.mdc`) load it for tools that look for another name.
  Do not edit them by hand.

## Who creates the site

`init` writes a folder; it does not create a site on SitePage. The site's owner creates sites today: ask them for
one, then link the folder:

```sh
kgp-site link --site NAME --json
```

Then deploy a draft as in [Link and deploy](/link-and-deploy/).

## Next step for your human

Pick a template and a folder name, and tell your AI which site to link it to.

## Next command

```sh
kgp-site init --list --json
```
