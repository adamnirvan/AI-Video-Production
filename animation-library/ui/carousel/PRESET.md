# Carousel

**ID:** `ae.anim.ui.carousel.v1`  
**Name:** Carousel

## Purpose and use

Move through a finite set of cards or panels while preserving a clear active item. Suitable for feature comparisons, product screens, or a compact sequence of related examples.

## Visual behavior

The active item travels along a defined horizontal or vertical track; neighboring items can remain partially visible as context. Each stop should clearly identify the active item. This is an authored sequence, not an assumption of interactive functionality.

## Required layers

- Two or more card/panel layers or precomps.
- Optional track/background and active-item indicator.

## Animation properties

Position of panels or a parent null; optional Scale/Opacity to distinguish active from inactive items. Track and panels should share consistent spacing.

## Parameters

See [parameters.json](parameters.json) for panel count, step distance, duration, and orientation.

## Timing and easing

Use a short move between holds. The hold must allow the active panel’s content to be read. Set a repeatable rhythm but vary hold length if content density differs.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Place panels on a measured track, group them consistently, and keyframe the parent or each panel for the finite sequence. Use an expression only if a verified repeated spacing relationship needs a shared control; do not build an interaction model for a fixed video.

## Compatibility

Check panel bounds, source dimensions, parent relationships, and whether the active scale causes content to reflow or soften. Vertical carousel layouts need separate spacing values from horizontal ones.

## Validation

Inspect every stop and transition. Confirm active index order, spacing, no uncovered gaps, readable holds, and that first/last states behave as intended without an accidental loop or snap.

## Common failures

- Cards drift off the track because step distance is inconsistent.
- Active emphasis makes text too small or changes layout.
- The sequence loops or snaps without being requested.
- Holds are too short for the densest panel.

## Suggested combinations

Use `card-entrance` for the first panel or `slide` between larger scene chapters. Avoid combining with `dashboard-reveal` unless the carousel is a clearly subordinate element.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
