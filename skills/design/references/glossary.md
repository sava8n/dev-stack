# Glossary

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
