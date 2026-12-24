---
name: eli5
description: Explains what something is, how it works and why it was built that way, in plain language. Use for "explain this", "teach me", "ELI5", "how does X work", "why does X work this way", "why did we pick Y", or "where should this live", and to understand a change or subsystem before working on it.
---

# Explain Like I'm 5

Explain what a thing is, how it works and why it's built that way, in one plain account at the user's pace. The goal is that they understand it. Don't change anything.

## 1. Decide what they need

Pick the few things they should walk away understanding. Judge from the conversation why they're asking (changing it, reviewing it, debugging it, new to it) and what they already know; don't quiz them. Put the depth where their question is, and answer only the part they asked about: how, why or both.

If the scope is ambiguous, state your interpretation and continue. The user can redirect you.

## 2. Find out how it works

Read the code: trace the runtime flow, what each part is responsible for, and where the boundaries between parts are. For "where should this live" questions, look at which module already owns the related behavior and data.

For a large subsystem, send a read-only sub-agent to explore it and report back. Look up anything smaller yourself.

## 3. Find out why it's that way

Answer from the record, not the code. Read the commits and pull request discussions that introduced it and each later change. If those are thin, try issues, design docs and changelogs.

- Cite what the authors wrote, with a link or commit.
- Mark your own inferences as inferences, and keep that uncertainty in the final explanation.
- Say what the record doesn't answer.

## 4. Explain it

1. **Start with the smallest complete answer.** In a sentence or two, say what the thing is in general terms, using its common name if it has one, then what it does here.
2. **Build from there**: the problem it solves, how it works, the reasons behind it, then edge cases. Follow what happens as someone uses it when that makes it clearer. A list of functions and constants is reference, not an explanation.
3. **Stop early.** Offer to go deeper and follow their lead. Add layers when they ask, never a wall of text. If nobody is there to reply, put the offer at the end.

### Show it

- Open the code, the diff or real output when that's the fastest way to make the point.
- Draw a diagram when a picture is quicker than words. A single simple point needs none.
- With three or more moving parts, build the picture up: draw A to B, redraw it with C added, then with the next piece. One diagram of everything is reference, not teaching.
- Use labeled diagrams, such as Mermaid, for flows and structure. For spatial ideas like layout or before and after, sketch the picture itself with the tools you have.

### Write it plainly

- Write the way you'd explain it to a colleague out loud: short sentences, normal words, no filler.
- State the actual mechanism, not a metaphor or a preview of what's coming. For example: "When an item scrolls out past the buffer, both its DOM node and its in-memory data are evicted."
- Explain a technical term the first time you use it. Give each concept one name and keep it.
- Leave out framing such as "the key insight", "TL;DR" or "this is the tricky part". Just say it.
- Reply with the explanation itself, not a report of what you did, and don't use these steps as headings.
