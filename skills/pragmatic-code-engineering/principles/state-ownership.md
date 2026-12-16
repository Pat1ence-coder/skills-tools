# State ownership

For a value that survives a call, identify its authoritative copy, allowed writers, readers, lifetime and invalidation event. Derive secondary views where possible. If copies are needed for speed, define when each becomes current.

Trace initialization, success, cancellation and partial failure. Pair acquisition with cleanup in the owner. A borrower must not close a shared handle or clear another request's state.

For example, identify which component advances the optimizer step. A logger can observe a completed update. Advancing its own counter on every batch permits silent drift when accumulation or skipped updates occur. Check a trace with at least one such transition when it affects the change.
