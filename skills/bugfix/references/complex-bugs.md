# Diagnosing Complex Bugs

Use the parts that help with this bug, in this order.

## 1. Build a feedback loop

Find one command that shows the bug and that you can run again and again. With a reliable pass/fail signal, the rest is mostly narrowing down. Without one, you're guessing, so this is where the effort pays off.

Ways to build one, roughly in this order:

1. **Failing test** at whatever level reaches the bug.
2. **HTTP or command-line script** with a fixed input, compared with known-good output.
3. **Browser script** that drives the UI and checks the page, console or network.
4. **Replay** of a captured request, queue message or event log, against a local or test environment.
5. **Small harness** that runs only the affected part of the system.
6. **Random inputs in bulk**, when the output is only sometimes wrong.
7. **Comparison** of two versions or configurations on the same input. If it worked at an earlier commit, use `git bisect run`.

A good loop:

- fails on the user's exact symptom, not on a different failure nearby
- gives the same verdict every run
- takes seconds: skip unrelated setup and narrow the scope
- runs without anyone's help

**Intermittent bugs:** raise the failure rate instead of looking for a perfect reproduction. Repeat the trigger, run it in parallel, add load or delays, and fix the time and random seed where you can.

**If you can't build one,** say what you tried and ask the user for access to an environment that shows the bug, a capture such as server logs, a trace or a HAR file, or permission to add temporary logging. You can still read the code for likely causes, but present them as unconfirmed.

## 2. Shrink the reproduction

Remove inputs, configuration and steps one at a time, rerunning after each, until what's left is needed for the failure. Stop when shrinking it further wouldn't narrow down the cause.

## 3. List possible causes

Write down the plausible causes, most likely first, and what you'd expect to see if each were true. Aim for more than one, so you don't fix on the first idea. If you can't say what would prove a cause wrong, make it more specific.

Share the list with the user, who may be able to rule some out, but don't wait for a reply.

## 4. Test them

- Change one thing at a time, and have each check confirm or rule out a specific cause.
- Prefer a debugger or REPL. Otherwise add a few targeted logs where the possible causes would look different.
- Give debug logs a unique prefix, such as `[DEBUG-a4f2]`, so one search finds them all at cleanup.
- Follow one failing request or job through the system by its request or trace ID, and find the first place where the data or behavior is wrong.
- Look at the actual state: the stored rows, cache entries and queued messages, not what the code should have written.
- If it fails in only one environment, compare configuration, dependency versions, migrations and data with one that works.
- For bugs that depend on timing, check for concurrent writes, transaction boundaries, retries and messages handled twice.
- If every cause is ruled out, go back to step 3 with what you've learned.

**Performance:** measure before changing anything. Record a baseline with a profiler, timer or query plan, find where the time goes, and measure again after the fix. On a backend, check for repeated queries (N+1), missing indexes, lock waits, exhausted connection pools and slow external calls, using realistic data volumes.

## 5. Fix it and prove it

Return to steps 4 to 6 of the short path in [SKILL.md](../SKILL.md), and also:

- Turn the shrunken reproduction into the regression test, at a level that triggers the bug the way it really happens. A test that's too shallow gives false confidence.
- If no such level exists, tell the user: the design makes this bug hard to guard against.
- Rerun the original scenario, not only the shrunken one.
- Explain the cause in the commit or pull request message, if there is one.
