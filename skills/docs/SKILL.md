---
name: docs
description: Writes and updates project documentation. Use when the user wants to document a concept, pipeline, architecture, feature or API, write a guide, tutorial or getting-started page, document a whole project, or review, restructure or update existing docs.
disable-model-invocation: true
---

# Writing Docs

Work out which of these the user wants, and ask only if the request could mean either:

- **A single doc**: one topic, such as a guide or a pipeline overview. This is the default.
- **Project docs**: a set covering the whole project. Follow [references/project-docs.md](references/project-docs.md).

## Pick the type

Each doc answers one main question:

| Type            | Answers                                        |
| --------------- | ---------------------------------------------- |
| Getting started | How do I get this running?                     |
| Concept         | What is this, and why does it exist?           |
| Architecture    | What are the parts, and how do they fit?       |
| Pipeline        | What happens to the data or job, step by step? |
| Guide           | How do I do this task?                         |
| Reference       | What exactly does this do or accept?           |

See [references/doc-types.md](references/doc-types.md) for what goes into each. If a topic needs two types, use the main one and keep the other to a short section, or split it when that section outgrows the rest.

## Write a doc

1. **Settle the topic and reader.** Work out who will read it and what they should understand or be able to do afterwards. Assume a developer new to this part of the project unless told otherwise.
2. **Check what exists.** Look for docs on the topic, and follow the project's docs location, format and terms. Update an existing doc instead of writing a second one. With no docs location, use `docs/`.
3. **Read the code.** Trace the real behavior through code, configuration and tests. Existing docs and comments may be out of date.
4. **Write it** following the doc type and [references/style.md](references/style.md). Add code samples where the reader will write or call code ([references/examples.md](references/examples.md)), and a diagram where structure or flow is hard to follow in text ([references/diagrams.md](references/diagrams.md)).
5. **Link it.** Link to related docs, and add it to the docs index or navigation if there is one.
6. **Check it** against the list below, then tell the user where it is and what you couldn't confirm.

## Rules for every doc

- **Document what the code does,** not what it seems meant to do. If the two differ, tell the user.
- **Don't invent reasons.** When the code or history doesn't show why something was built this way, ask the user or leave it out.
- **One home per fact.** Explain a thing in one place and link to it from the others, so a change needs one edit.
- **Don't link to files in `.dev-stack/`.** They're working notes and aren't part of the project. Specs and designs there show what was planned and why, but the code shows what is true.
- **Leave out secrets,** internal credentials and real customer data. Use made-up values in examples.

## Before finishing

- Every name, path, command, option and default matches the code.
- Code samples were run or checked. Any that weren't are reported to the user.
- Diagrams match the code and render.
- Links and anchors resolve.
- A reader can follow it from top to bottom without needing something explained later.
