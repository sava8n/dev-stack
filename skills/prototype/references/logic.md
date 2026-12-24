# Logic Prototype

Run real code to find out whether an implementation idea holds up. Use it for things that look reasonable on paper but only prove right or wrong once you push real cases through them.

## When this is the right shape

- "Would this algorithm handle our data, and fast enough?"
- "Does this state machine handle X happening before Y?"
- "Can this data model represent the case where...?"
- "Does this library or API do what we need?"
- "Which of these two approaches is better?"

If the question is what something looks like or how it feels to use, see [ui.md](ui.md).

## Process

### 1. Pick the smallest thing that can run

Use the project's language and real dependencies, so the answer carries over to the real code. Choose the simplest form that answers the question:

- **A script** that runs the cases and prints the results. The default.
- **A small interactive command-line tool**, when the user needs to try actions in their own order.
- **A change inside the existing code**, when the question is whether the idea fits there.

### 2. Keep the logic separate from the runner

Keep the idea being tested apart from the code that feeds in cases and shows results. Use whatever structure the idea needs, from a single function to several components working together. This keeps the idea easy to read, and easier to reuse in a UI simulation.

### 3. Run the cases that could break it

Cover the normal case, the awkward edge cases, and something that should be refused. Use realistic data. For each case, show the input, the result and whether it matches what you expected. For performance questions, measure at a realistic size.

When comparing approaches, run the same cases through each and show the results side by side.

### 4. Present the result

Lead with the answer, then the cases that support it. Point out surprises: "that shouldn't be possible" moments are bugs in the _idea_, which is what the prototype is for.

If it can't reasonably be run, or the output doesn't make the behavior clear to the user, move to "Simulate logic" in [ui.md](ui.md).

## Anti-patterns

- **Testing only the happy path.** It confirms what you already believed.
- **Faking the part in question.** Stub what's around the idea, never the idea itself.
- **Generalizing.** No "what if we want X later". The prototype answers one question.
