---
title: Move from Netlify
description: Move a static Netlify site to SitePage, keeping _redirects and _headers.
kind: how-to
---

SitePage reads the same `_redirects` and `_headers` files a Netlify site uses, so a static site moves with few
changes.

## Before you start

- What can move: the static files your build writes (HTML, CSS, JavaScript, images, fonts).
- What cannot: server code. SitePage hosts static files only.
- The site on SitePage must exist, and your account needs `deploy` on it (and `publish` to go live). Ask the
  site's owner if `kgp-site sites --json` does not list it.

## What changes

| On Netlify | On SitePage |
|---|---|
| Build command and publish folder (`netlify.toml` `[build]`) | `[build]` `command` and `publish` in `kgp.toml` |
| `_redirects` in the publish folder | The same file. Read by the host, not served. |
| `_headers` in the publish folder | The same file, for the header names SitePage allows. |
| `[[redirects]]` and `[[headers]]` in `netlify.toml` | `[[redirects]]` in `kgp.toml` or `_redirects`, and `_headers` |
| A `netlify/functions` or `functions/` folder | Not supported. Remove it, or ask the owner with a request. |
| A redirect that proxies (status 200) to an outside URL | Not supported. A 200 rewrite must point at a path on your site. |
| `http://` redirect targets, query string matches | Not supported. Use `https://` targets and path rules. |
| Headers outside the allowed list | Not supported. See [Redirects and headers](/redirects-and-headers/). |
| Edge features, forms, identity | Not supported. Ask the owner if you need one. |

## Steps

1. SitePage does not read `netlify.toml`. Note its build command and publish folder; steps 3 and 4 put them in
   `kgp.toml`.
2. Remove any functions folder from the publish folder. `kgp-site deploy` stops if one is there.
3. Link the folder to your site. This writes `site = "NAME"` to `kgp.toml`; `--publish DIR` sets the build
   output folder when the file is new.
4. Add your build command under `[build]` in `kgp.toml`, for example `command = "npm run build"`.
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

Review the draft's release id and approve the publish, then decide when to move the domain.

## Next command

```sh
kgp-site deploy --json
```
