---
name: tdd
description: Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.
---

# Test-Driven Development

TDD is the red -> green loop, and it's only as good as the tests it produces. Apply every section below on every cycle, before and during the loop, not after. Explore the codebase first so test names and interface vocabulary match the project's domain language.

## What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure.

See [references/tests.md](references/tests.md) for examples and [references/mocks.md](references/mocks.md) for mocking guidelines.

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Choose seams before writing any test.** Write down the seams under test, each with a one-line note on what it catches and what it misses. You can't test everything, so choosing the seams up front is how testing effort lands on the critical paths and complex logic instead of every edge case. Who chooses depends on whether the implementation design is settled:

- **Design is settled** (a plan, spec, earlier discussion or existing code defines the interfaces): derive the seams and the behaviors to test at each from the design yourself, and start the loop without asking for confirmation. List behaviors only; still write one test per cycle. Go back to the user only if the design is ambiguous, contradicts the code, or leaves a behavior with no public seam to test it at.
- **Ad-hoc** (TDD is used directly, with no design or existing interface to work from): propose the outermost seam where a caller would observe the behavior, and confirm it with the user. Ask: "What's the public interface, and which seams should we test?" No test is written at an unconfirmed seam. Leave the internals open, and confirm any new seam that emerges during the loop.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological**: the assertion recomputes the expected value the way the code does (`assert add(a, b) == a + b`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth: a known-good literal, a worked example, the spec.
- **Mock drift**: a boundary mock returns, raises or writes something the real dependency never would, so the test passes against behavior that doesn't exist. Take the mock's behavior from an independent source of truth too: a recorded response, the dependency's docs or types, a contract test.
- **Horizontal slicing**: writing all tests first, then all implementation. Bulk tests verify _imagined_ behavior: you test the _shape_ of things rather than user-facing behavior, the tests go insensitive to real changes, and you commit to test structure before understanding the implementation. Work in **vertical slices** instead: one test -> one implementation -> repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test, run it, and check it fails for the expected reason. Then write only enough code to pass it, and run the related tests to confirm nothing else broke. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the review stage, not the red -> green implementation cycle.
