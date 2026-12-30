# Phase 2F — Stage 2 revision blueprint

**Status:** Proposal only. This document does not authorize implementation. The Phase 2E AEP remains the immutable source. No font, layout, keyframe, composition, Skill, Style, preset, or render changes were made.

## 1. Verified baseline

The active project path was verified read-only as `C:\Users\adamn\Documents\AI-Video-Production\projects\phase-2e-saas-test\after-effects\saas-test.aep`. The master is 1920 × 1080, square pixels, 30 FPS, 15 seconds. `Comp 1` remains 1920 × 1080, 29.97 FPS, 30.03003 seconds, and 0 layers.

Live inspection found:

- 29 text layers across `SC01_Opening`, `SC02_Dashboard`, `SC03_Carousel`, and `SC04_CTA`; all currently use `TimesNewRomanPSMT`.
- Verified installed candidate faces in this AE session: Roboto Regular (`Roboto-Regular`), Medium (`Roboto-Medium`), and Bold (`Roboto-Bold`). They were queried, not applied.
- Master scene intervals: opening 0–2.95s; dashboard 2.5–6.9s; carousel 6.5–11.1s; CTA 11.1–15s.
- Current shapes: dashboard panel 1440 × 560 at x=240, y=370; carousel panel 1120 × 540 at x=400, y=270; CTA panel 1160 × 470 at x=380, y=355. Each is centered horizontally. The dimensions serve different content and do not need to be equal.
- A dashboard entrance controller moves 24 px upward over 0.45s. The dashboard panel also fades in from 3.0–3.45s; 16 dashboard layers have keys, with many child elements fading on the same interval.
- Carousel controls move each panel 1920 px in 0.30s. First and second card text fades over the movement. A sampled 8.05s preview showed a partial blank card entering/leaving before the next card was fully readable; the 8.2s sample showed the Invoices state. This is a brief continuity/readability issue, not a black-gap problem.
- `analyze_motion` read 112 keys and 55 movement segments. Every analyzed segment has the same 65% ease influence at both ends and speed 0. Median duration is 0.30s; the 25th–75th percentile is 0.30–0.45s; median hold is 0.70s. No linear segments or overshoot were found. The tool does not inspect expression code, spatial path shape, or per-dimension ease; normal-speed playback remains necessary.

## 2. Typography proposal

Use one family, Roboto, with weights assigned by role. This avoids font-pairing drift while giving hierarchy through weight, size, and spacing. Values below are After Effects text sizes in composition pixels for the 1080p master.

| Role | Proposed face | Size | Leading | Tracking | Hierarchy/use |
| --- | --- | ---: | ---: | ---: | --- |
| Main heading | Roboto Bold | 76 px | 84 px | 0 | Opening promise. Keep the current 76 px scale; correct family and weight first. |
| Scene heading | Roboto Medium | 54 px | 62 px | 0 | Feature card headings and short scene labels. |
| Subheading | Roboto Medium | 44 px | 52 px | 0 | Dashboard benefit line; reduce current 58 px so it supports the dashboard metrics rather than competing with them. |
| Dashboard metrics | Roboto Medium | 54 px | 60 px | 0 | Dollar amounts remain prominent and aligned on a common baseline. Use Bold only if preview contrast needs it. |
| Supporting labels | Roboto Medium | 24 px | 30 px | 0–12 | Dashboard field labels and compact UI headings. |
| Body text | Roboto Regular | 28 px | 36 px | 0 | Carousel explanatory copy and short supporting statements. |
| CTA | Roboto Bold headline 58 px / Roboto Medium button 28 px | 58 / 28 px | 68 / 34 px | 0 | Headline leads; button is a clear action, not a second headline. |
| Footnotes | Roboto Regular | 20 px | 26 px | 0–20 | Smallest role; retain readable contrast. Avoid uppercase tracking when the text must be read as a sentence. |

Use sentence case for headlines and sentence-level copy. Keep labels short; uppercase is reserved for brief brand/meta labels and may use 20–32 tracking units after checking actual width. Do not apply artificial bold. Check `font` readback on all 29 text layers after a future change. Review the longest heading, currency numerals, small labels, and CTA at native resolution and at intended display size. Recheck wrapping and card boundaries because Roboto metrics differ from Times New Roman.

