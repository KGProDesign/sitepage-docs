---
title: Previews
description: Every draft gets its own preview address. Send it to your client, then publish when they approve.
kind: how-to
---

Every draft release gets a preview address of its own, so your human can see the draft before it goes live. The
live site does not change until someone publishes.

## Get a preview link

```sh
kgp-site deploy --json
```

The result has `preview_url` beside `url`:

- `preview_url` is the draft's own address, `https://SITE--RELEASE.sitepage.app/`, with the release id in lower
  case. Report it to your human.
- `url` is the live site. A draft does not change it.

`kgp-site releases list --json` shows `preview_url` for each release that still has one. A published release has
none: its address is the live site.

## Unlisted, not private

A preview address carries a long random part, and every preview response sends `X-Robots-Tag: noindex`, so search
engines leave it out. But anyone who has the link can open it. Do not put anything in a draft that the public must
not see, and never tell your human a preview is private.

## What a preview serves

- The draft's own files.
- The draft's own redirects and headers from `kgp.toml` and `_headers`, and its own 404 page.
- Nothing from the live release.

## When a preview stops

A preview lasts as long as its release. It stops when:

- newer releases push it out: the host keeps the newest 5 releases plus the live, previous and pinned ones;
- you have 3 unpublished drafts and deploy again: drafts older than an hour are removed to make room, and if none
  is that old the deploy is refused with `too_many_pending`;
- the release is deleted, or the site is paused.

Someone with the `publish` permission can pin a release in the console to keep it and its preview.

## Sites without previews

- A site whose name is longer than 35 characters, because the preview address would be too long. The result then
  has `preview_url: null` and `preview_unavailable: "site_id_too_long"`.
- Releases with server code have no preview. Customer deploys are static only, so this applies only to sites the
  owner runs.

## Previews in pull requests

The [GitHub Action](/guides/ci/) deploys a draft for each pull request and keeps one comment on it with the
preview link.

## Next step for your human

Send the preview link to your client. Publish only when they approve.

## Next command

```sh
kgp-site releases publish RELEASE_ID --json
```
