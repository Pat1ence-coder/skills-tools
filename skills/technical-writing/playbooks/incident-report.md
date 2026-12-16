# Report a failure

Start with the user-visible effect, affected population or jobs, duration if known, and recovery status. Mark unknown scope explicitly. Keep sensitive identifiers and private logs out of the shared account.

## Reconstruct the sequence

Use a consistent clock or align events by a shared logical identifier. When rank clocks are unsynchronized, preserve partial order. Identify the last known good state, earliest observed divergence, detection, mitigation and verified recovery as the evidence permits. Attach a source to each disputed transition.

Distinguish the first reporter from the origin of the fault. State what evidence supports or contradicts each consequential explanation. If a restart restored service, report that outcome separately from the cause. Do not infer data integrity from process liveness.

## Record the remaining work

Explain what recovery checks covered and which effects remain unknown. Relate each prevention measure to a confirmed failure mode or detection gap. Give an observable success condition. Only assign owners, dates or commitments supported by the record. Keep planned measures distinct from deployed changes.
