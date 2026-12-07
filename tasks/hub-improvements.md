# My Hub improvements

> **Date:** 2026-12-07
> **Status (2026-12-07):** open: findings from a first review of the hub by an agent (Claude Code); no fix started.

## Goal

Make the hub easier and cheaper for agents to use: the guide matches the real tools, listings are self-describing, entries are consistent, and the hub holds content worth retrieving from other clients.

## Findings (agent experience, 2026-12-07)

- **Guide names tools that don't exist.** `get_hub_guide` tells agents to call `list_modes`, `get_mode`, `list_skills`, `get_skill`, `create_note`, `update_<kind>`. The server only exposes `list_entries`, `get_entry`, `search_entries`, `create_entry`, `update_entry`, `install_skills`, `get_hub_guide`.
- **`install_skills` is not documented** in the guide.
- **README files are listed but not readable.** `list_entries` returns slug `README` in every category, but the slug pattern `^[a-z0-9]+(?:-[a-z0-9]+)*$` rejects uppercase, so `get_entry` can't open them.
- **Seeing the whole hub took 9 calls**: `list_entries` needs a `kind`, one call per category.
- **Listings carry no description.** `list_entries` returns only `kind`, `slug`, `path`; to judge relevance the agent has to `get_entry` each one.
- **Content is thin.** 6 skills (3 real: `blueprint`, `open-points`, `deep-dive`; 3 demo/basic: `hello-world`, `fale-meu-nome`, `revisar-texto`), 2 modes (`breve`, `ping`). `note`, `plan`, `procedure`, `knowledge`, `workflow`, `script` hold only a README.
- **`fale-meu-nome` name mismatch.** Folder `fale-meu-nome`, frontmatter `name: fala-meu-nome`, title in English ("Say My Name").
- **Modes don't match the ones used day to day.** In use: "mode dir on" (direct, short, complete), "mode ping on" (very short, ping-pong), "mode off". Hub: `breve` and `ping`, activated by "PING", no `dir`, no deactivation (the guide's own example has one).
- **Skills exist in two places.** `blueprint`, `open-points`, `deep-dive` are also kept locally in `~/.claude/skills/`, and a local rule says "skills live only there, no copies elsewhere". Without one source of truth they will drift.
- **Personal working rules are not in the hub** (answer first, no code comments, no commit/push/branch unless asked, "/" for division, plans layout). These are the most portable content for clients without local instruction files.

## Design note: generic tools (kept)

Decision stays: generic tools (`get_entry` with `kind`) over per-kind tools (`get_skill`, `get_mode`, …).

- Server: no performance difference; both are one GitHub read. Real costs are GitHub latency/rate limits and repeated listing.
- Agent: ~7 tools vs ~36 means fewer tool-definition tokens and easier tool choice. The risk is losing per-kind meaning (skill = folder + `SKILL.md` + frontmatter, mode = single file); fix it with descriptions and validation, not more tools.
- Rule: tools follow agent tasks, not data types. Add a dedicated tool only when a kind behaves differently (as `install_skills` does).

## Checklist

1. [ ] **Guide matches tools** — rewrite the "Recommended tool usage" section of `AGENTS.md` / `get_hub_guide` with the real tool names and examples (`list_entries({kind:"mode"})`, `get_entry({kind:"mode", slug:"ping"})`, `update_entry` with `expected_sha`).
2. [ ] **Document `install_skills`** — what it does, which client it targets, what it writes.
3. [ ] **README handling** — either exclude `README.md` from `list_entries`, or allow a `readme` slug / dedicated way to read a category index.
4. [ ] **Optional `kind` in `list_entries`** — no `kind` returns all categories in one call.
5. [ ] **Descriptions in listings** — return frontmatter `description` (or first heading as title) in `list_entries` results.
6. [ ] **Per-kind rules in schema and validation** — describe each `kind` value in the tool schema; on create/update of a skill, check frontmatter exists and `name` equals the slug; return clear errors.
7. [ ] **Fix `fale-meu-nome`** — align frontmatter `name` with the slug; pick one language for title and text.
8. [ ] **Align modes** — add `dir` (direct, short, complete), align `ping` (very short, ping-pong; ask in prose, no multiple-choice), add activation "mode <name> on" and deactivation "mode off" to each; decide whether `breve` becomes `dir` or stays.
9. [ ] **One source of truth for skills** — decide hub vs local `~/.claude/skills/`; if hub, use `install_skills` to sync locally and update the local "no copies elsewhere" rule.
10. [ ] **Add working rules** — a `knowledge` (or `mode`) entry with the personal working rules, self-contained.
11. [ ] **Separate demo entries** — mark or prefix `hello-world` and `fale-meu-nome` as demos (e.g. `demo-` prefix) so they don't mix with real skills.
12. [ ] **Fill one empty category for real** — e.g. one real `procedure` (a recurring routine) to test whether the categories fit actual work.
13. [ ] **Cache listings** — short cache keyed by the repo commit SHA to cut GitHub calls.

## Done when

- An agent can read the guide and every tool it names exists.
- One `list_entries` call shows the whole hub with a description per entry.
- Every listed entry can be opened with `get_entry`.
- Every skill's frontmatter `name` equals its slug.
- Modes in the hub match the modes in daily use, each with activation and deactivation.
- Skills have one documented source of truth.
