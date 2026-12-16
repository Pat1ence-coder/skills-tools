---
name: ml-infra
description: >-
  Diagnose or design ML training infrastructure (训练系统、分布式训练、卡死、通信、显存、
  吞吐、数据管线、断点续训). Use for execution across devices, data movement, state
  consistency and recovery. Use algorithm analysis for the mathematical objective itself.
---

# ML infrastructure

Identify the affected job, revision, effective configuration, topology and symptom. Use existing logs and artifacts first. Read the narrowest relevant guide. Cross to a second guide only when evidence points there.

| Symptom or decision | Guide |
|---|---|
| Changing parallel layout, sharding or update semantics | [Distributed training](playbooks/distributed-training.md) |
| Stalled ranks, collective timeout, no progress | [Distributed hang](playbooks/distributed-hang.md) |
| Different loss or state after restart | [Checkpoint resumption](playbooks/checkpoint-resumption.md) |
| Out of memory, growth or unexplained peaks | [Memory](playbooks/memory-analysis.md) |
| Throughput, step time or scaling change | [Performance](playbooks/performance-analysis.md) |
| Collective cost, overlap or rank skew | [Communication](playbooks/communication-analysis.md) |
| Missing, duplicated or late samples | [Data pipeline](playbooks/data-pipeline.md) |
| Partial writes, preemption or worker failure | [Fault recovery](playbooks/fault-recovery.md) |

## Scope the evidence

- Define the observation unit. A logged step can mean a micro-batch, an attempted update or a completed optimizer update. Align by logical work and rank group before comparing timestamps.
- Record only relevant topology and settings. Distinguish replicas processing different data from ranks collaborating on the same sample.
- Separate the first abnormal observation, suspected mechanism and verified consequence. Say which ranks, steps and artifacts were observed. A local reproduction does not cover an unexercised distributed path.

## Respect the job

Check authorization and budget before starting, expanding, interrupting or restarting a run. Prefer a saved trace, small fixture or existing test. Identify which distributed property a smaller run loses. Protect active workers, shared storage and the last usable checkpoint. Report the smallest additional observation that could change the decision.
