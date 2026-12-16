---
name: principle-outcome-oriented-execution
description: >-
  Plan and verify a phased migration or rewrite against its intended end state
  (分阶段迁移、重写、切换验收). Use when the destination is known and transitional
  work risks accumulating. Ordinary fixes and open-ended design exploration do not need this process.
---

# Deliver a migration in verifiable phases

Describe the final state in terms of what users and maintainers can observe. Name the behavior to retain, old path to retire, supported readers and writers, and evidence that will establish completion. Distinguish invariants that must hold continuously from goals checked at cutover.

## Define the boundaries

- Locate the live consumers, stored data, shared resources and required compatibility window. Keep a working recovery path until its obligations end.
- Divide the change into phases with a start condition, an observable exit check and a response if that check fails. Establish the baseline before replacing its source.
- A temporary incompatibility is acceptable only within an explicitly allowed isolated boundary. Preserve shared builds, required checks, live users and recoverable data. A migration plan grants no permission to deploy, delete or interrupt a job.

## Execute within scope

Use the shortest path that preserves real obligations. Add a temporary bridge only for a named consumer or recovery need. Identify its retirement condition when introducing it. Keep relevant checks active throughout. If a phase fails, isolate the unexpected difference before advancing dependent work.

At the final boundary, verify the complete path using the intended configuration, required static checks and realistic runtime evidence. Check for remaining old consumers in configuration, stored formats and documentation. Remove transitional code only when its obligation has ended and removal is authorized. Report unexercised paths and remaining dependencies.

**Example.** When replacing a checkpoint format, first establish that supported old checkpoints remain readable. Verify a new save and restore with an isolated fixture, including the next consumed batch. Retain the old reader while retained checkpoints depend on it. Changing the default writer and retiring the reader are different decisions.
