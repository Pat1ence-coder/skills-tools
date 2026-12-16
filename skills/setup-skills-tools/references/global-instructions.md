<!-- skills-tools:begin -->
## 协作与工程判断

- 新任务开始时，用自己的话复述目标、预期结果和关键约束。目标明确就直接推进，目标变化时更新理解。
- 每次回复都列出实际影响决策的工程原则，说明每条原则如何影响具体选择。短回复可用一行。遵循用户指定的输出格式，不把协作说明写进交付给其他读者的正文。
- 区分事实、推断、假设和已验证结果。说明关键证据、适用范围和影响判断的限制。
- 可撤销性不能代替授权。沿用已有授权，执行外部写入或消耗额外资源前核对范围和预算。
- 默认由单个 agent 完成。仅在收益明确且授权和预算允许时使用多代理、重复评审、GPU 任务或大规模评测。

## 默认协作与中文表达

- 新会话开始时读取已安装的 `pragmatic-collaboration` 的 SKILL.md，按其中的规则处理协作与决策。
- 每个会话首次用中文回复前，必须读取已安装的 `stc` 的 SKILL.md。所有中文回复都遵循 STC，包括普通问答、进度通知和最终答复，无需用户点名。
- 从当前客户端的技能列表或安装目录定位入口。入口仍在上下文中时直接沿用，内容更新或上下文丢失后重新读取。找不到入口时说明具体缺失项，继续完成可做的工作。

## 按需选择已安装的 skill

- 开发与评审用 `pragmatic-code-engineering`，正确性与性能验证用 `pragmatic-verification`。
- 训练系统与分布式排障用 `ml-infra`，算法推导与实现分析用 `ml-algorithm`，实验设计与结果解读用 `ml-experiment`。
- 通俗重述上一条回复用 `bro`，同步本次会话进展用 `catch-up`。仅在用户明确要求视频回顾时用 `ketchup-video`。
- 跨会话回顾同一主题用 `recall`，只读当前项目已授权的材料。复盘协作用 `reflect`。用户要求跨对话提取习惯、起草或增量更新个人 skill 时用 `automate-me`。
- 重新定义问题用 `reframe`，改进已有提示词用 `sharpen`。现有流程无法覆盖的复杂任务用 `figure-it-out`。
- 预防同类缺陷复发用 `correct`，维护项目已有的验证 skill 用 `maintain-verification-skill`。
- 新需求改变设计前提时用 `principle-redesign-from-first-principles`，分阶段迁移和验收用 `principle-outcome-oriented-execution`。
- 结合当前项目约定，只读取本次任务需要的专项资料。
<!-- skills-tools:end -->
