# Report performance or an experiment

Open with the finding, its scope and the decision it informs. Use existing evidence. If the comparison is inconclusive, state the exact missing observation. Do not add runs or ablation studies to fill a report.

## Make the comparison interpretable

- Name the baseline, candidate, workload, precision, resources and changes that affect comparability. For a training metric, define useful work, the denominator and the clock boundaries. Say how warmup, padding, skipped updates and unfinished asynchronous work are handled when relevant.
- Give absolute values alongside relative changes. Identify the sample unit, independent run count, spread and failures when known. Distinguish a step distribution within one run from variation across runs. Keep a change in percentage points distinct from a relative change.
- Tie a ceiling or bottleneck claim to a trace, counter or supported bound. Check what else the number could reflect, such as skipped work or different input lengths. If evidence covers one kernel, limit the speedup claim to that kernel. Overlapping intervals cannot simply be added.

## State what follows

Separate the measured difference, support for its cause and the acceptance criterion. If several inputs changed, describe the comparison as a whole. Say what tradeoff matters, such as memory per device or quality at a fixed budget. Include the minimal configuration and evidence needed for a reader to check the result.

Use `ml-infra` for timing boundaries, `ml-experiment` for comparison design or `pragmatic-verification` for a disputed benchmark if available. Use the [figure guide](../references/diagrams.md) to present uncertainty in charts.
