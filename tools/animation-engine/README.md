# Animation Engine

This is the first ExtendScript-compatible animation runtime for the AE MCP `run_jsx` bridge (engine version 0.2.0). It is small, dependency-free, and intended for inspectable keyframe operations. The initial release supports only `transform.position`, `transform.opacity`, and `transform.scale`.

## Runtime and invocation

`run_jsx` inlines each absolute `.jsx` path in the `libraries` array before the `code` body. The files are evaluated on every call; no persistent JavaScript module registry or package loader is assumed. The request is supplied to `AEAnim.apply(request)` in the call body. Use current comp and layer IDs from live reads, never IDs cached across a project reopen.

Load in this order:

```text
core/result.jsx
core/target.jsx
timing/frames.jsx
timing/easing.jsx
timing/sequence.jsx
core/validate.jsx
core/ledger.jsx
transforms/common.jsx
transforms/position.jsx
transforms/opacity.jsx
transforms/scale.jsx
core/runtime.jsx
```

Example (replace paths and IDs with verified live values):

```js
run_jsx({
  libraries: ["C:/workspace/tools/animation-engine/core/result.jsx", "...remaining files in the order above..."],
  code: "return AEAnim.apply({schemaVersion:'1.0',operationId:'fixture-pos-001',functionId:'transform.position',target:{projectPath:'C:/workspace/projects/animation-engine-fixture/animation-engine-fixture.aep',compId:123,layerId:456},coordinateSpace:'comp',timing:{startSeconds:0.5,durationSeconds:0.5,frameRate:29.97},parameters:{to:[420,180]},easing:{profile:'easeOut',influence:65},keyframePolicy:'preserve'});"
});
```

Use a JSON-safe request literal in real calls. The example's IDs, path, dimensions and timing are illustrative. `run_jsx` only returns a value when the script explicitly uses `return`. A returned `ok:false` or a thrown error does not imply rollback; inspect the actual property and ledger before another attempt.

## Request contract

Every request requires `schemaVersion: "1.0"`, one supported `functionId`, and `target.projectPath`, positive `target.compId` and `target.layerId`. `operationId` is optional and generated when omitted; it remains diagnostic only. `target.projectPath` must exactly match the saved active AEP path after Windows path normalization. The target is resolved by live IDs for every call.

`timing.startSeconds` is finite and non-negative. `timing.durationSeconds` is finite and positive; it is rounded up to at least one frame. The actual comp `frameDuration` controls all key times. Optional `frameRate` must match the comp within 0.001 fps. Optional `holdSeconds` is non-negative, rounded up, and must fit after the movement; the final key holds its value. Parameters are `from` and `to`; omitted `from` reads the property at the resolved start time. Position is a finite 2D/3D pixel vector. Opacity is a scalar percentage in 0–100. Scale is a 2D/3D percentage vector in 0–1000; scalar uniform scale is accepted only with `uniform: true`. For 2D Position and Scale, the public request has two components; AE's scripting property returns three, so Position pads Z with zero and Scale preserves the existing Z scale.

Position requires `coordinateSpace: "comp"` for an unparented layer or `"parent"` for a parented layer. The engine does not convert between those spaces. Scale and Opacity operate in the layer's own transform/property space and accept omitted `coordinateSpace` or `"layer"`. Inputs must match the property's dimensionality. Optional `target.expectedLayerType` can be `text`, `shape`, `null`, or `av`; the active project must have unique comp and layer names for a stable operation signature, although actual execution still targets current numeric IDs. Position values are limited to ±4 times the larger comp dimension unless a future function declares an overscan allowance.

Easing is one of `linear`, `easeIn`, `easeOut`, and `easeInOut`. Eased profiles use 65% influence unless overridden within 0.1–100%. The implementation uses the bridge's `ease()` helper, which probes AE's required ease dimensions; it does not derive those dimensions from vector length. The function applies one move profile across start and end keys, with speed values derived from the endpoint delta and duration.

`keyframePolicy` defaults to `preserve`. In this initial implementation it refuses any already-keyed property because inserting keys can change an existing interpolation segment. `append` requires the new start to be after the last key by at least one frame. `replaceRange` requires an explicit range containing both new key times and a caller-supplied verified `checkpointId`; it removes only keys in that interval. Expressions are refused. Existing keys outside a replace range are retained and included in readback.

## Result and validation

The returned object includes `operationId`, `functionId`, target, validation result, planned and applied changes, warnings, errors, property readback and `recoveryStatus`. Validation and target checks finish before property writes. Property match names, expression state, dimensions, comp timing, ranges and policy conflicts are checked. Unsupported function IDs return an error without mutation.

Readback is property-level: key times, values, interpolation types, temporal ease and expression state. This is separate from structural checks and visual review. A screenshot does not validate keyframe values or playback smoothness.

## Ledger and recovery

The ledger is `<project root>/animation-engine-ledger.json`. It stores schema version, canonical AEP path, an operation signature based on normalized request values and timing, diagnostic `operationId`, target names/IDs, status, before-state fingerprint, expected-after plan/fingerprint, attempts, timestamps, and recovery readback. `operationId` alone never prevents duplicates.

The ledger must be readable JSON before execution; if JSON support is unavailable, the file is malformed, or project identity differs, the function stops before any property mutation. Writes use a temporary file and a `.bak` recovery copy. Runtime-created states are `prepared`, `applying`, `applied-unsaved`, `committed`, and `needs-reconciliation`. Reconciliation may also assign the terminal audit states `rejected-no-write`, `superseded`, or `reconciled`; these are manual ledger resolutions, not runtime execution results. Do not replay operations with these audit states. Readback matching the recorded after fingerprint makes an identical repeat a no-op. An interrupted `applying` record is compared with its before state and expected key plan; a mixed state is marked for reconciliation and is never blindly replayed.

After property writes, the status is `applied-unsaved`. A later identical request can promote it to `committed` only when live keyframes still match and After Effects reports the project clean; the record captures saved file length and modified time. The bridge does not expose a file hash through the inspected interface, so this is a save-state check, not cryptographic proof. The engine does not save the AEP automatically. If the sidecar update itself fails, inspect both the project and `.bak` before proceeding.

On any failure, stop writes and read `get_keyframes`/`get_layer_full` or the returned property readback. Compare live state with the before fingerprint and operation plan. Exact before means a fresh preflight is required; exact after may be adopted by the ledger; partial/mixed state requires targeted reconciliation. Do not clear the property or rerun an uncertain operation.

## Scope limits

No Rotation, 3D/camera, expressions, Text Animator, Trim Paths, preset mapping, cross-project opening, render, or visual-design behavior is implemented. Position, Opacity and Scale are the only registered functions. `timing/sequence.jsx` provides a pure frame-offset helper and is not yet a dispatched animation operation. Function files are source code, not a claim of a tested `.ffx` preset.

## Fixture and test evidence

See [`tests/fixtures.md`](tests/fixtures.md) and [`tests/test-matrix.md`](tests/test-matrix.md). The fixture is the only allowed AE target for this phase. The Phase 2E and Phase 2F project files must remain untouched.
