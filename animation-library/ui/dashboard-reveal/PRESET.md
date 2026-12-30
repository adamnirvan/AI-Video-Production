# Dashboard Reveal

**ID:** `ae.anim.ui.dashboard-reveal.v1`  
**Name:** Dashboard Reveal

## Purpose and use

Introduce a dashboard as a guided information hierarchy rather than a sudden dense screen. Suitable for product demos and explainers where a few interface regions illustrate a process or benefit.

## Visual behavior

Reveal a base interface first, then bring in selected regions or callouts in a deliberate order. Motion directs attention to the relevant data or control; nonessential areas remain quiet.

## Required layers

- Dashboard background or base screenshot/precomp.
- Separate highlight panels, labels, or UI regions for staged emphasis.
- Optional matte or shape layer for reveal.

## Animation properties

Opacity/Position on grouped regions, mask or matte path for a reveal, and optional highlight state. Keep the underlying dashboard stable unless a real UI action is being explained.

## Parameters

See [parameters.json](parameters.json) for base reveal, region count, interval, and emphasis opacity.

## Timing and easing

Establish the base, then reveal one region at a time. Keep each emphasis visible long enough to read its label and understand its relation to the interface. Avoid accelerating through dense data.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Keep the dashboard base and each explanatory region separately organized; keyframe group Opacity/Position or matte paths. Expressions are unnecessary for a small fixed sequence. Do not use expressions to simulate real interactive state.

## Compatibility

Small UI text may be unreadable after scaling. Check screenshot resolution, color contrast, source UI accuracy, and matte setup. If the dashboard is a single flattened image, only use highlights that do not imply unsupported functionality.

## Validation

Review the sequence at delivery size and inspect each highlight state. Confirm callouts point to the correct region, no overlay hides critical UI, data remains legible, and reveal order matches the explanation.

## Common failures

- Too much dashboard detail appears before the viewer knows where to look.
- Highlight labels point ambiguously or cover the referenced value.
- Interface is enlarged beyond its source resolution.
- Motion suggests a button or capability that the underlying product does not have.

## Suggested combinations

Pair with `card-entrance` for an explanatory callout or `line-draw` for a pointer. Use `text-reveal` for a brief heading, not a second competing focus.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
