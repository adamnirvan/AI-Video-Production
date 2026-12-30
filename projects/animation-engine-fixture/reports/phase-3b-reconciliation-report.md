# Phase 3B Reconciliation and Playback Report

**Result:** Approved reconciliation completed on the fixture only. No animation operations were replayed.

## Target and safeguards

- Active and saved project: `projects/animation-engine-fixture/animation-engine-fixture.aep`.
- Verified project identity by `get_project_summary` and a path guard in JSX before both mutation and save.
- Target comps/layers were rechecked immediately before mutation: comp 13 `AEANIM_FIXTURE_2997`, layer 37 `Fixture Shape Opacity Target`; comp 25 `AEANIM_FIXTURE_24`, layer 64 `Fixture Partial Failure Target`.
- `Comp 1` remains at 0 layers. Phase 2E/2F hashes are unchanged.
- The original pre-Phase-3B backup remains present and unchanged.

## Exact reconciliation

Only these two property edits were made:

1. Comp 13, layer 37, Transform > Position: key 2 at `1.001001001001` s changed from `[405,145,0]` to `[400,140,0]`. Its time, Bezier interpolation, temporal ease, spatial tangents, and flags read back unchanged. Key 1 remained `[460,180,0]` at `0.5005005005005` s.
2. Comp 25, layer 64, Transform > Position: removed the single partial key at `0.5` s with value `[100,100,0]`. Readback returned zero keys. The layer and all other fixture properties remain.

No other existing keyframes or properties were edited. Direct MCP keyframe readback confirmed the untouched Position, Opacity, and Scale records still match their recorded expected states; the range and append supersession relationships remain intact.

## Ledger

The 13 pre-existing operation records were resolved without replay:

- 6 records marked `committed` after matching live state and saving.
- 2 historical refusals marked `rejected-no-write`.
- 2 older operations marked `superseded` by their later append/range operation.
- 1 partial-failure record marked `reconciled` after its one owned key was removed.
- 2 records already `committed` stayed unchanged.

The separate playback smoke test added 3 operation records, verified each via AE keyframe readback, and marked them `committed` after save. Ledger total: 16 records; no `prepared`, `applying`, `applied-unsaved`, or `needs-reconciliation` records remain. `animation-engine/README.md` now describes the three manual terminal audit statuses; they are not runtime execution results, and those operations must not be replayed.

## Backups and hashes

| File | SHA-256 | Purpose |
|---|---|---|
| `animation-engine-fixture-before-reconciliation.aep` | `622F4CA3B1E8E204BA92C7A2158B016F2BAD33AFAB7016A389C1162AF965A275` | Exact copy of the fixture before reconciliation; verified equal to source at creation. |
| `animation-engine-fixture-phase-3b-clean.aep` | `80DBE141E4D36501E46B06097A8557B12AF3070B12E6D010BAB327817ABD5DD7` | Saved post-reconciliation checkpoint, created before playback-comp additions; verified equal to the saved fixture at creation. |
| `animation-engine-fixture-before-phase-3b.aep` | `6B4B2A4CF868DC7683DD307D83027B3E76DEAE9339536E4FEA80BBF6DAFC7B98` | Original pre-Phase-3B backup; unchanged. |
| `animation-engine-fixture.aep` | `26A7C77C82CB1896D546A26D1C838198262254A3DC6A8BA9E34B1CB2A5A8AA57` | Final fixture after saving the playback smoke-test comp. |

## Normal-speed playback smoke test

Created `PHASE_3B_Playback_Smoke` (640 × 360, 24 fps, 2 seconds) with one text layer. The engine applied Position `[30,180]` → `[80,180]`, Opacity `0` → `100`, and Scale `[80,80]` → `[100,100]`, each from `0.25` s to `1.0` s. MCP readback showed two eased keys per property. In the After Effects UI, preview ran at 24 fps with frame skip 0; the text visibly moved, faded in, and scaled. Playback was stopped after the preview. No render was produced; render validation is therefore not claimed.

## Verification notes and limits

- After Effects and the MCP bridge passed `check_setup`; the active AEP path remained the fixture.
- The saved fixture reports clean (`dirty: false`) after save. The clean checkpoint is the post-reconciliation state before the later smoke-test comp; the final active fixture includes that isolated test comp.
- One supplemental JSX ledger traversal returned empty fingerprints for several properties despite direct `get_keyframes` reads showing their expected keys. It was not used to make changes or establish agreement; direct MCP reads for each fixture property were used instead. This points to a limitation in that supplemental traversal, not a live keyframe discrepancy.
- Playback was visually inspected in AE, but there is no rendered output to inspect. The smoke test is a compact engine check, not a visual-quality review.
- No Phase 3C work was started.
