---
name: bugfix
description: Finds the cause of a bug, fixes it and proves the fix. Use when the user says "debug this", "diagnose" or "fix this bug", or reports something broken, throwing, failing, flaky or slow.
---

# Fixing Bugs

Match the effort to the bug. Start with the short path below, and move to the full diagnosis only when the bug calls for it.

## Short path

1. **Understand it.** Pin down the expected behavior, the actual behavior and where it goes wrong. Ask the user only for what you can't find out yourself.
2. **Reproduce it** the quickest way that shows the user's exact symptom: a failing test, a command, a request or a few clicks.
3. **Find the cause.** Read the code and follow the failure back to where it starts. Before changing anything, be able to say why the cause produces this symptom.
4. **Write a failing regression test** where an existing test setup reaches the bug, and check it fails for the expected reason. Skip it when it would need heavy setup, brittle mocks or a test of internals.
5. **Fix the cause, not the symptom,** with the smallest change that does it.
6. **Verify.** Repeat step 2 to confirm the symptom is gone, and run the related tests.

When the cause is obvious from the error or the code, such as a typo or a wrong import, go straight to the fix, then verify it.

## When to use the full diagnosis

Read [references/complex-bugs.md](references/complex-bugs.md) when:

- you can't reproduce the bug, or it only happens sometimes
- the cause still isn't clear after a first look, or several causes are plausible
- a fix you expected to work didn't
- it's a performance problem without an obvious cause

## Rules for every bug

- **Don't guess.** If a fix doesn't work, undo it before trying another, so failed attempts don't pile up.
- **Stay on the bug.** Mention other problems you notice, but don't fix them along the way.
- **Clean up.** Remove debug logs, temporary scripts and other leftovers.
- **Report** the cause, the fix and how you verified it. If you couldn't reproduce the bug, skipped the regression test or couldn't verify the fix, say so and why.
