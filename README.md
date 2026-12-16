# skills-tools

Engineering and research skills for Codex, Cursor and Claude Code. Each folder under `skills/` can be used independently. The guides are Markdown with local references and require no bundled executables.

## Set up a new device

### 1. Install the skills

With [Node.js 22.20 or later](https://github.com/vercel-labs/skills/blob/main/package.json) and npm, run the following command to install all skills for your user account. The `--copy` flag keeps the installation independent of a working checkout and avoids symlinks.

```bash
npx skills add Pat1ence-coder/skills-tools \
  --agent codex cursor claude-code \
  --skill '*' --global --copy
```

To install from a local checkout, run the same command from its root with `.` in place of `Pat1ence-coder/skills-tools`. To install only in one project, omit `--global`. For selected skills, replace `'*'` with their names. See the [agent directories](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and [installation options](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

### 2. Apply shared preferences

Installation alone does not change user instructions. For consistent defaults across projects, ask one agent on the device to run [setup-skills-tools](skills/setup-skills-tools/SKILL.md). You can name just one client or request a read-only preview.

> 使用 setup-skills-tools 初始化本机已安装的 Codex、Claude Code 和 Cursor 的全局协作规则，保留已有个人设置。

Setup copies the [shared instruction block](skills/setup-skills-tools/references/global-instructions.md) into the active [Codex user instructions](https://developers.openai.com/codex/guides/agents-md) and [Claude Code user instructions](https://code.claude.com/docs/en/memory). If the agent cannot access [Cursor User Rules](https://cursor.com/docs/context/rules), paste the block it returns into **Customize → Rules → User Rules**. Keep personal edits outside the block. This repository's [AGENTS.md](AGENTS.md) stays local to the project.

Open a fresh session to check the result. For example, ask the agent to explain how it would investigate a training hang without running a job. Check that it restates the goal and names the principles behind its choices.

## Choosing a skill

Choose the smallest scope that answers the question. Each `SKILL.md` tells you which supporting file to open. Skip the rest. The examples name a starting point, not a required sequence.

| Start with | Use it for | Example |
|---|---|---|
| [setup-skills-tools](skills/setup-skills-tools/SKILL.md) | Initialize, preview or refresh user instructions | Preview the shared rules for this device without writing anything. |
| [pragmatic-collaboration](skills/pragmatic-collaboration/SKILL.md) | Goals, decisions, investigation, authorization and handoff | Why was this design chosen? |
| [pragmatic-code-engineering](skills/pragmatic-code-engineering/SKILL.md) | Implementation, debugging, review and refactoring | Why do two workers overwrite one result? |
| [pragmatic-verification](skills/pragmatic-verification/SKILL.md) | Equivalence, performance claims, regressions and downstream impact | Does this check exercise the changed path? |
| [ml-infra](skills/ml-infra/SKILL.md) | Distributed execution, restarts, memory, throughput and input pipelines | Which rank stopped making progress first? |
| [ml-algorithm](skills/ml-algorithm/SKILL.md) | Objectives, gradients, reference calculations and numerical differences | Does the reduction weight each valid token equally? |
| [ml-experiment](skills/ml-experiment/SKILL.md) | Experimental design, baselines, reproducibility and interpretation | Can these two runs support a quality comparison? |
| [stc](skills/stc/SKILL.md) | Clear technical Chinese for chat, documentation, research, UI and instructions | 怎样向未参与实验的人解释一次续训偏差？ |

For a loss change after a restart, start with [checkpoint resumption](skills/ml-infra/playbooks/checkpoint-resumption.md). If the first mismatch is in how the loss is averaged, follow [implementation review](skills/ml-algorithm/playbooks/implementation-review.md). If only aggregate scores are available, [metric interpretation](skills/ml-experiment/playbooks/metric-interpretation.md) helps bound the claim.

## Updating skills

Repeat the [install command](#1-install-the-skills) with `--copy` to refresh the files and include new skills. If you use shared preferences, ask the agent to refresh them too.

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
