# After Effects animation implementation guide

This guide describes reusable implementation choices for the specifications in [`animation-library/`](../../animation-library/README.md). The proposed function contract, coordinate spaces, parameter validation, idempotency, and recovery rules are in the [Animation Engine Architecture](animation-engine-architecture.md). The implemented runtime contract and limits are documented in the [Animation Engine README](../../tools/animation-engine/README.md). A preset describes behavior and parameters; it is not an `.ffx` file or a tested automation command. Select the implementation method that fits the motion and inspect the current After Effects project before applying it.

## Choose an implementation method

### Keyframes

Use keyframes for finite, authored changes with known start/end states: position, scale, opacity, masks, shape paths, camera moves, and transition timing. They are easy to inspect, revise, and synchronize to narration or a storyboard. Add the fewest keyframes that describe the intended path, then adjust temporal and spatial interpolation in the Graph Editor.

### Text Animators

Use Text Animators when individual characters, words, or lines need a shared text-specific treatment. An Animator defines the property change; a Range, Wiggly, or Expression Selector determines how much each unit is affected. Set the selector’s Based On, Units, Shape, and mode deliberately. For a whole text layer moving as one object, ordinary layer keyframes are usually clearer.

### Expressions

Use expressions when properties need a repeatable relationship or a value should be calculated from another control—for example, several parallax planes linked to one controller with different depth factors. Keep expressions small, name referenced layers/properties clearly, and avoid expression code for a simple one-off move that is easier to inspect as keyframes. Expressions return a property value over time and can sit on top of keyframed values; they are distinct from scripts that issue application commands.

### Multi-layer compositions

Use a multi-layer composition when parts need independent timing or when several layers should move as a coordinated unit. Keep elements separate while they need independent editability; group them with parenting or a precomp when they should share transforms, effects, or matte behavior. Name the precomp for its role and avoid nesting solely to hide an unclear structure. Adobe documents precomposing as a way to group layers and apply shared changes in a containing composition.

## Reusable composition structure

- Keep a clear distinction between the consuming scene comp and the reusable animation group/precomp.
- Expose only meaningful controls: duration, direction, distance, scale, or stagger where the preset uses them. Avoid controls that do not alter the intended behavior.
- Keep source content, matte/guide layers, and transition controls identifiable. Shy or guide-only layers are acceptable when they remain discoverable in the timeline.
- Avoid hardcoding a style’s colors or typography into a motion technique. Let the consuming project supply visual treatment.
- Use relative measures where practical (for example, a fraction of the frame dimension) and document when a value is in pixels or comp units.

## Timing and easing conventions

- Treat durations in preset parameters as seconds unless the schema states otherwise. Convert to frames using the composition frame rate when placing keyframes; do not assume a fixed frame rate.
- Put timing around the storyboard’s reading and action beats. A transition should not hide a required claim or reduce the readable hold.
- Use linear interpolation for constant-speed actions such as a deliberate draw or mechanical indicator. Use eased interpolation for objects that start or settle naturally. Tune the Graph Editor curve to the motion’s intent instead of applying identical easing everywhere.
- Keep starts, ends, and holds explicit. For repeated elements, define whether stagger is the delay from one element to the next or the total sequence duration.
- Check motion at the actual playback frame rate. A smooth-looking curve in a graph can still read too fast or too slow in context.

## Layer naming and organization

Use stable, descriptive names with a role and optional sequence number, such as `TXT_Title_Main`, `CARD_Feature_01`, `MATTE_Reveal`, `CTRL_Parallax`, or `PRE_TextReveal`. Keep names unique within the comp when expressions may reference layers. Group related elements and place controls near the layers they drive. Do not rename unrelated existing layers during a focused animation edit.

## Performance considerations

- Prefer simple transforms and shape paths over stacks of unnecessary effects.
- Avoid adding 3D, motion blur, depth of field, or large blurred shadows unless the visual result needs them; these can increase render cost.
- Keep expressions and dependencies limited. A broken reference or an unexpectedly expensive per-character expression can slow preview or render.
- Large scale-ups can reveal low-resolution sources; complex paths, many layers, and large full-frame effects can also slow previews.
- Precompose only when it provides a useful shared transform, matte, or effect boundary. Preserve editability for text and UI where needed.

## Style compatibility

Use the chosen visual style to adapt motion parameters and treatment. These are starting ranges, not fixed rules; preserve the brief’s reading time and composition.

| Style | Duration and travel | Easing and pacing | Visual treatment |
| --- | --- | --- | --- |
| Clean SaaS | Short to moderate; small, deliberate distances. A card entrance might use roughly 0.3–0.5 seconds and 16–32 px of travel in a 1080 px-tall comp. | Smooth ease-out, quick related steps, clear hold on benefit/CTA. | Crisp edges, restrained scale changes, simple UI state transitions. |
| Corporate | Moderate; minimal travel and stable framing. A card or title might use roughly 0.4–0.7 seconds and 8–24 px. | Gentle ease-in/out, fewer simultaneous movements, longer holds for speech and proof. | Clean dissolves, restrained title reveals, no decorative overshoot. |
| Cinematic | Longer when motivated; travel follows camera or subject rather than generic UI units. | Slow, deliberate settles with motivated cuts and sound bridges. | Preserve depth, shadow detail, and image texture; keep graphic motion sparse. |
| Editorial | Short, decisive accents with deliberate pauses for reading. Distance and type scale may be more expressive but remain layout-aware. | Linear or sharp ease-out for graphic beats; stagger text by phrase and allow reading holds. | Strong crop changes, clear type hierarchy, bold but consistent shape language. |

The same card entrance can therefore use a short, small, crisp move in Clean SaaS; a quieter, longer settle in Corporate; a slower image-motivated move in Cinematic; or a more graphic offset and decisive stop in Editorial. Keep the underlying animation behavior reusable and apply color, type, shadow, and other style-specific treatments in the consuming composition.

## Validation through screenshots and keyframe inspection

For important animation work, capture or inspect representative frames at the start, midpoint, end, and any critical hold. A screenshot can show composition, clipping, overlap, and legibility; it cannot prove the full motion or exact keyframe values by itself. Inspect the Timeline/Graph Editor for keyframe times, values, interpolation, selector settings, expression errors, and layer relationships. Play the range at the intended frame rate and inspect the resulting preview when available. Record what was actually checked and mark unavailable visual or timing evidence as unverified.

## Official Adobe references

- [Animation basics, keyframes, and the Graph Editor](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/animation-basics/animation-basics.html)
- [Animating text and using Text Animators and selectors](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html)
- [Expression basics](https://helpx.adobe.com/after-effects/desktop/work-with-expressions/expression-basics/expression-basics.html)
- [Precomposing, nesting, and pre-rendering compositions](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/precomposing-and-nesting/precomposing-nesting-pre-rendering.html)
- [Composition basics and frame-size planning](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-settings/composition-basics.html)
