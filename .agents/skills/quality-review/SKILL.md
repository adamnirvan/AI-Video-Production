---
name: quality-review
description: Review an existing After Effects composition or rendered preview for visual, timing, continuity, audio-sync, and delivery-spec issues. Use when review material or an actual export is available; do not claim visual verification from a description or uninspected project structure alone.
---

# Quality review

Assess the supplied composition or preview against the approved storyboard, brief, and delivery requirements. Use [the production workflow](../../../knowledge/video-production/workflow.md) for the stage context and the project manifest/context for project-specific specifications.

## Inputs

- A rendered preview or visual inspection access to the composition.
- Approved storyboard, brief, and known style/brand requirements.
- Export specifications and audio source when those checks are requested.

## Workflow

1. Identify exactly what is available to inspect: rendered file, composition view, timeline, audio, metadata, or user-provided screenshots. Note any unavailable evidence.
2. Compare scenes and transitions with the approved storyboard. Check continuity of subject, message, visual style, and spatial or temporal logic.
3. Inspect typography, spacing, alignment, hierarchy, safe framing, legibility, timing, motion, and transitions in the actual visual output. For audio, check sync and continuity only when audio can be heard or inspected alongside the video.
4. Check technical export properties against the requested specifications using available metadata or render settings. Do not infer codec, frame rate, dimensions, or audio properties from appearance.
5. List findings by severity and location/timecode. For each, describe the visible or measurable issue, its impact, and a concrete revision. Separate confirmed defects from items that need additional evidence.
6. Summarize whether the inspected material meets the supplied criteria and identify the next review pass needed after revisions.

## Outputs

- A concise review report with evidence, issue locations, severity, and actionable revision recommendations.
- A specification check with verified values and any unverified requirements clearly marked.

## Validation and error handling

Do not claim visual quality was verified unless actual visual output was inspected. Do not claim audio sync without access to both audio and corresponding video timing. If only a project description or unrendered structure is available, report structural observations separately and request a preview for visual review. If export metadata is unavailable, mark those properties unverified rather than guessing.
