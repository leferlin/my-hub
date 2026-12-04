---
name: open-points
description: Open points - work through a list of open points one by one until each is closed. A point can be a question to decide, a step to do or a check to verify (e.g. a plan's open questions, a validation plan after a deploy, a test checklist). Research each with evidence, recommend or give the pass criteria, record decisions and results in the plan, and end every reply with the numbered list (🟢 closed, 🟡 in progress, ⚪ open, with a status line under each; [OK] for closed when colors aren't available). Use when the user wants to go through, resume or close open questions, decisions, steps or checks of a plan. Optional argument - the plan path, topic or list name; without it, uses the plan or list just created or being discussed in the conversation.
---

Work through a list of open points, in short ping-pong turns, until each one is closed or parked. A point is one of:

| Type | What it is | Closed when |
|---|---|---|
| **Question** | something to decide (design, scope, approach) | the user decides |
| **Step** | something to do (deploy, run, copy data, clean up) | it's done |
| **Check** | something to verify (test, comparison, monitoring) | it passed (or failed and was handled) |

One list can mix types (e.g. a validation plan with checks, steps and a few questions).

## Plans folder

Find the user's plans folder in this order, and say in one line which one you used:
1. A path given as the argument.
2. The `PLAN_FOLDER_PATH` environment variable (read it with the shell: `echo $PLAN_FOLDER_PATH`, or `$env:PLAN_FOLDER_PATH` in PowerShell).
3. The user's own instructions (e.g. a "plans live in …" line in their instruction file).
4. No file system (web clients): the `plans` category of the user's My Hub, if that MCP server is connected.
5. Otherwise ask the user for the folder, and suggest setting `PLAN_FOLDER_PATH` once (Windows: `setx PLAN_FOLDER_PATH "<folder>"`, then restart the editor and terminals; macOS/Linux: `export PLAN_FOLDER_PATH="<folder>"` in the shell profile).

## Find the list

1. Plan, in this order:
   - `$ARGUMENTS` if given (a path, a topic or a list name to look up);
   - otherwise the plan or list **in the current conversation**: the one just created, edited or being discussed (if several, the most recent one). Say in one line which one you picked;
   - otherwise ask which one, listing the candidates in the plans folder (see "Plans folder").

   Folders in the plans folder have a `README.md` index (e.g. `price-override/README.md`): read it first, then only the file(s) for the topic.
2. Collect the points from the plan: "Open questions" / "Decisions" sections, OQ tables, checklists, validation or test plans, items marked open / in progress / to decide / to do / to check. Keep the plan's own numbering (OQ-2, decision 4.4, item 7, …) as a reference.
3. If there's no plan or no points yet, build the list from the conversation and save it (see "Save the list").

## The list (end of EVERY reply)

Every reply ends with the full list, in this exact format, numbered and in a stable order. Two lines per point: the point, then the status on the **next line**, indented with one tab.

```markdown
**<List name>**

1. 🟢 **<Short title>**: <short description of the point>.\
	Decided: <short description of the decision>.
2. 🟢 **<Short title>**: <short description of the check>.\
	Passed (<date>): <short result>.
3. 🟡 **<Short title>**: <short description of the point>.\
	In progress: <what's done or understood, and what's still missing>.
4. ⚪ **<Short title>**: <short description of the point>.\
	Open: <what's needed>. Recommendation: <your suggestion in a few words>.
```

- **List name:** the plan's own name for the list (e.g. "Prod validation", "Open questions"); otherwise "Open points".

Status circles:

| Circle | Meaning | Status word on the second line |
|---|---|---|
| 🟢 | Closed: decided, done, passed or accepted | Question: `Decided:` / `Accepted:` · Step: `Done:` · Check: `Passed:` (add the date for steps and checks) |
| 🟡 | In progress: discussed or understood but not decided; started but not finished; running or waiting on a result; also a closed point that was reopened | `In progress:` (or `Running:` for a check) |
| ⚪ | Open: not started, not discussed yet, or blocked | `Open:` / `Blocked: <on what>` |

- A **failed** check stays 🟡 with `Failed: <what failed>. Next: <fix or rerun>` until it is fixed and rerun, or the user accepts it (then 🟢 `Accepted: <why>`).
- If emoji/colors aren't available, use `[OK]` before the title for closed points and nothing for the rest (in progress and open). Keep the same two-line layout.

