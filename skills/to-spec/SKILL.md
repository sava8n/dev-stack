---
name: to-spec
description: Turns the current conversation into a spec. Use when the user wants to write up what was discussed as a spec, requirements or PRD, or to capture an agreed idea before designing or building it.
disable-model-invocation: true
---

# Writing a Spec

Turn what has already been discussed into a spec that someone who wasn't in the conversation can work from. Don't interview the user: put together what you know, and list what's missing as open questions.

1. **Gather what was agreed** in the conversation: the problem, the solution, requirements, decisions and limits. When something changed along the way, use the latest version.
2. **Check the codebase** if you haven't already, to understand how things work today and which terms the project uses. Use those terms in the spec.
3. **Write the spec** following [assets/spec-template.md](assets/spec-template.md). Describe what is needed and why. Include how to build it only where that was already decided.
4. **Save it** as `.dev-stack/spec/<task>.md` in the project root. `<task>` is a short name, such as `order-export`, that the design and review of this task will share. If a spec for the task already exists, update it instead of adding another.
5. **Report** the path, a short summary, any assumptions you made and the open questions.

Keep what the user said separate from what you filled in: anything that wasn't discussed goes under assumptions or open questions, not into the requirements.
