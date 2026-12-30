# Line Draw

**ID:** `ae.anim.shapes.line-draw.v1`  
**Name:** Line Draw

## Purpose and use

Build a line or simple outline over time to connect, underline, frame, or explain. Suitable for diagrams, emphasis marks, and restrained UI accents.

## Visual behavior

A path appears progressively from its start point to end point. The direction and stroke treatment should support reading order or trace a meaningful relationship.

## Required layers

- Shape layer with a path and stroke, or a mask path on a suitable layer.
- Optional arrowhead or endpoint marker as separate shape elements.

## Animation properties

Shape layer Trim Paths End/Start/Offset or mask path/Stroke effect controls where appropriate. Stroke width and color are design inputs, not animation requirements.

## Parameters

See [parameters.json](parameters.json) for duration, direction, stroke width, and optional endpoint hold.

## Timing and easing

Use a steady draw for diagrams or a gentle ease-out for a short accent. Keep the line visible after drawing. For multiple segments, sequence them in logical order with small pauses only where helpful.

## Implementation approach

**Primary: keyframed shape-layer Trim Paths.** Animate End from 0 to 100 for a single path. For separately timed segments, use separate paths or shape groups. Expressions are not required for fixed line drawing.

## Compatibility

Trim Paths applies to shape paths in a shape layer. Confirm path direction, group hierarchy, stroke caps, and vector scaling. A complex compound path may reveal in a surprising order.

## Validation

Inspect the path’s start/end points, reveal direction, joins, caps, and final geometry. Confirm lines do not cross text unexpectedly and remain visible at delivery size.

## Common failures

- Path direction begins at an unexpected vertex.
- Stroke cap or join creates a lump or sharp spike.
- A line reveals across unrelated segments at once.
- Stroke contrast is too low or overwhelms nearby content.

## Suggested combinations

Use with `text-reveal` for an underline or `dashboard-reveal` for a pointer. Keep a line subordinate to the element it explains.

See the shared [implementation guide](../../../knowledge/after-effects/animation-implementation.md).
