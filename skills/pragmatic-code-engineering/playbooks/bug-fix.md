# Bug fix

Find the smallest input that distinguishes expected and actual behavior. Record version, configuration and triggering condition. Reproduce on the reported path when feasible. If only a narrower reproduction is available, name the boundary it does not exercise.

When an inexpensive regression test is available, run it before the fix. Check that it fails for the intended reason. A missing dependency or broken fixture tells you nothing about the defect.

Trace the first invalid transition. For competing explanations use [root cause analysis](root-cause-analysis.md). Fix the producer of illegal state or handle a legitimate state at the responsible boundary. Retain necessary protections against external failure.

Repeat the original check under matching conditions. Check a nearby valid case. Inspect the diff for speculative changes that no longer have supporting evidence. Report what failed, why, what changed and which behavior was actually verified.
