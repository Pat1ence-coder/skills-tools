# Verify a gradient

Choose a tiny input with a known objective and a nonzero expected path. Fix random draws and mutable buffers where possible. Disable unintended accumulation. Check that the analytical and numerical paths evaluate the same function.

For a differentiable scalar objective and direction `v`, compare the inner product of the analytical gradient with `v` to

`[f(θ + h v) − f(θ − h v)] / (2h)`.

Use a suitable precision and check nearby step sizes if cancellation or truncation could explain a discrepancy. Keep samples and detached targets fixed when they are constants in the intended derivative. Recomputing a detached target after perturbation can differentiate a different function.

Avoid interpreting a crossing of a kink, discrete choice or stochastic branch as a gradient bug. For a surrogate gradient or stochastic estimator, test the specified local derivative or expectation with an appropriate reference.

Compare before and after scaling, accumulation, reduction, unscaling and clipping only as needed to find the first divergence. Distinguish an absent gradient from a computed zero. A single matching direction is a limited check.

## Example with a frozen target

Let `f(x, t) = (x − t)²` and set the target to a detached copy of `2x` at `x = 1`. With `t = 2` held fixed, the expected derivative is `2(1 − 2) = −2`. Rebuilding the target at both perturbed inputs instead evaluates `(x − 2x)² = x²`, whose derivative is `+2` at the same point. Both paths have forward value 1. The sign difference comes from which quantity changed during the check.
