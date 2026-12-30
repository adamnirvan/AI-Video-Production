---
name: reference-analyst
description: Analyze a user-provided video reference and preserve evidence-based creative and motion findings in the workspace reference catalog. Use when a supplied video should inform future production; do not activate for finding/downloading videos or reproducing a video.
---

# Reference analyst

Create durable, searchable knowledge from an accessible user-provided video. Follow [AGENTS.md](../../../AGENTS.md) and the [reference knowledge workflow](../../../knowledge/references/README.md). Keep the source in place and separate observable facts from implementation inferences.

## Inputs

- User-provided local source path or an explicitly authorized connected file.
- Source URL, creator, attribution, and permission/license notes when supplied.
- Optional project context and analysis focus (for example pacing, UI motion, or typography).

## Workflow

1. Confirm which source is intended and whether it is accessible. Record attribution and the source URL/path. Do not fetch a URL or copy a full source video. If only a URL is provided and no authorized local/connected source is available, record the metadata and ask the user to provide an accessible file for analysis.
2. Inspect available local and connected capabilities before choosing a method. Check actual tool availability and versions for video probing/decoding, frame writing, contact sheets, and audio playback/inspection. Inspect any relevant tool schemas before calling tools. Do not infer support from the project vision, and do not install utilities or packages.
3. Create a unique directory by copying `knowledge/references/videos/_template/` to `videos/{reference-id}/`. Replace template values in `metadata.json` and source-info. Resolve `source.path` using its documented `locationType`; do not move the source. Record media properties only when verified.
4. Extract a small representative set of frames if supported: inspect duration and candidate scene changes, review boundaries, then capture roughly one frame per meaningful scene/state plus only necessary transition evidence. Keep frames in the reference `keyframes/` folder, use timestamped filenames, and record exact timecodes and selection reasons. Create and verify a contact sheet only if an available tool supports it. Otherwise use the manual fallback in the reference workflow; if no screenshot export is available, keep timestamped textual observations and state that no frames were saved.
5. Analyze scene/narrative structure, composition/hierarchy, typography, motion, transitions, camera movement, pacing, color/lighting, UI/graphics, and audio only where the source provides evidence. In `analysis.md`, label what is **Observed** separately from **Inference**. Give timestamps and confidence. Never claim exact keyframe values, effects, expressions, or layer structure unless directly established by inspectable project evidence.
6. Fill `motion-breakdown.md` with one row per distinct technique: name, timestamp, visible behavior, estimated duration, direction, observable easing, required layers/comps, possible After Effects implementation, confidence, and links to related existing Animation Library presets. Mark uncertain implementation as a possibility. List a potential new preset only when existing presets do not cover a reusable technique; do not create it automatically.
7. Validate metadata against `knowledge/references/metadata.schema.json`, check file/timecode references and attribution, and add an entry to the reference catalog with searchable name, style, technique, and use-case tags. Keep `motion-patterns/` for generalized lessons linked back to evidence; do not duplicate the full analysis there.
8. Report what was actually inspected, which tools were available, whether frames/contact sheet were saved, key findings, and unresolved evidence gaps.

## Outputs

- One reference directory with validated `metadata.json`, `source-info.md`, `analysis.md`, `motion-breakdown.md`, and any representative frames actually captured.
- An updated catalog entry and, only when justified, a concise linked reusable motion-pattern note.
- A capability and evidence report that distinguishes facts from interpretation.

## Validation and error handling

Re-open the saved metadata and parse it as JSON; check the required fields and schema constraints, unique reference ID, timestamps, local links, and that every frame listed exists. If extraction, audio inspection, or contact-sheet generation is unavailable, use the documented manual path and mark the limitation. If source access or rights are unclear, stop before extracting frames and ask for clarification. Preserve attribution and watermarks; do not redistribute video or reproduce a copyrighted sequence frame-for-frame.
