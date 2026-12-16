# Reproducibility

Identify the claim to reproduce. Distinguish the same computation on a fixed input, restoration of an intermediate state and reproduction of an aggregate result across runs.

Recover the minimal conditions from available artifacts. Record the relevant code revision and local changes, resolved configuration, model and data identity, seeds and random-state policy, precision, topology, evaluator and aggregation. Capture effective values when overrides make a config file misleading. Exclude credentials and private data.

Start by recomputing a reported summary from existing raw outputs when available. Reconcile missing trials and match checkpoint selection before considering another training run. If results differ, isolate the earliest stage at which inputs or observations cease to match.

State which parts were recovered, independently checked or left unspecified. Do not label a procedure as reproduced merely because the commands and configuration exist.
