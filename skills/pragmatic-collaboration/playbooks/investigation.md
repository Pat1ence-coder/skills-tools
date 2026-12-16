# Investigation

Identify the question that changes the answer. Keep a read-only investigation read-only. Pick one path below or combine them when the user asks for both mechanism and motivation.

## How it works

Start from one real input. Follow the selected configuration through the entry point, state owner, transformation and observable result. Check the enabled path against its caller or a trace. Separate what can run from what actually ran. Name the first point where behavior depends on data, flags or execution order.

## Why it was designed this way

Find the change that introduced the decision and any revision that altered it. Prefer design records, commit explanations, review discussions and issue reports. Verify that the original constraint still applies today. Code shows the present tradeoff. Attribute intent only to a supporting record. Label a plausible reconstruction when the record is silent.

## What could change

Follow consumers beyond direct calls, including serialized data, checkpoints, generated configs, shared storage and older readers. Identify the assumption whose failure would affect users. Prefer a small counterexample or a read-only check against the actual version. Do not infer safety from a text search alone.

Stop when further investigation would leave the recommendation unchanged. State the scope, decisive evidence, remaining question if consequential and how it affects the conclusion.
