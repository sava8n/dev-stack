# Modules and Interfaces

## Aim for deep modules

A **deep** module does a lot behind a small interface: callers learn little and get a lot. A **shallow** one has an interface nearly as complicated as what it hides, so it adds a layer without removing any work.

For example, a mailer that offers only `send(message)` is deep: connections, templates and retries are its own business. One that makes every caller connect, render, send and disconnect in the right order is shallow.

To find weak spots:

- **Imagine deleting the module.** If nothing gets harder, it was only passing calls through. If its complexity would reappear in every caller, it earns its place.
- **Look at the callers.** If they repeat the same steps or need to know the internals, that work may belong inside.
- **Follow one change.** If understanding one idea means jumping between many small modules, they may belong together.

## Design the interface

- Keep it small, and make the common case the easy one.
- Name things after what the caller wants, not how it's done.
- Decide what can fail and how the caller finds out.
- Keep storage, protocol and vendor details inside.

## Make it testable

If a module is hard to test through its interface, its design is usually the problem. Two things help most: passing dependencies in instead of creating them inside, and keeping decisions separate from side effects.

What a module depends on suggests how to connect it:

| Dependency                                   | Usually                    | Test with                               |
| -------------------------------------------- | -------------------------- | --------------------------------------- |
| Pure logic                                   | Used directly              | The real thing                          |
| Something that runs locally, like a database | Hidden inside the module   | A local instance                        |
| Your own service over a network              | Behind an interface        | An in-memory version and contract tests |
| A third-party service                        | Behind an interface        | A fake or mock                          |

An interface with a single implementation is often just an extra step. It earns its place when something really varies, or when tests need a stand-in for something slow or external.
