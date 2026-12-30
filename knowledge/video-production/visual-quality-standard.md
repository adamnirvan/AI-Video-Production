# Visual Quality Standard

Reusable review criteria for motion-graphics and video projects. Apply the parts relevant to the brief, style, delivery format, and available evidence. This standard guides decisions; it does not replace a user-approved storyboard or style.

## 1. Typography review

Use the shared [Typography System](../typography/typography-system.md) for font verification, role hierarchy, spacing, and readability. During review, inspect the largest headline, densest body/UI text, and largest numerical value at delivery size; confirm clear role separation, no clipping, and enough hold time to read.

## 2. Layout and visual hierarchy

- Give every frame one primary focus, one supporting message or proof point, and a quieter background. State the primary focus in the storyboard and ensure it is the first thing a viewer notices.
- Use a repeatable grid. For a 1920 × 1080 frame, start with 96 px outer margins (5% of width) and align related edges to shared columns or anchors. Keep text and CTA inside a 5% inset safe area unless deliberate edge-to-edge treatment is approved.
- Use an 8 px spacing base for UI layouts. Group related items with 16–24 px gaps; use 32–48 px or more between distinct groups. Keep card padding and repeated column gaps consistent within a scene.
- Align text baselines, card edges, and repeated controls. Use common anchors for elements that persist between scenes. Do not center each object independently if it breaks the composition’s shared grid.
- Preserve negative space around the primary message. Whitespace is acceptable when it directs attention; it is a defect when the message or product becomes too small or stranded relative to the frame.
- Keep consistent corner radius, line weight, shadow softness, and panel proportions for repeated UI. Do not reduce the entire interface to make all details fit; simplify or crop secondary detail instead.
- Check title, UI, and CTA against platform overlays for each aspect ratio. Do not assume a 16:9 arrangement can be cropped safely to 9:16 or 1:1.

## 3. Motion principles

- Every movement must have a visible purpose: reveal, establish hierarchy, show a state change, connect scenes, or guide attention. Keep decorative movement subordinate to the message.
- Define each move’s start state, end state, duration, direction, and rest/hold in the storyboard or preset settings. Use as few keyframes as the path requires.
- Use time ranges as starting points at 30 FPS: micro accents 6–10 frames (0.20–0.33 s); interface entrances and state changes 10–18 frames (0.33–0.60 s); scene transitions 12–21 frames (0.40–0.70 s). Use longer movement only when the subject, camera, or narrative motivates it.
- Select easing by intent: ease-out for an object arriving and settling; ease-in for an object leaving; ease-in/out for a move that must start and finish gently; linear for constant-speed mechanical travel. Do not put the same ease on every property by habit.
- Inspect velocity in the Graph Editor for important moves. Confirm the object reaches rest without an unintended speed jump, reverse, or visible overshoot. If overshoot is intentional, specify its amplitude and settle time and keep it subordinate to legibility.
- Stagger repeated elements only when it clarifies reading order. At 30 FPS, 3–6 frames (0.10–0.20 s) is a practical starting range for closely related UI items. Keep the total sequence within its reading window; avoid an automatic cascade when the items represent one unit.
- Overlap independent motions only when their combined direction and hierarchy stay clear. A viewer should not need to track two competing focal movements at once.
- Hold essential text and product states until they can be read. The timing decision must account for copy length and information density, not just the preset’s default hold.

## 4. Transition and scene continuity

- Choose a transition because it supports the story or preserves a spatial relationship. A cut, fade, slide, or wipe is not a quality improvement by itself.
- For a slide, move outgoing and incoming groups with synchronized durations and frame-relative distances. Check the first, midpoint, and final frames for gaps, edge exposure, clipped text, and mismatched settling.
- For a crossfade, verify the midpoint still has adequate contrast and that both groups do not disappear together. For a fade through color, name the intended color and check that the pause is narratively deliberate.
- Carry at least one continuity cue across a related scene change when useful: a shared alignment, moving card, color accent, camera direction, or stable background. Direction changes need a story or layout reason.
- Keep the same object’s apparent size and location coherent when it is meant to continue across scenes. If an element changes position or scale, make the change legible as a designed move rather than an accidental reset.
- Inspect transition boundaries at one frame before, at the midpoint, and one frame after the transition, plus a normal-speed preview. Still frames do not establish smooth playback by themselves.

## 5. Visual quality checklist

Mark each item Pass, Issue, or Not verified and record the scene/timecode.

- [ ] Primary message is immediately identifiable in each scene.
- [ ] Font availability was checked; family, hierarchy, weight, and fallback are recorded.
- [ ] Headline, body, UI, and metadata are visibly distinct and readable at delivery size.
- [ ] Text and UI fit within title/action safe areas and are not clipped.
- [ ] Repeated edges, baselines, card dimensions, padding, and spacing align to the scene grid.
- [ ] Contrast is sufficient for the smallest important text and key states.
- [ ] Each scene has a clear visual focus and a purposeful balance of open space and content.
- [ ] Motion has specified start/end, timing, direction, easing intent, and readable hold.
- [ ] No unintended collision, jitter, drift, velocity pop, or competing motion is visible in normal-speed playback.
- [ ] Scene transitions preserve intended continuity and reveal no unintended transparency or blank frame.
- [ ] Color and treatments follow the selected style without turning the preset into a style-specific implementation.
- [ ] Review evidence is named, dated or otherwise identifiable, and covers critical moments.

## 6. Render quality checklist

Only mark render properties after inspecting the actual rendered file and its metadata or render settings.

- [ ] Width, height, pixel aspect, frame rate, duration, and frame count match the approved delivery spec.
- [ ] First and last frames are intentional; no black, transparent, or blank frame appears at a boundary.
- [ ] No missing footage, font substitution, disabled layer, effect error, or unexpected color shift appears in the render.
- [ ] Text, thin lines, masks, motion blur, and edges remain clean at native resolution.
- [ ] Motion is checked at normal playback speed, not only by stepping through contact sheets.
- [ ] Audio is checked for sync, continuity, clipping, and channel layout when audio is included.
- [ ] Container, codec, bitrate or quality setting, and audio format match the delivery requirement.
- [ ] The exported file opens, plays through its full duration, and is stored in the project’s render directory.
- [ ] Render review identifies the file inspected and records any deviations. A composition screenshot is not a render validation.

## 7. Evidence and severity

- **Confirmed:** Directly visible or measured in the inspected composition, keyframes, preview, or rendered file. State which evidence supports it.
- **Likely:** Evidence points to a cause, but another inspection is needed to establish it. State what would confirm it.
- **Unverified:** The necessary project, font list, playback, audio, or render evidence was unavailable. Do not turn it into a defect claim.
- Use severity based on viewer impact: **Blocker** prevents correct delivery; **Major** harms readability, continuity, or the central message; **Minor** affects polish or secondary detail; **Follow-up** requires evidence before classification.

## 8. Apply across the workspace

- Skills should require evidence capture, measurable checks, and honest `Not verified` findings.
- Styles should express their own visual direction while pointing to this shared quality standard for evaluation.
- Animation presets should expose only controls that affect the motion and name units, ranges, timing, and easing intent. Preset defaults are starting values and must be adapted to composition size and reading time.
- Project documentation should record the selected style, actual font names, comp settings, review evidence, unresolved checks, and render status.
