---
name: setup-skills-tools
description: >-
  Install or update skills-tools from a GitHub link and initialize Codex, Cursor
  and Claude Code in one task (安装技能库、初始化新设备、迁移或更新全局规则).
  Verify installed files and managed instructions offline (校验安装), preview or refresh existing copies. Questions about setup and
  repository maintenance alone do not authorize installation or configuration.
---

# Set up skills-tools

An agent can start this workflow by reading this file directly from the requested repository. It requires no prior installation of this skill. Resolve relative links from the copy being read. Keep the repository's own `AGENTS.md` and its maintenance policies out of user settings.

## 1. Choose the scope

- **Install or update this collection.** For a user-wide installation request, copy the skills and apply their shared preferences in the same task. State this scope up front. When the conversation already establishes installation intent, use the supplied GitHub link as the source. Carry existing authorization forward. Resolve any actual uncertainty about the target device, client or permission before the affected write.
- **Initialize or refresh existing instructions.** Start at step 3 with the installed copy. Do not reinstall matching files or fetch an unrelated release. If required files are missing, identify them and repair only within the requested scope.
- **Files only, selected skills or a project install.** Respect the requested subset and location. Leave global instructions alone unless explicitly requested. Never promote a project install to a user-wide one.
- **Preview, check or explain.** Keep the operation read-only. A link with no established installation intent is not permission to change settings.

Identify clients on the target device from the active host, available applications or commands and existing user configuration. Honor named clients. Otherwise select only detected Codex, Cursor and Claude Code clients. Do not infer that an app is installed from a shared skill directory. Do not install clients or inspect secrets or unrelated accounts. When running remotely, distinguish the current host from the user's intended machine.

## 2. Install the collection

1. Use the requested repository, branch or revision. Inspect its `skills/*/SKILL.md` entries and their supporting files, or use the installer's `--list` option. Compare names and sources with existing installs. Preserve unrelated skills and local edits. Resolve collisions with another source before overwriting it.
2. Install independent copies. With Node.js 22.20 or later and npm, use the command below for the default repository and all three clients. Adjust the source, agent list, skill selection and scope to the request. For a verified local checkout use `.` from its root. Avoid duplicate installs when the requested version is already present. In an agent terminal, use `--yes` only after confirming scope, checking for conflicts and resolving any required permissions. This skips the installer's interactive prompt.

   ```bash
   npx skills add Pat1ence-coder/skills-tools \
     --agent codex cursor claude-code \
     --skill '*' --global --copy --yes
   ```

   If this installer is unavailable, use an existing supported installation method that can copy the complete skill directories into the client's documented skill location. Preserve supporting files and relative paths. Do not install an additional runtime, hook or symlink. If the device cannot be reached or the install cannot be completed, report the specific gap.
