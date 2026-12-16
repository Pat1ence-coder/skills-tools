---
name: ml-algorithm
description: >-
  Relate an ML objective or paper to code (论文复现、数学推导、算法实现、梯度校验、
  数值一致性、优化器). Use for estimator semantics, masks, normalization, gradients,
  numerical discrepancies or small reference calculations.
---

# ML algorithm analysis

State the target quantity, variables being optimized, data or sampling distribution and assumptions. Distinguish the intended mathematical objective, the estimator used on a finite batch and the actual implementation. A change can preserve one while changing another.

| Need | Guide |
|---|---|
| Map a paper to the active implementation | [Paper to code](playbooks/paper-to-code.md) |
| Derive or check a formula | [Mathematical derivation](playbooks/mathematical-derivation.md) |
| Inspect masks, axes, reductions or estimator choices | [Implementation review](playbooks/implementation-review.md) |
| Check differentiation and gradient scale | [Gradient verification](playbooks/gradient-verification.md) |
| Interpret mismatches across implementations or precisions | [Numerical consistency](playbooks/numerical-consistency.md) |
| Explain update dynamics or unexpected convergence | [Optimization analysis](playbooks/optimization-analysis.md) |
| Construct an independent small example | [Reference implementation](playbooks/reference-implementation.md) |

Read only the guide needed for the current question. Start with a derivation, hand-checkable example or available artifacts. A request for analysis does not authorize a training run, code changes or external evaluation.

Connect each discrepancy to its consequence for the objective, gradient, update or interpretation. Separate a verified defect from an intentional variant and an unresolved specification choice. State what evidence would distinguish them.
