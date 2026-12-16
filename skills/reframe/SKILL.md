---
name: reframe
description: >-
  Identify what an ambiguous problem is called, distinguish competing formulations
  and transfer relevant methods from adjacent fields (重新定义问题、找专业术语、跨领域类比).
  Use when the user is unsure what to ask for or build, before refining an already clear task.
---

# Reframe a problem

Use the user's own examples, constraints and relevant artifacts. Separate the observed behavior from the proposed solution. Preserve the goal even if the user's current explanation turns out to be uncertain.

## Distinguish candidate problems

When the same observation fits several mechanisms, give the two or three most plausible interpretations. For each, state a distinguishing observation and how it would change the next step. Rank them using existing evidence. If the evidence cannot separate them, retain that uncertainty in the rewritten question.

## Give the reader useful vocabulary

Name the established concepts that most change the investigation or design. For each, explain its meaning, point to the user's concrete observation and say what the term lets them ask for. Rank by decision value. A short list is enough for a narrow question.

Ground specialized usage in the available code or a primary reference. When citing a paper, project or documented system, inspect the source and confirm that it uses the term in the intended sense. Omit unverified links. If references are unavailable, disclose the limit and keep tentative mappings conditional.

Look for an analogous problem in another field when it provides a useful method. Explain the shared structure, the transferable test and where the analogy stops. Flag missing constraints only when they change feasibility or interpretation.

## Rewrite the question

Give the user a reusable problem statement that preserves their constraints and names the observation that would decide between alternatives. Do not perform the proposed implementation or start experiments as part of reframing.

**Example.** “MoE communication is slow” could describe skew in token routing, a late producer on one rank or a slow transfer after all ranks are ready. A queueing analogy helps separate waiting time from service time. Collective synchronization makes a single independent queue an incomplete model.

> 在相同输入和并行布局下，哪个阶段限制了这次训练的吞吐量？按 rank 对照 token 分布、进入集合通信的时刻和完成时刻。先确认时间戳可比，再区分负载不均、等待其他 rank 和通信执行耗时。
