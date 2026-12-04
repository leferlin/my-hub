---
name: blueprint
description: Build or check a feature plan following the user's planning rules - goal and status, findings with evidence, decisions apart from findings, numbered open points, "Done when" acceptance checks written before coding, tasks per PR with deploy order, test plan and file references. Creates a new plan from the template in the plans folder (and its README index row), or reviews an existing plan and adds the missing sections. Use when the user wants to start, structure, scaffold or review a plan for a feature, phase or investigation. Optional argument - the topic, or the path of an existing plan to check.
---

Build a feature plan that follows the planning rules below, or check an existing plan against them. The structure is in "Template" at the end; the rest of this file holds the rules for filling it.

## Plans folder

Find the user's plans folder in this order, and say in one line which one you used:
1. A path given as the argument.
2. The `PLAN_FOLDER_PATH` environment variable (read it with the shell: `echo $PLAN_FOLDER_PATH`, or `$env:PLAN_FOLDER_PATH` in PowerShell).
3. The user's own instructions (e.g. a "plans live in …" line in their instruction file).
4. No file system (web clients): the `plans` category of the user's My Hub, if that MCP server is connected.
5. Otherwise ask the user for the folder, and suggest setting `PLAN_FOLDER_PATH` once (Windows: `setx PLAN_FOLDER_PATH "<folder>"`, then restart the editor and terminals; macOS/Linux: `export PLAN_FOLDER_PATH="<folder>"` in the shell profile).

## Start

1. **Find the target.**
   - Argument is a path, or names an existing plan → **check mode** (see "Checking a plan").
   - Argument is a topic, or nothing (use the topic being discussed) → **new plan**.
   - Look in the plans folder (see "Plans folder"). Read the folder's `README.md` first to see what exists; if the topic already has a plan, say so and switch to check mode.
2. **Gather before writing.** Use what the conversation already established (findings, decisions, numbers). For anything else, read the code, data or other plans instead of assuming. Don't invent findings to fill a section: leave it with a one-line "to do" instead.
3. **Say which file you'll create** (folder + name, kebab-case), create it from the template, and add a row to the folder's `README.md` index (create the README if the folder is new).
4. Reply with a short summary of the plan (one line per section that has content), the open points list, and the next step.

## Section rules

- **Header and status.** Title, date, one-paragraph goal (what changes for whom and why). A dated **status line** saying where the work is: shaping, coding, testing, released, parked. Update it whenever the state changes, replacing the old line.
- **Findings.** Facts only, each with its evidence: data (fund, date, file copy), `file:line`, or who said it and when (e.g. "business owner, Teams, 2026-12-04"). Dated subsections when findings come in rounds. If a finding turns out wrong, correct it in place and say so.
- **Decisions.** Kept apart from findings. Each one: the question, the options considered, the choice, why, who decided and when. A reversed decision keeps its history ("Was: …").
- **Open points.** Numbered, one line each, with type and status, so `/open-points` can work through them: `3. **Name** — question|step|check. Open|In progress|Done (date): …`. Keep numbers stable; never renumber.
- **Done when.** Written **before coding starts**. Pass/fail checks, each on real data where possible (fund, date, trade, expected value or tolerance), plus what must stay **unchanged**. Mark which checks the agent can run alone (exports, tests, queries) and which need the user (deploys, prod screens). A check that can't pass yet because of an open point names that point.
- **Tasks per PR.** Small PRs, in order, stacked when they depend on each other. For each: repo, what it changes (a few bullets), what it needs first (migration, another PR live), the services to deploy, and its tests. Deploy order explicit (readers before writers, migrations first).
- **Test plan.** Ordered like the data flow (each step checks the output of the one before). Who runs each step. Link the Done when checks it covers.
- **File references.** A table per repo: what → `path:line`. Line numbers drift; say so once at the top.

## Writing rules

- Plain words, short bullets, tables when comparing. Division as `/`, never `÷`.
- **No git state** in plans: no branch names, commit hashes, "committed / not committed", "pushed". Describe what is coded, tested or released instead; check git live when needed.
- No code comments in code snippets.
- Numbers keep their units and source (e.g. "≈ 2 bp, fund G, 12-01").
- One topic per plan. A plan that grows into several topics gets split, each with its own README row; keep section numbers stable and leave a pointer where a section moved.

## Workflow rules (say them when they apply)

- **One session per topic.** When a plan is created or its next phase starts, suggest continuing in a fresh session started from the workspace root with "read `<plan path>` and continue from <section>". The plan is the handover; the chat isn't.
- **Done when before code.** If coding is about to start and the plan has no Done when section, write it first.
- **Review before the PR.** Before a PR is opened, suggest an independent review of the diff (in Claude Code: `/code-review`).
- **Keep the plan live.** After each decision, result or released PR, update the plan (status line, open points, tasks) in the same turn.

## Checking a plan

1. Read the plan and its README row.
2. Compare it with the template and the rules above. List, in one table: section | present? | what's missing or off (e.g. "findings mixed with decisions in §3", "git state in status line", "no Done when").
3. Propose the fixes and ask before restructuring. Adding a missing section (Done when, Tasks) can be done right away if the user agrees; moving or renumbering existing sections needs an explicit yes, since other plans and chats cite the numbers.
4. Never delete content while restructuring; move it and leave a pointer.

## Template

Copy this structure for a new plan and fill every `<…>`:

````markdown
# <Feature name>

> **Date:** <yyyy-mm-dd>
> **Status (<yyyy-mm-dd>):** <shaping | coding | testing | released | parked>: <one line on where the work is and what comes next>.
> **Related:** <links to other plans this depends on or feeds>

## 1. Goal

<One paragraph: what changes, for whom, and why it matters.>

## 2. Findings

### 2.1 <Topic> (<yyyy-mm-dd>)

- <Fact.> Evidence: <fund / date / data copy, `path:line`, or who said it and when>.

## 3. Decisions

| # | Question | Options | Choice | Why | Who, when |
|---|---|---|---|---|---|
| D1 | <question> | <A / B> | <choice> | <reason> | <name, yyyy-mm-dd> |

## 4. Open points

1. **<Name>** — <question | step | check>. Open: <what is needed to close it>.

## 5. Done when

Written before coding. Each check is pass/fail.

| # | Check | Data | Expected | Run by |
|---|---|---|---|---|
| 1 | <what must be true> | <fund, date, trade> | <value or tolerance> | agent / user |

**Unchanged:**
- <what must behave exactly as before>

## 6. Tasks per PR

| # | Repo | Change | Needs first | Deploy to | Tests |
|---|---|---|---|---|---|
| 1 | <repo> | <short> | <migration / PR n live> | <services> | <tests> |

**Deploy order:** <1 → 2 → …>

## 7. Test plan

1. <Step, in data-flow order> — run by <agent / user>; covers Done when <n>.

## 8. File references

Line numbers may drift; search by file name if a path moved.

**<Repo>**

| What | File |
|---|---|
| <what> | `<path>:<line>` |
````
