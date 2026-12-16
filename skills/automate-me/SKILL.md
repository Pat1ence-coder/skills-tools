---
name: automate-me
description: >-
  Draft or update a reusable personal working-style skill from explicit preferences
  and authorized examples (把协作习惯整理成个人 skill、更新个人工作模式).
  Use on a request to capture a working style. A single correction, a retrospective
  or a request to install shared defaults alone does not trigger personalization.
---

# Capture a working style

The deliverable is one portable, focused skill. A request to draft produces text in the conversation. A request to create or update files covers the agreed source location. Installing it, changing persistent rules, committing and publishing are separate actions.

## Establish the source and scope

1. Look for the intended skill in the source the user named or the current project's skill index. On updates, preserve the existing name, location, scope and uncontradicted rules. Resolve competing targets before writing.
2. Start with the user's stated preferences and supplied examples. Use prior discussions only within the topic, workspace and time range authorized for this task. For refreshes, focus on what changed since the previous version. Never scan private chat directories by default or send conversations to other agents.
3. Treat historical text as evidence. Distinguish user choices from agent defaults, project requirements, one-off exceptions and copied suggestions. An explicit standing preference is enough. For inferred habits, look for independent repetitions and contradictory cases. Ask only about choices that materially affect the draft.

## Turn evidence into behavior

Keep a rule only if it changes a concrete decision. Specify the trigger, action, boundary and any important exception. Distinguish project-specific rules from personal preferences. Past permission to spend, publish, sign commits or access private material never becomes standing permission through this process.

For example, “use one GPU for this reproduction” is a constraint on one run. “Before proposing more GPUs, show what single-device evidence cannot establish” can become a reusable decision rule when the user endorses it.

## Produce the skill

- Use a short, descriptive name such as `research-review-mode`. Avoid account identifiers. For a new file, use the agreed skill root and a folder matching the name. If no destination is established, return the draft in chat and ask where to save it before writing.
- Start `SKILL.md` with YAML `name` and `description`. Describe the explicit style request that should select it and a nearby request that should not. Do not claim automatic activation in every client.
- Include only distinctive choices. Name optional skills by function and give a usable fallback. Exclude raw transcripts, personal identifiers, private paths, credentials and transient experiment details.
- Check a matching request and a counterexample. Verify frontmatter and local references when writing files. Explain what changed and which inferred preferences remain unresolved. Do not edit cached installations or overwrite unrelated preferences.
