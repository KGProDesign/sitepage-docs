---
title: Logs
description: Read the most recent log lines for your site with kgp-site logs.
kind: how-to
---

`kgp-site logs` prints the most recent log lines the host keeps for your site.

## Read the latest lines

```sh
kgp-site logs --tail 50 --json
```

- `--tail N` sets how many lines: 50 by default, at most 500.
- `--site NAME` reads another site you have access to; otherwise the `site` in `kgp.toml` is used.
- The result has `site` and `lines`, an array of text lines. An empty array means there is nothing to show.

## Permission

Reading logs needs the `logs` permission. Without it, the command exits 3 `forbidden` with `details.missing`. Tell
your human to ask the site's owner.

## What your human approves

- Nothing to approve: reading logs changes nothing. Do not paste log lines that could hold personal data into a
  public place.

## Next step for your human

If the logs show an error you cannot explain, send the lines to the site's owner.

## Next command

```sh
kgp-site status --json
```
