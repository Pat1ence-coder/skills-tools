# Check a derivation

Define the scalar or vector being computed, its domain, indices, free variables and constants. Specify the population and sampling weights when an expectation appears. State assumptions beside the step that needs them.

Show the transition most likely to hide a change of meaning. Check the direction of optimization, normalization, signs, axis dimensions, independence assumptions and conditions for exchanging differentiation and expectation. Distinguish an identity from an approximation or a bound.

## Example with unequal counts

Two groups have 100 and 900 valid tokens, with respective token means 2 and 1. The mean over all valid tokens is

`(100 × 2 + 900 × 1) / (100 + 900) = 1.1`.

The equally weighted mean of the two group means is `(2 + 1) / 2 = 1.5`. Both are defined. The stated objective decides which one is correct. If a group has zero valid tokens, define its treatment before forming any group mean.

Check a limiting or symmetric case and a non-symmetric counterexample. Map the result back to the operation a caller must implement.
