# Design Principles

Use these to judge a design and explain a choice, not as rules to satisfy. They sometimes pull against each other. When they do, prefer the design that is easier to understand and change today.

## Simplicity

- **KISS**: choose the simplest design that meets the requirements. If it needs a long explanation, look for a simpler one.
- **YAGNI**: don't build for needs nobody has stated. Give more thought to what's costly to change later, such as public APIs, stored data and security.
- **DRY**: keep each piece of knowledge, such as a pricing rule, in one place. Code that only looks alike isn't duplication if it changes for different reasons, and a wrong abstraction can cost more than a copy.

## Structure

- **High cohesion**: keep what changes together in one place. If a typical change touches many modules, reconsider the split.
- **Low coupling**: let parts depend on each other's interfaces, not on their internals or data.
- **Clear direction**: avoid parts that depend on each other in a circle. Merging them or moving the shared part out usually helps.
- **Composition over inheritance**: combining small parts is usually more flexible than a class hierarchy.

## SOLID

Written with classes in mind, but useful for modules and services too.

- **Single responsibility**: a module has one reason to change. If unrelated requests keep changing the same module, consider splitting it, but keep together what always changes together.
- **Open/closed**: likely changes are made by adding code, not by editing working code. If every new case means editing the same conditions, add an extension point, but not before there are real cases for it.
- **Liskov substitution**: any implementation works wherever its interface is expected. If callers check which one they got, the interface promises too much or the implementation too little.
- **Interface segregation**: callers depend only on what they use. If a small need pulls in a large interface, offer a smaller one.
- **Dependency inversion**: business logic defines what it needs, and technical code provides it. If business rules can't be tested without a database or network, look here. Not every class needs its own interface.

[Hexagonal](hexagonal.md) and [clean](clean.md) architecture apply dependency inversion to a whole system.
