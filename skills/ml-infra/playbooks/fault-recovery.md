# Fault recovery

Establish who owns the run, which resources are shared and what can safely be inspected. Identify the last complete, readable checkpoint and the first failed operation. Preserve evidence before any authorized recovery.

Classify each effect as completed, absent or unknown. Check manifest, expected shards, metadata, storage visibility and consumers. A directory name or successful writer on one rank cannot prove the whole save completed.

Trace recovery from the latest valid boundary. Identify work to replay, work to skip and any side effects outside the checkpoint, including metric writes and sample acknowledgments. Use stable operation identities where retries might duplicate effects.

Before a restart, confirm authorization, budget, topology compatibility, ownership of output paths and protection of the prior good state. Prefer an isolated destination when possible. Verify the first resumed input, update and durable output. Report unresolved gaps or duplication separately from process health.
