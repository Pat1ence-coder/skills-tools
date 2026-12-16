---
name: catch-up
description: >-
  Summarize changes in this chat since the user's previous message and surface
  decisions still waiting on them (catch up, ketchup, 同步进度、刚才做了什么、还有什么要我决定).
  Use for an in-session update. Cross-session reconstruction and video require a different request.
---

# Catch up on this conversation

Give the user enough context to decide what to do now. Keep this update read-only. A status request during ongoing work does not cancel that work or expand its scope.

## Bound the update

Use the interval the user names. Otherwise start immediately after their last message before this request. A tool result, notification, progress message or agent report does not reset that boundary. If the start is missing, state what part is visible. Do not search other chats for an ordinary progress update.

Collect outcomes from that interval. Separately carry forward **all unresolved decisions that still belong to the user**, including older ones. Remove anything already answered, withdrawn, superseded or covered by existing authorization.

## Check what is true now

- Reconcile earlier claims with later failures, reversions and completion reports. Check a relevant artifact, job or review status read-only when it can change the answer. Identify stale or inaccessible state.
- Keep planned work, work in progress, failures, completed changes and verified results distinct. Do not restart a job, run a new experiment or publish anything to produce a status update.
- Use an existing screenshot or a small diagram only if it makes a relationship or change clearer. Keep private data out of shared summaries.

## Give the update

Start with the decision or blocker that needs attention. When none exists, lead with the most consequential result. Group by user goal. Explain the change and its effect in plain language. If nothing changed and no decision remains, say so briefly.

For each open decision, give the concrete options, a recommendation with evidence, the cost or risk and a useful link when available. Mention deadlines only when real. Separate work the agent can continue independently. Do not turn it into a user task.

**Example.** A previous question about extra GPU time is still open. Since the last user message, the local checks passed but a result was invalidated by a stale checkpoint. Report both developments. Keep the GPU decision visible, explain what another run could settle, and do not say training was verified.
