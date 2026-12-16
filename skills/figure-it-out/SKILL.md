---
name: figure-it-out
description: >-
  Design a task-specific workflow for complex, unfamiliar work when no existing
  playbook covers the whole decision (复杂任务拆解、跨模块迁移、未知问题排查).
  Follow the requested scope for planning or execution. Use a focused workflow for
  ordinary fixes, reviews and well-defined experiments.
---

# Work through an unfamiliar task

Use a known procedure for any part it covers. Build a short sequence only for the gaps and dependencies between parts. If the user asked for a plan, deliver that plan. When implementation is authorized, proceed through the agreed scope and verify the outcome.

## Frame the decision

- Restate the user-visible result and how it could be shown wrong. Separate mandatory constraints from preferences. Avoid inventing a target when none exists.
- Inspect the starting state and existing evidence. Identify what must survive the change, such as persisted state, callers, model semantics or ongoing work.
- Surface the uncertainty most likely to change the approach. Start with the least expensive observation that can resolve it. Ask only for a consequential choice or missing authorization, and continue independent work.

## Arrange the work

Order the steps by dependency and risk. For each meaningful step, name the input, the action, the observable result and the decision it unlocks. Capture the needed baseline before modifying its source. Keep a recovery route for changes that are hard to undo.

Prefer one agent and existing checks. Additional agents, paid evaluations, GPU jobs and external changes require appropriate scope and budget. A broad goal does not grant those permissions. Do not force a new harness, research phase or permanent log.

## Follow the evidence

1. State the prediction that separates the leading explanation from an alternative. Inspect evidence or make the smallest authorized change that tests it.
2. Check the actual input and output. If the result is unexpectedly easy to obtain, check for stale artifacts, skipped work and an ineffective test.
3. Continue on supporting evidence. On contradiction, revisit the assumption and discard only your own rejected changes when safe. On an inconclusive result, name the missing observation before spending more.
4. Stop expanding when the outcome is established or further work exceeds its expected benefit or authorization. Do not weaken an acceptance criterion to declare success.

Verify the whole path against the original goal. Report the decisive findings, what was actually verified, unresolved constraints and the next useful action if needed. Keep decision notes in the conversation unless the project or user requires an authorized record.

## Example: changing a training data pipeline

A new reader must preserve the training objective and improve useful throughput. Begin with a small batch containing padding and unequal lengths. Compare consumed sample IDs, labels, masks and the reduction denominator. If those differ, investigate the semantic change before interpreting speed. Once comparable, check completed work per unit time over the same workload. A local reader timing leaves the end-to-end training claim open.
