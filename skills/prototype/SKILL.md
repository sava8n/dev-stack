---
name: prototype
description: Build a throwaway prototype to answer a design question before committing to it. Use when the user wants to try out an implementation idea, check whether an approach or state model works, or see how a UI, a user flow or a change to an existing solution would look and behave.
---

# Prototype

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Pick a branch

Identify the question from the user's prompt and the surrounding code, or ask if it's unclear:

- **Logic: "Would this work?"** Run real code to test an implementation idea: an algorithm, a data or state model, an API shape, a library, an integration. Read [references/logic.md](references/logic.md).
- **UI: "What would this look like, or how would it feel to use?"** Show something visual: a screen, a user flow, or how a change fits into the existing solution. Read [references/ui.md](references/ui.md).

**When logic is too hard to run or present**, for example because it needs infrastructure you don't have, takes too long, or its output means little to the user, use the UI to simulate it. See "Simulate logic" in [references/ui.md](references/ui.md).

If the question needs both, answer the logic one first: there's no point designing a screen for something that doesn't work. If the user isn't reachable, pick the closest match and state the assumption at the top of the prototype.

## Work in a git worktree

Build the prototype in its own worktree, so the user's checkout stays untouched and usable. Use your worktree tool if you have one, otherwise:

```bash
git worktree add ../<repo>-prototype-<name> -b prototype/<name>
```

- A worktree starts from a commit. If the prototype depends on uncommitted changes, tell the user and ask how to bring them in.
- Ignored files such as installed dependencies and local config aren't there. Install or set up only what the prototype needs.
- To compare approaches that would touch the same files, use one worktree per approach.
- Outside a git repository, use a separate folder.

## Rules that apply to both

1. **State the question first.** At the top of the prototype, write the question it should answer and what result would settle it.
2. **Trivial to run.** One command or one file to open. Give the user the exact command or path, including the worktree.
3. **No real side effects.** Keep state in memory, and stub writes to real systems. If the question is about persistence, use a scratch database with a clear "PROTOTYPE, wipe me" name.
4. **Skip the polish.** No tests, no abstractions, no error handling beyond what makes it run.
5. **Show what happens.** Make the relevant state, output or change visible after every step.
6. **Be clear about what's real.** Say which parts ran for real and which are stubbed or simulated.

## Finish

1. Tell the user the answer, the evidence for it, and what the prototype didn't cover.
2. Commit the prototype to its `prototype/<name>` branch, then remove the worktree once the user is done with it. The branch keeps the prototype for reference; never merge it.
3. If the work has an issue or plan, add a note there with the decision and the prototype's branch name.
4. Rewrite the validated idea properly in the real code, as separate work.
