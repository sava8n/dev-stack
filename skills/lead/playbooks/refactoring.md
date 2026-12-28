# Refactoring

The behavior must stay the same, and tests are what shows that it did, so they come before the changes.

## 1. Design

- Use `design` to work out the new structure and the steps to get there, each leaving the code working.
- Hand questions that need research to `analyst`.
- Get the design approved.

**Skip it** when the change is small and the new structure is clear.

## 2. Tests

- Start `engineer` with the spec, to add missing tests for the behavior that must stay the same.
- They should pass on the current code.

## 3. Implementation

- Continue the same `engineer` with the design, one step at a time.
- The tests should keep passing without changing what they expect.

**If the behavior has to change,** or a bug turns up, ask the user before including it.

## 4. Review

- Start `reviewer` with the spec, and follow the review loop.
- For a large refactoring, review after each step and say which part it covers.
