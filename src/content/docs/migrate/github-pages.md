---
title: Move from GitHub Pages
description: Move a GitHub Pages site to SitePage by deploying the built folder, with your 404.html.
kind: how-to
---

SitePage serves the built files of your site. It runs no build of its own on the host, so you build locally (or let
`kgp-site deploy` run your build command on your computer) and deploy the result.

## Before you start

- What can move: the folder of built HTML, CSS, JavaScript and images that GitHub Pages serves.
- The site on SitePage must exist, and your account needs `deploy` on it (and `publish` to go live).

## What changes

| On GitHub Pages | On SitePage |
|---|---|
| A Jekyll build on the host | No build on the host. Build on your computer: put the build command under `[build]` in `kgp.toml`, and `kgp-site deploy` runs it before uploading. |
| The `docs/` folder or a branch as the source | The folder named by `publish` in `kgp.toml` (for Jekyll, usually `_site`) |
| `404.html` at the root | The same file at the root of the publish folder |
| A `CNAME` file for a custom domain | A domain request to the owner (`kgp-site requests create --type domain_add`). |

## Steps

1. Build the site locally and note the output folder (for Jekyll, `_site`).
2. Keep `404.html` at the root of that folder.
3. Link the folder to your site with `--publish DIR` naming the output folder.
4. Add your build command under `[build]` in `kgp.toml`, or deploy an already built folder with `--no-build`.
5. Deploy a draft and check the release id and URL in the result.
6. When your human asks, publish the draft. Then ask the owner to move the old domain.

## Commands

```sh
kgp-site login --json
kgp-site link --site NAME --json
kgp-site deploy --json
# only when your human asks to go live:
kgp-site releases publish RELEASE_ID --json
# then ask the owner to move the old domain:
kgp-site requests create --type domain_add --site NAME --domain example.com --json
```

## Next step for your human

Open the old site and the draft side by side and approve the publish when they match.

## Next command

```sh
kgp-site deploy --json
```
