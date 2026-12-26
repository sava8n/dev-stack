# Non-Functional Requirements

Go through the list and pick what matters for this design. For most changes that's two or three.

| Attribute       | Ask                                                        | Often leads to                                               |
| --------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Performance     | How fast, for which operation, at what load?               | Indexes, caching, moving slow work to the background         |
| Scale           | How much data and traffic now, and in a year?              | Stateless services, partitioning, queues                     |
| Availability    | What does an hour of downtime cost?                        | Redundancy, timeouts, fallbacks                              |
| Data safety     | Can any data be lost, or briefly out of date?              | Transactions, backups, an outbox                             |
| Security        | Who may do what? What is sensitive? Which rules apply?     | Access checks, encryption, audit logs, keeping less data     |
| Observability   | How will we know it's broken, and why?                     | Logs, metrics, traces, alerts                                |
| Maintainability | Who will change it, and what is likely to change?          | Clear modules, familiar technology, tests                    |
| Cost            | What is the budget to build and to run it?                 | Managed services, simpler designs                            |
| Compatibility   | Which clients and data must keep working?                  | Versioning, gradual migration                                |

**Make them measurable.** "Fast" can't be designed for or tested. "95% of searches under 300 ms with 1 million products" can.

**Do the rough math.** 100,000 requests a day is about one per second on average, and perhaps ten at peak. Many designs turn out not to need what they were about to add.

**Expect trade-offs.** Caching costs freshness, redundancy costs money, and strict consistency costs speed or availability. When two conflict, ask the user which matters more.
