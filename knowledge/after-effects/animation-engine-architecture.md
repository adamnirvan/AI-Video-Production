# Animation Engine Architecture

**Status:** Finalized Phase 3A architecture. The Phase 3B runtime implementation is documented in [`tools/animation-engine/README.md`](../../tools/animation-engine/README.md); it does not alter the 15 presets or existing Skills.

## Goal and boundaries

The engine should turn a validated animation request into a small, reviewable set of After Effects operations. It should reuse technical behavior across styles and projects while leaving creative direction in the existing systems.

| Concern | Owns | Does not own |
| --- | --- | --- |
| Animation function | How to target properties, compute times, create or change keyframes, apply interpolation/easing, and verify the result. | Brand decisions, a scene’s editorial meaning, or default art direction. |
| Animation preset | A named configuration that selects one or more function IDs and supplies documented parameter defaults/ranges. | Low-level keyframe algorithms or a hidden AE project. |
| Visual style | Palette, type, composition, and motion character such as duration, distance, and restraint. | A new implementation for Position, Opacity, or Text Animator operations. |
| Project/storyboard | Which comp/layers receive a preset, at what time, for what narrative purpose, with what approved overrides. | Reusable engine code or style-wide defaults. |

### Separation and data flow

```mermaid
flowchart LR
    B[Brief and approved storyboard] --> P[Preset selection and project timing]
    S[Visual style] --> P
    J[Preset JSON parameters] --> P
    P --> R[Normalized execution request]
    R --> V[Validate project, comp, layers, properties and conflicts]
    V -->|valid| F[Reusable JSX function library]
    F --> A[AE MCP bridge: run_jsx / typed operations]
    A --> AE[After Effects]
    AE --> Q[Readback: keyframes, bounds, structure and screenshots]
    Q --> O[Execution result and review evidence]
    V -->|invalid| E[No-write validation error]
    A -->|error| E2[Read state, report partial-write risk, recover deliberately]
```

```mermaid
flowchart TD
    L[animation-library preset configuration] -->|functionId + parameters| X[Animation function]
    VS[Visual Style] -->|approved treatment and parameter overrides| L
    SB[Storyboard scene and timing] -->|target comp/layers + start/hold/end| L
    X -->|AE property operations| AE[After Effects composition]
```

## Recommended implementation approach

Use **plain ExtendScript-compatible JavaScript libraries (`.jsx`) invoked through the existing MCP bridge**, with preset configuration remaining in `animation-library/**/parameters.json`. The bridge is the execution boundary, not a second package runtime.

The current tool surface documents `run_jsx({code | scriptPath, libraries})`. Library files are inlined ahead of the submitted code and re-evaluated per call; the script receives `app`, an `OPS` table of available MCP operations, and documented helpers. This is enough to host small reusable functions without adding a package manager, build step, runtime dependency, or global install. The current contract does **not** document CommonJS `require`, ES-module `import`, package resolution, or a persistent module registry. Therefore do not design around importing ordinary JavaScript modules inside After Effects.

For a common operation that maps cleanly to existing typed MCP tools, Codex may call the typed tools directly. For a composed reusable function that needs validation, calculations, or coordinated edits in one script, a thin `run_jsx` entry point can call the shared `.jsx` library and `OPS` functions. `run_batch` is an available option for a precomputed sequence of supported MCP operations; it validates steps and can group up to 500 operations in one undo step. It is not a general function runtime, excludes server-side operations such as screenshots and diffs, and transactional stopping does not roll earlier writes back.

This is a **hybrid at the bridge boundary** (typed MCP operations where sufficient, JSX functions for reusable orchestration), but it is not a Node/ES-module hybrid. Keep the choice per function explicit. Do not route a simple supported property edit through custom JSX merely for uniformity.

### Why this is the simplest reliable fit

- It uses capabilities already exposed by this AE MCP session and documented in its guide.
- `.jsx` libraries can share implementation while the preset JSON remains declarative and style-independent.
- A function can use `OPS` MCP operations and the available AE scripting helpers rather than inventing another connection to AE.
- The orchestration can remain dependency-free and can be inspected as text before execution.
- Errors in `run_jsx` can leave earlier operations applied. Preflight validation, checkpoints, and readback are mandatory; a single undo group is not a rollback transaction.

