---
title: Sign up and create your free site
description: Sign up with Google, create your one free NAME.sitepage.app site with kgp-site, and deploy a draft.
kind: how-to
---

A free SitePage account has one site at `NAME.sitepage.app`: 100 MB, static files, no custom domain. Sign-up is a
browser step your human does; everything after it, your AI can run.

## 1. Sign up (your human, in a browser)

1. Open `https://console.sitepage.app/sign-up`.
2. Read the [Terms](https://sitepage.app/terms/), the [Privacy policy](https://sitepage.app/privacy/) and the
   [Acceptable Use Policy](https://sitepage.app/aup/), and tick the box.
3. Choose **Sign up with Google**. The Google account's email must be verified by Google.

The console opens with an empty dashboard. An AI tool never signs up for its human: it cannot tick the box or
answer Google for them.

## 2. Sign in from the terminal

```sh
kgp-site login --json
```

Your human confirms the code shown in the terminal at `console.sitepage.app/device`. See [Sign in](/sign-in/).

## 3. Create your site

```sh
kgp-site sites create NAME --json
```

`NAME` becomes `https://NAME.sitepage.app/`: a-z, 0-9 and hyphens, at most 35 characters, not a reserved word. The
result has `site`, `url`, `quota_bytes` and a `next` list. Add `--link` to link the current folder to the new site
in the same step. The site starts with a placeholder page until you publish.

A second `sites create` answers exit 7 `plan_required`: the free plan has one site. A taken or reserved name is
exit 2; pick another.

## 4. Start from a template or link a folder

```sh
kgp-site init my-site --template static-html --site NAME --json
```

Or, in a folder you already have:

```sh
kgp-site link --site NAME --json
```

[Templates and init](/templates-and-init/) lists the templates, including one for churches.

## 5. Deploy a draft

From the site's folder:

```sh
kgp-site deploy --json
```

The draft gets a [preview address](/guides/previews/). Your human publishes when they are happy
([Releases and rollback](/releases-and-rollback/)). If the result shows `checks.state: "held"`, the draft is held for
a quick review; see [Limits](/limits/#free-plan).

## If sign-ups are full

The sign-up page says so when SitePage's free accounts are full, or when sign-up is paused. Nothing else needs an
account: follow [Start here](/start-here/) to use the CLI and templates, and churches can start at the
[church hub](https://churchai.sitepage.app/start/). The sign-up page also offers optional updates.

## Next step for your human

Open `https://console.sitepage.app/sign-up`, tick the box, and continue with Google.

## Next command

```sh
kgp-site sites create NAME --json
```
