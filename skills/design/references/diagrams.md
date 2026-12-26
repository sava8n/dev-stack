# Design Diagrams

Diagrams let the user see the design and spot problems before reading the details. Choose the ones that show what's important or being decided; most designs need two to four.

| Aspect            | Shows                                                      | Mermaid type            |
| ----------------- | ---------------------------------------------------------- | ----------------------- |
| Context           | The system, its users and the external systems around it   | `flowchart`             |
| Structure         | Main parts, what they depend on, and where boundaries are  | `flowchart` with groups |
| Change            | What is added, changed or removed                          | `flowchart` with colors |
| Classes           | Interfaces and classes being added or changed, and how they relate | `classDiagram`  |
| Flow              | Who calls whom, in what order, and what happens on failure | `sequenceDiagram`       |
| Data              | Entities and their relations                               | `erDiagram`             |
| States            | The life of an order, job or request                       | `stateDiagram-v2`       |
| Stages            | Pipeline steps, branches and where data is stored          | `flowchart`             |
| Deployment        | What runs where, and how the parts connect                 | `flowchart` with groups |

Good starting points:

- **New feature**: change, classes, and the main flow
- **Refactoring**: structure and classes before and after
- **Pipeline**: stages, and what happens on failure
- **Integration or API**: flow, including errors
- **Whole project**: context, structure, data, and deployment if it matters

## Showing a change

For a small change, use one diagram with the changed parts marked. For a larger one, put "before" and "after" next to each other, with the same names and layout. Always say what the colors mean.

```mermaid
flowchart LR
  api[Orders API] --> db[(Orders database)]
  api --> queue[[Order events]]:::added
  queue --> mailer[Email worker]:::added
  api -. removed .-> smtp[Direct email call]:::removed
  classDef added fill:#d4f7d4,stroke:#2e7d32,color:#000
  classDef removed fill:#fde0e0,stroke:#c62828,color:#000,stroke-dasharray:4
```

*Green: added. Red, dashed: removed.*

## Showing interfaces and classes

Include one whenever the design adds or changes interfaces or classes. It shows the shape of the code, not all of it: the types being built or touched, the neighbors they connect to, and only the methods that matter to the design. Leave out private members, simple getters and types that don't change. For code without classes, show modules and their public functions the same way.

```mermaid
classDiagram
  class OrderService {
    +place(order)
    +cancel(orderId)
  }
  class OrderEvents {
    <<interface>>
    +publish(event)
  }
  class QueueOrderEvents
  class OrderRepository {
    <<interface>>
  }
  OrderService --> OrderRepository : uses
  OrderService --> OrderEvents : uses
  OrderEvents <|.. QueueOrderEvents : implements
  style OrderEvents fill:#d4f7d4,stroke:#2e7d32,color:#000
  style QueueOrderEvents fill:#d4f7d4,stroke:#2e7d32,color:#000
  style OrderService fill:#fff3cd,stroke:#b8860b,color:#000
```

*Green: added. Yellow: changed. Default color: not changed.*

## Keep them readable

- Show one aspect per diagram, and split it when it gets crowded.
- Use the same names as the text and the code.
- Label arrows where the relation isn't obvious.
- Introduce each diagram with a sentence on what to notice.
- When comparing options, draw each one in the same style.
