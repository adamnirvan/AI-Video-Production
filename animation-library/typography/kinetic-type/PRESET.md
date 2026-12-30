# Kinetic Type

**ID:** `ae.anim.typography.kinetic-type.v1`  
**Name:** Kinetic Type

## Purpose and use

Make selected words or phrases carry rhythm and emphasis. Suitable for short slogans, narrated emphasis, title sequences, and editorial statements.

## Visual behavior

Text changes position, scale, rotation, or tracking in coordinated beats. A clear resting state remains legible between accents; motion marks meaning, not every syllable.

## Required layers

- One or more text layers, separated by phrase or emphasis group.
- Optional background or accent shape layers.

## Animation properties

Text layer Position, Scale, Rotation, and Tracking Amount; use only a few properties per beat. Source Text changes are discrete and require deliberate holds.

## Parameters

See [parameters.json](parameters.json) for beat spacing, emphasis scale, travel, and settle time.

## Timing and easing

Plan beats around phrase boundaries and narration. Keep a complete phrase visible before the next change; use decisive ease-out for arrivals and short, controlled ease-in/out for linked beats. Avoid changing all properties at once.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Separate words or phrase groups into named text layers for independent timing. Text Animators are suitable for consistent per-character treatment within a phrase. Expressions may link a repeated offset or controlled rhythm, but keyframes should define authored emphasis beats.

## Compatibility

Check text bounds after scale and rotation, language direction, font substitutions, and frame-safe areas. Avoid expression dependencies for simple, finite sequences. 3D text is not required.

## Validation

Review the full sequence at playback speed and inspect key phrase frames. Confirm each phrase has enough reading time, emphasized words remain in intended order, no layer collisions occur, and motion is synchronized to available narration or beat markers.

## Common failures

- Every word moves, leaving no stable reading anchor.
- Simultaneous scale, rotation, and position changes reduce legibility.
- Staggering conflicts with right-to-left or multi-line reading order.
- Font metrics or line wraps change the planned layout.

## Suggested combinations

Combine with `character-stagger` for a restrained per-character accent or `shape-wipe` for a section change. Use only one dominant motion motif per phrase.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
