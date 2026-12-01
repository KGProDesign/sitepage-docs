---
title: Move from Vercel
description: Move a static Vercel site to SitePage, turning vercel.json rules into _redirects and _headers.
kind: how-to
---

SitePage hosts the static output of your build. Rewrites, redirects and headers move into `_redirects`,
`_headers` or `kgp.toml`.

## Before you start

- What can move: static output only (HTML, CSS, JavaScript, images, fonts). A framework that can export a static
  site works when you build it that way.
- What cannot: serverless and API routes. SitePage runs no server code.
- The site on SitePage must exist, and your account needs `deploy` on it (and `publish` to go live).

## What changes

| On Vercel | On SitePage |
|---|---|
| Build command and output folder | `[build]` `command` and `publish` in `kgp.toml` |
| `rewrites` in `vercel.json` | Lines with status `200` in `_redirects`, to a path on your site |
| `redirects` in `vercel.json` | Lines with status `301` or `308` (or `302`, `307`) in `_redirects` |
| `headers` in `vercel.json` | Blocks in `_headers`, for the header names SitePage allows |
| An `api/` folder or serverless functions | Not supported. Remove them, or ask the owner with a request. |
| A rewrite to an outside URL | Not supported. A 200 rewrite must point at a path on your site. |

The rules for each file are on [Redirects and headers](/redirects-and-headers/).

## Steps

1. Make your build write static files only, and note the output folder.
2. Move each `vercel.json` rewrite, redirect and header into `_redirects` and `_headers` in the output folder (or
   into `kgp.toml`). SitePage does not read `vercel.json`.
3. Link the folder to your site, with `--publish DIR` naming the output folder.
4. Add your build command under `[build]` in `kgp.toml`.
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

Check that every old rewrite and redirect has a line in `_redirects`, then approve the draft.

## Next command

```sh
kgp-site deploy --json
```
