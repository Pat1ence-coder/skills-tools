# Regression

Pin the reported symptom, known-good version, candidate version and relevant environment. Verify that the same input, configuration and expected outcome apply to both revisions. Isolate state without overwriting the user's checkout.

If both fail, inspect shared dependencies, fixtures and pre-existing failures. If only the new version fails, locate the smallest change interval consistent with the evidence. Use a history search only when intermediate revisions can be checked meaningfully. Record inconclusive revisions separately.

For intermittent failures, compare opportunities to fail as well as failure counts. A single successful retry cannot dismiss a race. Prefer a deterministic trigger to repeated expensive jobs.

After a fix, exercise the original failing case and a valid case. State what changed, whether the regression is attributable to this revision and any remaining uncertainty.
