# Data pipeline

Trace sample identities from source through sampling, worker sharding, shuffle, filtering, packing, prefetch and consumption. Distinguish a record read by a worker from a contribution used in a completed update.

For correctness, derive expected multiplicities from the sampling policy. Replacement, padding, dropped tails and deliberate repeats change the expected counts. Compare identities and masks across workers and replicas. For packed sequences, follow positions and boundaries through label shifts.

For resume, compare the last consumed and first resumed identities. Check epoch, sampler seed, worker randomness and prefetched records. A read cursor ahead of the consumed cursor can skip data on restart.

For throughput, align queue starvation and batch delivery with accelerator wait. Inspect outlier shards, decoding, transformation and transfer separately. Confirm that a faster input path preserves the intended sample distribution and valid token counts.
