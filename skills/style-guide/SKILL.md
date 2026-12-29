---
name: style-guide
description: Coding style rules for writing and reviewing code. Use when writing, refactoring or reviewing Python or TypeScript code, or when the user asks about code style, naming, comments, docstrings, imports or formatting.
---

# Style guide

## How to apply

1. Before writing or reviewing code, read the general rules below and the file for its language.
2. If rules conflict, the first match wins: the general rules (unless the project explicitly requires something else), then the project's own config and conventions, then the language file, then the language's community standard (e.g. PEP 8).
3. In reviews, name the rule briefly and suggest a fix. Flag only code the change touched.

## General rules

- **Tools do the mechanical part.** Run the project's formatter and linter if it has them; don't hand-format or review what they enforce. Spend attention on what they can't check: naming, structure, error handling, docs.
- **No comments by default,** even when the surrounding code has them. AI-written comments are a liability: they restate the code, go stale and make wrong assumptions look authoritative. Make the code explain itself with clear names, small functions and types. Only exceptions: docs for public APIs, or a short note the code can't express (a non-obvious *why*, a real hazard).

## Languages

| Language            | File                                                 |
|---------------------|------------------------------------------------------|
| Python              | [references/python.md](references/python.md)         |
| TypeScript          | [references/typescript.md](references/typescript.md) |
