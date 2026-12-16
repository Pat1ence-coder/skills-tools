# Write for a decision or review

## Proposal or RFC

Open with the decision needed, status and proposed change. State the constraint that makes the current behavior costly and the observable criterion for accepting a change. Include enough mechanism for a reviewer to check feasibility.

Compare viable options on the same workload and constraints, including the current design when viable. Separate observed costs from expected gains. Explain the tradeoff that could change the choice, such as recovery time versus extra storage. Include compatibility, rollout, fallback and ownership where they affect adoption.

Record unresolved assumptions, the evidence that would resolve them and any remaining decision. Preserve disagreements that affect adoption. A proposal stays a proposal until the decision is recorded.

## PR description

Use the final diff. Identify the triggering condition, behavior before and after, and the reason for the non-obvious choice. Describe what actually ran and what it demonstrated. Mention relevant gaps, caller impact and migration steps. Keep the opening easy to scan. Link bulky logs and results at the claim they support.

## Commit message

Lead with the concrete change. Explain the constraint or failure that motivated it when the title cannot carry both. Follow repository conventions. Leave chat history, private paths and routine progress out of the message. Preparing text does not authorize committing or publishing it.
