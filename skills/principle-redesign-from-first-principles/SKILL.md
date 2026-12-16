---
name: principle-redesign-from-first-principles
description: >-
  Reconsider a design when a new requirement exposes a flawed assumption
  (从第一性原理重新设计、重新审视架构). Use for repeated workarounds or a change
  that alters the domain model. A narrow fix that fits the existing contract can stay local.
---

# Reconsider the design from first principles

Identify the assumption the new requirement changes. Treat externally supported behavior, data ownership, safety, resource limits and user requirements as constraints. Check the evidence for inherited conventions before treating them as requirements.

## Derive the target

1. Follow a representative input through the current system. Identify where the old assumption appears in types, transitions, defaults, consumers and persisted data.
2. Describe what the design would look like if the new requirement had existed from the start. Specify the core entities, their owners, valid states, operations and smallest useful interface.
3. Compare a local extension with that design on the same examples. Weigh invalid states, branching, maintenance, runtime cost, compatibility and migration risk. Keep the local change when it meets the constraints with less total complexity.

## Close the gap

Name the concrete cost the chosen design removes. Trace consequences through callers, configuration, tests, examples and documentation. For a proposal, explain the tradeoff and the evidence that would overturn it. For an authorized implementation, deliver the smallest coherent change and preserve existing user work.

If rollout spans phases, define checks and compatibility obligations for each transition. Verify both the newly supported case and a previously working case. A clean design sketch alone does not establish that replacing a live system is worthwhile.

**Example.** A trainer originally assumed all micro-batches had equal valid lengths. Each caller now corrects weighting separately. Compare patching another caller with exposing the loss sum and valid-token count at their owner. Check unequal lengths and empty contributions, account for the actual gradient reduction, and preserve callers whose objective intentionally weights examples equally.
