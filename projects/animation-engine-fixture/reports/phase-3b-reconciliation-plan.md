# Phase 3B Post-Implementation Reconciliation Plan

**Status:** Approved and executed. See [the reconciliation report](phase-3b-reconciliation-report.md).

## Verified target and evidence

- Active project: `projects/animation-engine-fixture/animation-engine-fixture.aep`.
- Project is currently clean (`app.project.dirty === false`). `Comp 1` remains empty.
- The original pre-Phase-3B backup is present and unchanged. No Phase 2E/2F AEP is targeted.
- Ledger has 13 records. Read-only JSX readback compared every record's before/expected-after fingerprint against current values, interpolation, temporal easing and expression state. `get_keyframes` also confirmed spatial tangents and flags for the affected Position properties.

## Current ledger reconciliation

| Operation | Current ledger state | Live property result | Proposed ledger resolution |
|---|---|---|---|
| `t01-position-2997` | `applied-unsaved` | Exact expected-after fingerprint matches. | Mark `committed` after final AEP save verification. No key changes. |
| `t02-opacity` | `applied-unsaved` | Exact expected-after fingerprint matches. | Mark `committed` after final AEP save verification. No key changes. |
| `t03-scale` | `applied-unsaved` | Exact expected-after fingerprint matches. | Mark `committed` after final AEP save verification. No key changes. |
| `aeanim-1798565576651-467895` | `prepared` | This preserve-policy attempt was refused without a write. Its historical before fingerprint no longer matches because later operations added/replaced keys on the same property. | Mark `rejected-no-write`; store refusal reason and current observed fingerprint. No key changes. |
| `t01-position-final` | `needs-reconciliation` | Position at 1.001001001 s is `[405,145,0]`; expected-after value is `[400,140,0]`. First key at 0.5005005 s and all key metadata match. | Restore only the second key's value to `[400,140,0]`; preserve time, interpolation, ease, tangents and flags. Verify the full fingerprint, then mark `committed`. |
| `t02-opacity-final` | `committed` | Exact expected-after fingerprint matches. | Keep unchanged. |
| `t03-scale-final` | `applied-unsaved` | Its two expected keys remain, followed by two later keys from `scale-nonuniform-append`; therefore its whole-property fingerprint is superseded. | Mark `superseded` by `scale-nonuniform-append`. Do not alter Scale keys. |
| `t09-position-24fps` | `applied-unsaved` | Exact expected-after fingerprint matches. | Mark `committed` after final AEP save verification. No key changes. |
| `t10-append` | `applied-unsaved` | Its keys at 1.501501502 and 2.002002002 s were replaced inside the later explicit range operation `t-replaceRange`; the remaining keys are intact. | Mark `superseded` by `t-replaceRange`. Do not alter Position keys. |
| `t-replaceRange` | `committed` | Exact expected-after fingerprint matches. | Keep unchanged. |
| `t11-same-time` | `prepared` | Same-time append was refused before mutation; current fingerprint exactly matches its recorded before fingerprint. | Mark `rejected-no-write`; store refusal reason/current fingerprint. No key changes. |
| `scale-nonuniform-append` | `applied-unsaved` | Exact expected-after fingerprint matches. | Mark `committed` after final AEP save verification. No key changes. |
| `t14-injected-partial` | `needs-reconciliation` | The only Position key is at 0.5 s, value `[100,100,0]`; before fingerprint had no keys and expected-after was never completed. | Remove only this identified key after rechecking its time/value and layer identity. Verify the property returns to the recorded empty-key before state, then mark `reconciled` with the targeted-compensation note. Do not delete the layer. |

## Proposed execution order after approval

1. Recheck `check_setup`, active AEP path, comp/layer identities, and the exact two affected key states. Create a new pre-reconciliation AEP copy named `animation-engine-fixture-before-reconciliation.aep`; do not replace the existing pre-Phase-3B backup.
2. Apply only the two approved property changes: restore the stale endpoint value on `Fixture Shape Opacity Target` Position, and remove the single owned partial key on `Fixture Partial Failure Target` Position.
3. Read back the full affected properties. Confirm the restored Position key kept its interpolation, ease, tangents and flags; confirm the partial target has no keys. Reconfirm all other records' exact expected/current fingerprints.
4. Update the ledger without replaying any animation. Add terminal statuses `rejected-no-write`, `superseded`, and `reconciled` so historical refusals, later supersession, and targeted compensation are not left as misleading `prepared`/`applied-unsaved`/`needs-reconciliation` states. Record `supersededBy`, refusal/resolution reason, final observed fingerprint, and timestamp as applicable. Promote exact matching saved records to `committed`.
5. Save the fixture AEP, verify it is clean, and create a separate post-reconciliation copy named `animation-engine-fixture-phase-3b-clean.aep`. Do not overwrite `animation-engine-fixture-before-phase-3b.aep`.
6. For motion playback, create a separate short smoke-test comp within the fixture, with visible text and Position, Opacity and Scale motions. Play a short segment at normal speed in After Effects and record whether playback is visually smooth. If an available render template can produce a short preview without overwriting an existing file, render to a new path under `renders/previews/` and inspect it; otherwise record render as unavailable. This smoke-test comp does not alter the reconciled records above.

## Risks and boundaries

- Restoring the stale endpoint changes one value on an existing key. The plan preserves its timing and all key metadata.
- Removing the partial residue deletes one key only; the operation record proves it is the sole key written by the injected failure.
- Superseded and rejected records receive ledger-only updates. Their live properties are left untouched.
- The normal-speed test and render are separate from reconciliation and will use only the fixture AEP. No Phase 2E/2F project, `Comp 1`, preset, Skill, or client AEP will be modified.
- If a fresh read differs from the states in this plan, stop and revise the plan before any write.