Preset JSON is read and validated by the caller before execution, then passed to the JSX entry point as a normalized object. The current bridge does not document an AE-side JSON-file loader or dynamic ES-module loader. Do not assume the JSX script can find a preset file by relative path.

## Discovered AE MCP capability surface

The following are operations documented in the currently available MCP tool schemas. Their presence establishes an exposed interface, not that every feature is already tested in every AE version or project. A future implementation must inspect the live schema and readback for each operation it uses.

| Need | Exposed interfaces | Architectural use / limit |
| --- | --- | --- |
| Project and composition access | `get_project_summary`, `list_comps`, `get_comp`, `get_comp_tree`, `set_active_comp`, `check_setup` | Inspect active project identity and comp settings; list/navigate comps. No arbitrary project-opening operation is established by this surface. |
| Layer inspection and targeting | `list_layers`, `find_layers`, `get_layer_full`, `get_selection` | Resolve comp/layer IDs and inspect type, parent, transforms, keyframes, text/shape details. Target by IDs read from the current project; do not persist transient IDs across project reopen/revert without resolving again. |
| Layer creation | `create_text_layer`, `create_shape_layer`, `create_null_layer`, `create_solid_layer`, `create_precomp_layer`, `create_footage_layer`, `create_camera_layer`, `create_light_layer`, and `create_adjustment_layer` | Layer kinds are exposed. Creating a layer and arranging a useful comp are distinct tasks; schema and outcome still need validation. |
| Layer and property edits | `set_layer`, `set_transform`, `set_text`, `set_shape_property`, `set_shape_path`, `set_mask`, plus effect operations | Edit layer metadata, transforms, text, shape contents/paths, masks and effects where the specific tool supports the requested property. Shape gradients are explicitly not supported by `add_shape_content`; do not generalize shape support beyond schemas. |
| Keyframes and interpolation | `add_keyframe`, `remove_keyframe`, `get_keyframes`, `set_interpolation`, `set_temporal_ease`, `set_spatial_tangents`, `retime_keyframes`, `copy_animation` | Create/read/adjust keyframes and preserve timing metadata. `retime_keyframes` documents preservation of interpolation, ease, tangents and flags; read back after use. |
| Text animation | `add_text_animator` | Adds supported text Animator properties (position, scale, rotation, opacity, tracking, skew and color) and optional range selector. It does not imply every selector mode or arbitrary AE text property is available. |
| Shape animation | `add_shape_content`, `set_shape_property`, `set_shape_path`, masks, `set_transform` | Supports named shape nodes and properties through explicit operations. Trim Paths configuration and animated paths require schema-checked implementation and AE readback. |
| Parenting and controllers | `create_null_layer`, `parent_layer`, `set_transform` | Null/controller and parent operations are exposed. Parenting can rewrite transforms; read the returned correction and verify world-space results. Opacity does not propagate through parenting. |
| Custom scripting / batching | `run_jsx`, `run_batch` | `run_jsx` executes ExtendScript in one undo group and can inline `.jsx` libraries. Neither it nor `run_batch` should be treated as transactional rollback. `run_batch` has operation count/chunk limits. |
| Validation and review | `snapshot_comp`, `diff_comp`, `get_keyframes`, `get_layer_full`, `screenshot_frame`, `screenshot_layer`, `analyze_motion`, `get_comp` | Structural diffs do not compare all property values. Pair them with property readback; use screenshots for visual evidence and playback for motion. A screenshot cannot establish smooth playback. |

### Runtime rules

1. Discover available tools and inspect the schemas relevant to the selected function before execution. A tool name in this document is not permission to assume a parameter shape.
2. Verify the active project and requested target comp before any mutation. Never make the engine open an arbitrary `.aep` unless a separate, verified capability is added.
3. Resolve every target to `(compId, layerId)` and validate its type, parent/child relationships, supported property, expression state and existing keyframes.
4. Calculate times from the actual composition frame rate. Keep keyframe times on frame boundaries; for a minimum hold, round up so quantization cannot make it shorter than approved.
5. Precompute all values, ranges and conflicts before the first write. Take a checkpoint before a multi-property or structural change.
6. Execute the smallest operation set. Prefer `retime_keyframes` or `copy_animation` when their documented preservation behavior fits; avoid deleting/recreating keys just to change times because that can lose easing data.
7. Read back written values and keyframe metadata. Use snapshots/diffs for structure, but never interpret a structural diff with no changes as proof that keyframe values are unchanged.
8. On an execution error, assume partial writes may have occurred. Read the target state and report exactly what landed; never blindly retry the same mutation.

