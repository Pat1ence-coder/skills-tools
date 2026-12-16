---
name: correct
description: >-
  Prevent a recurring engineering mistake in a repository (反复犯错、同类缺陷、预防复发).
  Use when asked to explain or prevent a repeated failure across changes or callers.
  A one-off bug fix, a writing correction or a question about a previous choice alone
  does not call for a repository-wide audit.
---

# Prevent a recurring mistake

Start with the reported incidents and the behavior that should have held. For a review, return evidence and a proposed change. Implement only within an authorized fix. A user correction alone grants no permission to change code, standing instructions or Git history.

## Establish the pattern

1. Find a concrete failing input, transition or review finding. Inspect the relevant implementation, tests and nearby history. Follow only the affected path.
2. Look for independent occurrences with the same underlying cause. A report, its fix and its revert can all describe one incident. Similar symptoms can have different causes. With only one confirmed occurrence, label recurrence as a risk.
3. State the invariant in terms a caller can observe. Identify where the system could have prevented the mistake and why the current safeguard missed it. Check whether the invariant still applies to every proposed caller.

## Choose the smallest durable correction

| Source of recurrence | Prefer |
|---|---|
| Multiple writers or duplicated interpretations | Give the value one owner or derive it from the authoritative representation. |
| A representable but invalid state | Express the constraint in the interface or type. Check untrusted values where they enter. |
| A mechanical violation still possible in valid code | Reuse a project check with a diagnostic that explains the remedy. |
| A wrong result visible only at runtime | Exercise the public behavior with a focused regression case. |
| A context-dependent judgment | Propose a scoped decision rule and a counterexample in the relevant guidance. |

Choose the least disruptive option that actually prevents or detects the failure. Respect existing consumers and compatibility. Avoid a new framework, permanent exception list or instructions that duplicate a working check.

## Demonstrate the result

Use a historical bad case or a small faithful reproduction. Show that the old path fails for the expected reason and the correction passes. For a new guard, also exercise a legitimate case that looks similar. Identify any affected paths left unverified. Do not deploy, submit jobs or commit as a side effect of prevention work.

**Example.** Two exporters mistakenly divide a sum of token losses by the number of batches. Check whether both are meant to report a token mean. If so, let them consume the same loss sum and valid-token count. Use unequal batch lengths to expose the error. Preserve a separate metric that intentionally weights examples equally.
