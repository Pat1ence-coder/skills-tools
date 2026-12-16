# Architecture

Start with the data and allowed transitions. If callers keep pairing a flag with an optional value, list valid combinations. A tagged state may eliminate invalid combinations and repeated checks. Keep a local conditional when it is already clear.

Choose the representation around actual access patterns. Keep one source for derived properties. For an ML batch, document the axes and which positions contribute to the objective. A dimension of the right length can still mean the wrong axis.

At each boundary identify the producer, consumer, validation point and failure contract. Validate external input once per trust boundary. A different trust boundary or changed value may need a new check. Introduce an adapter only when it isolates a real difference between contracts.
