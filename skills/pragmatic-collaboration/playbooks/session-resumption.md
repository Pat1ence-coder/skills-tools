# Pause and resume

## Pause

Respect a request to stop. Identify any work still running, what it owns and what stopping it would lose. Leave shared jobs, user processes, branches and uncommitted changes intact unless authorized to change them. Pausing does not authorize a commit, push, cancellation or new record.

Give a compact handoff in chat. Include the goal, user decisions, current revision and pending changes, last verified result, open risk and next discriminating check. Identify durable artifacts separately from in-memory state. For a requested record, follow [document handling](../references/documents.md).

## Resume

Read the existing handoff and current task before inspecting live state. Check only facts that may have drifted, such as the working tree, job status, checkpoint completion and active configuration. Restrict history to authorized material for this task.

If the recorded action may have completed after the last update, inspect its output before rerunning it. Reuse verification that still covers the current revision and inputs. Explain stale assumptions and continue from the first unresolved dependency.
