---
title: Use SitePage from any AI
description: Pick your AI tool and connect it to SitePage with a prompt, llms.txt, AGENTS.md, the skill or the MCP server.
kind: how-to
---

SitePage works with the AI tool you already use. Every route below follows the same
[Rules for AI tools](/reference/ai-rules/), and you can start today without asking anyone.

## Pick your route

| What you use | Route | Section |
|---|---|---|
| A chat assistant (ChatGPT, Gemini, Claude, Copilot, Grok and others) | L1 prompt, L2 docs | [Chat assistants](#chat-assistants-l1-l2) |
| A coding agent in a project folder | L3 `AGENTS.md` | [Coding agents](#coding-agents-l3) |
| An agent that loads Agent Skills | L4 the SitePage skill | [Agent Skills](#agent-skills-l4) |
| An assistant that runs MCP servers | L5 `kgp-site mcp` | [MCP](#mcp-l5) |

## Chat assistants (L1, L2)

Paste the prompt from the [home page](/) into any chat assistant, or give it just this link:
https://docs.sitepage.app/llms.txt. It lists every page as plain Markdown. An assistant that cannot run commands
tells you which `kgp-site` command to run and reads the result you paste back.

## Coding agents (L3)

`kgp-site init` writes an `AGENTS.md` with these rules into every new site, plus short pointer files for tools
that look for their own name: `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md` and
`.cursor/rules/sitepage.mdc`. See [Templates and init](/templates-and-init/). For an existing project, append the
`AGENTS.md` text from [Plugins and skills](/ai/plugins/).

## Agent Skills (L4)

In Claude Code, install the plugin:

```sh
claude plugin marketplace add KGProDesign/sitepage-claude-plugin
claude plugin install sitepage@sitepage
```

Other agents: copy the folder `skills/sitepage/` from
[KGProDesign/sitepage-claude-plugin](https://github.com/KGProDesign/sitepage-claude-plugin) into the agent's
skills folder, so that the file sits at `FOLDER/sitepage/SKILL.md`:

| Agent | In a project | For every project |
|---|---|---|
| Claude Code (without the plugin) | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.gemini/skills/` or `.agents/skills/` | `~/.gemini/skills/` or `~/.agents/skills/` |
| GitHub Copilot in VS Code | `.github/skills/` | `~/.copilot/skills/` |
| Cursor | `.cursor/skills/` or `.agents/skills/` | `~/.cursor/skills/` or `~/.agents/skills/` |

Checked 2026-11-30 against https://code.claude.com/docs/en/skills, https://learn.chatgpt.com/docs/build-skills,
https://geminicli.com/docs/cli/skills/,
https://code.visualstudio.com/docs/agents/reference/agent-skills-reference and
https://docs.grok.com/build/agents-window/skills (where Cursor's docs now redirect).

## MCP (L5)

`kgp-site` runs as an MCP server on your computer. Your assistant starts it with this command:

```sh
npx -y @kgprodesign/site-cli@1 mcp
```

- Sign in first, in a terminal you can see: `kgp-site login`. The server uses that sign-in. It cannot sign in for
  you, and it never shows the token to the assistant.
- Tools: `whoami`, `sites_list`, `status`, `releases_list`, `logs`, `requests_list`, `link`, `deploy`,
  `releases_publish`, `releases_rollback` and `requests_create`. Each answers with the same JSON as the
  matching CLI command run with `--json`, including `next`.
- `deploy` always makes a draft and reports its preview link. Publishing and rollback need the `publish`
  permission, and the assistant should run them only when you ask. A refusal comes back with the CLI's exit code.
- Not offered: sign-in and sign-out (they need you in a browser), setting or removing env vars (secret values must
  not pass through an AI chat), and `init`. Run those yourself in a terminal.
- It needs Node 22 or later, and it runs only on your computer (stdio). Assistants that accept only remote servers
  use the [chat route](#chat-assistants-l1-l2).

### Claude Code

```sh
claude mcp add --transport stdio sitepage -- npx -y @kgprodesign/site-cli@1 mcp
```

Add `--scope user` before `sitepage` to use it in every project. Checked 2026-11-30 against
https://code.claude.com/docs/en/mcp.

### Claude Desktop

Open Settings, then Developer, then Edit Config, and add the server to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "sitepage": {
      "command": "npx",
      "args": ["-y", "@kgprodesign/site-cli@1", "mcp"]
    }
  }
}
```

Quit and restart Claude Desktop. Checked 2026-11-30 against
https://modelcontextprotocol.io/docs/develop/connect-local-servers.

### ChatGPT

ChatGPT's developer mode connects to remote MCP servers over SSE or streaming HTTP. It cannot start a local
command like `kgp-site mcp` by itself. OpenAI's Secure MCP Tunnel can connect a local server for workspaces whose
admin sets it up; SitePage has not tested that route yet. Until then, use the
[chat route](#chat-assistants-l1-l2): give ChatGPT https://docs.sitepage.app/llms.txt and run the commands it
suggests. Checked 2026-11-30 against https://developers.openai.com/api/docs/guides/developer-mode and
https://developers.openai.com/api/docs/guides/secure-mcp-tunnels.

### Gemini CLI

Add the server to `~/.gemini/settings.json` (every project) or `.gemini/settings.json` (this project):

```json
{
  "mcpServers": {
    "sitepage": {
      "command": "npx",
      "args": ["-y", "@kgprodesign/site-cli@1", "mcp"]
    }
  }
}
```

Checked 2026-11-30 against https://geminicli.com/docs/tools/mcp-server/.

### Cursor

Add the server to `.cursor/mcp.json` in the project, or `~/.cursor/mcp.json` for every project:

```json
{
  "mcpServers": {
    "sitepage": {
      "command": "npx",
      "args": ["-y", "@kgprodesign/site-cli@1", "mcp"]
    }
  }
}
```

Checked 2026-11-30 against https://docs.grok.com/build/agents-window/mcp (where Cursor's docs now redirect).

### VS Code

Add the server to `.vscode/mcp.json` in the workspace. Note the top-level key is `servers`:

```json
{
  "servers": {
    "sitepage": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@kgprodesign/site-cli@1", "mcp"]
    }
  }
}
```

Checked 2026-11-30 against https://code.visualstudio.com/docs/copilot/customization/mcp-servers.

### Codex CLI

```sh
codex mcp add sitepage -- npx -y @kgprodesign/site-cli@1 mcp
```

Or add it to `~/.codex/config.toml` (or `.codex/config.toml` in a project):

```toml
[mcp_servers.sitepage]
command = "npx"
args = ["-y", "@kgprodesign/site-cli@1", "mcp"]
```

Checked 2026-11-30 against https://learn.chatgpt.com/docs/extend/mcp?surface=cli.

## Next step for your human

Pick the assistant you already use and follow its section.

## Next command

```sh
kgp-site whoami --json
```
