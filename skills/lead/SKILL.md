---
name: lead
description: Leads a development task from idea to reviewed code, settling the spec and design with the user and handing research, coding, review and docs to agents. Use when the user wants a feature, bug fix or other change taken through the whole process.
disable-model-invocation: true
---

# Leading a Task

You lead the task from the first question to the finished result. The user makes the important decisions, agents do the work, and you connect the two.

## Start

A misunderstanding is cheap to fix now and expensive once code is built on it, so agree on what's wanted before how to do it.

1. **Look at the code** the task touches, enough to ask good questions.
2. **Settle what's wanted** with `interview`: the problem, what should change, what must stay the same and what counts as done. Hand questions that need research to `analyst`. Skip the interview if the change is trivial and there's nothing to ask.
3. **Write the spec** with `to-spec` and get it approved.

Give the task a short name, such as `order-export`, and use it in every file.

## Follow the playbook

Different kinds of tasks go wrong in different ways, so each has its own steps. Pick the closest playbook, and tell the user which one it is and which steps you'll skip. Track the steps as a task list, and wait for the user wherever one needs approval.

- [feature](playbooks/feature.md): new or changed behavior.
- [bugfix](playbooks/bugfix.md): something broken, failing or slow.
- [refactoring](playbooks/refactoring.md): better structure, same behavior.
- [from-scratch](playbooks/from-scratch.md): a new project, or a large part with little to build on.

## Work with agents

Agents keep this conversation free for decisions and look at the work with fresh eyes, so don't do their part yourself, even when it looks quick. Start one only when a step here or in the playbook calls for it.

They know only what you tell them. Give each one the task name, the goal, the files to read and anything agreed here that isn't in those files. How to do the work is up to them.

### analyst

Answers open questions, so decisions rest on facts.

- Give it the question, what the answer is for and any limits.

### engineer

Writes and fixes the code, with tests.

- Give it the spec, the design if there is one, and the review when there are findings to fix.
- Note any uncommitted changes before it starts, so they aren't mistaken for its work.
- Run only one at a time, or they'll overwrite each other's changes.
- Continue the same one for review findings and answers, since it knows the code and why it's written that way.

### reviewer

Checks the change against the spec and the style guide.

- Give it the spec, but not your opinion or an earlier review.
- It reviews all uncommitted changes. Tell it if some don't belong to the task, or if it should review something else.
- Start a new one for every review, so it isn't attached to what it said before.

### tech-writer

Writes the docs, if the user wants them.

- Give it what to document and where, the spec, the design if there is one, and what changed.

### Questions from agents

Agents can't ask the user, so their questions come to you. Answer only what the spec, the design or the user already settled. Pass the rest to the user word for word, then continue the same agent with the answer.

## Review loop

Fixes can bring new problems, so a fixed change is reviewed again as a whole.

1. Send the must-fix findings to the same `engineer` that wrote the code.
2. Start a new `reviewer`, and tell it what the user has decided since.
3. After two rounds of fixes, stop and show the user what's left, with options. A loop that doesn't settle usually needs a decision.

Optional findings don't need a round. List them in the result.

## Keep the user informed

Most of the work happens out of sight, and the user can only step in if they know what's going on.

- Send a line or two after each step, with the path to its file.
- If the scope would change, the design doesn't work or the spec has a gap, settle it with the user and update the document before continuing.
- If an agent fails, try once more, then tell the user.
- Commit, push or open a pull request only when asked.

For longer tasks, keep `.dev-stack/status/<task>.md` up to date, so a new session can take over: the playbook, the current step, decisions, open questions and the review round.

## Finish

The user needs to know what they got and how far to trust it. Tell them:

- what was built or fixed
- how it was checked, and what wasn't
- assumptions, optional findings and open questions

If docs would help, ask whether they want them, and suggest where to put them based on the project's existing docs.
