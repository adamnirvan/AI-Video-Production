# Visual style system

## What a visual style is

A visual style is a reusable art-direction reference for how a video should look and feel. It describes color, typography, composition, image treatment, motion character, and sound direction. It guides creative choices while leaving scene-specific decisions open to the brief.

A style is separate from:

- **Skills**, which define operational workflows, inputs, outputs, and checks for tasks.
- **Animation presets**, which are reusable implementation techniques or parameterized motion treatments. Presets belong in `animation-library/` when created; a style may recommend a motion character but does not define a preset.

## Available styles

- [Clean SaaS](../../styles/clean-saas/STYLE.md) — open, polished, product-led communication.
- [Corporate](../../styles/corporate/STYLE.md) — composed, credible, human-centered organizational communication.
- [Cinematic](../../styles/cinematic/STYLE.md) — atmospheric, image-led storytelling with deliberate emotional pacing.
- [Editorial](../../styles/editorial/STYLE.md) — graphic, typographic storytelling with a clear point of view.

## Selection by the Storyboard Planner

Use the brief’s objective, audience, message, medium, and brand constraints to recommend one primary style:

1. Prefer an explicit user or brand direction when it is compatible with the deliverable.
2. If no direction is supplied, identify the dominant communication need. Choose Clean SaaS for product clarity and UI-led benefit demonstrations; Corporate for organizational trust, people, and evidence; Cinematic for mood-led or emotionally immersive stories; Editorial for argument-led, information-dense, or typographic storytelling.
3. Explain the fit in one or two sentences and note any meaningful assumption. When two styles seem plausible, state the tradeoff and recommend one primary direction rather than silently blending them.
4. Record the selected style identifier in project context and, when a project manifest is maintained, its `visualStyle` field. If the choice is still open, keep `visualStyle` null and mark the decision pending.
5. Before approval, present the style’s practical consequences in the storyboard: palette roles, type character, composition, motion, and asset direction. Link to the full `STYLE.md` instead of copying it into the storyboard or skill.

## Combining styles

Use one primary style per project by default. A hybrid is appropriate only when the user requests it or the brief has a clear reason, such as an editorial opening that transitions into a clean product demonstration. Name the primary style and the limited secondary influence, define which scenes use it, and keep shared typography, spacing, and color roles coherent. Do not merge palettes or motion traits wholesale. Ask the user to resolve a hybrid choice when it materially changes the concept.

## Consistency and overrides

Keep a single primary visual style recorded in the project context and manifest. Apply its principles across scenes and formats, adapting layout to the frame rather than changing the visual identity. Recheck contrast, type scale, margins, and reading order after each aspect-ratio adaptation.

The user can select another style, request a hybrid, or override individual choices at any point. Record explicit overrides in project context and apply them consistently. Do not argue for a recommended style over a clear user direction; surface only conflicts with a brand or delivery constraint that could prevent the requested result.

## Referencing styles in production

Project Manager records the selected style identifier. Storyboard Planner consults the corresponding `STYLE.md` when developing the visual plan and links it in the storyboard. AE Production uses the approved storyboard and style reference to make composition decisions, then chooses implementation techniques or presets separately. Quality Review checks the result against the approved style and brief. A style reference informs judgment; it does not prove the output matches without inspection.
