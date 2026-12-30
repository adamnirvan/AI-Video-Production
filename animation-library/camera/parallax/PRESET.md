# Parallax

**ID:** `ae.anim.camera.parallax.v1`  
**Name:** Parallax

## Purpose and use

Create a restrained sense of depth by moving separated visual planes at different rates. Suitable for layered illustrations, title scenes, and still-image treatments with clear foreground/background separation.

## Visual behavior

Foreground, subject, and background shift by different amounts around a shared focal composition. The effect should imply depth without making the scene feel like unrelated cutouts.

## Required layers

- At least two separated image/shape planes; three planes are preferable for clear depth.
- Optional 3D camera or parent null.
- Background coverage beyond the frame when motion reveals edges.

## Animation properties

Layer Position in 2D or 3D; optional camera/null Position. Relative depth factor controls each plane’s travel. Opacity and blur are not required.

## Parameters

See [parameters.json](parameters.json) for duration, camera travel, per-plane depth factors, and overscan.

## Timing and easing

Use one slow, coherent camera move. Keep relative plane travel small and smooth. Settle all planes together; avoid independent ease curves that make layers look detached.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Separate planes, name them by depth, and animate a camera/null or coordinated positions. Expressions can be appropriate to link each plane’s offset to one controller multiplied by a depth factor, but use them only when relationships need to stay editable; otherwise use visible keyframes.

## Compatibility

Requires clean layer separation and adequate edge fill. 3D camera use changes perspective and may reveal gaps; 2D offsets remain flatter but can still expose boundaries. Check 3D switches, collapse transformations, and depth-of-field settings.

## Validation

Inspect edges throughout the move, not only at endpoints. Confirm plane ordering, coherent focal point, covered backgrounds, no visible cutout seams, and restrained depth difference.

## Common failures

- Gaps or duplicated pixels appear around the subject.
- Foreground motion is exaggerated relative to the background.
- Layer separation creates visible halos or mismatched lighting.
- Expressions refer to renamed/missing controllers or layers.

## Suggested combinations

Pair with `push-in` for a focused move or `pull-out` to reveal more layered context. Do not combine with a strong independent geometric move on every plane.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