## Coordinate system

All higher-level spatial parameters must declare their coordinate space. Do not pass a number called only `position`, `offset`, or `distance` when its space is unclear.

| Value/property | Coordinate space and units | Default / validation |
| --- | --- | --- |
| Composition point or travel distance | Composition pixels; origin at the top-left, +X to the right and +Y downward. A normalized focal point is explicitly a pair of percentages in `[0,100]`, converted using comp width/height. | Public-facing `position`, focal point and travel parameters default to comp space only for an unparented 2D target. Values must be finite and match the required dimensionality. |
| AE Transform Position | Native AE Position space: parent space for a parented layer; comp space for an unparented 2D layer. For 3D, use AE’s 3D layer/parent space, with X/Y/Z and camera context. | A parented layer does not take comp-space values directly. In v1, require `coordinateSpace: "parent"` for a parented target unless a tested conversion helper can resolve comp-space points through the full parent transform. Reject unsupported conversion; do not silently treat comp pixels as parent pixels. |
| Anchor Point | Layer/source-local pixels, relative to the layer’s own content and independent of comp position. | Default is the current AE Anchor Point; the engine leaves it untouched unless the request explicitly supplies a layer-space value. Dimension must match 2D/3D target. |
| Scale | Percent of the layer’s local dimensions: `100` means original size. Scalar shorthand is allowed only for a uniform scale when the function explicitly supports it; otherwise use 2 values for 2D or 3 for 3D. | Default start is read from the actual property. Do not change anchor or position as a side effect of setting scale. |
| 2D Rotation / 3D Orientation | Degrees in the target’s local transform axes. A 2D Rotation is one scalar; 3D Orientation is a three-component degree vector. | Default is the current AE property value. Do not map 3D Orientation to 2D Rotation or conflate either with camera position. |
| Spatial Position path/tangents | Same space and units as that Position property: parent space if parented, otherwise comp space for 2D. | Start/end points and tangent dimensions must agree with the target property. A spatial path is not an Anchor Point or shape path. |
| Shape path and mask vertices | Shape-path coordinates are local to their shape group; mask vertices are layer-local. Group/shape transforms are separate from layer Transform Position. | Default is the existing path/vertices. New or changed vertices must have the exact point count/dimension required by the operation; the engine must not assume shape-group coordinates are comp coordinates. |
| Text Animator Position offset | Text/character-local offset in AE text animator units, in pixels, along the text layer’s local axes. Range Selector amount/offset is percent. | Default is the preset’s explicit offset and selector settings. Require 2D offset values where the MCP operation expects a vector; validate selector percent range and supported selector options. |

In v1, any conversion between comp-space points and a parented layer’s Position space must be a separately tested adapter. For root 2D layers, the common comp-pixel convention maps directly to AE Position. For shapes and masks, require their local coordinate space explicitly. Use finite numbers only. A shared spatial guard may warn or refuse values outside `[-4M, 4M]` pixels per axis, where `M = max(compWidth, compHeight)`; a preset that intentionally needs a greater overscan must declare an explicit extended-range allowance. This is a guard against unit mistakes, not a claim that AE cannot represent larger values.

## Function contract proposal

Expose a small, versioned contract. Names below are proposed identifiers, not implemented functions.

```text
AnimationFunction.apply(request, context) -> result

request = {
  schemaVersion,
  operationId,
  functionId,
  target: { compId, layerIds, expectedLayerTypes? },
  coordinateSpace?,
  timing: { startSeconds, durationSeconds?, holdSeconds?, frameRate? },
  parameters: { ... },
  easing: { profile, influence?, interpolation? },
  keyframePolicy: "preserve" | "append" | "replaceRange",
  replaceRange?: { startSeconds, endSeconds }
}

context = {
  projectPath, compSettings, frameDuration, resolvedTargets,
  preflightSnapshot, approvedStyleOverrides
}

result = {
  ok, operationId, idempotencyKey, functionId, target,
  plan?, changes[], warnings[], errors[], validation,
  readback?, snapshotDiff?
}
```

