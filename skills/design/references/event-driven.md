# Event-Driven Architecture

Parts communicate by publishing events, without knowing who reacts to them.

```mermaid
flowchart LR
  orders[Orders] -->|OrderPlaced| events[[Events]]
  events --> email[Email]
  events --> loyalty[Loyalty points]
  events --> stock[Stock]
```

## A good fit when

- several parts react to the same thing
- slow work shouldn't hold up the user
- load comes in bursts
- parts must keep working while others are down

## A poor fit when

- the caller needs the answer right away
- there's one consumer, and that's unlikely to change
- changes in several parts must succeed or fail together

It doesn't have to mean a message broker. Within one application, in-process events or a job table in the database may be enough.

## Ways to deliver events

| Kind  | How it works                                          | Use for                         |
| ----- | ----------------------------------------------------- | ------------------------------- |
| Queue | Each message is handled by one worker                 | Background jobs, spreading load |
| Topic | Each subscriber gets its own copy                     | Several independent reactions   |
| Log   | Events are kept, and consumers read at their own pace | Replay, streaming, high volume  |

## Events as a contract

Name events after what happened in the business, such as `OrderPlaced`. Treat them like a public API, since other parts rely on them. Decide how much they carry: too little makes consumers call back for more, too much ties them to your internals.

## Questions the design should answer

- **Duplicates**: what happens if an event arrives twice? Most systems deliver at least once, so handlers should be safe to repeat.
- **Lost events**: what if the change is saved but the event isn't published? An **outbox**, which saves both together, is the usual answer.
- **Order**: does it matter, and for which events?
- **Failures**: how often to retry, where failed events go, and who finds out?
- **Delay**: what does the user see while other parts catch up?
- **Tracing**: how can one flow be followed across the system?

## Processes with several steps

When a process spans several parts, a later failure may need to undo earlier steps, such as refunding a payment. This is a **saga**, and there are two ways to run one:

- **Choreography**: each part reacts to the previous event. Light, but nobody holds the whole picture, so it suits short processes.
- **Orchestration**: one coordinator directs each step. Easier to follow and debug as the process grows.
