# Character Stagger

**ID:** `ae.anim.typography.character-stagger.v1`  
**Name:** Character Stagger

## Purpose and use

Reveal or settle characters in sequence while preserving the word as a readable unit. Suitable for short headings, labels, or one-line emphasis.

## Visual behavior

Characters receive a small, ordered offset in time and converge to the final layout. Typical changes are opacity plus a modest position or scale offset. Spaces can pause the sequence when the selector is based on characters.

## Required layers

- One text layer with a Text Animator and Range Selector.

## Animation properties

Range Selector Start/End or Offset; animator Opacity and optionally Position/Scale. The selector’s Advanced settings determine whether selection is based on characters, words, or lines.

## Parameters

See [parameters.json](parameters.json) for stagger amount, start offset, per-character movement, and opacity.

## Timing and easing

Keep per-character offsets short and total word reveal readable. Use a smooth selector shape for a soft build or a square selector for a crisp sequential step. Avoid long per-character delays on a full sentence.

## Implementation approach

**Primary: Text Animator implementation.** Add an Animator for the chosen property and animate its Range Selector; set Advanced > Based On deliberately. Use keyframes only for whole-layer entrance/exit around the character sequence. Expressions are not needed for a standard stagger.

## Compatibility

Text Animator behavior depends on selector mode, unit, shape, and text contents. Reflow, substituted fonts, and edited copy change the character count and sequence duration. Consider accessibility and localization before locking per-character timing.

## Validation

Inspect selector settings and keyframes in the Timeline. Check a word with spaces and punctuation, confirm the intended character order, inspect glyph edges for clipping, and play at final frame rate to ensure the cadence reads naturally.

## Common failures

- Selecting words or lines when character-level motion was intended.
- Spaces cause unintended pauses or selector timing shifts.
- A long sentence takes too long to resolve.
- Excessive offset makes letters collide or appear detached.

## Suggested combinations

Use with `text-reveal` for an overall line entrance, or with `kinetic-type` for one emphasized word. Avoid stacking multiple character animators that compete for position.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