Contract rules:

- `projectPath`, comp and layer IDs are supplied or confirmed by the caller; never guess an active target from a layer name alone.
- `frameRate` in a request is advisory until compared with the actual comp settings. The actual composition timing wins; if they disagree, return a validation error unless the caller explicitly resolves the mismatch.
- `keyframePolicy: "preserve"` is the default. Refuse to overwrite conflicting existing keys or expressions. `append` may only add after existing animation without modifying it. `replaceRange` requires an explicit finite range and an approved target. A future implementation may add a named `retimeRange`, but must preserve easing and verify exact key positions.
- `plan` can describe intended writes before mutation. Validation failures return `ok: false` with no writes. Execution errors report possible partial changes and require readback.
- Easing inputs use a closed vocabulary (for example `linear`, `easeIn`, `easeOut`, `easeInOut`) mapped to explicit AE interpolation/ease values. The adapter validates influence limits and dimensional requirements against the property and MCP schema; it must not equate an ease label with a single universal numeric curve.
- A function returns its change list and readback, not a claim of visual success. Visual verification belongs to a screenshot/playback and quality-review stage.

### Core parameter units, ranges and defaults

Normalize each request before mutation. The following rules apply to the engine contract; the selected preset’s own `parameters.json` supplies function-specific defaults and tighter ranges. If a preset or caller provides conflicting units, dimensions, or defaults, reject the request rather than guessing.

| Parameter | Type / units | Accepted range and dimensions | Default / required behavior |
| --- | --- | --- | --- |
| `schemaVersion` | String | Exact supported major version. | Default to the engine’s current schema version; reject an unknown major version. |
| `operationId` | Non-empty string | Opaque diagnostic label; max 128 UTF-8 characters. | Optional; generate a unique per-attempt ID if omitted. It is not an idempotency key and is not used alone for duplicate detection. |
| `functionId` | Versioned string | Must resolve to one registered function, such as `transform.position.v1`. | Required; no fallback function. |
| `target.compId` | Positive integer | Must identify a live comp in the verified active AEP. | Required; no current-comp default. |
| `target.layerIds` | Array of positive integers | Non-empty; unique IDs; each target must belong to `compId`. | Required. The function supplies its expected type when `expectedLayerTypes` is omitted. |
| `coordinateSpace` | Enum: `comp`, `parent`, `layer` | Must be supported by the function and target’s dimensionality/parent state. | `comp` for an unparented 2D spatial target; `layer` for path/anchor/text-local inputs; `parent` for native parent-space values. Parented comp-space conversion is refused unless an adapter has been verified. |
| `timing.startSeconds` | Number, seconds | Finite, `0 ≤ start < comp.duration`; quantize once to the actual comp frame grid. | Required from storyboard/approved request; no playhead-time fallback. |
| `timing.durationSeconds` | Number, seconds | At least one frame; no later than the comp boundary after start and any declared hold. | Resolved from the selected preset’s default. If neither preset nor request provides it, reject. |
| `timing.holdSeconds` | Number, seconds | Finite, `0 ≤ hold ≤ comp.duration − start − movement duration`; convert a minimum hold with ceiling-to-frame. | `0` when omitted unless the preset declares a hold default. |
| `timing.frameRate` | Number, frames/second | Finite and positive; supplied value must match actual comp frame rate within a documented tolerance. | Actual comp frame rate when omitted. Never silently retime to a requested mismatch. |
| `easing.profile` | Enum: `linear`, `easeIn`, `easeOut`, `easeInOut` | Must be supported for the property and motion role. | Use the preset’s explicit profile; otherwise derive from a required motion role (`entrance→easeOut`, `exit→easeIn`, `continuous→linear`, `settle→easeOut`, `two-sided move→easeInOut`). Reject when neither is known. |
| `easing.influence` | Number, percent | `0.1–100`; scalar or per-dimension list matching the property’s AE ease dimensions. | `65` for an eased profile. Omit for linear interpolation. |
| `keyframePolicy` | Enum | `preserve`, `append`, or `replaceRange`. | `preserve`. |
| `replaceRange.startSeconds/endSeconds` | Numbers, seconds | Required only for `replaceRange`; finite, frame-aligned after quantization, `0 ≤ start < end ≤ comp.duration`. | `null` for other policies. Refuse an incomplete or empty range. |
| Position endpoints / offsets | Finite scalar/vector, pixels in declared comp or parent space | Exactly 2 components for 2D or 3 for 3D. Apply the `±4M` default spatial guard above; larger overscan needs an explicit function-level allowance. | Start value reads current Position unless a preset explicitly supplies it; destination is required or supplied by the preset. Never assume a default anchor. |
| Anchor Point | Finite vector, layer-local pixels | Exactly 2 components for 2D or 3 for 3D. No comp-space conversion. | Preserve current value; only write when explicitly requested. |
| Scale | Finite vector, percent | Exactly 2 components for 2D or 3 for 3D; each component `0–1000%` in v1. Reject negative values (mirror) unless a later function explicitly opts into them. | Start reads current Scale; end comes from the preset/request. No implicit 100% reset on an existing layer. |
| Opacity | Number, percent | Scalar `0–100`. | Read current value for a generic function; entry/exit presets must state their intended endpoints (commonly 0→100 or 100→0). |
| Rotation | Number or vector, degrees | 2D Rotation is one scalar in `[-3600,3600]`; 3D Orientation is exactly 3 components with each in that range. Larger spins require an explicit function allowance. | Read current AE value; no implicit reset. |
| Stagger | Number, seconds | Finite `0 ≤ stagger ≤ comp.duration`; convert once to an integer frame offset. | `0` unless the preset provides a stagger default. All sequence members must use the same resolved comp frame grid. |
| Function-specific `parameters` | Declared in preset JSON, with type, units, default and range | Must satisfy that preset’s schema and the chosen function’s supported domain; reject unknown parameter names, NaN/Infinity, wrong vector lengths and implicit unit conversion. | Use only declared preset defaults. Unset required values fail preflight. |

