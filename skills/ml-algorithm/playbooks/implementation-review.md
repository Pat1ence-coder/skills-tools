# Review an algorithm implementation

Trace one example through the actual training or inference path. Annotate dimensions by meaning. Check broadcasting and permutations with unequal axis lengths so a mistaken axis cannot hide behind equal sizes.

- **Inputs.** Check label shifts, padding, boundaries of packed samples, terminal events and what each mask includes. Inspect masked values before invalid arithmetic can reach a reduction.
- **Estimator.** Identify the sampling distribution, weights, signs, normalization population and treatment of empty contributions. Compare numerator and denominator separately.
- **Gradient flow.** Identify trainable tensors, targets and frozen snapshots. Verify clipping, normalization and detachment occur at the intended points.
- **Outputs.** Separate the quantity used for updates from any transformed value used only for logging.

For a policy objective, identify which policy generated the actions, which supplied each log probability and whether ratios apply per action or per sequence. Follow an example through an episode boundary. Do not impose one variant's convention on another.

Give the smallest concrete counterexample, the affected expression and the consequence. Where the specification allows both choices, explain the tradeoff.
