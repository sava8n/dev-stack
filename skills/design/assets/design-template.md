# <Topic>

<!-- Drop sections that don't apply. A short design is fine. -->

## Summary

<What will be built and the approach, in a few sentences.>

## Requirements

**Functional**

- <what it must do>

**Non-functional**

- <measurable where possible: "95% of requests under 300 ms at 50 requests per second">

**Out of scope**

- <what this deliberately doesn't cover>

**Assumptions**

- <what was assumed, and what changes if it's wrong>

## Current state

<How it works today and what matters for this design, with file paths and a diagram if the structure changes. Skip for a new project.>

## Design

<The overall approach.>

<Structure diagram: the parts and how they connect. For a change to existing code, mark what is added, changed and removed.>

### Parts

| Part | Responsible for | Location |
| ---- | --------------- | -------- |
|      |                 |          |

### Interfaces and classes

<Class diagram: the interfaces and classes being added or changed, how they relate, and their main methods. Mark what is new and what changes.>

<The important contracts between parts: what each offers, what it needs, and what can fail. Names and shapes, not full code.>

### Data

<What is stored, where, and which part owns it. Include schema changes, and a data diagram if there are several related entities.>

### Main flows

<Each important flow, including what happens when a step fails. Use a sequence diagram when several parts are involved, or a state diagram when something moves through stages.>

## Decisions

### <Decision>

- **Chosen:** <option>, because <the requirement that decided it>
- **Rejected:** <option>, because <reason>
- **Cost:** <what this makes harder>

## Testing

<What to test, at which interfaces, and what needs a real dependency.>

## Implementation steps

<In order. Each step leaves the system working. Include data migration, rollout and rollback where they matter.>

## Risks and open questions

- <risk or question, and who or what can settle it>
