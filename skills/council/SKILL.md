---
name: council
description: Puts several independent agents on the same question or task, then compares their work and combines the best of it into one result. Use when the user says "council this", wants several opinions or attempts, or has an idea, decision, research question, design or draft where a single attempt could easily miss something or settle on the wrong direction.
---

# Council

Several agents work on the same thing without seeing each other's work. You compare the results, pick the strongest as a base, and improve it with the best of the rest.

It works for anything with more than one reasonable answer: judging an idea, making a decision, researching a question, designing something, or writing a document or code. It costs several times more than a single attempt, so if the task is simple or has one clear answer, tell the user and offer to do it directly.

Track the phases as a task list: Frame, Fan out, Cross-judge, Pick, Graft, Verify.

## A. Frame

1. **State the question or task,** and what each candidate should produce: a recommendation, a report, a design, a draft or code.
2. **Write one brief for all of them.** Include the goal, the context, the constraints and the files or sources to start from. They see nothing else, so leave nothing implied. Keep your own opinion out of it.
3. **Set 3 to 6 criteria** for a good result on this task, specific enough to score. Use them for judging, and don't show them to the candidates.
4. **Choose the council.** Three candidates suit most tasks; add more only when there are clearly more directions to explore. Make them differ where it helps:
   - **By angle**, for ideas and decisions: for example one argues for it, one looks for how it fails, and one looks for a simpler alternative.
   - **By approach or sources**, for research and design.
   - **By model**, if several are available.
   - **Not at all**, when independent attempts at the same thing are enough.
5. **Give each candidate its own place to write**, so they don't affect each other: `.dev-stack/council/<topic>/candidate-<n>.md` in the project root, or a separate git worktree for code.

## B. Fan out

Start all candidates at once, in parallel, each with a fresh context. Each gets the brief, its angle if it has one, and its output location. Ask each for its result and a short rationale: the alternatives it considered, what it rejected and why, and how sure it is.

If one fails or returns nothing, continue with the rest and mention it at the end. With fewer than two results there's nothing to compare, so start a replacement.

## C. Cross-judge

When all candidates are done, start one more agent with a fresh context as a judge, on a different model from yours if possible. Give it the brief, the criteria and the results, labeled only by number. It scores each result on each criterion, recommends a base, and points out claims that look wrong or unsupported. Don't tell it which one you prefer.

## D. Pick a base

Read every result in full while the judge works, and score them yourself, criterion by criterion, before looking at its verdict. Then compare:

- **You agree**: that's your base.
- **You disagree**: go back to the results and find out why. Either one of you missed something, or a criterion was unclear.

If two are equally good, take the simpler one.

## E. Graft

Go through the other results once more and take what makes the base better, usually one or two things from each: a stronger argument, a missed risk, a better source, a cleaner part. Work them in so the result reads as one piece, not a collage.

How much the candidates agree is a finding too:

- **They agree**: a good sign, but not proof, since they can share the same blind spot.
- **They disagree on a judgment**: don't average it out. Tell the user what the disagreement depends on.
- **They answered different questions**: the brief was unclear. Fix it and run the council again.

## F. Verify

Check the combined result as you would any other work: check key facts against their sources, run the code, or test the recommendation against the constraints and the strongest objection. If a problem turns up, see whether a candidate had already caught it. If the brief caused it, go back to phase A.

## Result

Save the combined result as `.dev-stack/council/<topic>/result.md`, or where the user wants it. Give the user the result itself first, in short, followed by:

- which candidate was the base and why, and what the judge said
- what was taken from the others, and what was rejected
- where the candidates disagreed, and what it depends on
- what was verified, and what is still uncertain

Remove the worktrees you created once the user no longer needs them.