## 3. Layout proposal

### Frame and grid

- Frame: 1920 × 1080. Define safe content bounds at x=96–1824 and y=54–1026 (5% inset: 96 px horizontally and 54 px vertically).
- Start with a centered 12-column grid inside the 1728 px safe width. Use 24 px gutters. Approximate column width: `(1728 − 11 × 24) ÷ 12 = 122 px`.
- Keep an 8 px spacing rhythm for internal padding and gaps. Use 16/24 px for related controls, 32/40/48 px between groups. These are alignment increments, not a requirement that every panel dimension be a multiple of 8.
- Shared anchors: horizontal frame center x=960; opening and dashboard lead copy share a left text edge; repeated metric/card headings share baselines; scene 3 and CTA keep a centered principal panel. Retain different vertical placement when it supports the scene.

### Existing panel treatment

| Composition | Current boundary | Proposed boundary | Rationale |
| --- | --- | --- | --- |
| `SC02_Dashboard` / `UI_DashboardCard` | 1440 × 560, x=240, y=370; 10-column-like span, centered at x=960. | Keep width/height. Shift top to y=368 (2 px) only if internal text and card entrance still fit. Use shared left/right bounds for the three metric columns. | Large enough to read; width is close to a 10-column span. Avoid redesigning a successful panel. |
| `SC03_Carousel` / `CARD_*` | 1120 × 540, x=400, y=270; centered. | Keep dimensions and x/y. Align heading, value, and support text to one common left inset and the card’s internal 8 px rhythm. | Feature cards need less width than the dashboard. Current panel is clean and centered. |
| `SC04_CTA` / `CTA_Card` | 1160 × 470, x=380, y=355; centered. | Adjust to 1152 × 472, x=384, y=352 if the type reflow leaves safe room. Otherwise preserve current boundary and use the 8 px rhythm for interior spacing. | 8 px-aligned boundary, close to current dimensions; low-risk geometry change, conditional on text bounds. |

Do not add a permanent visible grid. Use temporary guides only in the working copy, and remove or disable them before review/render. Keep all meaningful text and CTA inside the 5% safe area. Current opening title begins well inside that margin; exact per-layer text bounds must be rechecked after changing fonts.

## 4. Motion profiles

At 30 FPS, 1 frame is 0.0333 seconds. These are ranges and intent profiles, not a single global curve. “Stagger” means the delay between related elements, not extra duration for the whole shot.

| Profile | Intended use | Easing behavior | Duration | Stagger | Hold/readability | Expected behavior |
| --- | --- | --- | --- | --- | --- | --- |
| Entrance | Bring a card, headline, or group into its final position. | Ease-out: quick start, clear deceleration into rest. No overshoot by default. | 0.40–0.55s (12–17 frames). Use 16–24 px travel for UI; larger travel only for a scene transition. | 3–5 frames (0.10–0.17s) between separate related groups; 0 if children move with one parent. | Hold key copy at least 0.8s after settling; longer for dense copy. | Arrives decisively, then stays still and readable. |
| Exit | Clear a scene or element with a motivated move. | Ease-in: starts gently, accelerates out. For a paired slide, match the incoming group’s duration and directional track. | 0.30–0.45s (9–14 frames). | 0–3 frames (0–0.10s) unless a deliberate cascade is part of the story. | Begin only after the essential message has had its hold. | Leaves without lingering or exposing an unintended gap. |
| Emphasis | Briefly direct attention to one value or CTA. | Ease-out into a restrained change, then ease-in/out to return. Prefer opacity/color or 100→102% scale; no bounce unless requested. | 0.20–0.33s per leg (6–10 frames); return 0.20–0.30s (6–9 frames). | 2–4 frames (0.07–0.13s) only if emphasis follows a clear reading order. | Do not pulse continuously. Keep the emphasized value legible for at least 0.8s. | One clear accent that settles without competing with the headline. |
| Continuous movement | A data indicator or background element that must keep moving. There is none required in Ledgerly. | Linear for constant-speed travel; use a measured periodic curve only if a repeated movement is approved. | Usually 1–4s (30–120 frames) per intentional traversal; stop when the narrative beat ends. | Phase offsets are based on visual organization, not automatic staggering. | Keep informational text stable; continuous movement stays in the background. | Predictable, low-distraction movement with no accidental acceleration. |
| Settling | Resolve a move into its final position after an entrance or scene transition. | Ease-out to zero velocity. Do not add a second settle key if the arrival already reaches rest. | 0.13–0.23s (4–7 frames), included in the entrance/transition duration where possible. | Synchronous for one group; child stagger only when needed to clarify order. | After settle, keep a clean hold. | A quiet, confident stop; no repeated bobbing or residual drift. |

