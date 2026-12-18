# skills-tools

Engineering and research skills for Codex, Cursor and Claude Code. Each folder under `skills/` can be used independently. The Markdown guides include local references. Setup also ships a read-only installation check that uses only Node.js built-ins.

## Install from a GitHub link

Give an agent with access to the target device one request. No local checkout or separate setup prompt is needed.

> 请保留本机已有的个人设置，按 README 安装并初始化 https://github.com/Pat1ence-coder/skills-tools

**For the installing agent**

1. When asked to install or update this collection, open [setup-skills-tools](skills/setup-skills-tools/SKILL.md) from the requested repository revision. Read it directly even if the skill is not yet in the client's catalog. Respect narrower requests such as a project-only install, an explicit subset or a preview.
2. Follow the install steps there for the requested or detected clients. After copying, **continue in this same task** with the installed setup instructions and their [bundled preferences](skills/setup-skills-tools/references/global-instructions.md). No second invocation is required. Keep the repository's own [AGENTS.md](AGENTS.md) in the repository.
3. Run the [installation check](#verify-an-installation) for each selected client before and after initialization. Report file installation, persistent configuration and any evidence of loading or behavior. If Cursor User Rules cannot be edited here, provide the exact text and mark that step as manual.

The agent performs initialization using the client's available file or settings tools. The installer copies skill folders. Neither `npx skills add` nor `npx skills install` runs the Markdown setup instructions. A bare URL outside an installation request may only open the repository.

### Manual installation

With [Node.js 22.20 or later](https://github.com/vercel-labs/skills/blob/main/package.json) and npm, this command installs independent copies for all three clients. Omit any clients you do not use. Check the source and any local changes first. The `--yes` flag skips interactive confirmation and can replace existing copies.

```bash
npx skills add Pat1ence-coder/skills-tools \
  --agent codex cursor claude-code \
  --skill '*' --global --copy --yes
```

To install from a local checkout, run the same command from its root with `.` in place of `Pat1ence-coder/skills-tools`. To install only in one project, omit `--global`. For selected skills, replace `'*'` with their names. See the [agent directories](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and [installation options](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

### Initialize existing copies

After a manual installation, or if an agent stopped after copying files, ask an agent on that device to use the installed setup skill. You can name one client or request a read-only preview.

> 使用 setup-skills-tools 初始化本机已安装的 Codex、Claude Code 和 Cursor 的全局协作规则，保留已有个人设置。

Setup merges the shared block into the active [Codex user instructions](https://developers.openai.com/codex/guides/agents-md) and [Claude Code user instructions](https://code.claude.com/docs/en/memory). If the agent cannot access [Cursor User Rules](https://cursor.com/docs/context/rules), paste the block it returns into **Customize → Rules → User Rules**. Keep personal edits outside the block.

The block asks one agent to read the `pragmatic-collaboration`, `how`, `why` and `stc` entries in parallel at the start of a session. Clients without parallel reads can open them sequentially. The agent reuses those entries and follows only the guidance relevant to the question. Loading the defaults does not start subagents, scan code or search history. STC applies to all Chinese replies.

The [shared instructions](skills/setup-skills-tools/references/global-instructions.md) require separate confirmation of a Git commit and its authorship. An explicit commit request covers the action. The agent reuses an identity only when the user's approval covers this repository and commit. Otherwise, it checks up to five recent commits and asks about the author and any co-authors. Setup stores no Git identity and leaves Git configuration unchanged.

To check default behavior in a fresh chat, ask “训练日志里的 step 和优化器更新次数为什么可能不同？” Look for a restated goal, the principles behind the answer and a clear explanation. A response alone cannot establish which files the client read or whether it read them concurrently.

## Verify an installation

The [verifier](skills/setup-skills-tools/scripts/verify-install.mjs) travels with `setup-skills-tools`. Run it offline with Node.js 18.19 or later. It reads files without editing them, starting an agent or contacting a service. On a new device, use the installed copy, even if the original checkout is unavailable.

```bash
node ~/.agents/skills/setup-skills-tools/scripts/verify-install.mjs --agent codex
node ~/.claude/skills/setup-skills-tools/scripts/verify-install.mjs --agent claude-code
node ~/.agents/skills/setup-skills-tools/scripts/verify-install.mjs --agent cursor
```

Use the paths reported at install time for custom directories. Repeat `--agent` for multiple clients or omit it to check all three. Codex and Cursor share the CLI's global skill directory. The verifier checks the requested files even if the corresponding application is not running.

- The default check compares installed content with the local skills lock, then checks the managed instructions. It cannot tell whether a newer commit is available. It honors `CODEX_HOME`, a nonempty `AGENTS.override.md`, and `CLAUDE_CONFIG_DIR`.
- With a trusted checkout, run `node skills/setup-skills-tools/scripts/verify-install.mjs --source .` from its root to compare directly against that version, including uncommitted files. Use this mode if the installer did not write a compatible lock.
- Use `--files-only` before setup. For a project installation use `--project DIRECTORY`. For a subset repeat `--skill NAME`. Project and subset checks skip user instructions.
- For Cursor, compare a user-provided plain-text copy of User Rules with `--cursor-rules FILE`, or check them in the client. A text match alone cannot prove the live settings were loaded.

Exit code **0** means the requested file checks passed, **1** means a check failed, and **2** means only a manual Cursor check remains. A successful file check does not establish that the client has loaded or followed the instructions.

## Choosing a skill

Choose the smallest scope that answers the question. Each `SKILL.md` tells you which supporting file to open. Skip the rest. The examples name a starting point, not a required sequence.

### Conversation and task definition

| Start with | Use it for | Example |
|---|---|---|
| [setup-skills-tools](skills/setup-skills-tools/SKILL.md) | Install and initialize from a repository link, refresh or preview | Preview the shared rules for this device without writing anything. |
| [pragmatic-collaboration](skills/pragmatic-collaboration/SKILL.md) | Goals, decisions, investigation, authorization and handoff | Which option fits our constraints? |
| [how](skills/how/SKILL.md) | Runtime flow, module ownership, layering and onboarding | 我第一次看这个训练框架。更新计数器由哪个模块维护？从哪里读起？ |
| [why](skills/why/SKILL.md) | Historical design decisions, evidence and tradeoffs | 当初为什么按优化器更新次数保存断点？这个约束今天还成立吗？ |
| [teach](skills/teach/SKILL.md) | Guide a learner through a system or algorithm using a worked example | 我懂单卡训练。用一个小例子带我弄懂多个副本怎么算平均损失。 |
| [technical-writing](skills/technical-writing/SKILL.md) | Draft, revise or review technical documents in Chinese or English | 帮我审阅这份性能报告，检查哪些结论超出了计时范围。 |
| [bro](skills/bro/SKILL.md) | Restate one reply plainly | 用更简单的话解释上一条回复，保留原来的数字和限制。 |
| [catch-up](skills/catch-up/SKILL.md) | Changes in this chat and outstanding decisions | 从我上次发言到现在，有什么变化？还有什么需要我决定？ |
| [ketchup-video](skills/ketchup-video/SKILL.md) | An explicitly requested subtitled progress video | 用已有图表做一个简短的进度视频，待决定事项用文字列出。 |
| [recall](skills/recall/SKILL.md) | Recover a topic across authorized project records and check what still holds | Where did we leave off on the sampler fix? |
| [reflect](skills/reflect/SKILL.md) | Extract durable lessons from an interaction | What should we change in our guidance after this review? |
| [automate-me](skills/automate-me/SKILL.md) | Extract habits across authorized conversations and incrementally update a personal skill | 结合上次的复核摘要，只检查新增或有变化的对话。 |
| [reframe](skills/reframe/SKILL.md) | Clarify an ambiguous problem and find the right concepts | “通信慢”可能指哪些不同的问题？怎么区分？ |
| [sharpen](skills/sharpen/SKILL.md) | Turn a known goal into a prompt with a checkable result | 帮我把“比较两次训练吞吐量”改写成可复核的请求。 |
| [stc](skills/stc/SKILL.md) | Clear technical Chinese for chat, documentation, research, UI and instructions | 怎样向未参与实验的人解释一次续训偏差？ |

For a combined design question, trace the current mechanism with `how` and check the recorded motivation with `why`. Explain the two together and label any inferred rationale. Either skill also works on its own. For example, “为什么这次训练卡住了？” calls for evidence from the stalled run. “当初为什么采用这个超时阈值？” calls for the decision history.

Use [session resumption](skills/pragmatic-collaboration/playbooks/session-resumption.md) for an existing handoff. Use `recall` when evidence is scattered across runs or revisions. It can work from project artifacts alone and does not transfer chats between devices. For an update confined to this conversation, use `catch-up`. The optional video version needs an available renderer and a way to inspect the result. It falls back to text when either is missing.

### Writing and teaching

Use `technical-writing` for the document and `teach` for the learner's next question. For a tutorial, one agent can use both on demand. Neither changes the four session defaults. Each works on its own.

For example, “帮我把这份续训笔记改成操作指南” calls for prerequisites, steps and a way to recognize success. “带我理解续训后第一批数据从哪里来” calls for tracing one example through the saved position and the next read.

The [STC editing rules](skills/stc/rules/for-all.md) adapt pstack's `unslop` guidance, including rule 27 on generic claims. The [ML writing examples](skills/stc/examples/ml-writing.md) illustrate wording under stated assumptions. Use the project's own evidence for implementation details and measured results.

### Capture working preferences across chats

Ask `automate-me` to review a defined topic, project and period. It works on demand with the [history sources](skills/automate-me/references/history.md) available to the current client. If it cannot search prior sessions directly, it can use selected exports or excerpts. Installing the skill does not synchronize conversations or start a background process.

> 用 automate-me 查看当前项目近两周已授权的 Codex 对话和我提供的 Claude Code、Cursor 导出，提取我对训练性能报告的偏好。先给个人 skill 草稿和复核摘要，不写文件。

For a refresh, supply the current skill and the previous [review summary](skills/automate-me/references/incremental.md#review-summary), or point to their authorized locations. Progress is tracked separately for each source. Keep private progress outside the skill and Git worktrees. A preview changes neither the skill nor saved progress.

> 用 automate-me 结合这份复核摘要和已有的个人 skill，继续检查同一项目的训练性能报告偏好，更新到今天。补查上次缺失的对话，保留手工修改，只应用已确认的偏好，把冲突和待确认项列给我。

### Engineering and research

| Start with | Use it for | Example |
|---|---|---|
| [pragmatic-code-engineering](skills/pragmatic-code-engineering/SKILL.md) | Implementation, debugging, review and refactoring | Why do two workers overwrite one result? |
| [pragmatic-verification](skills/pragmatic-verification/SKILL.md) | Equivalence, performance claims, regressions and downstream impact | Does this check exercise the changed path? |
| [maintain-verification-skill](skills/maintain-verification-skill/SKILL.md) | Check an existing verification guide against actual behavior | Does the restart checklist still exercise the supported loader? |
| [correct](skills/correct/SKILL.md) | Prevent a recurring engineering defect at its source | How can we stop two exporters from making the same weighting error? |
| [figure-it-out](skills/figure-it-out/SKILL.md) | Organize an unfamiliar task that spans several workflows | How should we migrate the input pipeline while preserving training semantics? |
| [principle-redesign-from-first-principles](skills/principle-redesign-from-first-principles/SKILL.md) | Choose the right structure when an assumption changes | Should all loss reducers still assume equal batch sizes? |
| [principle-outcome-oriented-execution](skills/principle-outcome-oriented-execution/SKILL.md) | Plan or verify a phased transition to a known target | When can we safely retire the old checkpoint reader? |
| [ml-infra](skills/ml-infra/SKILL.md) | Distributed execution, restarts, memory, throughput and input pipelines | Which rank stopped making progress first? |
| [ml-algorithm](skills/ml-algorithm/SKILL.md) | Objectives, gradients, reference calculations and numerical differences | Does the reduction weight each valid token equally? |
| [ml-experiment](skills/ml-experiment/SKILL.md) | Experimental design, baselines, reproducibility and interpretation | Can these two runs support a quality comparison? |

For a loss change after a restart, start with [checkpoint resumption](skills/ml-infra/playbooks/checkpoint-resumption.md). If the first mismatch is in how the loss is averaged, follow [implementation review](skills/ml-algorithm/playbooks/implementation-review.md). If only aggregate scores are available, [metric interpretation](skills/ml-experiment/playbooks/metric-interpretation.md) helps bound the claim.

Several workflows draw on [pstack](https://github.com/cursor/plugins/tree/main/pstack). Its `ketchup` workflow is called `catch-up` here. These skills work independently of the upstream plugin.

## Updating skills

Ask the agent to [update from the same link](#install-from-a-github-link) to refresh both files and preferences. For a manual update, repeat the [install command](#manual-installation) with `--copy` and refresh the installed preferences.

> 使用 setup-skills-tools 更新全局协作规则。只同步 skills-tools 管理的区块，内容相同时跳过。

Setup checks for a single pair of `<!-- skills-tools:begin -->` and `<!-- skills-tools:end -->` markers. It leaves unrelated text alone and reports conflicts. If you remove the skill later, the copied preferences remain until you remove that block separately.

## Managing installed skills

| Action | Command |
|---|---|
| List skills in the current project | `npx skills list` |
| List globally installed skills | `npx skills list --global` |
| Remove a skill from the current project | `npx skills remove pragmatic-collaboration` |
| Remove a globally installed skill | `npx skills remove pragmatic-collaboration --global` |

Use `--agent cursor claude-code codex` to target those agents when removing a skill. See the [command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for more options.
