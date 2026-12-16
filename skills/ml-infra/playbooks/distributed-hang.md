# Distributed hang

First distinguish lack of useful progress from a slow step, a dead process or missing logging. Preserve the earliest error across available ranks before interpreting later timeout messages. Do not restart or attach intrusive instrumentation without authorization.

- Identify the last completed logical update and next expected operation for each affected rank. Include host, process group, operation sequence, participant set and relevant tensor metadata when available.
- Compare entries within the same group. A rank missing at a collective may be waiting for data, executing a different branch, handling an exception or already gone. Follow that rank back to the last shared event.
- If all expected ranks entered, check operation ordering, matching contracts, overlapping group dependencies and completion signals. Inspect transport and device errors before blaming the network.
- If traces are incomplete, identify the smallest safe probe on an isolated reproduction. An extra barrier can change ordering or create another wait.

Report the earliest confirmed divergence, the ranks still waiting, evidence for the leading cause and the next observation that distinguishes it from a competing cause. Extending a timeout alone does not establish a fix.
