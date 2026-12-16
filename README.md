# skills-tools

Engineering and research skills for Codex, Cursor and Claude Code. Each folder under `skills/` can be used independently. The guides are Markdown with local references. No executable helpers, agent pools or platform-specific setup are required by the workflows.

## Choosing a skill

Choose the smallest scope that answers the question. Each `SKILL.md` tells you which supporting file to open. Skip the rest. The examples name a starting point, not a required sequence.

| Start with | Use it for | Example |
|---|---|---|
| [pragmatic-collaboration](skills/pragmatic-collaboration/SKILL.md) | Goals, decisions, investigation, authorization and handoff | Why was this design chosen? |
| [pragmatic-code-engineering](skills/pragmatic-code-engineering/SKILL.md) | Implementation, debugging, review and refactoring | Why do two workers overwrite one result? |
| [pragmatic-verification](skills/pragmatic-verification/SKILL.md) | Equivalence, performance claims, regressions and downstream impact | Does this check exercise the changed path? |
| [ml-infra](skills/ml-infra/SKILL.md) | Distributed execution, restarts, memory, throughput and input pipelines | Which rank stopped making progress first? |
| [ml-algorithm](skills/ml-algorithm/SKILL.md) | Objectives, gradients, reference calculations and numerical differences | Does the reduction weight each valid token equally? |
| [ml-experiment](skills/ml-experiment/SKILL.md) | Experimental design, baselines, reproducibility and interpretation | Can these two runs support a quality comparison? |
| [stc](skills/stc/SKILL.md) | Clear technical Chinese for chat, documentation, research, UI and instructions | 怎样向未参与实验的人解释一次续训偏差？ |

For a loss change after a restart, start with [checkpoint resumption](skills/ml-infra/playbooks/checkpoint-resumption.md). If the first mismatch is in how the loss is averaged, follow [implementation review](skills/ml-algorithm/playbooks/implementation-review.md). If only aggregate scores are available, [metric interpretation](skills/ml-experiment/playbooks/metric-interpretation.md) helps bound the claim.

## Persistent project instructions

Installing individual skills does not put this repository's [project instructions](AGENTS.md) in another project. For consistent behavior even when no skill is selected, include the following in the persistent instructions used by that project.

> Restate the goal and material constraints at the start of each new task. In each reply, list the engineering principles that shaped the decision and the choice each affected. Keep this framing outside deliverables and respect exact output formats.
>
> Default to one agent. Check authorization and resource limits before paid work, additional agents, GPU jobs or external writes. Reversibility does not grant permission.

Use existing authorization within its scope. The guides describe checks and decision criteria. Reading one does not launch a job, approve spending or authorize changes to a repository.

## Installation

Requires [Node.js 22.20 or later](https://github.com/vercel-labs/skills#install-a-skill) and npm.

Run this command from your project directory, then follow the prompts to select the skills and coding agents. Skills are installed to the current project by default.

```bash
npx skills add https://github.com/Pat1ence-coder/skills-tools
```

### Install for multiple agents

To make the selected skills available across projects in Cursor, Claude Code, and Codex, run:

```bash
npx skills add https://github.com/Pat1ence-coder/skills-tools \
  --agent cursor claude-code codex \
  --global
```

Omit `--global` to install for these agents in the current project. Choose the recommended symlink method to share one copy of a skill across agents.

For the project and global paths used by your CLI version, see the [supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and [installation options](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

## Updating skills

Use these commands to refresh skills installed through `skills add` from their recorded sources. Run project updates from the target project directory.

| What to update | Command |
|---|---|
| All globally installed skills | `npx skills update --global` |
| All skills in the current project | `npx skills update --project` |
| One globally installed skill | `npx skills update pragmatic-collaboration --global` |

Agents sharing a skill through symlinks use the updated content together. To add a newly published skill, rerun the installation command and select it.

For a skill linked directly to a local checkout, update that checkout instead; the link reads its current files.

See the [update options](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update) for details.

## Managing installed skills

| Action | Command |
|---|---|
| List skills in the current project | `npx skills list` |
| List globally installed skills | `npx skills list --global` |
| Remove a skill from the current project | `npx skills remove pragmatic-collaboration` |
| Remove a globally installed skill | `npx skills remove pragmatic-collaboration --global` |

Use `--agent cursor claude-code codex` to target those agents when removing a skill. See the [command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for more options.
