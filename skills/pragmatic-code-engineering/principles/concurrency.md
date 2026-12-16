# Shared state and concurrency

Identify the invariant that really requires coordination. Independent results can use separate destinations and one reader that assembles a complete result. Workers editing different fields of the same file still have a shared read-modify-write problem.

For a shared invariant, identify the operation that makes the change visible. Choose a single writer, transaction, lock or version check that spans the whole critical transition. Check which processes and machines the primitive actually covers.

Walk through two interleavings, including a cancellation or failed writer when reachable. Look for lost updates, stale reads, cyclic waits and leaked work. Prefer controlled scheduling or an existing synchronization test over arbitrary sleeps. Preserve ordering that downstream consumers depend on.
