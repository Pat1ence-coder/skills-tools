# Experiment design

Write the research question in terms of an observable outcome. Identify the population, unit of comparison, independent sampling unit and relevant time horizon. Clarify whether the decision concerns algorithm quality, system efficiency or the best result under a resource budget.

Before any new run, inspect existing logs, checkpoints and evaluation outputs. Define the main outcome, correctness constraints, comparison policy, handling of failed runs and the condition for stopping. Use a supplied acceptance threshold when one exists. Separate a proposed target from an agreed criterion.

Choose the smallest observation that can change the decision. A tiny fixture may settle a normalization dispute. It cannot establish a population-level quality gain. Match the observation to the claim.

For authorized compute, state workload, estimated cost and basis when available, maximum budget and conditions for early termination. Do not invent a runtime estimate. Stop before exceeding authorization. Report deviations from the plan and how they affect interpretation.
