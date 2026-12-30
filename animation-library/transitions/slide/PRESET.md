# Slide Transition

**ID:** `ae.anim.transitions.slide.v1`  
**Name:** Slide Transition

## Purpose and use

Connect adjacent scenes through clear directional movement. Suitable for modular explainers, chapter cards, and UI-like sequences.

## Visual behavior

Outgoing and incoming scene groups travel in a shared direction, with one replacing the other. The movement can be a full-frame push or a partial panel slide; avoid exposing unintended empty canvas.

## Required layers

- Outgoing and incoming scene layers or precomps.
- Optional background fill beneath both.

## Animation properties

Position on each scene group; optional Opacity for a restrained blend. Use a common travel distance tied to comp dimensions.

## Parameters

See [parameters.json](parameters.json) for duration, direction, distance fraction, and overlap.

## Timing and easing

Use a short, decisive move with smooth ease-in/out or a slightly quicker ease-out. Keep both scene groups synchronized and let the new scene settle before adding secondary motion.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Animate scene precomps in opposite or coordinated directions. A single layer slide is suitable for a panel, not a full-scene replacement. Expressions are not required.

## Compatibility

Verify comp dimensions, anchor points, motion blur, and layer bounds. For 3D scenes or perspective transitions, use a dedicated camera setup instead of treating 2D position as camera motion.

## Validation

Check start, midpoint, and end for gaps, overlaps, or exposed edges. Confirm both groups finish exactly in intended positions and readable content is not clipped by frame boundaries.

## Common failures

- Incoming and outgoing layers move different distances or durations.
- A gap reveals transparency or an unintended background.
- The exit edge cuts off text that should remain readable.
- Excessive travel makes a simple section change feel playful or abrupt.

## Suggested combinations

Pair with `shape-wipe` for a directional mask transition or `fade` for a softer handoff. Avoid stacking another large-scale move on the same beat.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
