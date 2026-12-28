# Frontend Rules

For React, and for Redux when the project uses it. Based on the [Rules of React](https://react.dev/reference/rules) and the [Redux Style Guide](https://redux.js.org/style-guide/). See them for details and examples.

## React

Breaking these usually means a bug, so treat them as fixed.

**Keep rendering pure.** React may render a component many times, or pause and restart it.

- The same props, state and context always give the same output. Get the current time or random values outside rendering.
- Side effects, such as requests, subscriptions and DOM changes, go in event handlers, or in Effects when no event causes them.
- Props, state, and values passed to or returned from Hooks are read-only. So are values already used in JSX. Changing something created during the same render is fine.

**Let React do the calling.**

- Use components in JSX. Never call them as functions.
- Call Hooks directly where they're used. Don't pass them around as values or create them on the fly.

**Call Hooks in the right place.**

- Only at the top level of a component or custom Hook, before any early return. Never in conditions, loops, event handlers, `try` blocks or functions passed to other Hooks.
- Only from components and custom Hooks, not from ordinary functions.

Tools can catch many of these automatically, so plan for them from the start.

## Redux

### Essential

- Never change state in place. Immer, built into Redux Toolkit, lets reducers be written as if they did.
- Reducers only calculate the new state: no requests, timers, random values or changes to anything outside.
- State and actions hold only plain, serializable data: no promises, functions, class instances, `Map` or `Set`.
- One store per app. Components reach it through `Provider`, not by importing it.

### Where state lives

| State                               | Usual place                                |
| ----------------------------------- | ------------------------------------------ |
| Used by one component or a few near | Component state                            |
| Form edits in progress              | Component state, sent to Redux when done   |
| Data from the server                | RTK Query                                  |
| Shared across the app               | Redux                                      |
| Can be calculated from other state  | Nowhere: derive it in a selector           |

### Shape of the state

- Split it by kind of data (`users`, `posts`), not by screen or component.
- Store related or nested data in normalized form: items by ID, with references between them.
- Each slice owns its shape and initial value. Avoid copying a payload into it unchecked.
- Give a process with stages an explicit status, such as `idle`, `loading`, `success` and `failure`, and let it decide which actions apply.

### Actions and logic

- Actions describe what happened (`orders/orderPlaced`), not which field to set. Several slices can react to the same one.
- One event is one action. A series of dispatches leaves half-updated states in between.
- Put the logic that calculates new state in reducers, where it's easy to test.
- Use thunks for logic that needs the store or runs async, and listener middleware for reacting to actions or state changes. Sagas and observables are rarely worth it.

### Structure

- Use Redux Toolkit, with TypeScript.
- Group files by feature, with a feature's Redux logic in one slice file.
- Read state with `useSelector`, through selectors named `selectThing`. Memoize the ones that derive data.
- Let components read the small piece they need, close to where it's used. A list passes IDs, and each item reads its own data.
