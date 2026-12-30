# Animation Engine verification matrix

`Pass` means the described check ran and matched the expected behavior. Keep structural, keyframe and visual results separate.

| ID | Input / setup | Expected behavior | Actual result / evidence | Status |
|---|---|---|---|---|
| T01 | Position to `[400,140]`, 29.97 fps, 0.5 s start + 0.5 s duration, 2D comp-space shape target | Two keys on frames 15/30, ease-out, readback values match | Frames 15 and 30 at 0.5005005/1.0010010 s. AE readback `[460,180,0]` → `[400,140,0]`, Bezier and ease recorded. | Pass |
| T02 | Opacity 100 → 45, 24 fps, 0.5 s start + 0.5 s duration | Two scalar keys, linear interpolation | Keys at 0.5/1.0 s, values 100/45, linear interpolation. | Pass |
| T03 | Scale scalar 110% with `uniform:true`; later append vector `[120,90]` | Uniform expands; vector stays non-uniform; old keys remain | Uniform read back `[110,110,100]`; appended readback `[120,90,100]`; prior keys and metadata stayed intact. | Pass |
| T04 | Unknown `functionId` | Reject before mutation | `function.unknown`, no ledger or property write. | Pass |
| T05 | Positive `layerId` absent from target comp | Reject before mutation | Missing ID refused with `no-mutation`; no property readback changed. | Pass |
| T06 | `expectedLayerType: text` for a shape layer | Reject before mutation | Type mismatch refused with `no-mutation`. | Pass |
| T07 | Wrong coordinate space and 3-component vector for a 2D target | Reject before mutation | Both coordinate-space and dimensionality errors returned. | Pass |
| T08 | Opacity 101, Scale 1200, unknown parameter `units`, and requested 30 fps in a 24 fps comp | Reject range, unknown fields, and fps mismatch before write | Four specific validation errors returned. | Pass |
| T09 | Requests in 24 fps and 29.97 fps compositions | Quantize to actual comp frame grid | 24 fps keys at 0.5/1.0 s; 29.97 fps keys at frames 15/30 and 0.5005005/1.0010010 s. | Pass |
| T10 | Existing Position keys at 0 and 1 s; try `preserve`, then append after the last key | Preserve refuses existing animation; append keeps old values and metadata | Preserve refused and readback showed original two keys. Append added two later keys; original values, times, interpolation and ease were unchanged. | Pass |
| T11 | Append with start quantizing to the existing last key time | Refuse same-time collision | Refused; readback remained at four keys. | Pass |
| T12 | Repeat an identical normalized Position request | Second call is a no-op, without duplicate keys | Returned `already-applied-no-op`; key count remained two. | Pass |
| T13 | Change the end key after a recorded request, then repeat that request | Mark stale ledger for reconciliation; do not write | Returned `needs-reconciliation`; key count stayed unchanged. Altered value `[405,145,0]` remains as fixture evidence. | Pass |
| T14 | Inject an exception after the first key write on a dedicated disposable layer | Read back landed state, mark partial, and do not retry | Returned one landed key and `partial-or-unknown`; the approved reconciliation removed only that key, verified zero Position keys, and marked the record `reconciled`. | Pass |
| T15 | Read Position, Opacity, Scale and existing-key properties after tests | Values, times, interpolation, ease and expression state match AE | Engine results and MCP `get_keyframes` readback agreed. Expression-driven Opacity was refused before writes. | Pass |
| T16 | Screenshot at 0.5005, 0.75 and 1.001 s | Inspect representative frames; playback evidence separate | Contact sheet captured. Text exits frame because the supplied parent-space endpoint `[420,180]` was relative to a centered parent; engine did not convert it to comp space. Normal-speed playback and render were not checked. | Partial |
| T17 | Invalid easing profile `bounce` and influence 101 | Reject before mutation | Both returned specific validation errors. | Pass |
| T18 | `replaceRange` with a real checkpoint, then a nonexistent checkpoint ID | Verify target-comp checkpoint before replacement; reject missing ID | Range replacement used checkpoint 48 and replaced only keys in the declared range. A later 99999 checkpoint request was rejected before mutation. | Pass |
| T19 | Expected-project identity mismatch probe naming Phase 2E AEP | Refuse before any mutation | Automatic approval review rejected the call because the request named the protected Phase 2E AEP. It did not execute. No alternate probe was attempted. | Blocked |
| T20 | `sequenceFrames(4, 0.1, 1/24)` | Return integer frame offsets | Returned `[0,2,4,6]`. | Pass |
| T21 | Normal-speed fixture playback with Position, Opacity and Scale | At comp frame rate, visibly inspect all three properties together | `PHASE_3B_Playback_Smoke` played in AE at 24 fps, skip 0. Position, Opacity and Scale each had two eased keys from 0.25 to 1.0 s; moving/fading/scaling text was visible during playback. No render. | Pass |

## Execution record

- AE version: not exposed by the available MCP summary.
- Live schemas inspected: `run_jsx`, composition/layer creation and listing, parent, keyframe add/read, checkpoint, project summary, and screenshot.
- Fixture AEP: `projects/animation-engine-fixture/animation-engine-fixture.aep`.
- Test date: 2026-12-30.
- Summary: Core checks passed; T14 is reconciled and T21 covers normal-speed playback. T16 remains partial because it records the earlier screenshot-only test. T19 was blocked by automatic review. No render was produced.
