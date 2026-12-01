---
title: Glossary
description: Short definitions of the words these docs use, from AGENTS.md to twin.
kind: reference
---

### Agent Skill

A folder with a `SKILL.md` file (a name, a description and instructions) that an AI agent loads when a task needs
it. The SitePage skill teaches an agent to deploy with `kgp-site`. See [Plugins and skills](/ai/plugins/).

### AGENTS.md

A file of instructions for AI coding tools, at the top of a project folder. `kgp-site init` writes one with every
template, with the rules for deploying that site with `kgp-site`. See [Templates and init](/templates-and-init/).

### Custom domain

A domain you own, such as `example.com`, pointed at your site instead of `NAME.sitepage.app`. The owner sets it up
after you ask with `kgp-site requests create --type domain_add`. See [Custom domains](/custom-domains/).

### Deploy

Building a folder and uploading it as a new release. `kgp-site deploy` makes a draft; `kgp-site deploy --prod`
also publishes it. See [Link and deploy](/link-and-deploy/).

### Deploy token

A key for CI that works for one site only and can only deploy and, if granted, publish. Your human creates it in
the console with a lifetime of up to a year, and CI passes it as `KGP_SITE_TOKEN`. See
[Deploy from CI](/guides/ci/).

### Draft

A release that is uploaded but not live. `kgp-site deploy --json` makes one and reports its release id. The live
site does not change until the draft is published.

### Exit code

The number a `kgp-site` command ends with: 0 for success, 1 to 7 for each kind of failure. An AI tool decides by it
first. See [Troubleshooting](/troubleshooting/).

### Grant

A permission on one site, set by the site's owner in the console: `deploy` (upload drafts), `publish` (make a
release live, roll back), `env` (set environment variables) and `logs` (read logs). `kgp-site whoami --json` lists
yours.

### kgp.toml

The site's config file in your project folder. It names the site (`site = "NAME"`), the build command and publish
folder, and can hold headers and redirects. `kgp-site link --site NAME` writes the `site` line.

### llms.txt

A plain-text index of a docs site for AI tools, at `/llms.txt`. This site's lists every page's twin, grouped by
kind and task.

### MCP server

A program that offers tools to an AI assistant over the Model Context Protocol. `kgp-site mcp` runs one on your
computer with the same rules as the CLI. See [Use SitePage from any AI](/ai/any-ai/).

### Preview

A draft's own address, `https://SITE--RELEASE.sitepage.app/`, reported as `preview_url`. It is unlisted, not
private: anyone with the link can open it. See [Previews](/guides/previews/).

### Publish

Making a release the live site. `kgp-site releases publish RELEASE_ID` publishes a draft, and needs the `publish`
grant. Your AI tool publishes only when you ask.

### Release

One uploaded version of your site, with a release id. A release is a draft until it is published. The host keeps
the newest releases plus the live, previous and pinned ones. See [Releases and rollback](/releases-and-rollback/).

### Request

A change only the owner can make (a domain, a new site, anything else), asked for with
`kgp-site requests create`. Its status moves through open, approved, running, done, failed or declined.

### Rollback

Publishing the previous release again with `kgp-site releases rollback`. It needs the `publish` grant.

### Site

One website on SitePage, served at `NAME.sitepage.app`. You can work only on sites the owner gave you access to;
`kgp-site sites --json` lists them.

### Static files

Files a web server sends as they are: HTML, CSS, JavaScript, images, fonts and other assets. SitePage hosts static
files only, with no server code.

### Token

The personal key `kgp-site login` stores in your system keychain after you confirm the sign-in code. It expires
after 90 days, and you can revoke it in the console. No command ever prints it.

### Twin

The raw Markdown copy of a docs page, at the page's address with `.md` added (`/sign-in.md` for `/sign-in/`, and
`/index.md` for the home page). AI tools read twins instead of HTML.

## Next step for your human

Bookmark this page and send it to anyone on your team who is new to SitePage.

## Next command

```sh
kgp-site --help
```
