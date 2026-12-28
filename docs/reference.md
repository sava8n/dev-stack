# dev-stack reference

Look up what each skill and agent does, and where each one writes its output. For how they work together, see [How the flow works](flow.md).

## Skills

Start a skill with `/dev-stack:<name>`. Claude can also start every skill except `lead`. Each name below links to the skill's source.

### [`lead`](../skills/lead/SKILL.md)

Leads a task from idea to reviewed code. Only you can start it.

**Output:** code, and the files of the steps that it runs.

### [`interview`](../skills/interview/SKILL.md)

Asks you questions in rounds until every open decision is settled. Each question comes with a recommended answer.

**Output:** a summary of the decisions in the chat.

### [`to-spec`](../skills/to-spec/SKILL.md)

Turns the conversation into a spec. It does not ask new questions. It lists what is missing as open questions.

**Output:** a [spec file](#spec-file).

### [`design`](../skills/design/SKILL.md)

Compares options and works out how to build something.

**Output:** a [design file](#design-file), or a few paragraphs in the chat for a small change.

### [`research`](../skills/research/SKILL.md)

Answers a question from primary sources, with citations.

**Output:** a [research file](#research-file).

### [`prototype`](../skills/prototype/SKILL.md)

Answers a design question with throwaway code in a separate git worktree.

**Output:** a `prototype/<name>` branch that is kept for reference and never merged.

### [`council`](../skills/council/SKILL.md)

Has several agents do the same task separately, then combines the best parts into one result. It costs several times more than a single attempt.

**Output:** [council files](#council-files).

### [`tdd`](../skills/tdd/SKILL.md)

Builds behavior one failing test at a time.

**Output:** code and tests.

### [`bugfix`](../skills/bugfix/SKILL.md)

Finds the cause of a bug, fixes it, and proves the fix.

**Output:** code, and a regression test where one fits.

### [`style-guide`](../skills/style-guide/SKILL.md)

Gives the style rules for writing and reviewing code, with details for Python and TypeScript.

**Output:** none.

### [`eli5`](../skills/eli5/SKILL.md)

Explains what something is, how it works, and why it was built that way.

**Output:** an explanation in the chat.

### [`docs`](../skills/docs/SKILL.md)

Writes and updates project documentation.

**Output:** files in the project's docs folder, or in `docs/` if there is none.

### [`technical-writing`](../skills/technical-writing/SKILL.md)

Gives the writing rules for docs, pull requests, and commit messages.

**Output:** none.

## Agents

Start an agent with `@agent-dev-stack:<name>`. Claude can also start an agent when a task matches its description. Each name below links to the agent's source.

### [`analyst`](../agents/analyst.md)

Researches a question and reports the findings with sources. It does not change the project's code.

- **Give it:** the question, what the answer is for, and any limits.
- **Skills it uses:** `research`. When they fit the question, also `prototype` to test something by running it, and `council` to compare several reasonable answers.

### [`engineer`](../agents/engineer.md)

Writes and fixes code, with tests where they are needed. It does not commit unless asked.

- **Give it:** a spec, a bug report, or a clear request. Add the design or the review if there is one.
- **Skills it uses:** `style-guide` for all code, `tdd` when the change has behavior worth testing, and `bugfix` for bugs.

### [`reviewer`](../agents/reviewer.md)

Checks a change and reports the problems. It does not fix them.

- **Give it:** what the change should do. Say what to review if it is not the uncommitted changes.
- **Skills it uses:** `style-guide` to judge the code, and `tdd` to judge the tests.

### [`tech-writer`](../agents/tech-writer.md)

Writes and updates docs. It does not change code.

- **Give it:** what to document, where to put it, and what changed.
- **Skills it uses:** `docs` for what to write, and `technical-writing` for how it reads.

### Report status

Each agent ends with a report that has one of these statuses:

- `done`: the work is finished.
- `needs input`: the agent needs a decision or missing information.
- `blocked`: the agent cannot continue.

## Output files

All paths start at your project root. In a `lead` run, the spec, design, review, and status files share one short task name, such as `order-export`.

### Spec file

`.dev-stack/spec/<task>.md`, written by `to-spec`.

Says what is needed and why.

### Design file

`.dev-stack/design/<task>.md`, written by `design`.

Says how to build it, and records the decisions behind it.

### Research file

`.dev-stack/research/<topic>.md`, written by `research`.

Answers a question, with sources.

### Review file

`.dev-stack/review/<task>.md`, written by `reviewer`.

Holds the verdict, the findings, and the checks that ran. A new review replaces the old one. Without a task name, `reviewer` writes no file and puts the review in its report.

### Status file

`.dev-stack/status/<task>.md`, written by `lead`.

Holds the state of a longer task, so that a later session can continue it.

### Council files

Written by `council`:

- `.dev-stack/council/<topic>/candidate-<n>.md` holds the result of one agent.
- `.dev-stack/council/<topic>/result.md` holds the combined result.

## MCP server

### `context7`

The plugin connects to `https://mcp.context7.com/mcp`. `engineer` uses it to look up library documentation. If the server is not available, `engineer` checks the installed package or the official docs.

The connection is defined in [`.mcp.json`](../.mcp.json).