Seconds are converted through the comp’s actual frame duration (`frameIndex = round(seconds / frameDuration)`, then `time = frameIndex × frameDuration`); do not accumulate floating-point frame increments. Staggered offsets use integer frame counts. Report both requested and resolved times/frames when quantization changes a value. A range or parameter that quantizes to zero frames is invalid for a movement that must occur.

### Idempotency and persistent operation records

`operationId` is only for tracing one attempt. Duplicate prevention uses a deterministic `idempotencyKey` plus readback, persisted in a project-local sidecar ledger:

```text
<project-root>/animation-engine-ledger.json
```

The ledger is proposed for Phase 3B; it is not created by this phase. It is scoped to the selected project root and exact canonical active AEP path. Each record stores:

- `idempotencyKey`: canonical signature of schema major, AEP path, logical comp/layer targets, `functionId` and version, normalized parameters, frame-resolved timing, easing, coordinate space, keyframe policy and replacement range.
- `operationId`, target names/types and IDs as diagnostics; IDs are re-resolved before every execution and are not assumed stable after revert/reopen.
- `status`: `prepared`, `applying`, `applied-unsaved`, `committed`, or `needs-reconciliation`.
- Before and expected-after fingerprints for each affected property, including key time/value, interpolation, ease and relevant expressions; comp structural snapshot IDs may supplement but cannot replace property fingerprints.
- Last verified project save identity (path and file hash when available), timestamps, and an error/readback note.

Before applying a request, the caller canonicalizes its normalized spec and looks up the key. For an existing `committed` or `applied-unsaved` record, it re-reads the live target properties. If the current readback exactly matches the recorded expected-after fingerprint, return a successful no-op; do not add keys again. If the record’s signature matches but readback differs, stop with `needs-reconciliation`.

Write `prepared` before mutation, then `applying`. After writes, read back every affected property. If the state matches the complete expected-after fingerprint, write `applied-unsaved`; after the AEP save is explicitly confirmed and the saved file identity is checked, mark `committed`. If the process stops after writes but before the ledger update, a rerun compares actual state with both the recorded before fingerprint and the expected-after plan: exact after means adopt as already applied; exact before means no operation landed and a fresh preflight can run; any partial/mixed state requires reconciliation. If the ledger is missing but the target property range already matches the planned after-state exactly, return a no-op with a `ledgerMissing` warning and offer to rebuild the record; if it is ambiguous, refuse.

