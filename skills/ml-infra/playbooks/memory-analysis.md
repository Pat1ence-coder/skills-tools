# Memory pressure

Identify the failing device, rank, phase and attempted allocation. Compare the same phase across steps at comparable sequence lengths and batch shapes. Distinguish live tensor memory, allocator reservations and device-wide usage, including unrelated processes.

- A repeatable peak at one phase suggests a live-set problem. Map parameters, optimizer slots, gradients, saved activations, temporary materialization and communication buffers onto a timeline. Account for dtype, sharding and lifetime overlap.
- Increasing live bytes at equivalent boundaries suggests retention. Trace owners such as stored outputs, autograd graphs, callbacks, caches and unfinished asynchronous work.
- Stable live bytes with increasing reservations call for allocator evidence and a shape history. A reserved-minus-live gap alone does not identify fragmentation.
- A single slow or overloaded rank can see different sequence lengths, routing or temporary buffers. Compare actual local work.

Use existing snapshots or a bounded observation when permitted. Explain peak and steady-state separately. Check whether a mitigation moved the peak elsewhere, changed throughput or changed training semantics. Do not clear shared caches or kill workers as a diagnostic shortcut.
