---
title: Move from a cPanel host
description: Move the static files from a public_html folder to SitePage, rewriting .htaccess redirects.
kind: how-to
---

This guide is for a site that lives with another web host today, in a cPanel account where the files sit in
`public_html`. SitePage takes the static files from that folder. It does not accept `.htaccess` files or PHP.

## Before you start

- What can move: HTML, CSS, JavaScript, images, fonts and other static files.
- What cannot: PHP, other server scripts, `.htaccess` files, `.user.ini` and `php.ini`. A site built on PHP
  (for example a CMS) does not move this way.
- The site on SitePage must exist, and your account needs `deploy` on it (and `publish` to go live).

## What changes

| On your old cPanel host | On SitePage |
|---|---|
| Files in `public_html` | Files in your publish folder (`publish` in `kgp.toml`) |
| `.htaccess` redirects | Lines in `_redirects` (see [Redirects and headers](/redirects-and-headers/)) |
| `.htaccess` headers | Blocks in `_headers`, for the header names SitePage allows |
| `.php` files, `cgi-bin` | Not supported. Remove them, or ask the owner with a request. |
| Email accounts, databases | Not part of SitePage hosting. |

## Steps

1. Download the files from `public_html` into a new folder on your computer.
2. Delete every `.htaccess`, `.user.ini` and `php.ini` file and every server script. `kgp-site deploy` stops and
   lists any that remain.
3. Rewrite each redirect from `.htaccess` as a line in `_redirects`, for example `/old-page /new-page/ 301`.
4. Link the folder to your site with `--publish DIR` naming the folder that holds the files (use `.` when it is
   the folder itself).
5. Deploy a draft with `--no-build` (there is no build step) and check the release id and URL in the result.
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

Make sure the old host keeps the site up until the domain request is done.

## Next command

```sh
kgp-site deploy --no-build --json
```
