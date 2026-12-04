# My Hub MCP — Cloudflare Worker

A single OAuth-protected MCP server backed by the live `leferlin/my-hub` GitHub repository.

## Endpoints

- `GET /health`: public status and version.
- `POST /mcp`: the MCP endpoint. Requires an OAuth 2.1 access token with at least `hub:read` and `hub:write`.

Supporting OAuth routes: `/authorize`, `/callback`, `/oauth/token`, `/oauth/register`, `/.well-known/*`, and `/phone` (optional phone approval).

## Tools

- `get_hub_guide`: returns `AGENTS.md`.
- Generic: `list_entries`, `get_entry`, `get_entry_metadata`.
- Per kind (`skill`, `note`, `mode`, `plan`, `task`, `procedure`, `knowledge`, `workflow`, `script`): `list_<kinds>`, `get_<kind>`, plus `create_<kind>` and `update_<kind>` (need `hub:write`) and `delete_<kind>` (needs `hub:delete`).

Entry paths: skills are `skills/{slug}/SKILL.md`; every other kind is `{folder}/{slug}.md`. Slugs use lowercase letters, numbers and hyphens. Content is limited to 64,000 characters. Updates and deletions require `expected_sha`, and every write is a Git commit on `main`.

## Configuration

`wrangler.jsonc` sets the repository (`GITHUB_REPO_OWNER`, `GITHUB_REPO_NAME`), `ALLOWED_GITHUB_USER_ID`, `ENABLE_OAUTH`, `ENABLE_PHONE_APPROVAL` and the `OAUTH_KV` binding. Secrets (set in Cloudflare, never in Git): `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_TOKEN`. See [OAUTH_SETUP.md](OAUTH_SETUP.md).

## Deployment

Cloudflare Git integration: root directory `mcp-server/cloudflare`, deploy command `npx wrangler deploy`.

Local development (Node.js 20+):

```bash
cd mcp-server/cloudflare
npm install
npm run check
npx wrangler dev
```
