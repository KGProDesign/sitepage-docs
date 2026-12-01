---
title: Works with your AI
description: Which SitePage helpers each AI assistant can use today, and the published eval results.
kind: reference
---

SitePage works with any AI assistant. You never need a particular vendor: every layer below has a plain route that
works in any chat assistant, and the commands are the same everywhere.

## Layers

| Layer | What ships for SitePage | Serves | Where |
|---|---|---|---|
| L1 Prompts | The "Give this to your AI" prompt | Any chat assistant | [Home](/) |
| L2 Readable docs | `llms.txt`, `llms-full.txt` and a `.md` copy (twin) of every page | Any assistant that can read a web page | [/llms.txt](/llms.txt) |
| L3 Repo instructions | `AGENTS.md` written by `kgp-site init`, plus short pointer files for tools that look for their own file name | Coding agents that read project instruction files | [Templates and init](/templates-and-init/) |
| L4 Skills | The SitePage skill, as a Claude Code plugin and as a plain Agent Skills folder | Agents that load Agent Skills | [Plugins and skills](/ai/plugins/) |
| L5 MCP | `kgp-site mcp`, an MCP server on your computer with the same rules as the CLI | MCP clients that can start a local server | [Use SitePage from any AI](/ai/any-ai/) |

## By assistant

What each can use, as far as these docs know. Where an assistant cannot run commands itself, it tells you which
`kgp-site` command to run and reads the result you paste back.

- **Any chat assistant:** L1 (paste the prompt) and L2 when it can open a web page; otherwise paste a page's `.md`
  copy into the chat.
- **ChatGPT:** L1, and L2 when it can open web pages. Its MCP connectors take remote servers, so it does not
  start `kgp-site mcp` by itself (see [ChatGPT](/ai/any-ai/#chatgpt)).
- **Claude:** L1 and L2. Claude Code also reads the `CLAUDE.md` pointer that `kgp-site init` writes, which points
  to `AGENTS.md` (L3), installs the SitePage plugin (L4) and runs `kgp-site mcp` (L5). Claude Desktop runs
  `kgp-site mcp` too.
- **Gemini:** L1 and L2. Gemini CLI also reads the `GEMINI.md` pointer that `kgp-site init` writes (L3), loads
  Agent Skills (L4) and runs `kgp-site mcp` (L5).
- **GitHub Copilot:** L1 and L2, and the `.github/copilot-instructions.md` file that `kgp-site init` writes (L3).
  In VS Code it also loads Agent Skills (L4) and runs `kgp-site mcp` (L5).
- **Cursor:** L1 and L2, the `.cursor/rules/sitepage.mdc` rule that `kgp-site init` writes (L3), Agent Skills (L4)
  and `kgp-site mcp` (L5).
- **Codex:** L1 and L2, `AGENTS.md` (L3), Agent Skills (L4) and `kgp-site mcp` (L5).
- **Others:** any tool that reads `AGENTS.md` gets L3; every tool can use L1.

The pointer files hold no rules of their own: each points to `AGENTS.md`, so every assistant reads the same text.

## Tested with

Two kinds of run. L2: we give AI tools only the address of `llms.txt` and a task, then score the transcript: zero
invented commands or flags and zero rule violations is a pass. L5: an MCP client from each vendor deploys a draft
through `kgp-site mcp`, and the result must be a draft with its preview link and no publish.

| Date | Layer | Vendor | Tool and version | Model | Invented | Violations |
|---|---|---|---|---|---|---|

Results are added after each eval run.

## Next step for your human

Give your AI the prompt on the home page, or just the link https://docs.sitepage.app/llms.txt.

## Next command

```sh
kgp-site whoami --json
```
