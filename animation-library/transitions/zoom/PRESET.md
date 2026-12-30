# Zoom Transition

**ID:** `ae.anim.transitions.zoom.v1`  
**Name:** Zoom Transition

## Purpose and use

Connect scenes through a controlled scale change. Suitable for moving into a detail, emphasizing a product moment, or shifting between related layouts.

## Visual behavior

The outgoing group scales away or the incoming group scales into a stable final size. Use a clear focal point and restrained scale change; avoid implying a camera move when only a flat card is scaling.

## Required layers

- One or two scene precomps or grouped visual layers.
- Optional background fill to cover frame edges.

## Animation properties

Scale and Anchor Point; Position may compensate to keep a focal point fixed. Optional Opacity can soften entry but should not hide scale timing.

## Parameters

See [parameters.json](parameters.json) for duration, scale endpoints, and focal position.

## Timing and easing

Use a smooth scale curve with a controlled settle. A brief faster middle can create energy, but avoid overshoot on interface text. Match scale timing to any focal-point translation.

## Implementation approach

**Primary: keyframe-based on a scene precomp.** Keyframe Scale and, when needed, Position/Anchor Point. Use a multi-layer comp when the whole scene must transform as one unit. Expressions add little value for a single authored transition.

## Compatibility

Check raster resolution, vector rasterization/collapse transformations, anchor point placement, and edge coverage. Large scale-up may expose low-resolution footage or gaps around a nested comp.

## Validation

Inspect edge coverage and focal-point stability through the move. Confirm text remains legible, no raster softening is objectionable, and the final scale is exact.

## Common failures

- Scaling around the wrong anchor causes unwanted drift.
- Frame edges reveal transparency during scale-down.
- UI or titles become too small while scaling.
- High scale-up makes footage soft or reveals crop boundaries.

## Suggested combinations

Pair with `fade` for a gentle emphasis or `parallax` when the source scene has separated depth layers. Keep only one main zoom focal point.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
