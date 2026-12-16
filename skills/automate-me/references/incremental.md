# Incremental updates

The personal skill contains the active preferences. A separate, minimal review summary records what was examined and what still needs a decision. The summary is a guide to avoiding duplicate work. It never grants access, authorizes edits or overrides the current skill.

## Establish the baseline

Read the current skill and the latest user-supplied or authorized review summary. Check that both refer to the intended target. Treat edits since the last review as user work. Reconcile them before applying proposals. Do not use the skill file's modification time or the last Git commit as a history cutoff.

| Starting point | What to review |
|---|---|
| First use or no reliable summary | Establish coverage from the authorized interval. If no interval can be determined, use supplied material and ask for the missing boundary. |
| Matching source and scope | Read newly added or changed material since its last complete coverage, plus unresolved gaps. |
| Wider scope, new source or new device | Establish coverage for the newly included material separately. Reuse prior progress only where the source and coverage are demonstrably the same. |
| Narrower scope or revoked access | Restrict both evidence and saved observations to the current authorization. Do not infer that missing data withdraws an existing rule. |
| Preview or proposed changes only | Mark the summary as a preview. Leave the target and saved progress untouched. Reuse reviewed evidence if supplied again, but never count an unapplied proposal as an active rule. |

## Review the delta

1. For each authorized source, identify a bounded end for this pass before reading. Use the source's stable ordering or a completed time interval. Normalize times to an explicit timezone. For timestamps, use half-open intervals such as `[start, end)` and include all events tied at a boundary on the next pass.
2. Follow [history discovery](history.md) for new conversations, appended turns, edits and late imports. Prefer a source's changed-since listing when available. If only timestamps exist, recheck the boundary and include conversations whose last activity changed. Inspect earlier context only as needed to interpret the new turns.
3. A thread's creation date alone misses replies. A message date alone misses a delayed import. If a source cannot identify changes reliably, compare the smallest authorized overlapping slice or rescan the bounded material. State the limit. Never claim complete incremental coverage for an unverifiable gap.
4. Deduplicate within and across sources and against previous observations. For each pending candidate, keep only a short decision label and non-identifying evidence cues such as the source alias, date and distinct decision context. Repeated copies of one decision cannot increase its support. If the evidence cannot be distinguished from earlier evidence, keep the candidate tentative.
5. Apply the [preference rules](../SKILL.md#decide-what-counts-as-a-habit) to produce a short difference. Preserve unchanged rules verbatim. Distinguish additions, clarifications, scoped exceptions, explicit withdrawals and conflicts. Keep rejected proposals closed unless materially new evidence or user direction warrants reopening them.

## Review summary

Return a compact summary for reuse in a later chat. If the user requests durable progress, use their confirmed private workspace location outside Git worktrees and installed skill directories. If no such location is established, offer the summary in chat and ask for a location before saving. Never put the summary in a published skill or shared configuration.

Use non-sensitive labels that can be matched to the same source and topic on a later pass. Track separate intervals for separate source collections and scopes. If only versioned exports are available, list the reviewed batch labels and incomplete batches instead of inventing timestamps. An edited batch must be checked again. A user may supply this summary on another device. Re-establish access there. Omit raw messages, personal identifiers, absolute paths, session IDs, secrets and access tokens. The following is an illustrative Markdown record.

```markdown
## research-review-mode

Benchmark reporting in the current training project. Dates use midnight UTC.

| Source | Start included | End excluded | Coverage |
|---|---|---|---|
| Codex project chats | 2026-05-01 | 2026-05-08 | Complete |
| Cursor selected export | 2026-05-01 | 2026-05-04 | Complete |
| Cursor selected export | 2026-05-04 | 2026-05-08 | Unavailable |

| Decision | Status |
|---|---|
| Include the unit and measurement window in benchmark reports | Applied |
| Show padding ratio for throughput comparisons | Tentative, Codex, May 6, packed batches |
| Require GPU profiling for every report | Rejected |
```

For the next review ending May 10, start Codex at May 8 and Cursor at May 4, subject to current authorization. If Cursor is still unavailable, keep its gap. If another independent conversation supports the padding rule, propose it for confirmation. Replaying the same export leaves the evidence unchanged.

## Finish safely

- Advance a source only through material actually reviewed. Keep partial intervals and unread sources explicit. Pending or rejected decisions are distinct from unread history. Preserve unresolved candidates in the summary so they survive a refresh.
- When a prior observation is corrected or withdrawn, revise its support rather than recording a second independent vote. Revisit any rule depending on it. Flag an ambiguous contradiction for the user. Keep a manual rule intact unless the user authorized its replacement.
- Recheck the current target before editing. After an authorized update, verify the resulting rules, retained manual content and local references. Only then update authorized progress. For a completed review with no rule changes, progress alone may advance if saving was requested.
- If writing the skill fails, retain the prior progress. If saving progress fails after editing, report the mismatch. On retry compare the active rules first so the change cannot be applied twice.
- Replaying identical inputs should produce no new preference, no duplicate support and no changes to either file. Skip writes when the content is unchanged. Report unavailable sources and unresolved decisions without disclosing raw history.
