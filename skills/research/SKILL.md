---
name: research
description: Investigate a question against high-trust primary sources. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.
---

Spin up a **background agent** to do the research, so you keep working while it reads. Start it with a fresh context window, and give it the question, what the answer will be used for, any constraints that matter, and the full path to the report template in step 3.

Its job:

1. Investigate the question against **primary sources** (official docs, source code, specs, first-party APIs), not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Separate what the sources say from what it infers. Where sources conflict or don't answer, say so instead of guessing.
3. Write the findings to a single Markdown file that follows [assets/report-template.md](assets/report-template.md), citing each claim's source.
4. Save it as `.shelf/research/<topic>.md` in the project root, creating the folder if needed, and report the path. If a file on the topic already exists, update it instead of adding another.

When it finishes, give the user the answer in a few sentences, anything still uncertain, and the path to the file.
