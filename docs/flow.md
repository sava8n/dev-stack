# How the flow works

This page follows a task through `lead`, from your request to the result. Read it to know what runs at each step and where you decide.

## The flow at a glance

Each box names who does the work. `lead` runs in your conversation. `analyst`, `engineer`, `reviewer`, and `tech-writer` are agents, and each starts with a fresh context. The diagram shows a new feature, which uses every step. For other kinds of tasks, `lead` [skips or changes steps](../skills/lead/playbooks/).

```mermaid
flowchart LR
  subgraph S1["1. Spec"]
    direction TB
    request(["<b>You</b><br/>task"])
    interview["<b>lead</b><br/>interview"]
    analyst1["<b>analyst</b><br/>research"]
    spec["<b>lead</b><br/>spec"]
    okSpec{{"<b>You</b><br/>approve"}}
    request --> interview
    interview <-.->|questions| analyst1
    interview --> spec
    spec --> okSpec
    okSpec -->|changes| interview
  end

  subgraph S2["2. Design"]
    direction TB
    design["<b>lead</b><br/>design"]
    analyst2["<b>analyst</b><br/>research"]
    okDesign{{"<b>You</b><br/>approve"}}
    design <-.->|questions| analyst2
    design --> okDesign
    okDesign -->|changes| design
  end

  subgraph S3["3. Implementation and 4. Review"]
    direction TB
    engineer["<b>engineer</b><br/>code and tests"]
    reviewer["<b>reviewer</b><br/>review"]
    engineer -->|changes| reviewer
    reviewer -->|must-fix, max 2 rounds| engineer
  end

  subgraph S4["5. Result and 6. Docs"]
    direction TB
    result["<b>lead</b><br/>report"]
    decide{{"<b>You</b><br/>docs?"}}
    writer["<b>tech-writer</b><br/>docs"]
    done(["Done"])
    result --> decide
    decide -->|yes| writer
    decide -->|no| done
    writer --> done
  end

  S1 -->|approved| S2
  S2 -->|approved| S3
  S3 -->|approved| S4
```

The steps pass their results through files in `.dev-stack/` in your project root. You can read and edit them. The [output files reference](reference.md#output-files) lists them.

## The steps

### 1. Spec

`lead` reads the code that the task touches. Then it uses the `interview` skill to settle the problem, what should change, what must stay the same, and what counts as done. It skips the interview when the change is trivial and there is nothing to ask.

Next, `lead` writes the spec with the `to-spec` skill and waits for your approval. If you want changes, `lead` settles them with you in the interview and updates the spec. Every task gets a spec.

### 2. Design

`lead` works out the approach with the `design` skill and waits for your approval. The design covers the parts, their interfaces, the main flows, and the order to build them in.

### 3. Implementation

`engineer` builds from the spec and the design. It runs the related tests, and the project's formatter and linter if the project has them. If the design has steps that each work alone, `lead` has them built and reviewed one at a time.

### 4. Review

`reviewer` answers two separate questions:

- **Spec:** does the change do what was asked, and does it work?
- **Standards:** is the code written well?

`reviewer` gets the spec but not the design or an earlier review. It judges the change against what you asked for, not against the plan. It must prove a bug with a failing test, a command and its output, or an exact input that gives a wrong result.

Each finding is either must-fix or optional. Must-fix findings go back to the same `engineer`. A new `reviewer` then checks the whole change again. After two rounds of fixes, `lead` stops and shows you what is left, with options.

Optional findings do not start another round. `lead` lists them in the result.

### 5. Result

`lead` tells you what was built or fixed, how it was checked, and what was not checked. It also lists assumptions, optional findings, and open questions.

`lead` commits, pushes, or opens a pull request only when you ask.

### 6. Docs

`lead` asks whether you want docs if they would help. If you do, `tech-writer` documents the finished code.
