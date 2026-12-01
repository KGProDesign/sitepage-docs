---
title: Link and deploy
description: Link a folder to your site, deploy a draft release, and publish it when your human asks.
kind: how-to
---

Link the folder once, then deploy. A deploy makes a draft release; the live site changes only when your human asks
you to publish.

## Link the folder to a site

```sh
kgp-site sites --json                 # the sites you can work on
kgp-site link --site my-site --json   # writes site = "my-site" to kgp.toml
```

- `link` writes `site = "my-site"` to `kgp.toml`. If the folder already has a `kgp.toml`, only the `site` line
  changes.
- When `link` creates a new `kgp.toml`, `--publish DIR` sets the build output folder. The default is `dist`. Read the
  file it writes and fix anything that does not match the project.
- You can link only a site you have access to. A site you cannot see in `kgp-site sites --json` is not yours to
  link.
- The JSON result has `siteId`, `siteUrl`, `config_file` and `created` (true when it made a new `kgp.toml`).

Every command that acts on a site uses the `site` in `kgp.toml`. Without that line, a deploy stops with exit 7
`no_site_line`: run `kgp-site link --site SITE`.

## Deploy a draft

```sh
kgp-site deploy --json
```

- If `kgp.toml` has a build command, `deploy` runs it first. A failed build is exit 4, and nothing is uploaded.
- `--no-build` skips the build. `--dir DIR` deploys another folder. `--message TEXT` labels the release.
- The result has `release` (the release id), `url`, `published` (false for a draft), `state`, `files`, `uploaded`,
  `skipped` and `bytes_uploaded`. Report the release id and the URL to your human.
- An upload that fails is exit 5. Run the same deploy again: it resumes and uploads only what is missing.

```sh
kgp-site deploy --no-build --dir public --message "Spring update" --json
```

## Publish, when your human asks

Publish only when your human asks. Use the release id from the draft:

```sh
kgp-site releases publish RELEASE_ID --json
```

When your human asks for production directly, `kgp-site deploy --prod --json` builds, uploads and publishes in one
step. See [Releases and rollback](/releases-and-rollback/) for the release list and rollback.

## Permissions

| Action | Permission |
|---|---|
| Deploy a draft | `deploy` |
| `deploy --prod`, or publish a draft | `publish` |

The site's owner sets permissions in the console. A missing permission is exit 3 `forbidden`, and
`details.missing` names it. Tell your human to ask the site's owner for it. Do not retry and do not try another
command to get around it.

## Static files only

Deploys hold static files: HTML, CSS, JavaScript, images, fonts and other assets. `kgp-site deploy` stops before
uploading anything when the folder has:

- a `functions/` folder;
- an `.htaccess` file anywhere;
- a PHP or other server script file (`.php`, `.phtml`, `.phar`, `.cgi`, `.py`, `.sh` and similar), or a `.user.ini`
  or `php.ini` file;
- a file or folder name that ends in a space or a dot.

That is exit 2 `static_only`, and `details.files` lists the files. Report them to your human. Do not rename them to
get past the check. If the site needs server code, tell your human, and with their consent ask the owner:

```sh
kgp-site requests create --type other --site my-site --note "The contact form needs a server function" --json
```

Redirects and headers come from `_redirects`, `_headers` and `kgp.toml`: see
[Redirects and headers](/redirects-and-headers/).

## What your human approves

- Which site the folder is linked to.
- Publishing a draft, or deploying straight to production.
- Any request to the owner for server code.

## Next step for your human

Open the draft's URL from the deploy result, check the site, and say "publish" when it looks right.

## Next command

```sh
kgp-site deploy --json
```
