# Video reference knowledge

This directory stores analysis and reusable observations about user-provided video references. It does not store or redistribute full source videos. Each analyzed video gets its own directory under `videos/`; the `_template` directory is a blank structure, not an analyzed reference.

## Catalog and discovery

Use the catalog below to find analyzed references by name, style, technique, or use case. Add one row only after a reference has been analyzed and checked. The template is intentionally excluded.

| Reference | Style tags | Technique tags | Use cases | Analysis |
| --- | --- | --- | --- | --- |
| No analyzed references yet | — | — | — | — |

Store reusable, generalized observations that are supported by one or more references in [`motion-patterns/README.md`](motion-patterns/README.md). Link each pattern back to its reference ID and timestamps. Do not copy whole video sequences into patterns.

## Reference directory

For each analyzed source, create `videos/{reference-id}/` with:

- `metadata.json` — identity, source location, technical properties when observed, tags, and status.
- `source-info.md` — attribution, access, and location notes.
- `analysis.md` — evidence-based creative and technical analysis.
- `motion-breakdown.md` — timestamped technique entries with confidence and preset links.
- `keyframes/` — a small set of representative extracted or manually captured frames and optional contact sheet.

The blank starter is [`videos/_template/`](videos/_template/). Copy it to a unique reference ID and replace all template-only values before calling it analyzed. Validate the metadata against [`metadata.schema.json`](metadata.schema.json). The JSON schema uses JSON Schema Draft 2020-12.

## Source locations and preservation

Do not copy a large source video into this knowledge directory. In `metadata.json`, `source.locationType` identifies how to resolve `source.path`:

- `workspace-relative`: relative to the workspace root, such as `projects/demo/references/source.mp4`.
- `project-relative`: relative to the project root recorded in `source-info.md`.
- `external`: use the supplied `source.url` or an explicitly supplied absolute path in `source.path`; do not download a URL automatically.
- `unset`: source location has not been supplied.

Record the base project/workspace path where required in `source-info.md`. Never silently move or rename a source. Keep extracted frames in the reference’s `keyframes/` directory, not beside the source. Preserve creator, source URL, license/permission notes, and visible attribution; do not remove watermarks or attribution. Do not redistribute reference videos or reproduce a copyrighted video frame-for-frame. Use only a limited set of frames needed to explain general creative and technical principles.

## Analysis workflow

1. Confirm the supplied file or location is accessible and record its source and attribution before analysis. A URL supplied by the user is recorded as a reference; it is not permission to fetch or download the video.
2. Inspect available local tools before selecting an extraction method. Check whether a video probe/decoder and image writer are actually available. Do not assume FFmpeg, Python, or packages exist and do not install them without approval.
3. If supported, read duration, frame rate, and dimensions from source metadata. Use scene-change detection only to propose candidate boundaries; review candidates manually. If detection is unavailable, inspect in a player and sample scene/beat changes manually.
4. Extract representative frames, not every frame: begin with roughly one frame per scene or meaningful visual state, then add a frame only when needed to show a transition or motion path. Store frames under `keyframes/` with sortable timestamps (for example `kf_00-00-12-08.jpg`) and record exact timecode and reason in `analysis.md`. Preserve the source unchanged.
5. Generate a contact sheet only if a currently available tool can do so. Verify its frame order and labels; keep it in `keyframes/`. If unsupported, skip it and record that limitation.
6. Analyze scene/narrative, composition, typography, motion, transitions, camera, pacing, color/lighting, UI/graphics, and audio where evidence is available. Mark observations as **Observed** and implementation explanations as **Inference**, with timestamps and confidence. Never claim exact keyframe values, effects, or expressions unless directly inspectable in a supplied project or other evidence.
7. Complete `analysis.md`, `motion-breakdown.md`, and `source-info.md`; validate metadata, timestamps, links, and preset references. Add the reference to the catalog using searchable style, technique, and use-case tags.

### Manual extraction fallback

When no suitable decoder or frame-export utility is available, open the user-provided local video in an available player, note scene-change and motion timestamps, pause on a few representative states, and use that player’s supported screenshot/frame-export function if available. Save only selected frames into `keyframes/`. If screenshots cannot be saved, keep timestamped textual observations and state that no frames were extracted. Never use an unverified command or claim a frame was captured when it was not.

## Evidence and confidence

Separate what the pixels/audio show from how the technique may have been built. Use observable descriptions such as “the title grows from center over about 0.6 seconds” when timing can be judged, and mark duration as approximate. Use “possible implementation” for After Effects techniques. Confidence describes confidence in the observation or interpretation, not artistic quality. Cite relevant timestamps and frame filenames.
