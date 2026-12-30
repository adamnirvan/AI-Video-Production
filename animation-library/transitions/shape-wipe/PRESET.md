# Shape Wipe

**ID:** `ae.anim.transitions.shape-wipe.v1`  
**Name:** Shape Wipe

## Purpose and use

Reveal a new scene through a designed shape or graphic edge. Suitable for branded transitions, editorial chapter changes, and scenes where shape language is already present.

## Visual behavior

A shape expands, travels, or changes path to reveal the next scene through a matte. The shape’s geometry and direction should relate to the design, not appear as an unrelated effect.

## Required layers

- Incoming scene layer or precomp.
- Shape layer or mask used as a track matte.
- Optional outgoing scene and background layers.

## Animation properties

Shape Path, Position, Scale, or mask path; optionally matte layer Opacity. Coordinate shape motion with the incoming scene.

## Parameters

See [parameters.json](parameters.json) for shape type, duration, direction, and edge softness.

## Timing and easing

Use one continuous movement with a clean reveal edge. Ease according to shape character: a crisp graphic edge can move decisively; a soft organic edge can ease more gently. Keep full coverage long enough to avoid flashes.

## Implementation approach

**Primary: multi-layer composition using a shape/mask matte.** Animate a shape layer or mask path and use it to reveal the incoming precomp. Keyframe the path or transform. Expressions are unnecessary unless a repeated shape is driven by a simple shared control.

## Compatibility

Track matte UI and options can differ across After Effects versions. Confirm the target layer/matte pairing and alpha/luma behavior in the current project. Complex paths may be expensive and can morph unpredictably when vertex structures differ.

## Validation

Inspect start, midpoint, and end at full comp size. Confirm complete coverage, no holes or unintended edge fringes, correct matte mode, and exact scene alignment after reveal.

## Common failures

- Matte references the wrong layer or alpha/luma mode.
- Path interpolation distorts the shape.
- Shape does not cover frame corners at the transition midpoint.
- The wipe’s visual language conflicts with surrounding graphics.

## Suggested combinations

Use with `line-draw` to echo an existing graphic motif or `slide` when a shape and scene travel together. Avoid pairing with an unrelated zoom on the same transition.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
