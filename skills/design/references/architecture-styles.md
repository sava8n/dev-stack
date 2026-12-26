# Architecture Styles

Start with the simplest style that meets the requirements. Styles combine: a modular monolith can use hexagonal or clean modules and publish events. For three of them there's more detail: [hexagonal](hexagonal.md), [clean](clean.md) and [event-driven](event-driven.md).

| Style            | Fits when                                                      | Costs                                                            |
| ---------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- |
| Simple script    | One job, few rules, one owner                                  | Gets messy as rules grow                                         |
| Layered          | Mostly reading and writing data, with modest business rules    | Logic spreads across layers; one feature touches all of them     |
| Modular monolith | Several business areas, one team or a few                      | Boundaries need discipline, since nothing physical enforces them |
| Hexagonal        | Several external systems, or ones likely to change             | More interfaces and adapters                                     |
| Clean            | Many business rules shared by several operations               | More layers, and translation between them                        |
| Microservices    | Teams must release separately, or parts scale very differently | Network failures, distributed data, much more operations work    |
| Event-driven     | Many reactions to one event, slow work, uneven load            | Harder to follow and debug; data is briefly out of date          |
| Pipeline         | Data goes through a series of steps                            | Awkward for interactive work; reruns need care                   |
| Serverless       | Irregular load, small independent jobs                         | Cold starts, time limits, ties to the provider                   |

**A good default** for a new application is a modular monolith. It's cheap to run, and a well-separated module can become a service later if there's a reason.

## Layered

Requests go down through presentation, business logic and data access. Keep business rules out of controllers and queries. If the middle layer only passes calls through, drop it.

## Modular monolith

One deployment, split by business area (`orders/`, `billing/`), not by kind of code (`controllers/`, `models/`). Each module owns its data and exposes a small public interface. Other modules go through that interface and stay out of its tables and internals.

## Microservices

Each service owns its data and can be deployed without the others. If two services must always be released together or share tables, they're one service with a network in the middle.

Before choosing this, check that the team can handle deployment, monitoring, tracing and failure between services.

## Pipeline

Independent stages, each with a defined input and output.

- **Make stages safe to rerun**: the same input gives the same result, without duplicates.
- **Save results between expensive stages,** so a failure doesn't restart everything.
- **Check data at the edges,** and set bad records aside instead of dropping them silently or stopping the run, unless partial results would be harmful.
- **Plan for backfills**: decide how past data will be processed again when the logic changes.
- **Batch or streaming**: use batch unless results are needed within seconds or minutes.

## CQRS and event sourcing

**CQRS** uses separate models for writing and reading. It helps when reads look very different from writes or need to scale separately. Often a dedicated query or a database view is enough.

**Event sourcing** stores every change as an event and rebuilds the current state from them. It fits when the full history is itself a requirement, such as in accounting. It's hard to undo and complicates schema changes, so an audit table is often the better choice.

They're separate choices. Apply either to the part that needs it, not to the whole system.