The operation signature never relies on `operationId` alone. A project move, AEP path change, ambiguous target re-resolution, changed function version or changed normalized parameters produces a different signature and requires explicit reconciliation or a new operation. The ledger is a sidecar, not an atomic transaction with the AEP: readback is always authoritative, and unsaved AE state must remain distinguishable from a saved/committed result.

### Partial execution failure and recovery

Never re-send a failed write or batch until its actual state is classified. Recovery is a read-and-reconcile procedure:

1. Stop all further writes for that operation. Record the failing function/tool, step index if available, error, target AEP path, operation key, and whether a save was confirmed. Mark the ledger record `needs-reconciliation` when the outcome is uncertain.
2. Confirm the AE bridge with `check_setup`. If the connection is unavailable, relay its next steps and wait; do not attempt another write.
3. Re-confirm the exact active AEP and comp. Read every affected property with `get_keyframes` or `get_layer_full`, including key values, times, interpolation, easing, tangents, expressions, parent/target identity and layer state. Use `snapshot_comp`/`diff_comp` only for structural comparison; a structural diff does not verify property values.
4. Compare canonical readback to the preflight `beforeFingerprint` and planned `expectedAfterFingerprint`:
   - **Matches before exactly:** no intended property write landed. Re-run only after a fresh conflict check and preflight; update the ledger attempt record.
   - **Matches expected after exactly:** treat the operation as complete, write the appropriate ledger state, and do not replay it.
   - **Matches neither / is mixed:** treat it as partial. Identify exactly which of this operation’s keys landed and which pre-existing keys remain. Build a targeted reconciliation plan; do not clear the whole property or comp.
5. For a partial state, preserve the current AEP and take a recovery checkpoint before any repair. Remove/replace only keys whose ownership is proven by the operation fingerprint and whose exact times/properties are listed in the reconciliation plan. If ownership is ambiguous, stop for user review. A whole-comp checkpoint revert is not automatic because it may discard unrelated edits made after the checkpoint.
6. Read back again and compare with the intended state. Mark the ledger `committed` only after the AEP save is confirmed; otherwise leave `applied-unsaved` or `needs-reconciliation`. Report the before/current/expected states and any manual action needed.

`run_batch` stopping at an error does not mean earlier steps were rolled back. `run_jsx` can likewise leave writes made before its exception. A new attempt may use the original deterministic idempotency key only after this comparison; partial-state repair is a separate reconciled operation and must not be disguised as a retry.

### Function and preset mapping

Functions should be composed, not copied into preset files. A later preset configuration should point to a stable `functionId` and provide only preset-specific settings. The Storyboard Planner adds scene target and timing; the selected style may adapt supported parameter values and visual treatments.

| Existing preset | Reusable functions it is expected to compose |
| --- | --- |
| Text Reveal | `text.reveal` using Position/Opacity or a validated mask/path implementation. |
| Kinetic Type | transform functions (Position/Scale/Rotation/Tracking where supported) plus sequence timing. |
| Character Stagger | Text Animator creation plus range-selector/timing utilities. |
| Fade | Opacity keyframe function and transition timing. |
| Slide | Position function applied to coordinated scene groups plus boundary checks. |
| Zoom | Scale and focal Position/Anchor Point functions. |
| Shape Wipe | shape/mask path or transform function plus transition coordination. |
| Card Entrance | group/controller function plus Position/Opacity and optional Scale. |
| Carousel | group/controller Position, explicit holds, and sequence timing; Opacity only when the intended behavior calls for it. |
| Dashboard Reveal | grouped region Position/Opacity or matte operations plus sequencing. |
| Line Draw | shape Trim Paths property/keyframes, after validating a compatible path. |
| Geometric Motion | shape/group transforms and sequence timing. |
| Push-In / Pull-Out | Scale/Position for 2D; separately validated camera/null operations for perspective 3D. |
| Parallax | grouped planes, controller/Position relationships, and optionally a verified expression or 3D camera rig. |

## Proposed function categories and priority

Prioritize coverage of behavior already described by the 15 presets. Do not create one function per preset when a shared primitive is enough.

