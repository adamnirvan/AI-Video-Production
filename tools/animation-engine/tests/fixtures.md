# Animation Engine test fixture

## Project identity

- Project directory: `projects/animation-engine-fixture/`
- Primary AEP: `animation-engine-fixture.aep`
- Immutable pre-implementation checkpoint copy: `animation-engine-fixture-before-phase-3b.aep`
- `Comp 1` is retained untouched and must remain at zero layers.

## Dedicated compositions and current layers

The fixture contains two named test comps, separate from `Comp 1`:

- `AEANIM_FIXTURE_2997`: 640 × 360, actual AE rate 29.9700012207031 fps, duration 4.004004 s.
- `AEANIM_FIXTURE_24`: 640 × 360, 24 fps, duration 4 s.

The 29.97 comp has `Fixture Text Position Target` parented to `Fixture Controller Scale Target`, `Fixture Shape Opacity Target`, and `Fixture Existing Keyframes Target` with known Position keys. The 24 fps comp has `Fixture 24fps Position Target`, `Fixture 24fps Opacity Target`, `Fixture 24fps Scale Target`, and `Fixture Partial Failure Target`. A `value` expression is present on the 29.97 comp's controller Opacity; the engine correctly refuses expression-driven properties.

The partial-failure target intentionally retains one key written by the injected failure test. Its ledger record is `needs-reconciliation`. Do not replay that operation. `Comp 1` remains at zero layers.

## Safety and reset

1. Run `check_setup` and `get_project_summary`; require the active path to equal the primary AEP above.
2. Resolve comp/layer IDs fresh. Do not trust IDs after a revert/reopen.
3. Use the pre-implementation AEP copy as the recovery source. Do not overwrite it.
4. Before a `replaceRange` test, create and verify a comp checkpoint and pass its returned ID. A checkpoint was created for the tested range replacement. Do not use range replacement as a cleanup shortcut.
5. Record before/after keyframe readback. If an operation fails, stop and classify the live state before any retry.

## Evidence boundary

The test matrix distinguishes source/static checks, AE structure, property/keyframe readback, and visual inspection. A screenshot is not evidence of easing metadata or smooth playback. A visual claim requires at least representative frames and normal-speed preview; no render claim is made unless a render is actually produced and inspected.
