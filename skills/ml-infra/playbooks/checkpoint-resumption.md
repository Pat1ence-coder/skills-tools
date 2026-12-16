# Checkpoint resumption

Separate three questions. Was the intended state restored? Did training resume at the right place? Do later updates satisfy the requested reproducibility criterion?

## Align the boundary

Identify the save point relative to the optimizer, scheduler and data cursor. Distinguish a completed update from an accumulation window in progress. Verify artifact completeness and shard ownership. Map logical tensor identities before comparing different layouts.

## Compare in order

1. **Before new work.** Compare model parameters and buffers, master weights where present, optimizer slots and counters, scheduler, precision scaler, random states and sampler position that the contract promises to restore. For mid-window saves check pending gradients or a documented replay policy.
2. **Next input.** Compare sample IDs, order, augmentation, masks, valid counts and per-rank assignment. Check prefetched versus consumed data.
3. **First update.** Locate the earliest observed difference among forward values, loss numerator and denominator, gradients before and after reduction, clipping, update decisions and resulting weights. Equal scalar loss can hide different gradients.
4. **Later trajectory.** Compare under matched conditions. Use available uninterrupted repetitions to estimate normal variation. Two resumed runs alone cannot separate resume effects from ordinary variability.

Report the scope of each conclusion separately. If restore state agrees but subsequent values diverge, identify the first mismatching observation and which earlier comparisons are missing. Never overwrite the checkpoint used as evidence.
