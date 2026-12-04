---
title: Releases and rollback
description: See which release is live, list releases, publish a draft and roll back to the previous release.
kind: how-to
---

Every deploy makes a release. One release is live at a time. Publishing and rolling back change which one, and both
need the `publish` permission.

## See what is live

```sh
kgp-site status --json
```

The result has `siteId`, `siteUrl`, `liveRelease`, `previousRelease`, `lastPublishedAt` and `latestRelease`. When
`latestRelease` is not `liveRelease`, the newest release is not live.

## List releases

```sh
kgp-site releases list --limit 10 --json
```

The result has `siteId` and `releases`. Use it to find a release id, or to show the user what was deployed and
when.

## Publish a draft, when the user asks

```sh
kgp-site releases publish RELEASE_ID --json
```

Run this only when the user asks. The result has `liveRelease` (now the one you published) and `previousRelease`.
A publish that fails is exit 6, and the previous release is still live: report the message.

## Roll back, when the user asks

```sh
kgp-site releases rollback --json
```

This publishes the previous release again. Run it only when the user asks. Environment variables are not part of
a release, so a rollback keeps today's values.

## How long releases are kept

The host keeps the newest 5 releases plus the live, previous and pinned ones, and deletes older releases. A release
that is gone can no longer be published: deploy again.

## What you approve

- Every publish and every rollback. A draft never goes live by itself.

## Next step for you

Tell your AI which release to make live, or ask it to roll back if the live site is wrong.

## Next command

```sh
kgp-site releases list --json
```
