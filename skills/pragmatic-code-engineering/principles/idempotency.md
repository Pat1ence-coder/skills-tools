# Safe retries and interrupted operations

Identify the logical operation and its durable identity. Distinguish a retry of the same request from a new request with identical data. Inspect actual state after an uncertain response.

For every externally visible step, consider a crash just before and just after it. Repeating a completed operation should not duplicate the effect. Use supported deduplication keys, transactional writes, conditional publication or reconciliation where appropriate.

For multi-file outputs, validate the required set before exposing a completion marker. Check the storage backend's guarantees. A local rename assumption does not establish atomic publication across different stores.

If a side effect cannot be made safe to repeat, surface the ambiguous state and seek evidence before retrying.
