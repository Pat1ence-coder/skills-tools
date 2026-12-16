# Investigation

Identify the question that changes the answer. Keep an explanation read-only and use one agent by default. Reuse already loaded skill entries. If a specialist skill is absent, the directions below are sufficient for a focused investigation.

## How it works

Use `how` for runtime behavior, placement, layering or onboarding. Trace an input through the active entry point, decision owner and observable result. Point a new reader to the caller, the invariant and a check. Distinguish the path the code allows from the one actually observed.

## Why it was designed this way

Use `why` for design decisions. Find the original decision and later changes in commits, discussions or design records. Cite the evidence for intent. Mark reconstruction as inference when records are silent.

For a combined question, answer the current mechanism and its motivation together. Reuse the same example while keeping their evidence distinct. If the user asks why a specific execution failed, investigate the observed failure before looking for a historical explanation.

## What could change

Follow consumers beyond direct calls, including serialized data, checkpoints, generated configs, shared storage and older readers. Identify the assumption whose failure would affect users. Prefer a small counterexample or a read-only check against the actual version. Do not infer safety from a text search alone.

Stop when further investigation would leave the recommendation unchanged. State the scope, decisive evidence, remaining question if consequential and how it affects the conclusion.
