---
name: design
description: Designs how something should be implemented before it's built. Use when the user has a spec, requirements or an idea and wants a technical design, architecture or implementation approach for a feature, refactoring, pipeline, integration, API, module or whole project, or asks how to structure code or which architecture or pattern fits.
---

# Designing an Implementation

Turn requirements into a design someone can build from. The result is a design, not code.

Match the effort to the change. For a small one, such as a new endpoint that follows an existing pattern, give the design in a few paragraphs in the chat. For anything larger, go through every step and write a design doc.

## Design for the long run

Two rules apply to every design, whatever its size:

- **Be strategic, not only tactical.** Tactical work gets this change done. Strategic work leaves the codebase easier to change next time. A design needs both, so look past the quickest way to make it work, and ask what the change does to the structure around it.
- **Let the codebase grow organically.** Low quality compounds: each shortcut makes the next one more likely, and the code gets worse faster over time. Shape the change so the result looks as if it had been planned that way from the start, not bolted on. If the current structure can't take the change cleanly, reshape that part first instead of working around it.

This isn't a reason to build for imagined needs or to rewrite what the change doesn't touch. Improve the structure this change relies on, and leave the rest. Make the improvement its own decision and its own implementation step, so the user can see what it costs and approve it. If they choose the shortcut, write down under risks what it will make harder.

## Process

1. **Understand the requirements.** Take them from the user's spec, issue or description:
   - **Functional**: what it must do, for whom, and what is out of scope.
   - **Non-functional**: load, speed, reliability, security, cost and so on. See [references/quality-attributes.md](references/quality-attributes.md).
2. **Study what exists.** Read the code the change touches, and note its structure, conventions, terms and constraints. Fit the design to them, unless they're the problem being solved or following them would spread a weak structure further. For a new project, find out what is already decided, such as the language, the platform or the systems it must work with.
3. **Find what drives the design.** Pick out the few requirements that rule options in or out, such as "must survive a provider outage". These decide the design; the rest only have to be met.
4. **Compare options.** For each important decision, weigh two or three real options against those drivers, including the simplest one that could work. Recommend one, and say what it costs, now and for later changes. Settle every open decision before going on: use the `researcher` agent when it needs research, the `prototype` skill when trying it out would answer it, or the `interview` skill when it's the user's decision. For an important interface that's hard to change later, see [references/design-alternatives.md](references/design-alternatives.md).
5. **Work out the design**: the modules and what each is responsible for, their interfaces, the data and who owns it, the main flows, what happens on failure, and how it will be tested. Stay at the level of structure and contracts, and leave implementation details to whoever builds it.
6. **Draw it.** Include diagrams that show the important aspects, such as structure, main flows and data. If the design adds or changes interfaces or classes, include a high-level class diagram of them. When existing code changes, show what is added, changed and removed. See [references/diagrams.md](references/diagrams.md).
7. **Check it** against the list below.
8. **Present it.** Save designs as `.dev-stack/design/<task>.md` in the project root, following [assets/design-template.md](assets/design-template.md). For `<task>`, use the same name as the spec file, or a short new one such as `order-export` if there is no spec. Give the user a short summary, the main decisions made, and the path. Ask them to approve it or say what to change.

## What to focus on

| Designing        | Pay attention to                                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| New feature      | Where it fits in the existing structure, and what it changes for current callers and data                                                            |
| Refactoring      | What hurts now, what must keep behaving the same, and small steps that each leave the code working                                                   |
| Pipeline         | Stages and the data between them, reruns, partial failure, late or bad data, monitoring                                                              |
| Integration, API | The contract, errors, timeouts, retries, authentication, versioning                                                                                  |
| Whole project    | Main parts and their boundaries, data ownership, deployment, what can be decided later, and a thin version that works from end to end to build first |

## References

Read the ones the design needs:

- [references/principles.md](references/principles.md): KISS, YAGNI, DRY, SOLID, coupling and cohesion.
- [references/modules.md](references/modules.md): splitting code into modules, and designing interfaces that are easy to use and test.
- [references/architecture-styles.md](references/architecture-styles.md): choosing between layered, modular monolith, microservices, pipeline and other styles.
- [references/hexagonal.md](references/hexagonal.md): keeping business logic separate from external systems through ports and adapters.
- [references/clean.md](references/clean.md): organizing complex business rules in layers, independent of technology.
- [references/event-driven.md](references/event-driven.md): parts that react to events, and what to plan for.
- [references/frontend-rules.md](references/frontend-rules.md): React and Redux rules that shape components, state and data flow.
- [references/diagrams.md](references/diagrams.md): choosing diagrams, and showing what changes.

These are guides, not rules. Hexagonal, clean and event-driven are options to weigh against simpler ones, and often none of them is needed. Use a pattern when a requirement calls for it, and name that requirement. "It's cleaner" or "we may need it later" isn't one.

## Before presenting

- Every requirement is covered, or listed as not covered.
- Everything in the design answers a requirement, a constraint or a weakness in the code the change relies on.
- The codebase is easier to change afterwards, or at least no harder. Any shortcut is a choice the user made.
- A simpler version wouldn't do the job.
- The diagrams match the text and render.
- Each main flow works from start to finish, including when a step fails.
- Existing data and callers have a way to move to the new design.
- No decision is left for the user. If one came up along the way, go back and settle it.
- Assumptions and risks are written down, not hidden in the design.

## Glossary

Use the project's own terms first. Otherwise, use these in one sense each:

- **Module**: a piece of code with an interface and an implementation, such as a function, class, package or folder.
- **Component**: a larger part of the system, made of modules, with one clear responsibility.
- **Service**: a component that runs and is deployed on its own. Inside the code, a class that carries out a business operation, such as `OrderService`. Say which you mean when it isn't obvious.
- **Interface**: everything a caller must know to use a module: types, but also rules, errors, call order and performance.
- **API**: an interface offered to code outside the component, such as HTTP endpoints or a library's exports.
- **Boundary**: the line between two parts, crossed only through an interface.
- **Seam**: a place where behavior can be replaced or tested without editing the code around it.
- **Port**: an interface the business logic defines for something it needs from, or offers to, the outside.
- **Adapter**: code that connects a port to a real technology, such as a Postgres repository.
- **Domain**: the business rules and concepts, independent of technology.
- **Event**: a record that something happened, such as `OrderPlaced`. A **command** is a request to do something, such as `PlaceOrder`.
- **Coupling**: how much changing one part forces changes in another. **Cohesion**: how closely the things inside one part belong together.
