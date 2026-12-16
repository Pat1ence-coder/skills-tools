# Guide a reader through a task

## First successful attempt

Name the outcome and the starting state. Choose a small input the reader can inspect. State the required version, permissions, cost and any persistent effects that matter. Prefer a safe example that does not touch an active job or overwrite a checkpoint.

Build one path. Give each step an action and the observation that confirms progress. Explain a new concept where the reader first needs it. If output varies, identify the stable property to look for. Label simulated output. Close with a check of the promised result and cleanup when the example creates resources.

## Operation for an experienced reader

Name the guide after the task. Put prerequisites and irreversible consequences before the affected actions. For each fork, name the signal the reader can observe, the action it selects and where the paths rejoin. Include the earliest useful failure diagnosis. Link background material separately.

For either format, walk through the instructions with the target reader's starting state. Identify assumptions supplied only by the author's environment. Distinguish a walkthrough on paper from an executed test.