For the carousel, use an incoming card travel of about 1520 px (from fully off the right edge to center for a 1120 px panel) over 0.40–0.45s (12–14 frames), then leave the active card still. Exit from center to fully off left over the same duration. This is shorter than the existing 1920 px move and gives the viewer a longer visible hold. Let text and card travel as one group; avoid fading content completely before the card has left the frame. Keep the carousel sequence inside 6.5–11.1s.

## 5. Scene continuity strategy

- **Scene 1 → Scene 2:** Preserve the incoming right-to-left slide. Keep the common x=960 scene center and a shared light canvas. Let the opening title complete its intended exit while the dashboard arrives. Preserve a readable overlap only during the transition; avoid having two fully emphasized headlines at once.
- **Scene 2 → Scene 3:** Preserve the light palette and centered product focus. Use the dashboard’s three-column metric rhythm to introduce one focused feature card at center. The change in panel width is intentional (1440 px dashboard to 1120 px card); align card center x=960 and use the same left inset for card heading/value/copy.
- **Scene 3 → Scene 4:** Keep the successful fade through `#F7F9FC`; do not crossfade two white cards on top of each other. Let the last carousel card settle/hold, fade the carousel out, then fade the CTA up. Keep the blue action color as the continuity cue, ending on the CTA button.
- **Intentional resets:** Dashboard and CTA can reset their panel size because they serve different beats. Maintain center x=960 and palette/typographic hierarchy rather than forcing a shared width or persistent card.
- Use the same movement direction for successive carousel cards (right-to-left) and keep full-frame scene slides directional and distinct from the shorter panel moves. Do not add camera moves, background loops, or extra graphic wipes for this revision.

## 6. Scene-by-scene revision map

**Essential corrections** fix style mismatch/readability. **Optional refinements** improve motion identity and continuity if preview supports them.

