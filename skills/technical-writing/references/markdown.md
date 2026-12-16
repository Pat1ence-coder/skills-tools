# Markdown that survives publication

Follow the target renderer and repository conventions. For a standalone page, use one top-level heading and nest sections without skipping levels. A fragment inherits its surrounding heading level. Prefer titles that name a task or answer a question.

- Link descriptive text to the relevant section. Use repository-relative paths for maintained files. Check case, destination, fragment and reader access. Check inbound links when moving a heading or file.
- Use numbered steps for order and bullets for independent items. Keep items parallel. Put warnings before the affected step. Reserve bold for interface labels or the few distinctions readers need to scan.
- Put literal symbols, paths, flags and values in code spans. Keep punctuation outside the span unless it belongs to the value. Label fenced blocks by language. Keep prompts and output separate from copyable commands.
- State the working directory, prerequisites and placeholders that affect a command. Redact secrets and machine-specific paths. Mark partial snippets and expected output clearly.
- For an inventory or directory tree, verify names and counts against the target revision. Give a reproducible command with the same filters when the count matters. Prefer a link to the authoritative list if a copied count would soon drift.

Use tables for comparable fields with clear units. Write the consequence of the comparison in prose. Check that the table, links and code fences still make sense in plain text.
