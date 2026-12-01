---
title: Environment variables
description: List, set and unset a site's environment variables without ever putting a value on the command line.
kind: how-to
---

Environment variables are stored on the host, per site. Values are never shown again after you set them.

## List names

```sh
kgp-site env list --json
```

The result has `site` and `vars`: names only. Values are never shown, and you should not try to recover them.

## Set a variable

The value comes from stdin, or from a prompt that does not echo it. `env set` refuses a value given as an
argument, so it never lands in shell history or a transcript.

```sh
kgp-site env set NAME --json < value.txt
printf '%s' "$VALUE" | kgp-site env set NAME --json
```

- `env set` keeps only the first line of stdin. `--multiline` keeps all of it, for keys and certificates.
- Names starting with `KGP_` are reserved.
- The result has `site`, `name` and `set`.
- Never write a value into `kgp.toml`, the build or source files, and never paste one into a chat or a commit.

## Remove a variable

```sh
kgp-site env unset NAME --json
```

The result has `site`, `name` and `removed`.

## Permission

Listing, setting and unsetting need the `env` permission. Without it, the command exits 3 `forbidden` with
`details.missing`. Tell your human to ask the site's owner.

## Where the values are used

The values are stored on the host, not in your folder. When `kgp-site deploy` runs your build command, the build
gets your local shell environment, not the values stored on the host. If the build needs a value, set it in your
own shell for that build. Ask the site's owner what the stored values are used for on your site before you rely on
them.

## What your human approves

- Which values to store, and where the value file comes from. Your human can type a value at the hidden prompt
  instead of giving it to you.

## Next step for your human

Put the value in a file only you can read, or be ready to type it at the hidden prompt.

## Next command

```sh
kgp-site env list --json
```