| Priority / comp | Layer or element | Current state | Proposed state | Reason and expected improvement | Risk |
| --- | --- | --- | --- | --- | --- |
| Essential — `SC01_Opening` | `TXT_Hook_Line01`, `TXT_Hook_Line02` | Times New Roman, 76 px, Regular; 24 px leftward travel and opacity reveal over 0.45s; second line starts ~0.22s later. | Roboto Bold, 76 px, ~84 px leading. Preserve line positions/reveal until fit is checked; assign Entrance profile (12–14f) and keep current ~6–7f line stagger if normal-speed review reads it. | Aligns hero type with Clean SaaS and preserves a clear message hierarchy. | Roboto may change line widths and edge bounds; CTA/opening transition overlaps may need small position adjustments. |
| Essential — `SC01_Opening` | `TXT_Brand_Ledgerly` | Times New Roman, 26 px, tracking 40; fades out 2.5–2.95s. | Roboto Medium, 24 px, tracking 20–32; preserve x anchor and fade timing. | Brand label becomes consistent, with less risk of overly wide uppercase lettering. | Wordmark width changes; recheck alignment. |
| Essential — `SC02_Dashboard` | `TXT_DashboardHeadline` | Times New Roman, 58 px; shown over dashboard panel. | Roboto Medium, 44 px, ~52 px leading. Keep the left edge and hold; adjust only after checking panel/text alignment. | Reduces competition with 54 px metric values and makes the dashboard itself the product focus. | Smaller heading may feel weak; review the frame at native size. |
| Essential — `SC02_Dashboard` | Metric values, labels, notes, `TXT_Illustrative` | All Times New Roman; values 54 px, labels 26 px, notes 21 px, illustrative marker 18 px. Many fade in together 3.0–3.45s. | Roboto Medium values 54 px / 60 leading; Roboto Medium labels 24 px / 30; Roboto Regular notes 24 px / 32; illustrative label 20 px / 26 with restrained tracking. Keep card and text grouped. | Coherent numerals and a clearer role scale; minimum 20 px for secondary microcopy. | Dense card may reflow; 24 px notes need available width. Verify all 3 columns and contrast. |
| Optional — `SC02_Dashboard` | `CTRL_CardEntrance`, dashboard card and child layers | Card moves up 24 px and fades in over 0.45s; many child layers fade in together over the same interval. | Keep 0.45s card entrance as ease-out. Let the panel settle first; optionally stagger three metric groups by 3–4f (0.10–0.13s) while keeping label/value/note within each group synchronous. Keep the full group settled by ~3.7s. | Adds a small reading order without animating every detail separately. | Too much delay can reduce dashboard hold; exact text groups must stay parented and aligned. Skip stagger if it feels busier. |
| Essential — `SC03_Carousel` | `CTRL_Carousel_CashFlow`, `CTRL_Carousel_Invoices`, `CTRL_Carousel_BillsDue`; associated card/text layers | Each card enters/exits 1920 px in 0.30s; text uses 0.30s opacity ramps that overlap the movement. Card hold varies; the analyzer reports 0.70s median segment holds. | Use one right-to-left 1520 px track at 0.40–0.45s (12–14f). Keep text attached/visible with each panel; avoid a blank traveling panel. Give the first two cards about 0.85–1.0s readable holds and leave the last card to the existing 10.8s fade-out. | Reduces the 9-frame full-frame rush and improves copy readability; preserves one-card-at-a-time structure. | Re-timing must fit 6.5–11.1s. Check text/card parent relationships, panel clipping, and overlap around both handoffs. |
| Essential — `SC03_Carousel` | `TXT_CarouselLabel`, three headings, values, copy | Times New Roman; heading 54 px, value 38 px, copy 28 px; 22 px top label. | Roboto Medium headings 54 px; Roboto Medium values 38–40 px; Roboto Regular copy 28 px; top label 22–24 px, tracking 20–28. Keep shared left inset and baseline grid. | Makes card text family consistent and preserves role hierarchy. | Roboto text may approach card edges; remeasure the longest “Upcoming bills” and `$6,800 due this month`. |
| Essential — `SC04_CTA` | `TXT_CTA_Headline`, `TXT_CTA_Button`, `TXT_CTA_Footnote`, `TXT_Brand_Ledgerly` | Times New Roman; headline 58 px, button 28 px, footnote 18 px, wordmark 24 px. Headline moves/fades over 0.5s. | Roboto Bold 58 px / 68 leading for headline; Medium 28 px / 34 for button; Regular 20 px / 26 for footnote; Medium 24 px for wordmark. Keep headline reveal timing, but use Entrance profile and confirm it finishes before a long final hold. | Stronger brand/type consistency and clearer action hierarchy. | Longer Roboto headline width may crowd card; button label and footnote need full-resolution contrast check. |
| Optional — master `SAAS_Ad_15s_1920x1080_30fps` | Scene precomp handoffs and background | Scene timings overlap; slide from opening to dashboard, fade from dashboard to carousel, fade through light canvas to CTA. | Preserve 0–15s and successful light canvas. Keep full-frame scene slide at ~0.45s but use a purposeful ease-out arrival/ease-in exit pair. Keep fade-through-light transition 10.8–11.4s. Align the product focus at x=960. | Improves a common movement grammar without flattening scene differences or reintroducing a black gap. | Changing paired curves can expose a gap or create a double headline. Check one frame before, midpoint, one frame after, and normal-speed playback. |
| Optional — all scene comps | Card/brand position and interior gaps | Cards are centered at x=960 but have different widths/vertical centers; spacing is authored per scene. | Retain scene-specific panel sizes. Normalize inner left inset/baselines and align measured panel boundaries to the proposed safe/grid system. Apply CTA 1152×472 at x=384,y=352 only if text fit improves. | Improves consistency without forcing identical card sizes. | Geometry changes can shift all nested text; preserve card center and retest transitions. |

