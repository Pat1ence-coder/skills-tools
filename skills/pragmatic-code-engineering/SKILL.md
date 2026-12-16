---
name: pragmatic-code-engineering
description: >-
  Implement, debug, refactor, test or review code with minimal justified complexity.
  Use for engineering tradeoffs, root causes, state ownership, concurrency and regression
  checks (开发、重构、排障、代码评审). Respect existing contracts and safeguards.
---

# Pragmatic code engineering

## Start from the contract

Inspect the relevant instructions, user changes, entry points, callers and tests. Identify the observable result and what must stay unchanged. Prefer extending an existing implementation. Follow the project's naming, types, error conventions, resource cleanup and required checks.

Keep the change scoped. The smallest maintainable fix may change the data model or remove duplication. Do not add optional layers, configuration, compatibility paths or dependencies without a real consumer. Preserve supported interfaces and users' work.

## Choose a workflow

Read the matching guide when it changes the next decision. A localized edit with an obvious check can stay here.

| Work | Guide |
|---|---|
| New or changed behavior | [Feature](playbooks/feature.md) |
| A reproducible defect | [Bug fix](playbooks/bug-fix.md) |
| Unclear cause or repeated failed fixes | [Root cause analysis](playbooks/root-cause-analysis.md) |
| Structural change with stable behavior | [Refactoring](playbooks/refactoring.md) |
| Assessing an existing change | [Code review](playbooks/code-review.md) |

## Design decisions

- Keep cohesive, single-use logic together. Extract for a meaningful responsibility, real reuse, lifecycle, interface or simpler control flow. See [simplicity](principles/simplicity.md) for judging wrappers and indirection.
- Use data structures to rule out invalid states. Validate at trust boundaries and keep internal assumptions explicit. See [architecture](principles/architecture.md).
- Catch specific failures where recovery, cleanup, rollback, translation or actionable context belongs. Propagate unexpected failures. Do not mask an invalid state with a default, retry or repeated guard.
- For mutable resources, identify who creates, changes and releases them. See [state ownership](principles/state-ownership.md), [concurrency](principles/concurrency.md) or [safe retries](principles/idempotency.md) when applicable.
- Preserve protections for rare reachable failures with serious consequences, including data loss, untrusted input, deadlocks and cancellation. Comments should explain a constraint, invariant or non-obvious tradeoff.

## Verify the claim

Start with the nearest meaningful check. For a test, ask whether breaking the behavior would fail it and whether a behavior-preserving rewrite would still pass. Use existing fixtures and independent expectations. Avoid testing private call sequences, unsupported combinations or mock behavior alone.

Expand to integration checks when state, interfaces or dependencies cross boundaries. Run required project checks. Do not lower assertions to obtain a pass. Respect authorization for compute, remote work and publication. Inspect the final diff and stop once the requested behavior and relevant safeguards are covered.
