# Root cause analysis

Find the last known correct state and earliest observed divergence. Verify that the observation itself is reliable, including units, stale logs, dropped events and asynchronous execution.

For each credible cause, state one prediction that differs from another explanation. Choose the cheapest observation that separates them. Narrow the interval with existing traces or a scoped probe. Keep a distinction between the first visible symptom and the operation that caused it.

If two fixes sharing a premise fail the same check, test that premise directly before another variation. For example, when increasing a timeout leaves exactly the same workers stalled, check whether those workers ever entered the expected operation.

Remove only your own obsolete probes and rejected changes. When evidence is insufficient, report the strongest supported finding and the missing observation. Do not claim a cause merely because a workaround suppresses the symptom.
