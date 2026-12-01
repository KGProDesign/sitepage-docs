---
title: Redirects and headers
description: Set redirects, rewrites and response headers with _redirects, _headers and kgp.toml, and the rules they follow.
kind: how-to
---

Redirects and headers come from three places: the `_redirects` and `_headers` files at the root of the publish
folder, and `kgp.toml`. `kgp-site deploy` checks every rule before it uploads anything. A rule the host does not
accept stops the deploy with exit 7 and a message naming the file and line.

## `_redirects`

One rule per line: the path, the target, then the status.

```plaintext title="_redirects"
/old-page        /new-page/          301
/blog/*          /news/:splat        301
/home            /                   302!
/app/*           /app/index.html     200
/private/*       /404.html           404
```

- `200` is a rewrite: the visitor stays on the address and gets the other file from the same release.
- `!` after the status forces the rule: it applies even when a file exists at that path.

## `_headers`

A path on its own line, then indented `Name: value` lines. A `/*` block applies to every path, as in the templates.

```plaintext title="_headers"
/*
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
```

`_redirects` and `_headers` are read at deploy time and are not served as files.

## `kgp.toml`

```toml
site = "my-site"
spa = false

[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/docs/*"
to = "/guides/:splat"
status = 301
```

- Headers go in `_headers`.
- `[[redirects]]` take `from`, `to`, `status` and `force` (true or false).
- `spa = true` serves the root `index.html` for any path without a file extension that matches nothing else.
  `kgp-site link` writes `spa = true` when it creates a new `kgp.toml`. The templates set `spa = false`, for a site
  with real pages and its own `404.html`.

## The rules

These are the host's limits for customer deploys. Anything else ends in exit 7.

- **Statuses:** 301, 302, 307 and 308 redirect; 404 and 410 answer with that status; 200 is a rewrite to a file in
  the same release.
- **Paths** (`from` and `_headers` paths) start with `/` and use only letters, digits and `. _ ~ - / * :`, at
  most 256 characters. `*` is allowed only as the last segment, and `:name` only as a whole segment. The matched part
  of `*` is `:splat` in the target.
- **Targets** (`to`) are a path in the site, or `https://` and a host name. Not allowed: `http://`, a query string,
  a port, user info, a target starting with `//`, and a 200 rewrite to another site (no proxying to an external
  URL). Rules that match on a query string are not supported.
- **Header names** must be one of these 13:
  `Cache-Control`, `Content-Security-Policy`, `Content-Security-Policy-Report-Only`, `Permissions-Policy`,
  `Referrer-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Access-Control-Allow-Origin`,
  `Cross-Origin-Opener-Policy`, `Cross-Origin-Embedder-Policy`, `Cross-Origin-Resource-Policy`, `Link`,
  `X-Robots-Tag`.
  <!-- Header names copied from HEADER_NAMES in packages/kgp-core/src/rewrite/structured.ts (2026-11-30). -->
- `Strict-Transport-Security` and `Set-Cookie` are refused.
- **Header values** use printable ASCII without `"`, `%`, `{` or `\`, at most 1024 characters, and may not start
  with `expr=` or `env=`.
- **Counts:** at most 500 redirects and 100 header blocks.

## Routing order

For each request, the first match wins:

1. Forced redirects (`force = true`, or a status with `!` in `_redirects`).
2. A file in the release, served as is. A folder serves its `index.html`, so `/about/` serves `about/index.html`.
3. Other redirects, only when no file matched.
4. The single-page-app fallback when `spa` is on, then 404. A missing path gets the release's own `404.html` when it
   has one.

Files under `/assets/` are cached for a year, so give them content-hashed names. Everything else is checked again on
every request.

## What your human approves

- Redirects that move or remove pages people may have bookmarked.
- Header changes, especially `Content-Security-Policy`, which can break scripts or fonts.

## Next step for your human

Check the redirects and headers in the draft before you ask for it to be published.

## Next command

```sh
kgp-site deploy --json
```
