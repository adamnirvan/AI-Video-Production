# Fade

**ID:** `ae.anim.transitions.fade.v1`  
**Name:** Fade

## Purpose and use

Move between scenes or bring a visual group in/out without implying spatial travel. Suitable for calm scene changes, overlays, and dissolves.

## Visual behavior

Opacity changes from 0 to 100 or vice versa. A crossfade overlaps outgoing and incoming groups; a fade-through-color inserts a brief solid color only when a deliberate pause is needed.

## Required layers

- One or more visual layers or a precomp per scene.
- Optional color solid for fade-through-color.

## Animation properties

Opacity on the layer/precomp; optional opacity on a transition solid.

## Parameters

See [parameters.json](parameters.json) for duration, mode, and intermediate hold.

## Timing and easing

Use a brief ease-in/out for a simple dissolve. Keep transition duration proportional to scene pace; avoid a long midpoint in which both scenes lack contrast.

## Implementation approach

**Primary: keyframe-based.** Keyframe Opacity on scene layers or precomps. Use a multi-layer composition when fading several layers as one scene. Expressions are unnecessary for editorially timed transitions.

## Compatibility

Opacity fades can expose transparency or reveal underlying layers. Confirm stacking order, blend modes, and alpha. Fade through color requires a color solid matching the project’s intended treatment.

## Validation

Inspect start, midpoint, and end. Confirm no flash, unintended transparency, or gap between scenes and that the midpoint reads as a purposeful dissolve rather than a washed-out frame.

## Common failures

- Both scenes fade down, creating an unintended black gap.
- A lower layer becomes visible through the fading scene.
- Transition duration weakens pacing or hides a required detail.

## Suggested combinations

Use with `text-reveal` for a title over a scene change, or `push-in`/`pull-out` only when a spatial change is also meaningful.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
