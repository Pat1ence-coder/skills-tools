# Choose the document's purpose

Use the Diátaxis distinction between learning, doing, looking up and understanding. Start from the reader's question. A file name such as `README.md` tells you where the reader starts, but says little about what they need.

| Reader's question | Organize around | Check before delivery |
|---|---|---|
| Can I try this for the first time? | A tutorial with a reproducible starting point and visible milestones | Can a newcomer recognize the first successful result? |
| How do I accomplish this task? | A how-to with prerequisites, actions, branches and a completion check | Can a reader choose the right branch and recognize a failure? |
| What does this setting mean? | A reference that mirrors the public interface | Can a caller tell what happens if the value is omitted? |
| Why does this work? | An explanation following one example through the mechanism and constraints | Can the reader predict what would change under a different condition? |

Give each section one primary job. When audiences or maintenance cycles differ, separate the pages and link at the point of need. A short README may serve several tasks under distinct headings. Respect the existing structure and the requested scope before splitting files.

For a technical article, start with an observation the reader can explain by the end. Carry one example through the evidence, decisions and limitations. Keep a detour if it explains why a plausible conclusion failed. Separate a simplified model from production behavior. Put complete reproduction steps where readers can follow them without interrupting the argument.
