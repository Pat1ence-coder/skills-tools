# Interpret a metric

Define the numerator, denominator, unit, direction of improvement and aggregation. Identify whether the average weights tokens, examples, tasks, seeds or runs equally. Report the population behind each number. Verify missing and failed cases are handled consistently.

For example, a score moving from 40% to 44% rises by 4 percentage points or 10% relative to the initial value. Neither number alone establishes a repeatable gain. If the baseline is zero, report the absolute difference.

For the same 100 questions, both of these outcomes can produce that change. One system fixes four mistakes and introduces none. Another fixes twenty mistakes and introduces sixteen. If avoiding regressions matters, pair by question ID and count both directions before recommending a replacement.

Match uncertainty to the sampling unit. Several checkpoints from one trajectory do not provide independent training runs. Examples scored by both systems support paired differences. Repeated outputs from the same prompt may be dependent. Report the available spread and sources of variation without inventing precision.

Inspect a consequential subgroup when a mean could hide a tradeoff. Explain practical significance against the decision criterion. Distinguish insufficient evidence of a difference from evidence of equivalence.
