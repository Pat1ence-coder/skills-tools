# Deciding whether to delegate

Start with one agent. Parallel file reads, independent queries and existing batch operations often cover the work without another context or model call.

Consider delegation only if separate questions have independent evidence or an independent review can catch a material error. Compare that benefit with duplicated context, quota, coordination time, potential data exposure and conflicting writes. A large repository alone is insufficient.

- Check the user's authorization, available capabilities and budget. If additional budget is needed, propose the smallest useful split, cost drivers and a single-agent alternative. Proceed with independent local work while waiting.
- For approved delegation, give each participant a bounded question, allowed data, output ownership, verification criterion and stop condition. Use disjoint write targets. A reviewer normally needs no write access.
- Recheck decisive findings against the actual inputs and revision. Reconcile conflicting results by testing the disputed premise. Do not count votes as evidence.
- Stop when the decision is supported. No recursive fan-out, automatic retries with more models or duplicate full-task runs by default.

When delegation is unavailable or unaffordable, handle the same questions sequentially and distinguish any missing independent review.
