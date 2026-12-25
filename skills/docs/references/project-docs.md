# Project Docs

Cover the whole project with a small set of docs that fit together. Aim for the topics that matter, not a page for every module.

## 1. Survey the project

Read the README, existing docs, entry points, configuration, main modules, tests and CI. Note:

- what the project does and who will read the docs
- the main concepts, components, pipelines and common tasks
- the terms it uses, picking one word for each thing
- existing docs that are accurate, outdated or duplicated

## 2. Plan the set

List the docs to write, each with its type, its main question and what it will cover. Most projects need:

- an index page: what the project is, and where to find things
- one getting-started doc
- one architecture overview
- a doc for each important concept and pipeline
- guides for common tasks
- reference for public APIs and configuration

Leave out what the project doesn't need. A small project may need only a README and a guide or two.

Give each fact one home, and decide which doc owns a topic that several would cover. Then put the docs in reading order: each concept comes before the docs that rely on it, and broad overviews come before details.

Show the user the plan, then carry on without waiting. Stop to ask only before moving, merging or deleting existing docs, or if the size of the job would surprise them.

## 3. Write

Write the architecture overview and core concepts first, since the other docs build on them. Then write the rest, following "Write a doc" in [SKILL.md](../SKILL.md) for each.

For a large set, subagents can write the remaining docs in parallel, one doc each. Give each one the plan, the agreed terms, the finished core docs, the paths to this skill's files and the code to read.

Write the index last, once the other docs are final.

## 4. Review the set

Read all of it as a new reader would, in order, and fix:

- facts that are repeated or contradict each other
- different words for the same thing
- terms used before they are explained
- gaps against the plan, and docs nothing links to

Finish by telling the user what was written, what was left out and what you couldn't confirm.
