# Communication and overlap

Select one slow operation on the critical path. Identify the collective, group, payload dtype and size, device placement, launch point, readiness dependency and first consumer. Distinguish logical payload from traffic attributed by a specific profiler.

Compare arrival and completion across ranks. Check clock alignment before subtracting timestamps from different machines. A long interval on an early rank can include time waiting for a late producer. Follow the late rank's input or compute path before assigning the delay to transport.

Trace what can overlap and what blocks the next operation. Inspect dependencies between streams, message grouping, synchronization and ordering. A shorter collective may have no effect if its completion was already hidden.

Use a matched trace or bounded check to evaluate a change. Verify the effective reduction, precision and group membership still satisfy the training contract. Report the change in exposed wait and the resulting step time separately.
