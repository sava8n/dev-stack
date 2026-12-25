# Doc Types

What each type should cover. These aren't templates: choose headings that suit the topic, and drop what doesn't apply.

## Getting started

The shortest path from nothing to something working.

1. What the reader will have at the end
2. Prerequisites, with versions where they matter
3. Install, configure and run, with the exact commands
4. How to tell it worked
5. Where to go next

Leave explanations to other docs and link to them. If there are several ways to use the project, such as a CLI and a library, give each its own path.

## Concept

Start from the problem, so the reader knows why the concept matters before learning how it works.

1. **The problem**: what goes wrong or gets hard without it
2. **The concept**: what it is, in a sentence or two, then how it works
3. **An example** of it solving the problem
4. **Limits**: when it doesn't apply, and what people often get wrong
5. **Related concepts** it builds on or leads to

## Architecture

The big picture first, then the parts.

1. **What the system does**, and what is outside it
2. **A diagram** of the main parts and how they communicate
3. **Each part**: what it's responsible for, and where it lives in the code
4. **A key flow** followed from start to finish, such as one request
5. **Where data lives**, and which part owns it
6. **Important decisions**: what was chosen, why, and what it costs

Stay at the level that rarely changes. Link to the code for details that do.

## Pipeline

For data pipelines, CI/CD, background jobs and other multi-step processes.

1. **Purpose**: what goes in, what comes out, and who uses the result
2. **A diagram** of the stages in order, including branches
3. **What starts it**: a schedule, an event or a person
4. **Each stage**: its input, what it does, its output, and where the code is
5. **Failure**: what happens when a stage fails, what is retried, and whether rerunning is safe
6. **Running it**: how to run, monitor and rerun it, and the settings that matter

## Guide

One task, titled the way a reader would search for it: "Add a new payment provider", not "Payment providers".

1. **The end result** in a line or two
2. **What the reader needs first**, with links
3. **Steps**: each one an action, with its code or command, and what to expect when it isn't obvious
4. **The complete result**, when the steps build up a piece of code
5. **Common problems** and their fixes, if there are known ones

Explain only what the reader needs to finish the task, and link to the rest.

## Reference

For looking things up: APIs, configuration, CLI flags, environment variables.

- Give every item the same structure: name, type or signature, what it does, default, errors, and a short example where it helps.
- Cover everything public in the area. Compare against the code, so nothing is missing or left over.
- Describe, don't teach. Link to the concept behind it.
- If the project generates its reference from the code, improve the source comments instead of writing a second copy.
