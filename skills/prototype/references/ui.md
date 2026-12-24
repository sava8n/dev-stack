# UI Prototype

Show the user something they can look at or click through, so they can judge an idea instead of imagining it.

If the question is whether something works, see [logic.md](logic.md).

## Pick what to show

- **Look: "What should this look like?"** Build several variants of the screen.
- **Flow: "How would using this work?"** Build a clickable path through the steps, including at least one where something goes wrong. The screens can be rough; the order, choices and feedback are what's being judged.
- **Integration: "How would this change fit into what we have?"** Show the current and proposed versions together: the new element inside the existing screen, or a before/after diagram when the change is to a system with no screen.
- **Simulation: "How would this logic behave?"** See "Simulate logic" below.

## Pick where to build it

- **Inside the existing app**, when it has a UI that the idea belongs to. This is the best test: real navigation, real data and real density expose problems that an empty page hides. Follow the project's routing, components and styling.
- **A single self-contained HTML file**, when there's no app to host it, the app is hard to run, or the user wants to share it. Keep everything inline so it opens with a double-click.

## Variants

Use variants when the user is choosing between options, for look or for flow. Default to **3**, and no more than 5.

- Variants must be **structurally different**: another layout, hierarchy or order of steps, not another color. If two come out similar, redo one.
- Make it easy to switch between variants, and always show which one the user is looking at.
- Give all variants the same data, so only the design differs.

## Simulate logic

Use this when a logic prototype is too hard to run or present. The page plays out how the logic would behave, in the user's own terms.

1. **Use real logic where you can.** Run the logic module in the page, or replay output recorded from a real run. Script the behavior by hand only when neither is possible.
2. **Show the current state** as labeled fields or a diagram, not raw JSON, and highlight what changed after each step.
3. **Offer guided scenarios**: the normal case, a tricky edge case, and something that should be refused. Each starts from a known state and moves one step per click.
4. **Allow free play** when the logic runs in the page: one button per action, in any order.
5. **Label it as a simulation** on the page, and say what is real, recorded or scripted. A scripted simulation shows how the idea is _meant_ to behave; it doesn't prove that it works, so list what still needs a real test.

## Present it

Open it for the user or give them the URL or file, and say what to look at. Useful feedback is often a mix, such as "the header from B with the steps from C", and that mix is the design they want.

## Anti-patterns

- **Variants that differ only in color or copy.** That's a tweak, not a prototype.
- **Judging a change in isolation.** If it belongs in an existing screen or system, show it there.
- **Passing off a simulation as evidence** that the logic works.
- **Calling real mutations.** Point actions at stubs.
