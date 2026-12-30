# Phase 3B — Animation Core Implementation Report

## Scope and target

Implemented the first reusable AE animation core for Position, Opacity and Scale. The only After Effects project used was `projects/animation-engine-fixture/animation-engine-fixture.aep`, confirmed active by `get_project_summary` before execution. A pre-implementation copy is `animation-engine-fixture-before-phase-3b.aep`. `Comp 1` remained at zero layers.

The code is ExtendScript-compatible `.jsx` loaded through the inspected `run_jsx` `libraries` interface. It uses no installed package or external runtime. The implementation executes direct property key writes inside JSX and uses the bridge `ease()` helper for AE ease dimensions. The bridge can leave partial changes after a failure; no transaction rollback is claimed.

## Implemented functions and support

- `transform.position`: 2D/3D vectors, explicit comp or parent coordinate space, no implicit conversion.
- `transform.opacity`: scalar 0–100 percent.
- `transform.scale`: 2D/3D percentage vector, uniform scalar only when `uniform:true`, plus non-uniform vector scaling.
- Core validation, target identity, frame quantization, hold ceiling, easing profiles, sequence frame offsets, property readback, persistent sidecar idempotency and failure classification.
- `preserve` refuses already-keyed properties before ledger/property writes. `append` requires start after the last key and readback verifies prior keys. `replaceRange` requires a live checkpoint for the target comp and only replaces keys inside the declared range.
- Each call confirms the exact active AEP path and resolves current IDs. Comp and layer names must be unique; IDs are used to execute and names form the persistent logical target signature.

## Live MCP operations used

`check_setup`, `get_project_summary`, `list_comps`, `list_layers`, `create_comp`, `create_text_layer`, `create_shape_layer`, `create_null_layer`, `parent_layer`, `add_keyframe`, `set_expression`, `get_keyframes`, `get_layer_full`, `checkpoint_comp`, `list_checkpoints`, `run_jsx`, and `screenshot_frame`.

The live `run_jsx` description confirmed absolute `.jsx` library inlining and per-call evaluation. The implemented preflight also called `OPS.list_checkpoints` and verified the returned checkpoint belonged to the selected composition.

## Fixture and test results

The fixture has 29.97 and 24 fps comps, text/shape/null targets, parent-child relationship, existing keyframes, and an expression-driven Opacity property. Test details and evidence are in [`test-matrix.md`](../../../tools/animation-engine/tests/test-matrix.md).

- 18 checks passed, including Position/Opacity/Scale writes, easing and frame readback, invalid requests, preserved existing keys, repeat no-op, stale ledger detection and checkpoint-limited range replacement.
- A controlled injected failure after the first key write was read back and marked `needs-reconciliation`. No blind retry or automatic repair occurred. That one partial key remains on `Fixture Partial Failure Target` as evidence.
- One contact sheet was captured and inspected at 0.5005, 0.75 and 1.001 seconds. The text exits frame because the test intentionally supplied a parent-space endpoint that was too large for the centered parent; the engine did not convert it to comp space. Normal-speed playback was not checked.
- An expected-project mismatch probe that named the protected Phase 2E AEP was rejected by automatic approval review before execution. No alternate probe was attempted.
- The fixture AEP was saved successfully. No render was produced or validated.

## Ledger state and limitations

The project-local `animation-engine-ledger.json` is valid JSON and was read/written by the tested JSX runtime. It contains applied, committed, prepared and reconciliation records. Identical requests matched live readback and did not add keys. The ledger's save check uses AE's clean/dirty state plus file length and modification time; the inspected bridge does not expose a project file hash. The engine does not save the AEP automatically.

The `prepared` records correspond to refused existing-key and same-time operations and indicate no AE property changes. `needs-reconciliation` records are the intentionally changed stale-state case and injected partial failure. Do not replay either request until the fixture properties and ledger are reconciled.

3D target animation, fractional-parent conversions, playback smoothness, restart/reopen recovery, ledger corruption recovery, and codec/render behavior were not tested. This phase does not implement Rotation, camera, expressions, Text Animator, Trim Paths, preset integration, or project opening. No existing preset, Skill, visual style or Phase 2 project was modified.

## Next step

Review this core and decide whether to approve its recovery limits before Phase 3C. Reconcile the two `needs-reconciliation` fixture records before reusing those targets. Keep this fixture separate from production projects.
