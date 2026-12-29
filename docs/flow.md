# How the flow works

This page follows a task from your request to the result. Read it to know what each stage does and where you decide.

## The flow at a glance

You manage the flow. Each stage is a skill that you start when you are ready for it, and it runs in your conversation, so you can discuss the work and change direction at any point.

Two agents help, and each starts with a fresh context:

- `researcher` keeps long research out of your conversation.
- `reviewer` judges the code without knowing how it was written.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 30, "nodeSpacing": 30}}}%%
flowchart LR
  task(["Your task"])

  subgraph S1["1. Spec"]
    direction TB
    interview["<b>interview</b><br/>settles the decisions"] ---> tospec["<b>to-spec</b><br/>writes the spec file"]
    interview -->|next questions| interview
  end

  subgraph S2["2. Design"]
    direction TB
    design["<b>design</b><br/>works out how to build it,<br/>with interview<br/>and prototype"]
    design -->|your changes| design
  end

  subgraph S3["3. Implementation"]
    direction TB
    implement["<b>implement</b><br/>writes code and tests"]
    implement -->|review fixes,<br/>max 2 rounds| implement
  end

  docs["<b>4. docs</b><br/>if needed"]

  subgraph A1["Agent"]
    researcher(["researcher"])
  end

  subgraph A2["Agent"]
    reviewer(["reviewer"])
  end

  task --> S1
  S1 <-.-> researcher
  researcher <-.-> S2
  S1 -->|"you approve,<br/>larger change"| S2
  S3 <-.-> reviewer
  S2 -->|you approve| S3
  S1 -->|"you approve, fits<br/>the existing structure"| S3
  task -->|small and clear| S3
  S3 --> docs
```

The stages pass their results through files in `.dev-stack/` in your project root. You can read and edit them. The [output files reference](reference.md#output-files) lists them.

## Choose your stages

Use the stages that the task needs:

| Task | Stages |
| ---- | ------ |
| Small, clear change | `implement` |
| Bug | `implement`, or `bugfix` alone to skip the review |
| Feature that fits the existing structure | `interview`, `to-spec`, `implement` |
| Larger feature, refactoring, or new project | `interview`, `to-spec`, `design`, `implement` |

If the conversation has become long, you can start a new session before `implement`. Give it the paths to the spec and the design, if you have them. The files hold what was agreed, so nothing else needs to carry over.

## The stages

### 1. Spec

`interview` settles the problem, what should change, what must stay the same, and what counts as done. It asks questions in rounds, each with a recommended answer. `to-spec` then writes the decisions down as a spec. Check it before you go on.

### 2. Design

`design` compares options and works out the parts, their interfaces, the main flows, and the order to build them in. When a decision is yours, it uses `interview` to ask you. When trying something out would answer a question, it uses `prototype`. At the end, it asks you to approve the result.

### 3. Implementation

`implement` builds from what you give it: a spec, a design, or a request. It runs the related tests, and the project's formatter and linter if the project has them. If the design has steps that each work alone, it builds and reviews them one at a time.

It then starts `reviewer`, which answers two separate questions:

- **Spec:** does the change do what was asked, and does it work?
- **Standards:** is the code written well?

`reviewer` gets the spec but not the design or an earlier review. It judges the change against what you asked for, not against the plan. It must prove a bug with a failing test, a command and its output, or an exact input that gives a wrong result.

Each finding is either must-fix or optional. `implement` fixes the must-fix findings, and a new `reviewer` checks the whole change again. After two rounds of fixes, `implement` stops and shows you what is left, with options.

At the end, `implement` tells you what was built or fixed, how it was checked, and what was not checked. It also lists assumptions, optional findings, and open questions. It commits, pushes, or opens a pull request only when you ask.

### 4. Docs

If the change needs documentation, `docs` writes it from the finished code.
