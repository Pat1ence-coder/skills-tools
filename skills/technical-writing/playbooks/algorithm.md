# Explain an algorithm

State the problem, input, output and quantity the algorithm optimizes or estimates. Separate the intended objective, its finite-sample estimator and the implementation used in the specified configuration.

1. Cite the relevant equation or algorithm step when available. Define the symbols and assumptions needed for the next step. Mark an approximation or bound where it first changes what follows.
2. Map each decisive expression to an operation. Name the tensor axes, mask, denominator, reduction group and gradient dependencies when they affect the result. If the implementation leaves a case undefined, flag it.
3. Work through a small input where two plausible readings differ. Show an intermediate quantity a reader can check. Explain which objective selects the calculation. A matching forward example alone cannot establish gradient or training equivalence.
4. When cost matters, define the variables in the complexity claim. Separate arithmetic, peak live memory and data movement. Label a derived bound separately from measured runtime.

When comparing a paper and code, pair each meaningful difference with its location, condition and consequence. Keep undocumented implementation choices open. If available, consult `ml-algorithm` for a disputed derivation. A write-up does not require running a training job.
