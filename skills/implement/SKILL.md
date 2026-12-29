---
name: implement
description: Builds a change from a spec, a design or a clear request, with tests, and has it reviewed with fresh eyes. Use when the user wants something agreed to be built, such as "implement this" or "build the spec", or wants the findings of a review fixed.
argument-hint: "[task, or path to a spec or design]"
disable-model-invocation: true
---

# Implementing a Change

Turn what was agreed into working, reviewed code. The user decided what to build, so stay with that and come back to them when it doesn't hold up.

## 1. Prepare

1. **Read what you were given**: a spec, a design, or the request itself. If it's unclear what the change should do, ask before coding.
2. **Read the code you'll touch**, and follow its conventions.
3. **Note any uncommitted changes**, so they aren't mistaken for this work.

If the design has steps that each work on their own, build and review them one at a time. After each step:

1. Mark it as finished in the design file, so a new session can continue from there.
2. Ask the user to commit it, and wait until they have before you start the next one, so the next review covers only new changes.

## 2. Build

- **Follow the skills that fit:** `style-guide` for all code, `bugfix` for bugs, and `tdd` when the change has behavior worth testing.
- **Build what was asked,** with the smallest change that does it. Mention other problems you notice, but don't fix them.
- **Keep to the design.** Decide small details yourself. If the design doesn't work, the spec has a gap or the scope would change, settle it with the user and update the document before going on.
- **When refactoring,** first add missing tests for the behavior that must stay the same, and check they pass on the current code. They should keep passing without changing what they expect.
- **Look up library docs** with Context7 before using a library, framework or API you aren't sure about, for the version the project uses. If it isn't available, check the installed package or the official docs.
- **Leave docs alone** unless the task asks for them or the change makes existing ones wrong.

Before the review, run the related tests, and the project's formatter and linter if it has them.

## 3. Review

You know what the code was meant to do, which makes its problems hard to see. So have a new `reviewer` agent check it, and wait for its result. Skip this only for a trivial change, such as a typo, and say that you did.

Give it:

- the task name: the same one the spec or design file uses, or a short new one such as `order-export` if there is neither
- the spec, or the user's request word for word if there is none
- the cause, for a bug, so it can confirm that the fix solves it
- which part of the spec this covers, when building in steps
- which uncommitted changes to leave out, if any, such as unrelated work or earlier steps
- what the user has decided since the spec was written, including any restructuring they approved in the design

Leave out the design, your opinion and earlier reviews, so it judges the change for itself.

Then:

1. **Fix the must-fix findings** and run the checks again. If you think a finding is wrong, don't work around it: tell the user why and let them decide.
2. **Start a new `reviewer`** after the fixes, since they can bring new problems.
3. **Stop after two rounds of fixes.** Show the user what's left, with options. A loop that doesn't settle usually needs a decision.

Optional findings don't need a round.

## 4. Finish

Tell the user:

- what was built or fixed, and the cause if it was a bug
- how it was checked, and what wasn't. Never report a check you didn't run.
- differences from the design, assumptions, optional findings and open questions

Commit, push or open a pull request only when asked.
