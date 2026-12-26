# Clean Architecture

It arranges code in layers around the business rules. Each layer depends only on the ones further in, so the most important rules are the least affected by technology.

```mermaid
flowchart LR
  frameworks[Frameworks and database] --> adapters[Controllers and gateways]
  adapters --> usecases[Use cases]
  usecases --> entities[Entities]
```

- **Entities**: business concepts and the rules that hold everywhere, such as "a shipped order can't be cancelled".
- **Use cases**: what the application does, one operation at a time, such as "cancel an order".
- **Controllers and gateways**: translate between the use cases and the outside.
- **Frameworks and database**: the technology itself.

When a use case needs something from outside, such as storage, it defines the interface and an outer layer implements it.

## A good fit when

- there are many business rules, and several operations share them
- the system will live for years and outlast its frameworks
- a larger team benefits from an agreed place for everything

## A poor fit when

- most operations only read and write data, so each layer would repeat the one below
- the project is small, short-lived or still finding its shape

## Compared with hexagonal architecture

Both keep the business logic independent of technology. Clean architecture also says how to organize the inside, by separating general rules from application operations. That gives more structure, at the cost of more layers and more translation between them. If the main difficulty is external systems, [hexagonal](hexagonal.md) is often enough.

They can be combined: ports and adapters at the edge, entities and use cases inside.

## Think about

- **How many layers are useful.** Four isn't a requirement. Merge the ones that add nothing.
- **Where translation pays off.** Separate data types per layer help only where the shapes differ or change separately.
- **How to group the code.** Splitting by business area first, then by layer, keeps a feature together.
