---
name: research
description: Researches a topic in depth using primary sources and saves the findings with citations. Use when the user wants something researched, an open question answered, or options compared.
---

Research the question and write up what you find.

1. Investigate the question against **primary sources** (official docs, standards, original studies, source code), not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Separate what the sources say from what you infer. Where sources conflict or don't answer, say so instead of guessing.
3. Write the findings to a single Markdown file that follows [assets/report-template.md](assets/report-template.md), citing each claim's source.
4. Save it as `.dev-stack/research/<topic>.md` in the project root, creating the folder if needed, and report the path. If a file on the topic already exists, update it instead of adding another.

When you're done, give the user the answer in a few sentences, anything still uncertain, and the path to the file.
