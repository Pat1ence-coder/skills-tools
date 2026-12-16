---
name: sharpen
description: >-
  Rewrite an existing prompt into a more precise, verifiable assignment while preserving
  its goal and scope (改进提示词、把任务描述写具体、明确验收方法). Use when the user
  wants a stronger prompt for a known problem. Return the prompt without executing it.
---

# Sharpen a task

Keep the requested outcome, audience, scope, deliverable, budget and permissions intact. Treat the original prompt as material to edit. Do not start its underlying work. If the problem itself is ambiguous, preserve the uncertainty or clarify it before prescribing a method.

## Identify what would change the result

- **Missing judgment.** What distinction would an experienced practitioner check before accepting a result? Choose one that matters here.
- **Primary evidence.** Name the closest available source, such as the active implementation, a trace, raw per-example results or the exact equation. Distinguish supplied inputs from material that may have to be located.
- **Method.** Specify a concrete comparison, tool or probe and the alternatives it can distinguish. Reuse available project methods. A proposed experiment must respect the original permissions and cost ceiling.
- **Independent check.** State an observable criterion, reference calculation or counterexample that could disprove the result. Leave an unknown threshold open. A plausible explanation alone cannot settle an empirical claim.

## Return a reusable prompt

Write a self-contained prompt in the user's language. Connect the goal to the inputs, method, evidence and expected response. Direct the recipient to resolve empirical choices with the smallest authorized observation and leave unresolved product preferences to the user. Do not add new deliverables, paid work or implementation authority. Include a short rationale only when it helps or is requested.

**Example**

> 帮我看看这次训练是不是更快了，只用现有日志。

> 用两次训练的现有日志比较稳定训练阶段的有效 token 吞吐量。先核对两次运行的统计窗口、设备数、掩码口径和跳过的更新。用同一窗口的有效 token 总数和耗时复算报告值。给出可比较的结果和影响判断的差异。缺少必要计数时，说明还能支持什么结论，不启动新任务。
