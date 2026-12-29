# Changelog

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
