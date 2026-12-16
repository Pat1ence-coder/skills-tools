# Distributed training semantics

Sketch one logical update. For each data, tensor, pipeline, expert or shard group involved, identify the members, what is replicated or partitioned, and the owner of each update. Do not equate world size with the number of independent data replicas.

1. Track a sample ID and its valid positions through sampling, packing, pipeline micro-batches and loss masking. Count each contribution once, even if several ranks participate.
2. Follow gradients through local reductions, accumulation, synchronization, unscaling, clipping and the optimizer. Inspect whether each collective sums or averages and which group it spans. Locate every divisor.
3. Check the final partial window, empty contributions and skipped updates. Identify which event advances the scheduler, statistics and checkpoint counter.
4. Compare a tiny logical batch against a trusted unpartitioned computation when feasible. Align parameters, objective and precision. Compare the same logical shards before and after an update.

For equally sized data replicas, global examples per update equal examples per replica per micro-batch times independent replicas times accumulated micro-batches. For uneven token counts, derive the denominator from the intended objective instead. State which quantity the result counts.

## Worked example with a mean gradient reduction

Suppose two replicas process 100 and 900 valid tokens in one update. For one parameter, the two local sums of token gradients are 200 and 900. The target is a mean over all valid tokens. No other loss scaling or accumulation divisor is applied.

- The target gradient is `(200 + 900) / 1000 = 1.1`.
- Averaging the two local means gives `(200 / 100 + 900 / 900) / 2 = 1.5`. This gives each replica equal weight.
- If the reducer averages the two inputs, scaling each local sum by `2 / 1000` gives `(0.4 + 1.8) / 2 = 1.1`. If it sums, the factor is `1 / 1000`.

Check the actual reducer and any framework scaling before changing code. The denominator must cover the same contributions as the numerator, including the full accumulation window. A correct global loss in the logs alone cannot prove that backpropagation used the same weights.
