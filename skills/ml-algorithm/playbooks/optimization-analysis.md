# Optimization dynamics

Align traces by the quantity relevant to the question, such as completed updates, valid tokens, samples or elapsed time. Separate a change to the optimization path from a change in what the logger averages.

Reconstruct one update using the effective learning rate, gradient sign and scale, moment state, bias correction where applicable, clipping, weight decay and skipped-update policy. Compare a representative parameter's proposed and applied change. Inspect the precision of the authoritative update and the value used by the next forward pass.

If a curve shifts, find the earliest accompanying change in input composition, objective scale, scheduler position, update count or gradient statistics. Check available per-group values before relying on global means. A global norm can combine unrelated changes.

Explain which mechanism the evidence supports and its predicted consequence. A short trace can establish how one update was applied. Reserve convergence or generalization claims for evidence over the relevant horizon and evaluation population.
