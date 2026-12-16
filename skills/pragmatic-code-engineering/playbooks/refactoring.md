# Refactoring

Define the behavior to preserve, including errors, ordering and side effects relied on by callers. Reuse existing tests. For uncovered risky behavior, capture an input/output pair or an equivalence comparison before moving code.

Identify the structural cost to remove, such as duplicated state, invalid combinations or a forwarding layer. Change one coherent unit at a time. Preserve the observable contract at each meaningful checkpoint.

For internal API changes, find all consumers including registration strings, generated configuration and stored names. Retire the old path only after checking compatibility obligations. Separate unrelated behavior changes from structural work.

Compare the old and new results under the same conditions. Explain which dependency or invariant became easier to understand. If the change adds layers without removing a concrete cost, reconsider it.
