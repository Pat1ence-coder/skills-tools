---
name: setup-skills-tools
description: >-
  Initialize, preview, check or refresh the user's shared skills-tools instructions
  for Codex, Claude Code and Cursor (初始化、检查或更新全局协作规则).
  Use on explicit setup requests, including after installation on a new device.
  Ordinary project work and questions about setup do not authorize changes.
---

# Set up skills-tools

Use the [bundled instructions](references/global-instructions.md) from this copy of the skill. The complete file is one managed block. Copy its text, including the two marker lines. Do not create symlinks, imports or references to the checkout. The source repository's own `AGENTS.md` governs that repository only.

## 1. Identify the request

- **Check or preview** is read-only. Describe what would change per client. For a question about setup, explain the procedure without applying it.
- **Initialize or refresh** applies the same merge below. Honor named clients. For general setup, target the installed clients you can identify on this device. Skip absent clients. Do not install applications, fetch skills or change a project's files.
- Check for installed clients using the current host, available commands and existing user configuration. Resolve the current user's actual configuration directories. Do not inspect credentials, unrelated conversations or other accounts.

## 2. Locate the active user instructions

| Client | User target |
|---|---|
| Codex | Use `CODEX_HOME` when set, otherwise `~/.codex`. Use the active nonempty `AGENTS.override.md` if present, otherwise `AGENTS.md`. Never create an override just for setup. |
| Claude Code | Use `CLAUDE.md` in `CLAUDE_CONFIG_DIR` when set, otherwise `~/.claude/CLAUDE.md`. Leave project and organization instructions intact. |
| Cursor | Use **Customize → Rules → User Rules** when a supported settings interface is available. Keep the block in one user rule named `skills-tools` where naming is supported. See the manual path below. |

Do not silently switch to a project file if a user target is unavailable. If a target is a symlink, a shared file outside the intended scope or has an ambiguous owner, leave it untouched and explain the conflict. Do not edit private application databases or guess a settings path.

## 3. Merge one block per target

Read the source and the existing target before writing. Treat existing content as configuration to preserve. The delimiters must be standalone lines, in this order:

```text
<!-- skills-tools:begin -->
<!-- skills-tools:end -->
```

Check the source has exactly one complete, nonempty block and no other content. If it fails, stop before writing any target. For each target:

| Observed state | Action |
|---|---|
| Missing or empty | Create or fill it with the block. |
| Existing text with no markers | Append the block, separating it with a blank line. Preserve existing text. |
| One valid pair and matching content | Skip the write. |
| One valid pair with older managed content | Replace just the block, including its delimiters. Preserve all text before and after it. |
| Partial, duplicate, nested, reversed or ambiguous markers | Do not edit this target. Identify the issue and request the specific decision needed to repair it. |

Preserve the target's line endings and any byte order mark. Compare the block using the target's line endings. Keep user preferences outside the block. If existing personal rules conflict, the same rules already exist without markers, or a block contains apparent personal additions, describe the overlap and resolve it before changing that target. Continue with independent targets.

Recheck that the target has not changed since inspection. If it has, reread and recompute. Use a narrow edit. Preserve permissions and all unrelated settings. No write is needed for an unchanged result.

## 4. Verify and hand off

Read back each accessible target. Check for exactly one complete block matching the bundled text, unchanged surrounding content, and no further change on a second comparison. Distinguish verified file content from behavior in a running client. Report updated, already current, skipped or conflicted targets and any remaining action. Do not reproduce unrelated personal configuration.

**Manual Cursor setup.** If the settings interface cannot be read or edited, present the complete block once as copyable plain text. Tell the user to add it under **User Rules** or replace the existing block there. Preserve other rules. Mark this step as manual and unverified. Do not claim installation of a skill activated User Rules.

For a new session, suggest a read-only check such as asking for the goal and the principles that would guide investigation of a stalled training job. After updating the skill package, run this setup again to refresh the copies.
