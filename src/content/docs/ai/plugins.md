---
title: Plugins and skills
description: Install the SitePage skill in Claude Code, copy it into other agents, or add the Cursor rule and AGENTS.md text.
kind: how-to
---

The SitePage skill teaches your AI tool to deploy with `kgp-site`: draft first, report the preview link, publish
only when asked. It ships in one public repository,
[KGProDesign/sitepage-claude-plugin](https://github.com/KGProDesign/sitepage-claude-plugin), in several forms. Every
form is generated from the same [Rules for AI tools](/reference/ai-rules/), so none of them teaches a command the
CLI does not have. All of them run `kgp-site`, which needs Node 22 or later.

## Claude Code

```sh
claude plugin marketplace add KGProDesign/sitepage-claude-plugin
claude plugin install sitepage@sitepage
```

The repository is a plugin marketplace. It holds the `sitepage` plugin today, and more SitePage plugins and skills
arrive through the same marketplace.

## Other agents that load Agent Skills

The folder `skills/sitepage/` in the repository is the same skill as a plain Agent Skills folder (a `SKILL.md`
with a name and description). Copy it into your agent's skills folder, for example `.agents/skills/sitepage/` in
your project. The folder for each agent is listed on [Use SitePage from any AI](/ai/any-ai/).

## Cursor

Copy `cursor/sitepage.mdc` from the repository into your project as `.cursor/rules/sitepage.mdc`.

## AGENTS.md

Append `agents/AGENTS.sitepage.md` from the repository to your project's `AGENTS.md`. Many coding agents read that
file. A site made with `kgp-site init` already has an `AGENTS.md` with these rules (see
[Templates and init](/templates-and-init/)).

## Files for agents working on the repositories

The plugin repository and the [GitHub Action](/guides/ci/) repository each carry an `AGENTS.md` with short pointer
files that load it: `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md` and `.cursor/rules/sitepage.mdc`.
They are for agents that change those repositories, not for your site.

## Check it works

Ask your AI tool to check your sign-in. It should run `kgp-site whoami --json` and tell you your sites and
permissions. Then ask it to deploy a draft: it reports the release id and the preview link and waits for you
before it publishes.

## Next step for your human

Install the plugin for the AI tool you use.

## Next command

```sh
kgp-site whoami --json
```
