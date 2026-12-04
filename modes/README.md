# Modes

Behavior instructions for AI agents. Each mode is a Markdown file at `modes/{slug}.md`.

Examples:
- [ping.md](ping.md): ping-pong conversation mode
- [breve.md](breve.md): concise answers

These files live on GitHub and are read through the `/mcp` endpoint (`list_modes`, `get_mode`). Retrieving a mode does **not** activate it automatically.
