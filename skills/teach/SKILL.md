---
name: teach
description: >-
  Help a learner build an understanding of a system, change or algorithm through
  a guided walkthrough (带我理解、一步步讲解、从例子学原理、教我读这段代码).
  Match the reader's background and connect mechanism to motivation.
  Use for learning beyond a quick answer or a simpler restatement.
---

# Teach through one example

Use one agent by default. Teach in the reader's language. Work read-only unless the user also asks for an artifact or a change. A simple factual question can be answered directly. When available, `bro` handles a plain restatement and `technical-writing` guides document structure. A tutorial can use the teaching approach below within the requested format.

## Find the missing step

Infer the learner's starting point from the question. A developer about to edit a subsystem needs the state owner and a safe change point. A reader checking a paper may need to see where a symbol becomes a reduction. Choose the observation or prediction they should be able to make afterwards. Avoid a preliminary quiz.

Start with the shortest complete answer to the question. Define the unfamiliar term through what it does. Connect it to one familiar input, event or calculation. Skip background the learner already uses correctly.

## Build the explanation

1. Follow one case until the learner can see the result. Introduce each new component when it changes that result. For an equation, give the meaning and units of a term before using it.
2. Show the decisive transition. Identify who changes the state, which quantity is counted or where an assumption enters. Explain the consequence in ordinary language before adding another layer.
3. When a picture helps, keep the labels stable and add one boundary or dependency at a time. A text diagram or small table is enough. Give a complete overview when the reader asks for one.
4. Vary a single condition if it reveals a common misunderstanding. Show how the prediction changes and what evidence would distinguish the cases. Use a reasoning example, without launching experiments.

For project-specific teaching, use `how` for the active path and `why` for design records when available and relevant. The same agent can trace a caller to its result and check the recorded reason directly. Preserve uncertainty when simplifying. A benefit inferred today cannot establish the original intent. General explanations need no project or history search.

## Match the requested depth

In a live exchange, pause at a natural point after answering the question. Follow the learner's next question without requiring a recap. For a complete lesson or a request with no follow-up, include the needed steps, boundary case and observable check in one response. Do not withhold a requested derivation.

For a model of pacing, see [ML walkthroughs](references/walkthroughs.md). These are hypothetical style examples. Select a fresh case from the reader's evidence or label any simplification explicitly. Never attribute sample details to their system.
