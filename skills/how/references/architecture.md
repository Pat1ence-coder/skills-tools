# Architecture walkthrough

Use the reader's intended change or debugging goal to select the detail. The examples below describe a hypothetical trainer. Replace them with evidence from the system being explained.

## Decide which module owns a responsibility

Start with one rule that must remain true. Find where it is defined, where changes take effect and where the result becomes observable. Check construction, mutation, invalidation, persistence and recovery only where relevant. Look for a second caller to distinguish a local choice from a shared contract.

For “where should this live?”, name both the present owner and your recommendation. Check which layer has the required information, which consumers need the behavior and which dependency the move would introduce. Explain what evidence would favor the alternative. A re-export, the most frequent caller and a code reviewer can each be different from the owner of a runtime invariant.

**Example.** Suppose the trainer advances a counter only after a successful optimizer update. A metrics exporter reads it and a checkpoint writer saves it. Adding another increment to the exporter breaks the contract when an update is skipped. Keep the transition with the component that observes success. Formatting the counter for display belongs in the exporter.

## Explain the layers

For each boundary that matters, identify the input, output, allowed dependency and responsibility. Verify the direction using imports, interfaces, construction and runtime wiring. A callback may reverse the direction of a call without changing which package owns the interface. Report a dependency cycle or misplaced responsibility only with a concrete example.

In distributed code, distinguish the process that decides, the workers that execute and the state each can observe. Trace one value across a process or device boundary. State which operation makes it visible to the consumer and where a failure or delay would surface.

**Example.** A training loop asks a checkpoint interface to save a snapshot. A storage adapter uploads shards and publishes a manifest. The loop chooses when to save. The adapter owns storage-specific completion checks. A successful enqueue proves less than a readable manifest and a complete set of shards. Check the loader to determine which event counts as success.

## Orient a new developer

Give the shortest route that lets the reader predict a result or make a safe edit.

1. Start with a familiar action and the result the reader can observe. Define only the terms needed to follow that action.
2. Point to the public caller, the decision or state owner, then the consumer or test. For each stop give a real path or symbol, the question it answers and what to follow next.
3. Show one alternate path that commonly confuses newcomers, such as a different backend, an empty batch or a skipped update. Explain how to tell which path ran.
4. End with a concrete change or debugging entry point, a check and the expected observation. If you have not run the check, call the result a prediction.

For the counter example, trace a batch through the update decision into the metric. Ask what the trace would show after four micro-batches and one skipped optimizer update. Under the stated contract the completed-update counter stays unchanged. Locate the test or trace that could disprove that prediction.
