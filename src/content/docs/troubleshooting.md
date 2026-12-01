---
title: Troubleshooting
description: What each kgp-site exit code and error means, and what to do next.
kind: how-to
---

Every `kgp-site` command exits with a code. With `--json`, a failure prints one object:
`{error, message, details, hint}`. Decide by the exit code first, then read `error` and `details`. Never parse
stderr: it holds progress and build output only.

Two rules hold for every error below:

- Do not retry in a loop. The CLI already waits and retries when the host is busy.
- Do not probe. Every refusal (exit 3) counts toward a limit of 20 a minute per network, and past it your human's
  console is refused too until the minute ends.

## Exit codes

<!-- BEGIN GENERATED exit-codes -->

| Code | Meaning | What to do |
|---|---|---|
| 0 | Success | Read the result. |
| 1 | Other failure | Report `message`. |
| 2 | Usage error, or `static_only` | Fix the arguments. For `static_only`, see rule 6. |
| 3 | Sign-in or permission | See rule 10, and rule 15 for `deploy_token_scope`. |
| 4 | Build failed | Fix the build locally. Nothing was uploaded. |
| 5 | Upload failed | Run the same deploy again. It resumes and uploads only what is missing. |
| 6 | Publish failed | Report the message. The previous release is still live. |
| 7 | Configuration, quota or plan | Fix `kgp.toml` as the message says. For `no_site_line`, run `kgp-site link --site SITE`. For `quota_exceeded`, report the numbers in `details`; the site's owner raises the quota or deletes releases. For `plan_required` (free plan: one site, no custom domain), `self_serve_paused`, `site_on_hold` and `content_held`, report the message and hint; do not retry, and do not loop on `content_held`. |

<!-- END GENERATED exit-codes -->

## static_only (exit 2)

The folder holds something a static site may not: a `functions/` folder, an `.htaccess` file, a server script
such as `.php`, `.cgi`, `.py` or `.sh`, a `.user.ini` or `php.ini` file, or a name that ends in a space or a dot.
Nothing was uploaded. `details.files` lists the files.

- Do: report the files to your human. Remove them if the site does not need them.
- Do not: rename them to get past the check.
- If the site needs server code, ask your human, and with their consent ask the owner:

```sh
kgp-site requests create --type other --site SITE --note "The contact form needs a server function" --json
```

See [Link and deploy](/link-and-deploy/) for the full static-only list.

## not_signed_in and token_invalid (exit 3)

`not_signed_in` means no token is stored on this computer and `KGP_SITE_TOKEN` is not set. `token_invalid` means
the token is malformed, revoked or expired. Tokens expire after 90 days.

- Do: ask your human to sign in. They confirm the code in their own browser.
- Do not: read the keychain or `credentials.json`, or retry the command.

```sh
kgp-site login --json
```

See [Sign in](/sign-in/).

## forbidden (exit 3)

The account has no access to the site, or lacks a permission. `details.missing` names the permission, such as
`deploy`, `publish`, `env` or `logs`.

- Do: tell your human which permission is missing, and that the site's owner grants it in the console.
- Do not: retry, or try another command or site to get around it.

```sh
kgp-site whoami --json
```

## no_site and no_site_line (exit 2 and 7)

`no_site` (exit 2): no `--site` was given and no `kgp.toml` names a site. `no_site_line` (exit 7): `kgp.toml`
exists but has no `site` line yet. Both are fixed by linking the folder:

```sh
kgp-site link --site SITE --json
```

## quota_exceeded (exit 7)

The deploy would take the site past its disk quota. `details` has the numbers. Nothing was published.

- Do: report the numbers to your human. The site's owner raises the quota or deletes releases.
- Do not: delete files from the site to squeeze under the limit without asking.

See [Limits](/limits/).

## Other exit 7 errors

Exit 7 also means a configuration error in `kgp.toml`, such as a redirect or header the host does not accept. Fix
`kgp.toml`, `_redirects` or `_headers` as the `message` says. [Redirects and headers](/redirects-and-headers/)
lists the rules.

## Build failed (exit 4)

The build command in `kgp.toml` failed. Nothing was uploaded. The build output went to stderr.

- Do: run the build locally, fix it, then deploy again.
- Do not: deploy with `--no-build` to skip a broken build unless the publish folder already holds a good build.

## Upload failed (exit 5)

The upload stopped part way.

- Do: run the same deploy command again. It resumes and uploads only what is missing.

```sh
kgp-site deploy --json
```

## Publish failed (exit 6)

The release could not be made live. The previous release is still live, so the site did not break.

- Do: report the `message` to your human. Check what is live with `kgp-site status --json`.
- Do not: publish again in a loop.

## too_many_in_flight, rate_limited and locked

The host is busy. The CLI waits and retries by itself.

- Do: if the command still fails, report the `message`.
- Do not: loop the command.

## Next step for your human

If an error keeps coming back, send its `message` and exit code to the site's owner.

## Next command

```sh
kgp-site status --json
```
