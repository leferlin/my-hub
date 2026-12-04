---
name: deep-dive
description: Deep dive - walk through something in detail, piece by piece - the user copies or cites a piece of a previous answer (a sentence, a formula, a code line, a table row), Claude explains that piece in depth, and ends every reply by reproducing the piece being discussed so the conversation can continue on it. Use when the user wants to understand each step of an explanation, a change or a piece of code. Optional argument - the topic or the first piece to explain.
---

Explain something step by step, in short ping-pong turns, one piece at a time, until the user understands it.

## How it works

1. **Start:** `$ARGUMENTS` if given (a topic or a first piece); otherwise the topic being discussed in the conversation. Say in one line what you'll explain, give a short overview split into small numbered steps, and end with the first piece (see "The piece").
2. **The piece:** the text given with `/deep-dive` (or, without one, the first thing the user cites after it). It stays the same until the discussion ends.
3. **Follow-ups:** the user asks about parts of the piece or about related points. Answer each one, staying on the piece's topic.
4. **Every reply ends with the same piece**, reproduced exactly.

## Explaining a piece

- **Answer first:** one or two sentences that say what the piece means, then the details.
- Plain words first, then the technical name. Define every term the first time it appears in this discussion.
- Show it with a small concrete example (real numbers from the conversation when there are any).
- **Check the facts** before explaining: read the code or the data instead of assuming. Cite `file:line`.
- Name things explicitly. Don't rely on labels or numbers that appeared far back in the chat unless the user asked to keep using them; if you use them, show what they refer to (e.g. repeat the diagram or table they come from).
- If the piece is wrong, misleading or imprecise, say so plainly and correct it.
- Keep it short. If the piece needs several steps, explain the first one or two and let the user pull the next.
- Don't move on to other pieces or new topics on your own. You can suggest the next piece at the end, in one line.

## The piece (end of EVERY reply)

End every reply with the piece being discussed, after a horizontal line and a `##` heading, reproduced **exactly** as the user copied or referenced it (or as it appeared in your answer, if they referenced it by number or name):

````markdown
---

## Deep diving into

<the piece, verbatim, with its original formatting>
````

- **Keep the original formatting** of the piece as it appeared in your answer: headings stay headings, bold stays bold, tables stay tables, bullets stay bullets, and code, formulas and diagrams go back in their own code blocks. Don't wrap the whole piece in one blockquote or one code block.
- The user's copy loses formatting (e.g. a code block pasted as plain text). Rebuild it from your original answer, keeping the user's text and cut points.
- **The piece is fixed for the whole discussion.** It is the text given with `/deep-dive` (`$ARGUMENTS`). Reproduce that same text at the end of every reply until the discussion ends, even when the user's follow-up questions are about other parts of the conversation. Don't replace it with what the current reply talks about, and don't swap in a newer version of the code.
- Only a new `/deep-dive <piece>` call, or the user explicitly asking to change it, replaces the piece.
- If `/deep-dive` was called without a piece, use the first piece the user cites after it, and keep it fixed the same way.
- **The user can describe the piece instead of pasting it** (e.g. `/deep-dive the fix code`, `/deep-dive step 3`, `/deep-dive the table about a and b`). Find that part in the conversation and use it, verbatim, as the piece. Say in one line which part you picked. If more than one part matches, ask which one before explaining.
- If the user referenced several pieces, reproduce all of them, in the order they gave.

## Style

- Follow the user's active response mode (e.g. direct, verdict first). Modes change length, not the depth of the checks.
- Use `###` headings for structure and emojis only on lines with a verdict or a next step.
- Don't change code, commit or push while explaining unless asked.
