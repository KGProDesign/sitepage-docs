---
title: Deploy from CI
description: Deploy drafts with preview links from pull requests and publish from main, with a per-site deploy token.
kind: how-to
---

Let GitHub deploy for you: a draft with a preview link on every pull request, and a publish on every push to the
default branch. CI uses a deploy token: a key for one site that can only deploy and, if you allow it, publish.

## Create a deploy token

Your human does this in the console, because only a person can create tokens:

1. Open the site, then the **Deploy tokens** tab.
2. Give the token a label (for example the repository name), choose a lifetime of 30, 90 or 365 days, and tick
   **publish** only if pushes to the default branch should go live.
3. Copy the token. It is shown once.

A deploy token works for that one site only, and only to deploy and (if granted) publish. It never reaches env
vars, logs, requests or the console. It stops at once when it is revoked, when it expires, or when the person who
created it loses the permission. A site holds at most 10 deploy tokens.

## Add it to GitHub

In the repository: Settings, Secrets and variables, Actions, New repository secret. Name it `SITEPAGE_TOKEN` and
paste the token. Never put the token in a file, a commit or a workflow.

## Add the workflow

Save this as `.github/workflows/sitepage.yml`:

```yaml
# Deploy to SitePage: a draft with a preview link on every pull request, published on each push to main.
# Save as .github/workflows/sitepage.yml and add the repository secret SITEPAGE_TOKEN (a deploy token for the site,
# created in the SitePage console). Guide: https://docs.sitepage.app/guides/ci/
name: SitePage

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read
  pull-requests: write

concurrency:
  group: sitepage-${{ github.ref }}

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
        with:
          node-version: "22"
          package-manager-cache: false
      - name: Install dependencies
        if: hashFiles('package-lock.json') != ''
        run: npm ci
      - uses: KGProDesign/sitepage-deploy@v1
        with:
          token: ${{ secrets.SITEPAGE_TOKEN }}
          publish: true
```

The repository needs a `kgp.toml` with a `site` line (`kgp-site link --site SITE` writes it), or pass the `site`
input to the action. The action's README lists every input and output:
https://github.com/KGProDesign/sitepage-deploy

## What happens

- **Pull request:** a draft deploy. The action keeps one comment on the pull request with the preview link and
  updates it on each push. The preview is unlisted, not private: anyone with the link can open it. See
  [Previews](/guides/previews/).
- **Push to the default branch, with `publish: true`:** the deploy is published (`--prod`). The token needs the
  `publish` permission.
- **Any other push:** a draft.
- Outputs `release`, `preview_url`, `url`, `site` and `published` are there for later steps.

## Permissions and forks

- `contents: read` checks out the code. `pull-requests: write` lets the action write the comment. Without it the
  deploy still runs and the action prints a warning.
- Pull requests from forks get no secrets. The action then prints a notice and skips the deploy, so the
  contributor's pull request does not fail.
- Never switch to `pull_request_target` with a checkout of the pull request's code. That would run untrusted code
  with your token.

## Expiry and rotation

From 14 days before the token expires, each run prints a warning. Create a new deploy token, update the
`SITEPAGE_TOKEN` secret, then revoke the old token in the console. Revoking a token stops every workflow that uses
it at once.

## Other CI systems

Any CI can run the CLI itself. Store the token in the CI's secret store as `KGP_SITE_TOKEN`, then run:

```sh
npx -y @kgprodesign/site-cli@1.2.0 deploy --json
```

Add `--prod` only on the branch that should go live. The CLI marks the release as deployed from CI.

## Limits that matter in CI

- Every refusal (exit 3) counts toward a limit of 20 a minute per network. A revoked or expired token fails once
  per run. Do not retry exit 3 in a loop.
- You can hold 3 unpublished drafts. Past that, drafts older than an hour are removed to make room, and if none is
  that old the deploy is refused with `too_many_pending`. Close or merge old pull requests, or publish.

## Next step for your human

Create the deploy token in the console and save it as the SITEPAGE_TOKEN secret.

## Next command

```sh
kgp-site deploy --json
```
