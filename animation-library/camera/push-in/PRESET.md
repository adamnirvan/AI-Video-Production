# Push-In

**ID:** `ae.anim.camera.push-in.v1`  
**Name:** Push-In

## Purpose and use

Increase visual emphasis by moving toward a subject or a focal point. Suitable for a reveal, interview emphasis, or controlled focus change.

## Visual behavior

Framing gradually tightens while the focal point remains composed. This can be a true camera move in a 3D scene or a 2D scale/position move on footage or a precomp; choose based on scene structure.

## Required layers

- A 2D footage/precomp layer or a 3D scene with camera and subject layers.
- Optional null controller for a multi-axis camera rig.

## Animation properties

2D: Scale and Position on footage/precomp. 3D: Camera Position/Zoom or a parent null, with subject depth and parallax considered.

## Parameters

See [parameters.json](parameters.json) for duration, scale/dolly amount, and focal point.

## Timing and easing

Use a gradual move with gentle ease-in/out. A push-in can finish with a settle, but avoid excessive overshoot. Hold the final framing long enough to register the emphasis.

## Implementation approach

**Primary: keyframe-based.** Keyframe 2D Scale/Position for a flat source, or camera/null properties in a designed 3D scene. Expressions are not needed for one authored move. Do not call a 2D scale-up a true perspective camera move.

## Compatibility

Check source resolution, crop, 3D layer switches, camera of interest/orientation, depth of field, and motion blur. 2D scaling may soften raster footage; 3D movement can expose occlusion or depth issues.

## Validation

Inspect the framing at start, midpoint, and end. Confirm the focal point stays intentional, no edges are exposed, focus/blur remains appropriate, and the output crop remains usable in target formats.

## Common failures

- Scale occurs around a poor anchor and drifts from the subject.
- Source becomes soft or crop edges become visible.
- Camera move reveals missing background or awkward parallax.
- Move is too subtle to read or too strong for the tone.

## Suggested combinations

Use with `parallax` for separated depth planes or `text-reveal` after the move settles. Avoid pairing with a second independent zoom transition.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
