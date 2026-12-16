# Baseline selection

Choose what stays fixed from the decision. Equal valid tokens can answer a sample-efficiency question. Equal wall time or accelerator hours answers a resource-budget question. Equal update counts may still imply different amounts of training data.

Check the comparison population and versions. Include data split, overlap or leakage, preprocessing, checkpoint selection, decoding settings, evaluation code, prompts, sampling counts and scoring rules where they affect the result.

For paired comparisons, align examples by stable identity. Inspect missing, duplicate, failed and excluded cases. If only a common subset is comparable, report its size, exclusions and what changes when failures count.

Make differences in tuning effort and selection policy visible. If two systems differ in both algorithm and infrastructure, report the observed system comparison and limit any attribution. Do not present the best selected run on one side against an unselected average on the other without explaining the selection effect.
