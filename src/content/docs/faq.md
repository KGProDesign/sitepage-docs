---
title: FAQ
description: Short answers about SitePage, open tooling, server code, tokens and who can publish.
kind: explanation
---

## Is SitePage open source?

The tooling is open; the platform is a hosted service. The `kgp-site` CLI, the templates, this docs site's source
and the tools [llms-eval](https://github.com/KGProDesign/llms-eval) and
[starlight-llms-recipe](https://github.com/KGProDesign/starlight-llms-recipe) are open tooling under the MIT
license. The hosting itself is a service run by KG ProDesign.

## Can I run PHP or other server code?

No. Customer deploys hold static files only: HTML, CSS, JavaScript, images, fonts and other assets. `kgp-site deploy`
stops before uploading anything when the folder has a `functions/` folder, an `.htaccess` file or a server
script. If your site needs server code, ask the owner with a request. See [Link and deploy](/link-and-deploy/).

## Where is my token?

In your system keychain, stored by `kgp-site login`. Where no keychain exists, such as some containers, the CLI
stores it in `~/.config/kgp-site/credentials.json` with mode 0600 and prints a warning. The token never appears in
any command output; only its `token_id` does. See [Sign in](/sign-in/).

## Who can publish?

Anyone the site's owner gave the `publish` permission. A draft deploy needs `deploy`; `kgp-site deploy --prod` and
publishing a draft need `publish`. The owner sets these in the console.

## Will my AI tool publish without asking?

It should not. The [rules for AI tools](/reference/ai-rules/) say: deploy a draft first, report the release id and
URL, and publish only when you ask.

## How do I get a custom domain?

Custom domains are set up by the owner. Your AI tool files a request with
`kgp-site requests create --type domain_add`, and the owner approves it. See [Custom domains](/custom-domains/).

## What happens if a publish goes wrong?

The previous release stays live when a publish fails. If a release is live and wrong, `kgp-site releases rollback`
puts the previous release back (it needs `publish`). See [Releases and rollback](/releases-and-rollback/).

## Does SitePage work with my AI assistant?

Yes, with any assistant that can read a web page or run a terminal command. See
[Works with your AI](/works-with-your-ai/).

## Next step for your human

If your question is not here, ask it in the SitePage Discussions on GitHub.

## Next command

```sh
kgp-site --help
```
