---
name: pragmatic-verification
description: >-
  Choose evidence for correctness, parity, performance claims, regressions and downstream
  impact (验证、基准测试、等价性、回归、影响范围). Use when a decision depends on
  what a check proves. For a routine edit use the project's existing check directly.
---

# Pragmatic verification

Name the claim and decision before choosing the check. "The exporter writes the expected rows" needs a readback of the output. "A config parses" can be settled by parsing. Match evidence to the scope of the claim.

| Question | Guide |
|---|---|
| Is one path faster under comparable conditions? | [Benchmark](playbooks/benchmark.md) |
| Do two implementations preserve a contract? | [Equivalence](playbooks/equivalence.md) |
| Did this change cause a failure? | [Regression](playbooks/regression.md) |
| Which dependency could break beyond the diff? | [Impact analysis](playbooks/impact-analysis.md) |

## Choose the smallest adequate check

1. Specify the relevant input, environment, observable outcome and an independent basis for the expected result. Use the actual contract or an agreed tolerance. A missing criterion limits the verdict.
2. Inspect existing tests and artifacts. Prefer a check that would fail on the suspected defect. Include a known working case if a vacuous pass is possible.
3. Check what actually executed, including skipped work, retries, errors and state read back by the consumer. Preserve required project checks. Expand along affected boundaries only when doing so can change the conclusion.
4. Respect authorization and budget. Start from existing evidence before proposing remote jobs, paid evaluation or broad reruns. Use isolated resources and clean up only what you own.

## Verdict

State the tested scope, observation and consequence. Distinguish a failed criterion from an inconclusive result or a check that never ran. A blocked environment is a limit on the conclusion. Identify the cheapest missing evidence. Reuse results while inputs, code and relevant conditions remain unchanged.
