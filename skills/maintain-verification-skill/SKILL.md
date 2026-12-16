---
name: maintain-verification-skill
description: >-
  Audit or update an existing project's verification skill, feature inventory and
  evidence requirements after behavior changes (维护验证 skill、检查验证流程是否过时).
  Use for maintaining the verification instructions themselves. For a one-off
  correctness or performance check, use the project's normal verification process.
---

# Maintain a verification skill

Identify the existing verification skill from the user's request or the project's own instructions. If several fit and the choice affects the work, ask which one. If none exists, report that and identify the nearest existing test or runbook. Do not invent a target or create a new framework.

An audit reports findings. For a requested update, change only the owned verification materials in scope. Keep product changes, configuration of live jobs, publication and Git history separate. Use one agent and existing project tools by default.

## Reconcile what should be checked

1. Read the entry point, feature map or scenario list, prerequisites, health checks, acceptance criteria and cleanup instructions. If no index exists, derive a temporary checklist from the stated behaviors.
2. Check for broken references, duplicates, unlisted scenarios and obsolete entry points. Follow recent changes to current callers, commands, configuration, output formats and affected tests. An unchanged document can still describe an obsolete path.
3. For each in-scope behavior, identify its source location, the user-visible action, prerequisites and an observation capable of exposing a regression. Check the expected behavior against the supported contract. Do not infer a changed requirement solely from changed code.

## Exercise the intended path

For a full pass, cover every in-scope scenario with source inspection and an authorized live check. A requested read-only or offline audit can finish with source findings alone. Label the missing runtime evidence explicitly.

- Reuse a healthy isolated instance across compatible scenarios. Use a fresh session for stateful cases that could interfere. Confirm the revision, inputs and readiness before use and after a surprising result.
- Drive the documented entry point. Verify the actual output and side effects. For a failure, distinguish missing access, fixture or environment problems, a broken verification procedure and a product defect. Record the attempted route and missing prerequisite for an unreachable scenario.
- Respect existing budgets and authorization. Do not restart shared workers, mutate production data or launch expensive training to complete coverage. Clean up only resources created for the check. Retain authorized evidence through cleanup and verify that it remains readable.

## Correct and report

Repair confirmed stale instructions or verification helpers only within the requested scope. Recheck the affected scenario through the corrected procedure. Report a product regression separately and preserve the expectation that exposed it. If the intended behavior is disputed, leave the criterion intact and identify who or what can settle it.

Report the verdict for the agreed scope, the covered and unverified scenarios, evidence for each material discrepancy and any remaining prerequisite. Distinguish a partial audit from a full pass even when every reachable check passed.

**Example.** A checkpoint guide checks that an output directory exists. The loader now requires a manifest and every listed shard. Trace the reader and check a known complete fixture and one missing a shard. If the loader silently accepts an incomplete save against its contract, report that regression and preserve the expected failure in the guide.
