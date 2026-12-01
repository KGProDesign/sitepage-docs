---
title: Limits
description: "The limits that apply to every SitePage site: static files only, disk quota, releases, tokens, refusals."
kind: reference
---

The limits below apply to every site and every customer account. When one is reached, the CLI says so with an exit
code and an error code.

## Free plan

A free account (self-serve sign-up at `https://console.sitepage.app/sign-up`) has these limits on top of the ones
below:

| Limit | Free plan |
|---|---|
| Sites | 1, at `NAME.sitepage.app` |
| Disk quota | 100 MB |
| Files | static only, like every site |
| Custom domain | none; paid plans will add them |
| Badge | a "Hosted on SitePage · Report" line is added before `</body>` in each HTML page |

- **Names.** A site name uses a-z, 0-9 and hyphens, at most 35 characters, and cannot be a reserved word such as
  `docs`, `console`, `report`, `login` or a brand name. Names starting `xn--` are refused.
- **Content checks.** Every deploy to a free site is checked for a few warning signs: a password or card-number
  field, a form that sends data to another website, several phrases common on phishing pages, or a program file such
  as `.exe` or `.apk`. A deploy that trips them is still built, but stays a draft "held for a quick review":
  `kgp-site deploy --json` shows `checks.state: "held"` with the rule ids, and publishing it answers exit 7
  `content_held`. A person looks soon. You can keep deploying drafts in the meantime; do not retry the publish.
- **Holds.** A site can be put on hold under the [Acceptable Use Policy](https://sitepage.app/aup/), for example
  after a report. It then shows a placeholder, and deploys and publishing answer exit 7 `site_on_hold` until the hold
  is cleared. Check your email.
- **Account cap.** SitePage has a limited number of free accounts for now. When they are full, the sign-up page says
  so. You can still read the [guides](/start-here/), use the [templates](/templates-and-init/) and the CLI without an
  account, and churches can start at the [church hub](https://churchai.sitepage.app/start/). Updates about new
  accounts are optional, from the link on the sign-up page.

### Refusals on the free plan

All of these are exit 7 (configuration, quota or plan). Report the message and hint to your human; do not retry.

| Code | Meaning |
|---|---|
| `plan_required` | The free plan has one site and no custom domain. `details.limit` says which. |
| `self_serve_paused` | Sign-ups and new free sites are paused for now. |
| `site_on_hold` | The site is on hold under the Acceptable Use Policy. |
| `content_held` | The draft is held for a quick review. |
| `quota_exceeded` | The deploy would go over the site's quota (see Disk quota). |

`kgp-site sites create` also answers exit 2 `invalid_site_id` (a reserved or invalid name) or `site_exists` (pick
another name), and exit 3 `not_self_serve` for an account whose sites KG ProDesign sets up.

## Static files only

Deploys hold static files. A `functions/` folder, any `.htaccess` file, server script files (`.php`, `.cgi`, `.py`,
`.sh` and similar), `.user.ini`, `php.ini`, and names that end in a space or a dot stop the deploy before upload:
exit 2 `static_only`, with the files in `details.files`. See [Link and deploy](/link-and-deploy/).

## Disk quota

| Limit | Value |
|---|---|
| Default quota per site | 1 GiB |
| Range the owner can set | 64 MiB to 50 GiB |

- The quota counts the site's releases, its live files and its stored data. Files already on the host are counted
  once.
- A deploy that would go over stops before any upload with exit 7 `quota_exceeded`. Its `details` has
  `quota_bytes`, `used_bytes` and `shortfall_bytes`. Report the numbers: the site's owner raises the quota or deletes
  releases. Running the deploy again does not help.

## Releases

The host keeps the newest 5 releases plus the live, previous and pinned ones. Older releases are deleted, which also
frees disk space. See [Releases and rollback](/releases-and-rollback/).

## Redirects and headers

At most 500 redirects and 100 header blocks per deploy, and header values of at most 1024 characters. See
[Redirects and headers](/redirects-and-headers/).

## Sign-in and tokens

| Limit | Value |
|---|---|
| Sign-in code lifetime | 10 minutes |
| Token lifetime | 90 days, then sign in again |
| Live tokens per user | 20 |

A token that is revoked or expired is exit 3 `token_invalid`: your human runs `kgp-site login` again.

## Busy host

When the host is busy (`too_many_in_flight`, `rate_limited`, `locked`), the CLI waits and retries by itself. If it
still fails, report the message. Do not loop the command.

## Refusals count

Every refusal (exit 3) counts toward a limit of 20 a minute per network. Past it, the CLI and your human's console
are both refused until the minute ends. Do not probe commands or sites you were refused.

## Next step for your human

If a limit blocks your site, ask the site's owner about it and send them the error's `details`.

## Next command

```sh
kgp-site whoami --json
```
