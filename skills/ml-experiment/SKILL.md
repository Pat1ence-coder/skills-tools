---
name: ml-experiment
description: >-
  Plan or interpret ML experiments (实验设计、基线选择、复现、指标解读、因果判断、实验报告).
  Use for research questions, comparable baselines, uncertainty and decisions from existing
  evidence. A request for analysis or a plan does not authorize new runs.
---

# ML experiments

Start with the decision. What would change if the result went the other way? Identify the metric, population, comparison, success criterion and evidence already available. Keep targets, predictions and measurements distinct.

| Question | Read if needed |
|---|---|
| What observation would settle the decision within budget? | [Experiment design](playbooks/experiment-design.md) |
| Is this a fair comparison? | [Baseline selection](playbooks/baseline-selection.md) |
| Can someone reproduce the reported result? | [Reproducibility](playbooks/reproducibility.md) |
| How large and meaningful is the difference? | [Metric interpretation](playbooks/metric-interpretation.md) |
| Does the evidence support this explanation? | [Causal reasoning](playbooks/causal-reasoning.md) |
| What should the report retain for a reader? | [Experiment report](playbooks/experiment-report.md) |

Use existing results first. Do not add ablation studies. Use one agent by default. Model panels and broad sweeps require authorization and a budget. Check authorization and cost before new computation. Respect the approved scope, budget and stop condition. An inconclusive answer with a specific reason can be the correct outcome.

State the main observation, the decision it supports, the evidence for any proposed mechanism and the remaining uncertainty. If the user asks only for raw values or a set format, preserve that scope.
