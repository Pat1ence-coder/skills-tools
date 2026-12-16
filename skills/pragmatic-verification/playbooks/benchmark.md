# Benchmark a performance claim

Define the decision, workload, metric, units and comparison boundary. Specify whether the question concerns current deployments, equally tuned systems or one isolated mechanism. Match the baseline to that question.

## Validate a sample

- Read what starts and stops the clock. Confirm asynchronous work completes within the intended boundary. Count useful work, errors, retries, cache hits and skipped requests. Validate output correctness.
- Check that both sides receive comparable inputs, resource limits, build settings, warmup, concurrency and cache state. When comparing real deployments, report intentional differences.
- Sanity-check scale. If a component accounts for 10 ms of a serial 100 ms request, removing it alone cannot save 30 ms. Investigate other changed work or a measurement error.

## Interpret the comparison

Use repeated, interleaved runs when drift could affect a decision and the budget permits. Keep individual observations, the sample unit and spread. A rough single observation can answer a sizing question. It cannot establish repeatability.

Separate instrumented diagnosis from timing when instrumentation changes the workload. Support a bottleneck claim with a trace, resource counter or discriminating observation. A time difference alone may establish the observed change without identifying its cause.

Report the absolute values alongside any ratio. Distinguish elapsed time reduction from throughput gain. Explain whether any local saving reaches the end-to-end path.
