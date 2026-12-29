# dev-stack

An opinionated development flow for Claude Code, with fewer WTFs per minute.

An old joke says that the only valid measure of code quality is the number of WTFs per minute in a code review. Code written by an agent earns them in familiar ways. It solves the wrong problem, adds things that nobody asked for, or hides a bug instead of fixing it.

dev-stack is built to catch these problems early. You lead the work through four stages, and use only the ones that the task needs:

1. **Spec:** you agree with Claude on what is needed.
2. **Design:** you agree on how to build it.
3. **Code:** Claude writes the code and its tests, and a separate agent reviews them.
4. **Docs:** Claude documents the result.

You start each stage with a skill. To learn how to use them:

- [How the flow works](docs/flow.md) follows a task from your request to the result, and shows which skills to use when.
- [Reference](docs/reference.md) describes every skill, agent, and output file.

## Install

Run these commands in your terminal:

```bash
claude plugin marketplace add sava8n/dev-stack
```

```bash
claude plugin install dev-stack@dev-stack
```

If a Claude Code session is already open, run `/reload-plugins` in it.

To install from a local checkout, give the first command the path to the checkout instead of `sava8n/dev-stack`.

The plugin connects to the [Context7](https://context7.com) MCP server to look up library documentation. It needs no other setup.

> **Note:** The plugin saves its [working files](docs/reference.md#output-files), such as specs and reviews, in a `.dev-stack/` folder in the root of your project. Add `.dev-stack/` to the project's `.gitignore`.

## Update

1. Refresh the marketplace.

   ```bash
   claude plugin marketplace update dev-stack
   ```

2. Update the plugin.

   ```bash
   claude plugin update dev-stack@dev-stack
   ```

3. Start a new session, or run `/reload-plugins` in an open one.

If you installed from a local checkout, run `git pull` in the checkout instead of steps 1 and 2. Claude Code reads the plugin from that folder.

## Privacy

dev-stack does not collect any data itself. When Claude looks up library documentation through Context7, the library name and the search question are sent to that service. Upstash runs Context7, and the [Upstash privacy policy](https://upstash.com/trust/privacy) applies.
