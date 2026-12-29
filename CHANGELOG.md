# Changelog

## 0.2.1 (2026-12-29)

Claude no longer starts the main stages for you, and reviews of multi-step builds cover one step at a time.

### Changed

- Only you can start `to-spec`, `design`, `implement`, and `docs`.
- Claude starts `council` only when you ask for it or for several independent opinions or attempts.
- Claude no longer starts `technical-writing` for project documentation. Use `docs`.
- When `implement` builds in steps, it asks you to commit each step before it starts the next.
- `design` looks for ways to leave the codebase easier to change. If the existing structure needs work first, it proposes that as a separate step for you to approve.
- `style-guide` keeps new code free of comments by default, even when the surrounding code has them. A project can override the general style rules explicitly.

### Fixed

- `reviewer` is told about restructuring that you approved in the design, so it does not report that work as something nobody asked for.
- `reviewer` no longer requires fixes for style problems that were there before the change.

## 0.2.0 (2026-12-29)

You now manage the flow yourself, one skill at a time, instead of handing the whole task to `lead`.

### Added

- The `implement` skill builds a change in your conversation and has `reviewer` check it.

### Changed

- The `analyst` agent is now called `researcher`.
- `researcher` and `reviewer` now run on Opus with high effort, instead of your session's model and effort.

### Removed

- The `lead` skill. Start with `interview`, or with `implement` for a small change.
- The `engineer` agent. Use `implement`.
- The `tech-writer` agent. Use `docs`.

## 0.1.0 (2026-12-28)

First release.

### Added

- The `lead` skill takes a task from idea to reviewed code. It has playbooks for features, bug fixes, refactoring, and new projects.
- Four agents do the work that `lead` hands out: `analyst`, `engineer`, `reviewer`, and `tech-writer`.
- Planning skills settle what to build and how: `interview`, `to-spec`, `design`, `research`, `prototype`, and `council`.
- Coding skills cover tests, bugs, and code style: `tdd`, `bugfix`, and `style-guide`. The style guide has rules for Python and TypeScript.
- Writing skills explain and document code: `eli5`, `docs`, and `technical-writing`.
- The Context7 MCP server gives agents library documentation.