| Priority | Category | Initial scope | Preset coverage |
| --- | --- | --- | --- |
| P0 — foundation | Target/property validation; frame/time conversion; interpolation/ease mapping; keyframe read/write/retime policy; result/error reporting | Establish the contract before producing keys. | All 15. |
| P1 — core transforms | Position, Opacity, Scale; group/controller composition; explicit hold and sequence/stagger calculations | Basic transform primitives and coordinated multi-layer motion. | Text Reveal, Kinetic Type, Fade, Slide, Zoom, Card Entrance, Carousel, Dashboard Reveal, Geometric Motion, Push-In, Pull-Out, Parallax. |
| P1 — shape and text adapters | Text Animator/range-selector adapter; shape path/Trim Paths adapter | Implement only the documented property types and selector/path behaviors; read back exact state. | Character Stagger, Text Reveal, Shape Wipe, Line Draw, Geometric Motion, Dashboard Reveal. |
| P2 — advanced transforms | Rotation, spatial path controls and focal-point helpers | Add after the basic contract and conflict policy are proven. | Kinetic Type, Geometric Motion, Zoom, camera presets. |
| P3 — 3D/expression rigging | Camera/null rig and linked depth-plane functions | Defer until camera schemas, expressions and preview/performance are tested in a dedicated fixture. | Push-In, Pull-Out, Parallax. |

Target validation, frame conversion and easing/keyframe policy are P0. Position, Opacity and Scale are P1 because they cover most existing presets and are exposed directly. Rotation is lower priority because it appears as an optional treatment. Expressions and 3D camera rigs are last: they add dependency, compatibility, parenting and playback risks that are not necessary for most current presets.

## Proposed directory structure

Do not create these directories until Phase 3B is approved. Keep the animation library as user-facing specifications/configuration and put implementation code under `tools/`.

```text
tools/animation-engine/
├── README.md                 # runtime contract, invocation and safety rules
├── core/
│   ├── runtime.jsx           # public dispatcher; validates version and routes functionId
│   ├── validate.jsx          # request, target, type, range and conflict checks
│   ├── target.jsx            # resolve and verify comp/layer IDs and relationships
│   └── result.jsx            # normalized success, warning and error records
├── timing/
│   ├── frames.jsx            # seconds/frame conversion from actual comp settings
│   ├── easing.jsx            # validated interpolation/ease profiles
│   └── sequence.jsx          # holds, stagger and ordered segment calculations
├── transforms/
│   ├── position.jsx
│   ├── opacity.jsx
│   ├── scale.jsx
│   └── rotation.jsx          # later priority
├── groups/
│   └── controller.jsx        # validated parent/null group operations
├── text/
│   └── animator.jsx          # supported Animator properties and selector settings
├── shapes/
│   ├── trim-path.jsx
│   └── path-or-mask.jsx      # only after schema/compatibility tests
├── transitions/
│   ├── fade.jsx
│   └── slide.jsx
└── tests/
    ├── fixtures.md           # disposable project/comp fixture specification
    └── test-matrix.md        # inputs, expected state and visual evidence
```

All code files are `.jsx` source compatible with the `run_jsx` inline-library model; they are not ES modules and have no runtime imports. Avoid adding an `index.js`, npm manifest or bundler until an actual bridge feature requires one. `parameters.json` stays alongside each preset in `animation-library/`; the engine does not copy low-level function source into presets.

## Independent testing strategy

Test in a dedicated disposable animation-engine fixture project, never in a client AEP or the Phase 2E/2F integration project. The fixture should contain a small comp with one text layer, one shape/path with Trim Paths, one null/controller with parented children, and a known animated property. Use a separate comp or fresh fixture copy for each mutation test. Do not require third-party packages.

