---
name: how
description: >-
  Explain how a system works, which module owns a responsibility, where a change
  belongs and how layers interact. Guide a developer through unfamiliar code
  (运行机制、源码导读、模块归属、架构分层、从哪里入手). Use current evidence
  for behavior. Historical design intent is a separate question.
---

# How the system works

Use one agent by default. Reading this entry does not start an investigation. For an explanation, work read-only. Match the depth to the question. For a general concept, explain the mechanism without assuming a particular repository.

## Follow one real path

1. Name the outcome and the boundary of the subsystem. Choose a representative input, caller or user action. Establish the revision and effective configuration when they affect the answer.
2. Trace the input from its entry point through dispatch, state changes and the observable result. Follow the selected implementation through registries, generated bindings or feature flags when applicable. Explain what crosses each important boundary and who controls it.
3. Check the path against a caller, test or available trace. Distinguish what the source permits from what a particular run exercised. Identify the first branch where another input, setting or event order would change the result.

## Choose the explanation

- **Module ownership.** Find who defines the invariant, who can change the state and who guarantees its lifetime. Distinguish the public entry point, implementation, data owner and calling code. For placement advice, compare the nearest plausible alternative and its effect on callers.
- **Layering.** Map the actual responsibilities and dependency directions. Separate runtime call order from source dependencies. Show where policy, coordination and platform-specific work meet. Cite the interface that crosses the boundary.
- **A developer new to the system.** Start with the purpose and a concrete example. Give a short reading path through real files and symbols, what each reveals, and an existing test or observation that checks the reader's understanding. Point to the first place to make a typical change and the invariant it must preserve.

For these questions, use the relevant section of the [architecture walkthrough](references/architecture.md). A simple question about one function rarely needs the full walkthrough.

Lead with the answer. Cite the decisive paths or symbols and mark any unverified path. A diagram helps when it clarifies data movement, ownership or asynchronous boundaries. For a combined question, connect the observed behavior to the design record using `why` when available. Do not infer author intent from the shape of the code.
