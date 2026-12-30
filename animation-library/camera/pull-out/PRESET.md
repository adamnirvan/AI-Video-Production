# Pull-Out

**ID:** `ae.anim.camera.pull-out.v1`  
**Name:** Pull-Out

## Purpose and use

Widen the frame to reveal context around a subject. Suitable for scene-setting, moving from detail to environment, or giving an ending more space.

## Visual behavior

Framing gradually widens while the intended subject remains anchored. Use a true camera move for designed depth or a 2D scale/position move for flat footage or artwork.

## Required layers

- A 2D footage/precomp or 3D scene with camera and subject layers.
- Optional null controller or background layers if the wider frame requires them.

## Animation properties

2D: Scale and Position. 3D: Camera Position/Zoom or parent null; adjust depth only when the scene supports it.

## Parameters

See [parameters.json](parameters.json) for duration, scale end, and optional camera travel.

## Timing and easing

Use a smooth continuous move, often with a gentle ease-out into the wider composition. Keep the final frame stable. Avoid revealing context faster than the viewer can parse it.

## Implementation approach

**Primary: keyframe-based.** Animate a 2D layer or precomp transform, or camera/null properties in a 3D scene. If the wider view needs new background, create or identify it before moving; do not assume hidden pixels exist.

## Compatibility

Check source bounds, background coverage, camera depth, layer visibility, and target aspect ratios. Pulling out may reveal edges or missing set extensions. Depth-of-field changes can affect focus and require a deliberate decision.

## Validation

Inspect the entire move and the final wider frame. Confirm all newly visible regions are intentional, no source boundary is exposed, and subject size/placement supports the story.

## Common failures

- Empty or repeated background appears at the frame edges.
- Subject loses prominence or drifts off-center.
- A fake 2D move reads as a perspective move but lacks depth cues.
- Final frame adds clutter rather than useful context.

## Suggested combinations

Use with `fade` for a calm scene reveal or `parallax` when layered depth exists. Avoid using both pull-out and a simultaneous wide slide unless the story calls for it.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
