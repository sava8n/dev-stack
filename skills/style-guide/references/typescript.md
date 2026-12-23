# TypeScript style

[ts.dev TypeScript style guide](https://ts.dev/style/).
Only the rules that matter most; see the full guide for details.

## Formatting

- Max line length 100. Exceptions: long imports, URLs in comments.

## Imports and exports

- Named exports only. No default exports.
- ES module `import` only: no `require()`, `import x = require()`, `namespace` (except to describe third-party code) or `/// <reference>`.
- `import type` is fine for type-only imports (required with `verbatimModuleSyntax`).
- `import * as name` for large APIs, `import { a, b }` for a few commonly used symbols.
- Rename with `as` only for clashes or unclear names.
- Relative paths inside the project; keep `../` chains short.
- Export only what other modules use. No `export let` (export a getter function for mutable state).
- No classes that only hold static members as a namespace: export the functions and constants.
- Organize folders by feature (`checkout/`), not by kind (`models/`, `views/`).

## Naming

| Kind | Style |
|---|---|
| Classes, interfaces, types, enums, type parameters, decorators, React components | `UpperCamelCase` |
| Variables, parameters, functions, methods, properties | `lowerCamelCase` |
| Global constants, enum members, `static readonly` constants | `CONSTANT_CASE` |

- Acronyms are words: `loadHttpUrl`, not `loadHTTPURL`.
- No `_` prefix or suffix, no `I` prefix on interfaces, no `opt_` on optional parameters.
- No type in the name. Single-letter names only in scopes of about 10 lines, never in exported APIs.

## Variables and control flow

- `const` by default, `let` when reassigned, never `var`.
- `===` and `!==` always. Only exception: `x == null` to match both `null` and `undefined`.
- Every `switch` has a `default`. Non-empty cases never fall through.
- Loop with `for...of`. Not `forEach`, not `for...in` on arrays. For objects, `for (const [k, v] of Object.entries(obj))`.
- Throw with `new`: `throw new Error(...)`, not `throw Error(...)`.
- No `debugger` statements or `const enum`.

## Functions and classes

- Named functions are declarations: `function foo() {}`, not `const foo = function () {}`.
- Arrow functions for callbacks and other function expressions. Use `function` only when it must rebind `this`.
- Pass methods as callbacks through an arrow (`() => this.save()`), not as `this.save`. No `.bind()` when adding event listeners: keep a reference so the listener can be removed.
- Use `private`, not `#private` fields. Never write `public`, except on constructor parameter properties.
- Make fields `readonly` when they're never reassigned. Prefer parameter properties: `constructor(private readonly db: Db) {}`.
- Initialize fields where they're declared. Drop empty constructors.
- Avoid getters and setters; a getter must have no side effects. Don't wrap a field in pass-through accessors: make it `readonly` or public.
- Only framework decorators (e.g. Angular); don't write new ones.

## Types

- Let inference work: no annotation on `const x = 5` or `new Set<string>()`. Return types are optional; add them for complex functions.
- Never `any`. Use a specific type or `unknown` and narrow it. If `any` is really needed (e.g. test mocks), suppress the lint rule with a comment saying why.
- No `@ts-ignore`. Fix the type.
- Avoid `as` and `!`. Prefer runtime checks (`instanceof`, truthiness). If you must assert, add a comment saying why it's safe. Use `x as Foo`, never `<Foo>x`.
- Annotate object literals (`const p: Point = {...}`) instead of `{...} as Point`, so extra or misspelled fields are caught.
- `interface` for object shapes; `type` for unions, primitives, tuples.
- `T[]` for simple types, `Array<T>` for complex ones (`Array<string | number>`). Same for `readonly T[]` and `ReadonlyArray<T>`.
- Optional `?` instead of `| undefined`. Don't put `| null` or `| undefined` inside a type alias; add it where the alias is used.
- `null` vs `undefined`: no rule; follow the API you're working with.
- Lowercase types only: `string`, `number`, `boolean`, `object`, never `String`, `Number`, `Boolean`, `Object`, and never `new String()` and the like.
- No `Array()` constructor; use literals.
- Name keys in index signatures (`{[userId: string]: User}`). Prefer `Map` and `Set`.
- Keep types simple: plain interfaces over clever mapped or conditional types.

## Conversions

- `String(x)` or a template literal for strings, `Boolean(x)` or `!!x` for booleans.
- `Number(x)` for numbers, then check for `NaN`. No unary `+x`. `parseInt` only for non-decimal input, after validating it.
- Plain conditions: `if (x)`, not `if (!!x)`.

## JSDoc

- `/** JSDoc */` on everything exported; not on internal code.
- Don't repeat types in JSDoc: no `{type}` in `@param` or `@return`, and no `@override`, `@private`, `@enum`.
- Add `@param`/`@return` only when they say something the name and type don't.
- JSDoc goes above decorators.
