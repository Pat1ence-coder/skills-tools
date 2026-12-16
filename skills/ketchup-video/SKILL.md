---
name: ketchup-video
description: >-
  Make a short, subtitled video of progress in this conversation and list pending
  decisions in text (视频回顾、带字幕的进度视频). Use only when the user explicitly
  requests a video recap. Ordinary catch-up requests stay in text.
---

# Video progress update

Use the requested interval, otherwise the part of this chat since the user message immediately before the video request. Include older unresolved decisions in the written handoff. If available, use the `catch-up` skill for the underlying status check. The steps here also work independently.

## Gather the evidence

1. Reconcile each requested outcome with current evidence. Identify completed, running, failed and unverified work. Only a decision the user still owns belongs in the action list.
2. Use authorized screenshots, recordings, measured data and diffs already available. Redact personal data, private paths and credentials. Never recreate an uncaptured screen as evidence. If a visual is missing, use a clearly labeled schematic or caption based on verified facts.
3. Limit writes to the requested media and its temporary render files. Use an authorized output destination. Respect restrictions on sharing, paid rendering and installation. Do not change project code, start a new training run or send artifacts to an external service just to make the recap.

## Compose and verify

Use an available renderer to make a short silent landscape video, typically MP4, unless the user specifies otherwise. Build a sequence of at most ten scenes, one change per scene. Keep the same axes, scales and labels across comparisons. Use motion to show what changed. A plot of valid tokens over time should retain its units and measurement window.

Give each scene one short subtitle in the user's language. Place it in a consistent strip below the visual. Keep it legible at chat size and leave time to read labels and subtitles after the transition ends. Trim background detail before shortening the reading time.

Open the rendered file. Check that it decodes, has the intended duration and contains the final scene. Inspect a frame from every scene and check subtitle timing, clipping, units, privacy and readability. Fix defects before delivery. Clean up only temporary files you created.

## Deliver

Link or embed the verified video. Keep decisions in text with the recommendation, tradeoff and evidence needed to choose. If the evidence is insufficient, the renderer is unavailable or the output cannot be verified, explain the specific limit and give a text update with the outstanding decisions. Never pass off a storyboard, a command or a broken file as a completed video.
