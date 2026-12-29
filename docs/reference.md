# dev-stack reference

Look up what each skill and agent does, and where each one writes its output. For how they work together, see [How the flow works](flow.md).

## Skills

Start a skill with `/dev-stack:<name>`. Claude can also start a skill when a task matches its description, except for `to-spec`, `design`, `implement`, and `docs`. Only you can start those. Each name below links to the skill's source.

### [`interview`](../skills/interview/SKILL.md)

Asks you questions in rounds until every open decision is settled. Each question comes with a recommended answer.

**Output:** a summary of the decisions in the chat.

### [`to-spec`](../skills/to-spec/SKILL.md)

Turns the conversation into a spec. It does not ask new questions. It lists what is missing as open questions.

**Output:** a [spec file](#spec-file).

### [`design`](../skills/design/SKILL.md)

Compares options and works out how to build something.

**Output:** a [design file](#design-file), or a few paragraphs in the chat for a small change.

### [`implement`](../skills/implement/SKILL.md)

Builds a change from a spec, a design, or a clear request, then has `reviewer` check it. `implement` fixes the must-fix findings, for up to two rounds. It skips the review for a trivial change, such as a typo.

It uses `style-guide` for all code, `tdd` when the change has behavior worth testing, and `bugfix` for bugs. It does not commit unless asked.

**Output:** code and tests, and a [review file](#review-file).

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

Gives the writing rules for specific texts, pull requests, and commit messages.

**Output:** none.

## Agents

Start an agent with `@agent-dev-stack:<name>`. Claude can also start an agent when a task matches its description. Each name below links to the agent's source.

### [`researcher`](../agents/researcher.md)

Researches a question and reports the findings with sources. It does not change the project's code.

- **Give it:** the question, what the answer is for, and any limits.
- **Skills it uses:** `research`. When they fit the question, it also uses `prototype` to test something by running it, and `council` to compare several reasonable answers.

**Output:** a [research file](#research-file) and a [report](#report-status).

### [`reviewer`](../agents/reviewer.md)

Checks a change and reports the problems. It does not fix them.

- **Give it:** what the change should do. Without that, it stops with `needs input`. Say what to review if it is not the uncommitted changes.
- **Skills it uses:** `style-guide` to judge the code, and `tdd` to judge the tests.

**Output:** a [review file](#review-file) if it has a task name, and a [report](#report-status).

### Report status

Each agent ends with a report that has one of these statuses:

- `done`: the work is finished.
- `needs input`: the agent needs a decision or missing information.
- `blocked`: the agent cannot continue.

## Output files

All paths start at your project root. `<task>` and `<topic>` are short names, such as `order-export`. The spec, design, and review of one task share the same `<task>` name.

### Spec file

`.dev-stack/spec/<task>.md`, written by `to-spec`.

Says what is needed and why.

### Design file

`.dev-stack/design/<task>.md`, written by `design`.

Says how to build it, and records the decisions behind it. When the design is built in steps, `implement` marks each finished step in this file, so that a later session can continue.

### Research file

`.dev-stack/research/<topic>.md`, written by `research`.

Answers a question, with sources.

### Review file

`.dev-stack/review/<task>.md`, written by `reviewer`.

Holds the verdict, the findings, and the checks that ran. A new review replaces the old one. Without a task name, `reviewer` writes no file and puts the review in its report.

### Council files

`council` writes these files:

- `.dev-stack/council/<topic>/candidate-<n>.md` holds the result of one agent. For code, each agent works in a separate git worktree instead.
- `.dev-stack/council/<topic>/result.md` holds the combined result, unless you choose another place for it.

## MCP server

### `context7`

The plugin connects to `https://mcp.context7.com/mcp`. `implement` uses it to look up library documentation. If the server is not available, `implement` checks the installed package or the official docs.

The connection is defined in [`.mcp.json`](../.mcp.json).
