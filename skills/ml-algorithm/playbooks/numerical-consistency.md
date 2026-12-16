# Numerical consistency

Choose the requirement before inspecting the discrepancy. Exact replay, agreement within a justified tolerance, comparable distributions and equivalent training outcomes are distinct claims.

Align logical tensors, shapes, dtypes, masks, inputs and update indices. Count missing entries, non-finite values and sign changes where meaningful. Compare the original stored values and optionally a higher-precision computation. Casting a rounded result upward cannot recover lost bits.

State the comparison rule. For a reference-relative elementwise rule, write `|actual − reference| ≤ atol + rtol × |reference|` and justify both tolerances from the contract or evidence. Inspect absolute errors near zero. For a norm ratio, name the norm and denominator and handle a zero denominator explicitly.

Locate the first observed divergence before attributing it to rounding, reduction order or random draws. Compare both sides at the same precision boundary. Inspect a worst case and the affected fraction.

A difference relative to a small net update can be large while the difference relative to the full weights is small. Report which question each denominator answers. Judge acceptability separately from the cause.