Rules:
- Show **all** points, closed ones included. Never drop or renumber a point unless the user asks (e.g. "remove the side research questions").
- Every point has a bold short title (2–4 words) so the user can refer to it by number or title. Keep titles stable; rename only when the user asks.
- The status goes on its own line: end the point line with a backslash `\` (Markdown hard line break; without it the renderer joins both lines into one), then a new line starting with one tab, the status word, and the decision, result or state in one short sentence. Add `Recommendation:` to open/in-progress points once you have one.
- Keep each line short. Put details in the body of the reply, not in the list.
- New points that come up during the discussion go at the end.
- **Question lists (planning):** once implementation starts, don't add development decisions to the list (branches, package versions, storage format, where a check lives, tooling…). Discuss and settle those in the body of the reply and record them in the plan.
- **Step and check lists (validation, tests, rollout):** new steps and checks found while running the list (a missing check, a cleanup, a rerun) do go in the list.
- The user can change a point's circle directly (e.g. "mark 4 as yellow, I'm not done yet"). Follow it, and mirror the status in the plan.

## Working on a point

- Take one point (or a small tightly related group) at a time. Start with the one that unblocks the most; for steps and checks, respect their order and dependencies (e.g. deploy before smoke test).
- Before answering, **check the facts**. Read the code, the data, the logs or the plan instead of assuming. Cite `file:line`. For broad cross-repo searches, delegate to Explore agents in parallel and verify their key claims (e.g. against real data) before relying on them.
- **Question:** give, briefly:
  - what you found;
  - the options, only real ones;
  - **one recommendation** with the reason;
  - the consequence of each choice when it matters (data, deploy, other features).
- **Step:** say exactly how to do it (commands, payloads, screens) and what it affects (side effects, data it writes, who consumes it). Do it yourself only when it's safe and allowed; otherwise give the user what they need to run it.
- **Check:** state the **pass criteria** before it runs; when the result comes in (output, export, logs, screenshot), compare it against the criteria and say plainly whether it passed. Don't mark a check passed on a status alone (e.g. `Finished`) if the criteria need more.
- Ask the user in plain prose, short. Don't use the multiple-choice question tool unless the user wants it.
- If the user's answer or a result has a side effect you can see (e.g. legacy data still showing on a screen, a rerun overwriting stored output), say so before closing the point.
- When the user decides, or a step is done, or a check passes, mark the point 🟢 with its status line. When it's understood or started but not closed, mark it 🟡.

## Save the list

- **When a list is created** (built from the conversation, or new points for an existing plan), save it as its own section of the plan, numbered as in the replies, one line per point with its type and status (e.g. `3. **Unit tests** — step. **Done (date):** …`).
- **No plan yet:** say which file you'll create (in the right `plans/` folder, or ask if there's no obvious one), create it with a short header (date, goal, status line) and the list section, and add a row to the folder's `README.md` index.
- **Keep it in sync:** whenever a point is added, renamed, reordered on request, or changes status, update the section in the same turn, so a new session can resume from the file alone. The list in the replies and the section in the file must match.
- Short reminders the user asks for ("while 9, remind me of 14") go on the point they belong to.

## Record in the plan

- After each decision or result, update the plan file:
  - mark the point **Decided** / **Done** / **Passed** (with the date and the evidence: run id, counts, values) in its section;
  - change the sections it affects (design, rollout, change list, next steps);
  - update the status line at the top.
- Keep decisions and results separate from findings.
- Re-read the file right before editing; another agent may be using it. Edit only the parts that changed; don't rewrite.
- When research is saved, add a **file references** section (path + line; no branch names or commit hashes, they go stale) so later sessions can verify without searching again. Line numbers drift: re-check before citing.
- New topics or side research go in their own file (and a row in the folder's README index), not in a growing single document.

## Style

- Follow the user's active response mode (e.g. PING = very short replies, DIR = direct and concise). Modes change length, not the depth of the checks.
- Plain words, short bullets, a recommendation instead of a survey of options.
- Don't commit, push or create branches unless asked.
