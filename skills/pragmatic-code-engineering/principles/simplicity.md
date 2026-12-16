# Simplicity

Trace a representative value from its source to its use. Count what the reader must remember across calls, including mutable fields, ordering assumptions and indirect defaults. A local expression can be clearer than a chain of single-use helpers.

For an extraction, identify what the caller can now forget. A function that owns file cleanup, implements a real callback contract or names a mathematical operation can be useful even with one line. Inline a pass-through when it hides no decision and carries no contract.

Prefer removing an unnecessary state or branch over maintaining a second path. Check external consumers, persisted data and recovery requirements before deleting anything. Keep unrelated cleanup out of a targeted fix.
