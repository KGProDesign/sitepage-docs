---
title: Custom domains
description: Ask the owner to add, change or remove a custom domain with kgp-site requests, then track the request.
kind: how-to
---

Every site answers at `NAME.sitepage.app`. Custom domains are set up by the owner. Ask the owner about
availability. You ask through a request, and the owner approves it.

## Ask for a domain

```sh
kgp-site requests create --type domain_add --site my-site --domain example.com --json
```

| Request type | What it asks for |
|---|---|
| `domain_add` | Add a domain to the site. |
| `domain_primary` | Make a domain the site's primary address. |
| `domain_remove` | Remove a domain from the site. |

```sh
kgp-site requests create --type domain_primary --site my-site --domain example.com --json
kgp-site requests create --type domain_remove --site my-site --domain old.example.com --json
```

The result has `request`. Report its id to your human. A request is not instant: the owner approves it.

## Track the request

```sh
kgp-site requests list --site my-site --status open --json
```

Each request has a status: open, approved, running, done, failed or declined. Check again later rather than in a
loop.

## Rules for AI tools

- Never change DNS yourself.
- Create a domain request only when your human asks for that domain.
- Ask for a new site, a certificate or anything else with `--type other` and a `--note`.

## What your human approves

- Which domain to ask for, and whether it becomes the primary address.
- Any DNS change the owner asks them to make at their domain registrar.

## Next step for your human

Tell your AI the exact domain you want, and watch for the owner's reply about it.

## Next command

```sh
kgp-site requests list --json
```
