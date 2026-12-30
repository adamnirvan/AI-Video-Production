# Card Entrance

**ID:** `ae.anim.ui.card-entrance.v1`  
**Name:** Card Entrance

## Purpose and use

Introduce one UI card or a small set of related cards. Suitable for feature callouts, dashboard summaries, product explainers, and modular information layouts.

## Visual behavior

A card enters from a small offset and settles into the layout. Optional opacity can accompany the move; scale change should be subtle. Stagger related cards only when it improves reading order.

## Required layers

- Card background shape or precomp.
- Text/icon/UI layers belonging to the card.
- Optional shadow as a layer style or separate controlled treatment.

## Animation properties

Position, Opacity, and optional Scale on a card precomp; child content should normally inherit the parent move.

## Parameters

See [parameters.json](parameters.json) for duration, offset, opacity, and stagger.

## Timing and easing

Use a short ease-out into rest, with little or no overshoot. If several cards enter, stagger just enough to establish order while keeping the full group readable.

## Implementation approach

**Primary: multi-layer composition with keyframes.** Precompose each card’s visual parts or parent them under a null, then animate the group. Use separate keyframes for multiple card timings. Expressions are unnecessary for a small authored sequence.

## Compatibility

Check whether the card is vector or raster, keep effects/shadows within layer bounds, and ensure text remains editable when required. Preserve responsive layout by revisiting offsets after aspect-ratio changes.

## Validation

Check entry and settled states, layer alignment, text readability, shadow edges, and collisions with neighboring cards. Confirm stagger does not delay essential information beyond its hold.

## Common failures

- Child layers drift because only some elements are parented or precomposed.
- Scale and shadow changes make cards feel inflated.
- Stagger order conflicts with intended reading order.
- Cards overlap or clip at the settled layout.

## Suggested combinations

Pair with `dashboard-reveal` for an overall interface build or `fade` for quieter card entry. Use `carousel` only when the cards represent a true sequence or set.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
