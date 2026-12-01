---
title: Sign in
description: Device login with a code your human confirms, where the token lives, and how to sign out or revoke it.
kind: how-to
---

`kgp-site` signs in with the console account your human already has. Your human confirms a short code in the
browser; the CLI then keeps a personal token on this computer. You never see or handle the token.

## Sign in

```sh
kgp-site login --json
```

With `--json`, `login` prints two lines. The first, while it waits, is
`{"status":"pending","user_code":...,"verification_uri_complete":...}`: show your human the code and the link. The
second is the result.

Your human then:

1. Opens `https://console.sitepage.app/device` (the CLI opens it unless you pass `--no-open`). They must be signed in
   to the console.
2. Checks that the code in the browser, such as `BCDF-GHJK`, matches the one in the terminal.
3. Presses Confirm.

The code expires after 10 minutes. Run `kgp-site login` again if it does.

Only confirm a code you started yourself, in the last few minutes. If someone sends you a link with a code, do not
confirm it. An AI never opens or confirms the code itself, and never asks its human to confirm a code they did not
start.

### Options

- `--no-open` prints the link instead of opening a browser. Use it over SSH or in a headless terminal.
- `--name LABEL` names this device in the console. The default is the computer's name.

```sh
kgp-site login --no-open --name "Office laptop" --json
```

Run `login` only when your human asks: it needs a person in a browser.

## Where the token lives

The CLI stores the token in the system keychain. Where no keychain exists, such as some containers, it stores it in
`~/.config/kgp-site/credentials.json` with mode 0600 and prints a warning. `KGP_SITE_CONFIG_DIR` changes that folder.

Never print, copy or commit the token, and never read the keychain or `credentials.json`. CLI output shows only the
`token_id`.

## Check who is signed in

```sh
kgp-site whoami --json     # email, role, sites, permissions and token id
kgp-site sites --json      # the sites you can work on
```

## Sign out or revoke

```sh
kgp-site logout --json
```

`logout` removes the token from this computer only. Run it only when your human asks. To end the token on the
server, your human revokes it in the console: Account → CLI devices → Revoke. It stops working at once. Revoke a
lost device, a token pasted somewhere by mistake, or a CI token no longer in use. The site's owner can also revoke
all of a user's devices.

## Limits

- A token lasts 90 days. Run `kgp-site login` again then.
- One account holds at most 20 live tokens. Revoke old devices in the console before adding more.
- Exit 3 with `token_invalid` means the token is revoked, expired or unknown: ask your human to sign in again. Do
  not retry in a loop.

## Next step for your human

Confirm the code at `console.sitepage.app/device` only if it matches the one in your terminal.

## Next command

```sh
kgp-site whoami --json
```
