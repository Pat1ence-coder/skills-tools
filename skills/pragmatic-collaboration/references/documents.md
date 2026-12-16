# Place documents and keep development records

Choose a document's audience and destination before writing it. Keep maintained deliverables for repository users and contributors in the repository, such as installation guides, API and configuration references, migration instructions, and explicitly shared design documentation.

Keep private RFCs, exploratory drafts, discussion notes, investigation material, and development records in a user-confirmed location within the workspace and outside Git repositories and their worktrees. An untracked or ignored directory inside a checkout is still inside the repository. Repository visibility does not change this boundary.

Treat an RFC as private working material by default. A version belongs in the repository only when the user explicitly requests it as a shared deliverable or an established public RFC process requires it. A template alone does not authorize publication. Create an RFC when the task needs one; this policy does not add an RFC phase to every change. Extract approved, shareable conclusions into maintained project documentation when useful, and keep the private working material outside the checkout.

Use the workspace location the user has confirmed. If no location is established, ask before creating or moving documents. Do not invent a fallback in the home directory, a system data directory, or elsewhere outside the workspace. Resolve the destination before writing so that it stays within the workspace and outside Git working trees, including through symlinks. If both conditions cannot be met in the current workspace, explain the constraint and ask the user to choose the storage arrangement.

Maintain detailed development records for large projects, or when the user explicitly requests a record. Small projects and routine edits do not automatically require record files. If applicability is unclear, ask the user before starting a record instead of inventing a size threshold.

When records are required, start when the project work begins, update after meaningful findings, implementation changes, and user decisions, and complete the outcome before handoff. Reuse an existing project record that covers the work instead of creating a new document for each small edit. Retain enough detail to restore context, explain decisions, and reproduce key results:

| Record content | Details to retain |
|---|---|
| Task context | Goal, scope, constraints, repository and branch or relevant revisions, and links to external planning material. |
| Implementation | Changed files and modules, interfaces, configuration, significant logic, and reasons for the chosen approach. |
| Problems and attempts | Actual symptoms, evidence used to diagnose them, attempted approaches, their results, and reasons for accepting or abandoning a solution. |
| Decisions | The user's explicit choices, their scope and rationale, and later changes to those choices. Distinguish user decisions from the agent's assumptions and routine implementation choices. |
| Final changes and effects | The final behavior change and its consequences. Keep expected benefits separate from observed effects. |
| Verification and continuation | Checks actually performed, useful commands, inputs and results, relevant conditions, evidence locations, and unresolved matters that affect further work. |

Preserve earlier decisions when they change, recording the new decision and its reason. Record the work that actually occurred; do not run extra checks or invent events to populate the record. Redact secrets and unnecessary personal data from notes and logs. Provide the user with the record location in the private handoff.

Share only information appropriate for the intended audience. Keep private record text and identifying local record paths out of repository files, commit messages, PRs, and issues. Publish summaries or other external updates only within the user's authorization.
