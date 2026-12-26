# Hexagonal Architecture

Also called **ports and adapters**. It splits the system into an inside, the business logic, and an outside, everything it talks to. The inside describes what it needs through **ports**, and **adapters** connect those ports to real technology. Dependencies point inward, so the logic doesn't know which database, framework or provider is in use.

```mermaid
flowchart LR
  http[HTTP handler] --> core
  job[Scheduled job] --> core
  core[Business logic] --> orders([Orders port])
  core --> payments([Payments port])
  postgres[Postgres adapter] -. implements .-> orders
  provider[Payment provider adapter] -. implements .-> payments
```

A port speaks the language of the business, not of the technology behind it:

```python
class Orders(Protocol):
    def find(self, order_id: str) -> Order | None: ...
    def save(self, order: Order) -> None: ...
```

## A good fit when

- the system connects to several external systems, or they're likely to change
- the same logic is used in several ways, such as HTTP, jobs and a CLI
- the logic should be testable without a database or network

## A poor fit when

- the logic mostly passes data through to a database
- there's one stable integration, and testing against it is easy

## Compared with clean architecture

Both keep the business logic independent of technology. Hexagonal is mainly about the edge between inside and outside, and leaves the structure of the inside open. That makes it the lighter choice when integrations are the hard part. If the business rules themselves are the hard part, consider [clean architecture](clean.md).

## Think about

- **What deserves a port.** Usually external or slow dependencies, or ones likely to be replaced. Not every class.
- **What a port hides.** If it exposes queries or vendor types, the technology has leaked in.
- **What must succeed together.** Changes that belong in one transaction affect how ports are drawn.
