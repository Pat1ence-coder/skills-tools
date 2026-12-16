---
name: technical-writing
description: >-
  Draft, revise or review technical documents in Chinese or English, including
  READMEs, tutorials, API references, RFCs, technical articles, PR descriptions, commit messages
  and engineering reports (技术文档、架构设计、算法说明、性能报告、故障复盘、文档审阅).
  Use teach for a live walkthrough and stc for everyday Chinese wording.
---

# Technical writing

Use one agent by default. Identify the reader, the task they need to complete and the requested artifact. Honor the requested language, template and repository conventions. A short edit rarely needs a full guide.

## Decide what may change

- **Draft.** Establish the audience and sources. Keep the document understandable without the conversation. Before saving, confirm the destination and visibility from the request or existing agreements. Keep private drafts in a user-approved workspace location outside Git worktrees. Treat RFCs as private unless explicitly designated for sharing or covered by a public RFC process. Writing a draft grants no permission to publish.
- **Revise.** For a wording edit, preserve the author's claims, confidence and scope. Flag missing support separately. When correcting content, identify the evidence that changes the claim. Treat examples as style references only. Never supply a plausible implementation, measurement or rationale to make a sentence sound specific.
- **Review.** Use the [document review guide](playbooks/document-review.md). Give actionable findings at the relevant passages. Leave the artifact unchanged unless asked to edit.

## Choose the reader's task

For mixed material, choose the [document type](references/document-types.md) for each section. Read only the guides that affect the requested output.

| Reader needs to | Guide |
|---|---|
| Find the first working path, a command or an API contract | [README and reference](playbooks/readme.md) |
| Learn by doing or complete a specific operation | [Tutorial and how-to](playbooks/tutorial.md) |
| Trace a system across modules, processes or devices | [Architecture](playbooks/architecture.md) |
| Decide on a proposal or understand a change | [Design documents, RFCs, PRs and commits](playbooks/design-document.md) |
| Follow a mathematical argument into an implementation | [Algorithm](playbooks/algorithm.md) |
| Judge a performance or experiment claim | [Performance and experiment reports](playbooks/performance-report.md) |
| Understand a failure and what recovery established | [Incident report](playbooks/incident-report.md) |

For English prose, see [English style](references/english-style.md). For Chinese prose use `stc` when available. In either language, name the action, condition and observable result. Retain useful definitions and uncertainty. Remove filler that would fit any project without helping the reader. Check [Markdown](references/markdown.md) for formatting decisions and [figures and equations](references/diagrams.md) when a visual or formula carries the argument.

## Check the result

Use existing evidence first. For project-specific claims, trace the relevant input for behavior and cite the decision record separately for intent. When available, `how` and `why` guide these checks. For a tutorial, `teach` can help pace the explanation. Use the same agent. Mark unresolved questions. A wording edit alone needs no investigation, experiment or external service.

Read the result as the intended reader. Check the decisive command, calculation, reference or claim against its source. Keep planned checks separate from observed outcomes. Deliver the requested artifact or findings. Keep conversational progress, engineering principles and private notes outside the reader's text.
