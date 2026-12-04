---
title: SitePage docs
description: Static hosting your AI can operate. Start here, then deploy a draft with the kgp-site CLI.
kind: start
---

SitePage is static hosting at `NAME.sitepage.app` that your AI assistant can run from your own folder with one
CLI, `kgp-site`. Every command has a stable `--json` result, a documented exit code and the next step to take. Your
assistant deploys a draft, shows you the link, and publishes only when you say so.

## Who it is for

- **People and small organisations** who want a website and work through the AI tool they already use. You do
  not need to be a developer.
- **Developers deploying a static site**: HTML, CSS, JavaScript, images and fonts, built locally or with no build
  at all.

## Give this to your AI

Paste this into your AI assistant. It works with any assistant that can read a web page and run commands. See
[Works with your AI](/works-with-your-ai/) for what each kind of assistant can use.

```text title="Give this to your AI"
Read https://docs.sitepage.app/llms.txt and follow it. Use only kgp-site commands it documents, always with --json.
Deploy a draft first and show me the release id. Ask me before you publish anything or change a domain.
When you need me to sign in, show me the code and the link; I will confirm it myself.
```

## Three commands

```sh
# Once per computer: you confirm a code in the browser
kgp-site login --json
# Once per folder: writes site = "NAME" to kgp.toml
kgp-site link --site NAME --json
# Builds and uploads a draft; the live site does not change
kgp-site deploy --json
```

Publishing the draft is a separate step, taken only when you ask.

## Where to go next

- [Start here](/start-here/): install the CLI and get from zero to a draft.
- [Templates and init](/templates-and-init/): start a new site from a template.
- [Rules for AI tools](/reference/ai-rules/): the rules your AI follows when it runs `kgp-site`.
- [`/llms.txt`](/llms.txt): an index of every page's Markdown copy, grouped by task, for your AI to read.

Working for a church? The [church hub](https://churchai.sitepage.app/) covers the weekly work with AI and how a
church site fits in.

## Next step for you

Copy the prompt above into your AI assistant, in the folder you want to put online.

## Next command

```sh
kgp-site login --json
```
