# Text Reveal

**ID:** `ae.anim.typography.text-reveal.v1`  
**Name:** Text Reveal

## Purpose and use

Bring a short title or phrase into view while keeping reading order clear. Suitable for title cards, section headings, product claims, and lower thirds.

## Visual behavior

Text emerges from a controlled mask or opacity/position change, then settles fully readable. The reveal direction follows the layout and should not imply character-by-character motion unless requested.

## Required layers

- One text layer.
- Optional shape layer or mask used as a reveal matte; keep it separate and named.

## Animation properties

Primary: text or precomp Position, Opacity, and/or a mask path. Keep final scale and baseline stable unless the design explicitly calls for scale.

## Parameters

Defaults and ranges are in [parameters.json](parameters.json). Key controls are duration, direction, travel distance, and opacity start.

## Timing and easing

Use one continuous reveal, typically 0.35–0.7 seconds. Ease into the final readable state; avoid overshoot on long copy. Hold after arrival long enough for the text to be read.

## Implementation approach

**Primary: keyframe-based.** Animate Position/Opacity or a mask path on a text layer or a precomp when a matte needs to control several text elements. Use a text animator only when the reveal should resolve per word or character. Expressions are unnecessary for a fixed title.

## Compatibility

Works with 2D text and precomps. Mask and matte behavior depends on layer order and track matte setup; check the project’s current After Effects version and matte configuration. Avoid clipping descenders or glyphs with oversized accents.

## Validation

Inspect the first, middle, and final frames. Confirm no text appears before intended, the reveal edge does not clip glyphs, the full line reaches final opacity/position, and the hold is readable at delivery size.

## Common failures

- Mask bounds clip tall glyphs, descenders, or punctuation.
- Motion direction conflicts with the text’s reading order.
- A matte is too tight and produces a visible edge or incomplete reveal.
- The title exits before it can be read.

## Suggested combinations

Pair with `fade` for a softer entrance or `line-draw` for an underline that follows the title. Keep the supporting motion subordinate.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