3. Compare the source inventory with the installed list for the same scope (for example, `npx skills list --global`). Run the [offline check](#offline-check) with `--files-only` before writing instructions. An installer can exit successfully at an unanswered prompt. Resolve any missing files, unexpected links or mismatched versions before configuring that client. Continue with independent targets.
4. For each successful full install, **continue immediately**. Locate the installed `setup-skills-tools/SKILL.md` using the installation result or client skill directories. Read the new copy even if the catalog has not refreshed. Continue at **Locate the active user instructions** without repeating installation or waiting for another user prompt. Never substitute a different revision of the template.

## 3. Locate the active user instructions

Read [the shared block](references/global-instructions.md) relative to the installed setup skill. Resolve the current user's actual configuration directories. Check that all four default skills, `pragmatic-collaboration`, `how`, `why` and `stc`, have readable `SKILL.md` files in the client's skill locations. Resolve missing entries before applying shared preferences for that client. Keep the detailed rules in their respective skills. Copy only the shared block, including the two marker lines, without imports or checkout-specific paths.

| Client | User target |
|---|---|
| Codex | Use `CODEX_HOME` when set, otherwise `~/.codex`. Use the active nonempty `AGENTS.override.md` if present, otherwise `AGENTS.md`. Never create an override just for setup. |
| Claude Code | Use `CLAUDE.md` in `CLAUDE_CONFIG_DIR` when set, otherwise `~/.claude/CLAUDE.md`. Leave project and organization instructions intact. |
| Cursor | Use **Customize → Rules → User Rules** when a supported settings interface is available. Keep the block in one user rule named `skills-tools` where naming is supported. See the manual path below. |

Do not silently switch to a project file if a user target is unavailable. If a target is a symlink, a shared file outside the intended scope or has an ambiguous owner, leave it untouched and explain the conflict. Do not edit private application databases or guess a settings path.

## 4. Merge one block per target

Use the agent's existing file or settings tools directly during this request. The package installer does not invoke them. Read the source and any existing target before writing. Preserve existing content outside the block. Match these two standalone delimiter lines in order.

```text
<!-- skills-tools:begin -->
<!-- skills-tools:end -->
```

Check the source has exactly one complete, nonempty block and no other content. If it fails, stop before writing any target. For each target:

| Observed state | Action |
|---|---|
| Missing | Create the user configuration directory if necessary. Copy the bundled block directly into a new file without overwriting a file created in the meantime. |
| Empty | Recheck that it is empty and fill it with the block, preserving its permissions. |
| Existing text with no markers | Append the block, separating it with a blank line. Preserve existing text. |
| One valid pair and matching content | Skip the write. |
| One valid pair with older managed content | Replace just the block, including its delimiters. Preserve all text before and after it. |
| Partial, duplicate, nested, reversed or ambiguous markers | Do not edit this target. Identify the issue and request the specific decision needed to repair it. |

Preserve the target's line endings and any byte order mark. Compare the block using the target's line endings. Keep user preferences outside the block. If existing personal rules conflict, the same rules already exist without markers, or a block contains apparent personal additions, describe the overlap and resolve it before changing that target. Continue with independent targets.

Recheck that the target has not changed since inspection. If it has, reread and recompute. Use a narrow edit. Preserve permissions and all unrelated settings. No write is needed for an unchanged result.

## 5. Verify and hand off

Run the [offline check](#offline-check) again for the configured clients, this time without `--files-only`. For a check-only request, run this check directly without installing or editing anything. Confirm that personal content outside the block stayed unchanged and no further edit is needed. Do not reproduce unrelated personal configuration.

Report the following separately for each client. For partial installs, name the missing items. Mark unobserved stages as unverified and intentionally excluded stages as out of scope.

| Stage | Evidence |
|---|---|
| Installed | The selected skill files and supporting resources are present in a location the client uses. Give the verified count and revision when known. |
| Configured | The active user instructions contain the correct block, including all four default skill references. Note whether it was updated or already current. |
| Loaded | Direct session evidence shows the updated user instructions were loaded. A file on disk or a skill name in a menu alone cannot establish this. |
| Behavior verified | A fresh session answers an ordinary Chinese question clearly, including its goal and relevant principles. Report which default skill reads were actually observable. Check parallel reading only if the client exposes that evidence. |

**Manual Cursor setup.** If the settings interface cannot be read or edited, present the complete block once as copyable plain text. Tell the user to add it under **User Rules** or replace the existing block there. Preserve other rules. Mark this step as manual and unverified. Do not claim installation of a skill activated User Rules.

When an authorized fresh session is available, use a neutral read-only question such as “训练日志里的 step 和优化器更新次数为什么可能不同？” For a combined architecture and rationale check in a real project, ask “这个模块由谁负责更新状态？当初为什么把它放在这一层？” Do not name the skills or prescribe a response format. Do not launch extra paid sessions without authorization. If no such session is available, give the probe and leave the runtime result unverified. Never report configuration complete solely because the installer succeeded.

## Offline check

Run the [read-only verifier](scripts/verify-install.mjs) from the installed setup directory with Node.js 18.19 or later. Adapt the client selection to the task. For example, to check Codex:

```bash
node scripts/verify-install.mjs --agent codex --files-only
node scripts/verify-install.mjs --agent codex
```

- Repeat `--agent` for `codex`, `cursor` or `claude-code`. Omit it only when checking all three. For project or subset installs, use `--project DIRECTORY` or repeat `--skill NAME` to check only the requested files.
- The normal baseline is the skills CLI's local lock. Compare its reported revision with the requested revision when known. A lock match alone cannot establish freshness. With a verified checkout, pass `--source CHECKOUT` to compare against its skill directories and template instead. If the installed verifier is missing, run the checkout copy and report the missing file.
- Exit **0** covers only the requested checks. Exit **1** indicates a failure. Exit **2** means Cursor User Rules still need checking. Use `--cursor-rules FILE` only with a user-provided text copy. Never substitute the template for evidence from Cursor.
- If the verifier cannot run, compare the actual installation with the requested source and inspect the managed block manually. State the limitation and mark any unsupported claim unverified. Do not install extra software just for this check.
