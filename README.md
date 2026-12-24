# dev-stack

A Claude Code plugin bundling subagents, skills, hooks and MCP servers.

## Layout

```
.claude-plugin/
  plugin.json         # plugin manifest (name, version, author)
  marketplace.json    # lets this repo be added as a marketplace
agents/               # subagents: one Markdown file each, YAML frontmatter
  code-reviewer.md
skills/               # skills: one folder each, with SKILL.md
  example-skill/SKILL.md
  style-guide/        # SKILL.md + references/<lang>.md
hooks/
  hooks.json          # hook config (auto-loaded)
  scripts/            # hook scripts
    protect-secrets.mjs
.mcp.json             # MCP servers started with the plugin (drawio, context7, github)
```

Components are discovered from these default folders, so `plugin.json` doesn't list them.
Use `${CLAUDE_PLUGIN_ROOT}` in hook and MCP commands to refer to the plugin folder.

## What's included

| Component | Name | What it does |
|---|---|---|
| Subagent | `code-reviewer` | Read-only review of the current diff |
| Skill | `example-skill` | Template; checks the plugin is wired up |
| Skill | `style-guide` | Coding style for writing and reviewing code; one file per language or framework (Python, TypeScript, React + Redux) |
| Hook | `PreToolUse` → `protect-secrets.mjs` | Blocks Write/Edit on `.env`, keys, credentials |
| MCP | `drawio` → [`@drawio/mcp`](https://github.com/jgraph/drawio-mcp) | Official draw.io server: create, open and edit diagrams (XML, Mermaid, CSV, local `.drawio` files) |
| MCP | `context7` → `https://mcp.context7.com/mcp` | Hosted Context7: up-to-date library docs (`resolve-library-id`, `query-docs`) |
| MCP | `github` → [`https://api.githubcopilot.com/mcp/`](https://github.com/github/github-mcp-server) | Official hosted GitHub server: repositories, issues, pull requests |

Requires Node.js 18+. The `drawio` server is fetched with `npx` on first start (needs network once),
pinned to a fixed version in `.mcp.json`. Bump the pin deliberately after checking the release.

`context7` runs without an API key, on Context7's anonymous tier. Its limit isn't published
(about 200 requests/day has been observed), so heavy use may get rate-limited. To use your own
free key from context7.com/dashboard, add `"headers": { "CONTEXT7_API_KEY": "${CONTEXT7_API_KEY}" }`
to the `context7` entry and export the variable in your shell. Never commit a key.

`github` needs a GitHub personal access token in the `GITHUB_PAT` environment variable; without it
the server fails to connect. Create a fine-grained token at github.com/settings/personal-access-tokens
with only the repositories and permissions you need, and export it in your shell. Never commit it.

## How the skills fit together

```mermaid
flowchart LR
    idea([Idea]) --> interview["interview: settle the decisions"]
    interview --> question{"Unsure it works or looks right?"}
    question -->|Yes| prototype["prototype: try it out"]
    prototype --> tdd["tdd: build it test-first"]
    question -->|No| tdd
    tdd --> review["code-reviewer: check the diff"]
```

Each one also works on its own. `eli5` and `style-guide` can help at any step.

## Develop locally

Load the plugin straight from this folder:

```bash
claude --plugin-dir .
```

Validate the manifest and components:

```bash
claude plugin validate .
```

## Install from the marketplace

```bash
claude plugin marketplace add /path/to/dev-stack
```

```bash
claude plugin install dev-stack@dev-stack
```

## Adding components

- **Subagent**: add `agents/<name>.md` with `name`, `description`, optional `tools` and `model`.
- **Skill**: add `skills/<name>/SKILL.md` with `name` and `description` (the description decides when it triggers).
- **Hook**: add an entry under the event in `hooks/hooks.json`; put the script in `hooks/scripts/`.
- **MCP server**: add an entry under `mcpServers` in `.mcp.json` (use `${CLAUDE_PLUGIN_ROOT}` for servers shipped in this repo).

Bump `version` in `.claude-plugin/plugin.json` when releasing changes.
