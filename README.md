# My Hub

**My Hub** is a private, centralized repository for personal plans, tasks, lists, procedures, knowledge, AI agent skills, workflows, and scripts.

## Repository structure

- `plans/`: goals, plans, and progress
- `notes/`: Markdown notes
- `modes/`: behavioral instructions for agents (e.g., PING and Brief)
- `tasks/`: tasks and checklists
- `procedures/`: repeatable operating procedures
- `knowledge/`: reference notes and documentation
- `workflows/`: workflows and automations
- `skills/`: reusable agent instructions following the Agent Skills convention
- `scripts/`: algorithms and utilities
- `mcp-server/`: MCP interfaces and deployment code

Git tracks files, not empty directories, so each folder contains Markdown or other files.

## Repository and deployment

The source repository is [`leferlin/my-hub`](https://github.com/leferlin/my-hub). The MCP server runs as the Cloudflare Worker `my-hub-mcp` (`https://my-hub-mcp.leandroferlin5.workers.dev`), deployed from the `deploy/my-hub-mcp` branch, and reads and writes this repository live through the GitHub API. `GITHUB_REPO_OWNER` and `GITHUB_REPO_NAME` in `wrangler.jsonc` select the repository.

## MCP endpoint

| Path | Purpose | Access |
| --- | --- | --- |
| `/health` | Health check | Public |
| `/mcp` | GitHub-backed MCP: read, write and delete entries | OAuth 2.1 (GitHub sign-in, single allowlisted user) |

OAuth discovery, consent and token routes (`/authorize`, `/callback`, `/oauth/*`, `/.well-known/*`) and optional phone approval (`/phone`) support `/mcp`. Scopes: `hub:read`, `hub:write`, `hub:delete`.

GitHub sign-in only proves identity; the Worker's `GITHUB_TOKEN` secret (Contents: read/write on `leferlin/my-hub`) provides repository access. Keep secrets out of Git, screenshots, logs and conversations.

See [MCP documentation](mcp-server/cloudflare/README.md) and [OAuth setup instructions](mcp-server/cloudflare/OAUTH_SETUP.md).

## Language policy

English is the default language for documentation, content, agent-facing descriptions, and new code comments. Existing stable directory names, skill slugs, API identifiers, and literal test responses remain unchanged for compatibility. Use English for newly created entries.
