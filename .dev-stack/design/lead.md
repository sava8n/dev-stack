# Lead

## Summary

`lead` is a skill that takes a task from idea to reviewed code. You start it with `/dev-stack:lead <task>`, and it runs in your conversation: it settles the spec and the design with you, then hands research, coding, review and docs to four agents. A playbook for each kind of task says which steps to take. Results pass between steps through files in `.dev-stack/`.

## Requirements

**Functional**

- The user starts `lead` with a task, and it leads the work until the task is done.
- The user settles the spec and the design with it, and stays informed after that.
- Different kinds of tasks follow different playbooks.
- Unknowns are researched before they're decided.
- Docs are written only when the user wants them.

**Non-functional**

- An interrupted task can be continued in a new session.
- Small tasks don't go through every step.
- The loop between coding and review always ends.
- It works in the desktop app and the terminal.

**Out of scope**

- Committing, pushing and opening pull requests, unless the user asks.
- Several engineers editing code at the same time.

## What Claude Code allows

These facts come from the [official docs](https://code.claude.com/docs/en/sub-agents.md) and small tests:

- An agent can't ask the user questions. Only the main conversation can.
- An agent starts fresh. It sees its own instructions, the task message, `CLAUDE.md`, git status and the skills listed in its file.
- A finished agent can be continued with its full history, but only in the same session.
- One skill can use another, unless the other sets `disable-model-invocation: true`.

So the steps that need you run in the main conversation, and the steps that need space or a fresh view run in agents.

## Design

```mermaid
flowchart TB
  user([User]) <-->|task, questions, decisions| dev
  subgraph main[Main conversation]
    dev["lead<br/>+ a playbook"]
    skills[["interview, to-spec,<br/>design"]]
    dev -.->|uses| skills
  end
  dev <-->|work, reports| agents
  subgraph agents[Agents]
    analyst
    engineer
    reviewer
    writer["tech-writer"]
  end
  main <--> shelf[(".dev-stack/ files")]
  agents <--> shelf
```

*You only talk to lead. The agents work separately and report to it.*

### Who does what

| Part          | Runs in           | Job                                       | Skills                                               |
| ------------- | ----------------- | ----------------------------------------- | ---------------------------------------------------- |
| `lead`    | Main conversation | Lead the task, settle the spec and design | `interview`, `to-spec`; `design` through playbooks   |
| `analyst`     | Agent             | Answer open questions, with sources       | `research`; when needed `council`, `prototype`       |
| `engineer`    | Agent             | Write the code and its tests              | `style-guide`, `tdd`, `bugfix`                       |
| `reviewer`    | Agent             | Check the change with fresh eyes          | `style-guide`; when needed `tdd`, to judge the tests |
| `tech-writer` | Agent             | Write or update docs                      | `docs`, `technical-writing`                          |

- **An agent's main skills are listed in its file,** so they're loaded from the start. It loads the "when needed" ones itself.
- **An agent file stays short:** what it needs to be given, what to produce, when to stop and how to report. How to do the work stays in the skills.
- **Each level only knows its own job.** `lead` settles what's wanted, writes the spec and runs the task, a playbook has the steps after that, and a skill decides what else it needs. For example, `design` uses `prototype` and `interview` when a decision is open, and `lead` doesn't need to know.
- **`lead` doesn't write or check the code itself.** `engineer` tests its work, and `reviewer` checks it separately.
- **Every part also works on its own.** You can still use `/dev-stack:design` or `@agent-dev-stack:reviewer` without `lead`.

### The flow

This is the full version, for a new feature. Other playbooks skip or change steps.

```mermaid
flowchart TB
  task([Task]) --> spec["1. Spec<br/>interview, to-spec"]
  spec <-.->|unknowns| analyst["analyst"]
  spec --> ok1{{You approve the spec}}
  ok1 --> design["2. Design<br/>design"]
  design <-.->|unknowns| analyst
  design --> ok2{{You approve the design}}
  ok2 --> eng["3. Implementation<br/>engineer"]
  eng --> rev["4. Review<br/>reviewer"]
  rev -->|must fix, at most 2 rounds| eng
  rev -->|approved| result{{"5. Result: you see it<br/>and choose about docs"}}
  result -->|docs wanted| writer["6. Docs<br/>tech-writer"]
  result -->|no docs| done([Done])
  writer --> done
```

1. **Spec.** `lead` interviews you about what is needed and why, then writes the spec with `to-spec`. Questions that need research go to `analyst`, and the interview continues with its findings.
2. **Design.** It works out the solution with `design`, which settles open choices with you before the design is presented.
3. **Implementation.** `engineer` builds from the spec and design. Large designs are built and reviewed one step at a time.
4. **Review.** A new `reviewer` answers two separate questions: does the change do what was asked and work (spec), and is it written well, by the style guide and without code smells (standards). A bug finding needs proof, such as a failing test, a command's output or the exact input that breaks it. Must-fix findings go back to the same `engineer`. Then a new `reviewer` looks at the whole change without seeing the earlier review. `reviewer` doesn't get the design either: it only checks what was asked, not how it was planned.
5. **Result.** `lead` tells you what was built, how it was checked and what was left open, and asks about docs.
6. **Docs.** `lead` settles with you where the docs go, and `tech-writer` documents the finished code there.

### Playbooks

Each playbook is a short file with the steps for one kind of task. `lead` picks one once the spec is ready, tells you which, and turns its steps into the task list.

| Playbook       | For                                                    | Steps                                                                                                                |
| -------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `feature`      | New or changed behavior                                | The full flow above                                                                                                  |
| `bugfix`       | Something broken, failing or slow                      | `engineer` finds the cause and fixes it. A design step only if the fix changes the structure                         |
| `refactoring`  | Better structure, same behavior                        | Design first, then tests that hold the current behavior, then small steps                                            |
| `from-scratch` | A new project, or a large part with little to build on | The first thing built is a thin version that works end to end, then the rest in steps                                |

- **Every task gets a spec,** even a small one. Trivial tasks skip the interview, and small, clear ones skip the design.
- **You can start in the middle.** Tell `lead` about an existing spec, design or status file, and it continues from there.
- **You can stop early,** for example after the design.
- **When no playbook fits,** it proposes steps based on the closest one.

### Files

Each task gets a short name, such as `order-export`, used in every file:

| File                              | Written by                | Read by                                        |
| --------------------------------- | ------------------------- | ---------------------------------------------- |
| `.dev-stack/research/<topic>.md`      | `analyst`                 | `lead`                                     |
| `.dev-stack/spec/<task>.md`           | `lead` with `to-spec` | `engineer`, `reviewer`, `tech-writer`          |
| `.dev-stack/design/<task>.md`         | `lead` with `design`  | `engineer`, `tech-writer`                      |
| `.dev-stack/review/<task>.md`         | `reviewer`                | `lead`, `engineer`                         |
| `.dev-stack/status/<task>.md`         | `lead`                | `lead`, in a later session                 |

- **Review:** a verdict, and findings grouped into spec and standards. They're marked **must fix** or **optional**, each with its location, the problem, the proof and a suggested fix.
- **Status:** the playbook, the current step, decisions, open questions and the review round.

`lead` gives each agent the paths of the files it needs. Agents don't look for them.

### What agents report

Every agent ends with the same short report:

- **Status:** `done`, `needs input` or `blocked`
- **File:** the path to its result, if it wrote one
- **Summary:** a few sentences
- **Questions:** what needs deciding, each with a recommended answer
- **Assumptions:** what it decided without asking

`engineer` writes no file, since its result is the code. Its report has no summary, but gives differences from the design, the checks it ran and what is left. `reviewer` looks at all uncommitted changes by default. `lead` tells it when some don't belong to the task, or when it should review something else.

Most decisions are settled before `engineer` starts, so questions should be rare. When an agent has one, `lead` answers it only if the spec or design already does. Otherwise it passes the question to you word for word, and continues the same agent with your answer. It shows you assumptions as assumptions, not as settled facts.

### When something goes wrong

| Problem                                      | What `lead` does                                          |
| -------------------------------------------- | ------------------------------------------------------------- |
| The design turns out not to work             | Goes back to the design step with you                         |
| The spec is missing something                | Asks you, then updates the spec                               |
| Must-fix findings remain after two rounds    | Stops and shows you what's left, with options                 |
| An agent fails or returns nothing            | Tries once more, then tells you                               |
| The session ended                            | Continues from the status file you point it to, with new agents |

## Files to add

```text
skills/lead/
  SKILL.md                  leading a task, working with agents, checkpoints
  playbooks/
    feature.md
    bugfix.md
    refactoring.md
    from-scratch.md
agents/
  analyst.md
  engineer.md
  reviewer.md
  tech-writer.md
```

**Changes to existing skills**

- `research` started a background agent. It now only describes how to research, and `analyst` is the way to run it separately.
- `tdd` and `bugfix` ask the user in some cases. In `engineer`, that becomes a `needs input` report. A line in the agent file covers this, so the skills stay as they are.
- `design` should read the spec first if there is one, and settle every open decision with `interview` or `prototype`.

## Decisions

### Spec and design happen in the main conversation

- **Chosen:** `lead` does them with you, because both are mostly discussion.
- **Rejected:** an architect agent. Every question would have to be passed on, which is slower and risks being reworded.
- **Cost:** they take up space in your conversation. Wide code searches and research go to agents to limit that.

### One flow with playbooks

- **Chosen:** one entry point that adapts to the task. The idea of playbooks comes from [pstack](https://github.com/cursor/plugins/tree/main/pstack).
- **Rejected:** a separate manual flow. The skills and agents can be used on their own, so it needs no design of its own.
- **Cost:** `lead` has to pick the right playbook. It names its choice, so you can correct it.

### Only the user starts lead

- **Chosen:** `disable-model-invocation: true`, so a simple request doesn't start a long flow by accident.
- **Cost:** no other skill can start it, which nothing needs.

### Results are passed as files

- **Chosen:** files in `.dev-stack/`. They survive a restart, and you can read and edit them.
- **Rejected:** only messages, because each hand-off would be a summary that loses detail.
- **Cost:** each project has to ignore `.dev-stack/` in git.

### Agents share your checkout

- **Chosen:** `engineer` works in the current checkout, so you and `reviewer` see the changes directly.
- **Rejected:** a separate worktree. It could miss uncommitted work, and `.dev-stack/` wouldn't be there.
- **Cost:** avoid editing the same files while `engineer` is working.

## Testing

Run it on a small sample repository, and check that:

- each kind of task gets the right playbook, and a small one skips the interview and design
- `engineer` and `reviewer` can work from what `lead` gives them
- a planted bug is found, fixed and confirmed by a second review
- the loop stops after two rounds
- an agent's question reaches the user, and the answer reaches the same agent
- a new session continues from the status file

## Implementation steps

1. Add the four agents and make the changes to `research` and `design`. Try each agent on its own.
2. Add `lead` with the `feature` and `bugfix` playbooks, and try both on real tasks.
3. Add `refactoring` and `from-scratch`.
4. Update the README, and add `.dev-stack/` to `.gitignore`.

## Risks

- **It's mostly instructions.** Nothing forces `lead` to follow a playbook, or stops `reviewer` from editing code through the shell.
- **Duplicate agents.** In a test, the main conversation once started the same agent twice. `lead` has to check that no engineer is running before it starts one.
- **Long conversations.** Spec, design and coordination share one conversation. The files make it safe to continue in a new one.
- **Cost.** A full run uses at least two agents, more with research, docs and fix rounds.
