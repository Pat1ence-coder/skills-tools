# Equivalence

Define what callers observe. Include return values, error classes, state transitions, persistence and ordering when part of the contract. State allowed differences in advance.

Choose representative inputs and a boundary case that could expose the suspected difference. Capture comparable initial state. Isolate mutable fixtures so the first run cannot change the second. For randomness, record what can be synchronized and whether the contract is pointwise or distributional.

Compare by stable identity. Check counts, keys, shapes, missing entries and invalid values before comparing contents. Normalize order, timestamps or generated IDs only when the contract makes them irrelevant. Inspect at least one mismatch before summarizing.

For example, two exporters can both return 100 rows while one duplicates an ID and drops another. Match IDs and multiplicities before comparing row values.

Agreement with a baseline establishes compatibility on the tested cases. Use a separate specification or example to establish correctness when the baseline may share a defect.
