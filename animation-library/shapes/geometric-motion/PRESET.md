# Geometric Motion

**ID:** `ae.anim.shapes.geometric-motion.v1`  
**Name:** Geometric Motion

## Purpose and use

Move simple geometric elements to organize a frame, create a transition, or support a visual rhythm. Suitable for graphic interludes, abstract backgrounds, and structured information design.

## Visual behavior

Circles, rectangles, or polygons translate, scale, rotate, or change opacity in a limited coordinated system. Shape movement creates hierarchy or connection rather than filling space for its own sake.

## Required layers

- One or more shape layers with named groups.
- Optional controller null when multiple elements share a transform.

## Animation properties

Group Transform Position, Scale, Rotation, and Opacity. Path morphing is optional and should only be used when both paths have compatible geometry.

## Parameters

See [parameters.json](parameters.json) for duration, displacement, rotation, scale, and element count.

## Timing and easing

Use one dominant move and stagger secondary shapes by a small interval. Favor clean easing with a clear settle. Avoid continuous oscillation unless the brief requires a loop.

## Implementation approach

**Primary: keyframes on shape groups or parent nulls.** Use a multi-layer composition for independently timed elements. Expressions are appropriate only for simple repeated relationships (for example, one shared offset); keep authored timing and per-element differences visible in keyframes.

## Compatibility

Shape paths are vector-based but effects, repeated groups, and complex path operations can increase render cost. Confirm collapsed transformations and parent transforms do not change stroke appearance unexpectedly.

## Validation

Check silhouette, alignment, spacing, frame bounds, and final rest positions. Verify shape movement supports the visual hierarchy and does not obscure text or data.

## Common failures

- Too many shapes move at once and create noise.
- Scale changes make stroke widths inconsistent.
- Morphing paths distort or flip unexpectedly.
- Repeated expression offsets compound or drift over time.

## Suggested combinations

Pair with `shape-wipe` for a coherent transition or `line-draw` to add a connected path. Limit the sequence to a small geometric vocabulary.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
