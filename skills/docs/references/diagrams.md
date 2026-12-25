# Diagrams

Add a diagram when it shows something faster than text: how parts connect, the order of steps, or how states change. Skip it for a simple list or a two-step flow.

| To show                                 | Use                   |
| --------------------------------------- | --------------------- |
| Parts of a system and their connections | Flowchart with groups |
| Pipeline stages and branches            | Flowchart             |
| Calls between services over time        | Sequence diagram      |
| The life of an order, job or request    | State diagram         |
| Data models and their relations         | ER diagram            |

Use the format the project already uses. Otherwise use Mermaid: it lives in the Markdown file and is easy to review and update. Use draw.io when the layout matters or the diagram is too complex for Mermaid, and commit the source file next to the exported image.

- **One idea per diagram.** Past about 12 boxes, split it into an overview and details.
- **Use the same names** as the text and the code.
- **Label the arrows** with what moves or happens when it isn't obvious.
- **Introduce it** with a sentence saying what it shows. Don't put anything important only in the diagram.
- **Check that it renders.** If you can't, tell the user.
