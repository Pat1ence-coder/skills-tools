# Training performance

Define the user's metric and clock boundary. For useful tokens per second, count the agreed valid tokens across independent inputs once and divide by elapsed time for that same window. State padding, masking, accumulation, skipped updates, validation and checkpoint treatment.

1. Match model, data distribution, precision, parallel layout, effective batch, device budget and warmup where the question requires it. Explain any intentional difference.
2. Separate startup, compilation and steady state. Check completed device work at measurement boundaries. Avoid inserting synchronization into each step when measuring an overlapped pipeline.
3. Follow the slowest dependency through input wait, transfers, forward, backward, exposed communication and optimizer work. Overlapping spans cannot be summed as elapsed time.
4. Compare useful work, step time distribution and completed updates. For scaling, distinguish fixed global work from fixed work per device. Name the resource cost of any gain.

A faster kernel may be hidden beneath another dependency. Support an end-to-end speedup with end-to-end evidence. If only a local timing exists, bound the claim to that path.
