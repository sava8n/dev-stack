# Comparing Alternative Designs

The first idea is rarely the best one. Use this for an interface or structure that is important and hard to change later, or when the user asks for alternatives. For smaller decisions, a short comparison is enough.

## 1. Frame the problem

Write down what any solution must satisfy: the requirements, the constraints, what it depends on, and who will call it. Share it with the user, then carry on without waiting.

## 2. Produce different designs

Make about three that differ in approach, not in naming. If you can, give each to a subagent with a fresh context, running in parallel. Each gets the same brief, the relevant file paths and terms, and a different goal:

- **Smallest interface**: as few functions as possible.
- **Easiest common case**: the most frequent caller writes almost nothing.
- **Most flexible**: supports the variations in the requirements.
- **Most separate**: external systems sit behind ports.

Each design should include:

1. The interface, with types, rules and errors
2. An example of a caller using it
3. What it hides
4. How it handles dependencies and testing
5. What it does well and badly

## 3. Compare and recommend

Show the designs one at a time, then compare them on:

- how well they meet the requirements that matter most
- how easy they are to use correctly
- how many places a likely change would touch
- how hard they'd be to replace later

Recommend one and say why. Combine ideas if that's better than any single design.