## 7. Risk assessment

| Risk | Likelihood/impact | Mitigation |
| --- | --- | --- |
| Roboto changes text widths and wraps | High / medium | Change font in the separate working copy; read back all text fonts and inspect text bounds/longest labels before committing layout. |
| Carousel feels slower or overruns the scene | Medium / high | Lock total 6.5–11.1s interval; calculate 12–14f travel and explicit holds; inspect transition boundary frames and playback. |
| Changed easing creates gaps or double emphasis | Medium / high | Pair outgoing/incoming timing; retain the light underlay; verify one frame before, at midpoint, one frame after, and normal-speed playback. |
| Typography and spacing pass introduces too many simultaneous changes | Medium / medium | Stage work: typography first, layout second, motion third; preview after each stage and maintain a restore point in the working copy. |
| Accidental edit to immutable Phase 2E source or `Comp 1` | Low / high | Never issue writes until the separate copy is verified active. Confirm path on every session; inspect diffs and original file hash after copy. Do not target `Comp 1` or `AI_MOTION_TEST`. |
| Screenshot inspection marks the open project dirty | Confirmed behavior / low | Do not save the source. Screenshots use a temporary comp that is removed; re-check on-disk hash. Any future save goes only to the verified working copy. |
| Export appears correct in comp but has output/font/audio issues | Unknown / high | Keep render unverified until a review render is played and its metadata checked. No audio is currently supplied. |

## 8. Proposed implementation sequence

This sequence is gated on explicit approval. No write step has started.

1. Confirm approval and verify the active source path through `get_project_summary`.
2. Create a separate working copy using the visible After Effects **File → Save As** workflow to a new, non-existing path such as `projects/phase-2e-saas-test/after-effects/saas-test-phase-2f-working.aep`. Do not assume an MCP arbitrary-open operation. Verify the new active path through `get_project_summary`, verify the new file exists, and verify the immutable source file hash remains unchanged. If Save As cannot be confirmed, stop before any composition edit.
3. Capture a working-copy checkpoint. Confirm the copy contains the expected master and four scene comps, while `Comp 1` remains untouched.
4. Typography pass: apply the agreed Roboto role/weight/size settings; read all text layers back and measure bounds. Fix only overflow, poor contrast, or clearly weak type sizes.
5. Layout pass: apply 5% safe area and 12-column guides to the working copy, align shared anchors, adjust only measured conflicts, and remove/disable guides before visual review.
6. Motion pass: adjust carousel track distance/duration/holds; separate arrival, exit, and settling curves; optionally stagger the three dashboard groups only if timing remains clear. Keep the total runtime and clean light transition.
7. Validate structure, keyframes, parenting, layer names, comp settings, and `Comp 1`. Capture a limited set of fresh frames at opening, dashboard, each carousel state, transition boundaries, CTA, plus key mid-motion frames. Play the complete comp at normal speed and record observed issues.
8. After the edited composition is approved for render validation, produce a review render in the project’s `renders/` directory with agreed settings. Keep the original AEP immutable.

## 9. Render validation plan

No render or export will be created during blueprint review. After implementation approval, confirm an agreed review format and output path, then validate the actual file for:

- 1920 × 1080, square pixels, 30 FPS, 15 seconds / 450 frames.
- No blank, black, or unintended transparent boundary frames; no missing media, substituted fonts, clipping, or unexpected color shifts.
- Normal-speed motion on all scene transitions and carousel moves; text and card edges at native resolution.
- Codec/container and quality settings against the agreed review target. Do not infer these from the AEP composition.
- Audio sync/levels only if an audio track is added; current project has no audio to assess.
- Successful full-duration playback and a saved copy of the review output under `projects/phase-2e-saas-test/renders/`.

## Approval gate

Please review this blueprint and explicitly approve or request changes. Until approval, the Phase 2E AEP remains unchanged, and the proposed `saas-test-phase-2f-working.aep` is not created.
