# Bug Fix

A fix that only hides the symptom lets the bug come back, so the cause comes first.

## 1. Cause and fix

- Start `engineer` with the spec and what's known about how to trigger the bug.
- Ask it to include the cause in its report.

**If it can't find the cause,** show the user what was ruled out and what would help, such as logs or access to where it happens.

## 2. Design

Only when the fix would change the structure or an agreed interface. `engineer` stops and reports the cause.

- Use `design` to settle the approach, and get it approved.
- Continue the same `engineer` with the design.

## 3. Review

- Start `reviewer` with the spec and the cause, and follow the review loop.
- Ask it to confirm that the fix solves the cause, not just the symptom.

When you finish, tell the user what the cause was.