| Test area | Setup | Pass condition |
| --- | --- | --- |
| Input validation | Missing/unknown function ID; wrong type; out-of-range duration, distance, scale or easing; malformed target; invalid range. | Rejected before mutation with a specific error path and no new or changed keys. |
| Invalid layer and comp | Unknown IDs, checkpoint layer, wrong layer type, missing property, disabled/missing parent target. | Refusal before write; no fallback to a different similarly named layer. |
| Existing keyframe preservation | Keys and expressions before and after the planned range; same-time collision; existing key inside range. | Default `preserve` leaves all original keys, interpolation, ease, tangents and expressions untouched or refuses the conflict. Explicit `replaceRange` only changes the declared range and is verified by readback. |
| Frame-rate-aware timing | Fixtures at integer (24/25/30) and fractional (23.976/29.97) frame rates. | Key times align to actual comp frames; stated hold is not rounded shorter; report uses the resolved frame count and seconds. |
| Easing | Valid ease profiles, invalid names/influence, scalar and vector properties. | Valid interpolation and per-property ease read back as intended; bad influence/dimension/profile is rejected. Do not assume a Position vector needs the same ease array behavior as another property. |
| Repeatability | Run identical request twice; run after a user adds a conflicting key. | Second invocation reports already-applied/no-op or a clear conflict; never stacks duplicate keyframes silently. Any replace behavior requires an explicit policy. |
| Execution error handling | Wrong supported-property path after a successful preflight or a deliberately failing second operation in a disposable fixture. | Result identifies error and possible partial mutation; readback/diff identifies what landed; retry only after reconciliation. |
| Group and parent behavior | Parent at identity and at a keyed transform; opacity on child. | World-space transform and correction are read back; no assumption that parent opacity propagates. |
| Text and shape behavior | Short/long text, different selector units, open/closed paths and Trim Paths. | Animator/path properties read back; rendered examples show no clipping, broken path, or unsupported selector assumption. |
| Visual verification | Capture start, midpoint, end and hold; inspect native-resolution frames and a normal-speed preview. | Review record names the fixture and frames inspected; keyframe verification and visual verification are reported separately. A screenshot alone does not pass motion smoothness. |

### Recommended test order

1. Validate the request contract and time/ease calculations with no AE writes.
2. Run target/type checks and read-only preflight against the disposable fixture.
3. Implement and test one transform primitive at a time, reading back keyframes after each operation.
4. Test group/sequence behavior and retiming, then shape and text adapters.
5. Run repeatability and partial-failure scenarios against disposable copies.
6. Inspect representative screenshots and normal-speed playback in AE.
7. Only after these pass, map one preset to the function layer and try it on a dedicated internal demo project.

## Technical risks and decisions still open

- **Bridge variability:** tools are discovered dynamically. Phase 3B must use the installed schema, not this capability inventory, as the final contract.
- **Partial writes:** MCP `run_batch` is transactional in the sense that it stops at the first failing step, not that earlier writes roll back. `run_jsx` may also leave earlier writes applied after an error. Preflight, checkpoints, readback and careful retries are core design requirements.
- **Keyframe semantics:** adding a key at an occupied time, setting a value on an animated property, selector units, shape contents and localized property names require real fixtures and readback. No replace semantics should be guessed.
- **Layer identity:** layer IDs can change after revert, duplicate, or project reopen. Re-resolve IDs every execution and fail on ambiguous name-based lookup.
- **Parenting:** AE may rewrite transforms when parenting; 3D/camera corrections have documented limits. Group operations need tests at rest and across keyed parent transforms.
- **Fractional frame rates:** convert with actual comp `frameDuration`, avoid cumulative floating-point time stepping, and verify the tool’s returned key times.
- **Expressions and performance:** expressions run per frame and can become invalid or expensive. Keep them out of simple authored sequences; add only to an advanced, tested function.
- **Visual validation:** structural/keyframe readback cannot prove that the animation looks smooth at playback speed. The caller must distinguish verified values from verified visual output.
- **Preset schema extension:** existing `parameters.json` files describe parameters but do not yet map to an implementation `functionId`. Propose that mapping only in a later approved preset-schema step; do not rewrite the 15 presets in this phase.

## Proposed implementation sequence

1. Approve the function envelope, target/keyframe policy and error semantics.
2. Build the fixture and test matrix before the first engine function.
3. Implement P0 validation, target resolution, frame conversion, ease mapping and readback utilities.
4. Add Position, Opacity and Scale functions, then group/controller and sequence primitives.
5. Add Fade/Slide composition helpers and the Text Animator and shape Trim Paths adapters needed for current presets.
6. Add Rotation and advanced 2D focal-point helpers; defer 3D camera/parallax until tested.
7. Add a small preset-to-function mapping in an approved schema update, without copying implementation logic into presets.
8. Verify in the isolated fixture and an internal demo project before any use in a client project.

**Decision requested:** approve or revise this bridge-driven `.jsx` library architecture and the proposed priority order before Phase 3B implementation begins.
