# Phase 2F — Stage 1 visual audit and calibration proposal

**Status:** Read-only live AEP audit completed and reusable quality standard prepared. No AEP composition or layer was edited; no Skill, Style, or preset implementation was changed. Awaiting approval before the proposed revision stage.

## Evidence inspected and limits

Reviewed `AGENTS.md`, `README.md`, Phase 2E project context, brief storyboard, integration and quality-review reports, Visual Style System, Clean SaaS style, Animation Library, the five selected preset specifications and parameter files, the After Effects implementation guide, and the `quality-review` Skill.

After the user reopened After Effects, `check_setup` returned `ready:true`; `get_project_summary` confirmed the exact target AEP. Read-only inspection confirmed the master at 1920 × 1080, 30 FPS, 15 seconds. `Comp 1` remains 1920 × 1080, 29.97 FPS, 30.03003 seconds, with 0 layers.

A fresh six-tile contact sheet was inspected at 0.8s, 2.75s, 4.5s, 7.5s, 8.6s, and 14.5s. All six tiles were fresh. The screenshot tool reports that its temporary render was removed and no user comp changed, though After Effects now marks the project as having unsaved changes. No save was issued. The on-disk AEP SHA-256 still matches the Phase 2E saved hash.

Read-only `get_layer_full` inspection covered all 29 text layers in the four scene comps; every one reports `TimesNewRomanPSMT`. The opening title is 76 px, dashboard values 54 px and labels 26 px, dashboard notes 21 px, and the illustrative label/CTA footnote 18 px. A documented read-only `app.fonts.getFontsByFamilyNameAndStyleName()` query verified these installed options in the current AE environment: Arial Regular/Bold (`ArialMT`, `Arial-BoldMT`), Calibri Regular/Bold (`Calibri`, `Calibri-Bold`), Roboto Regular/Medium/Bold (`Roboto-Regular`, `Roboto-Medium`, `Roboto-Bold`), and Segoe UI Regular/Semibold/Bold (`SegoeUI`, `SegoeUI-Semibold`, `SegoeUI-Bold`). This checked candidates only, not the complete inventory. No font was applied.

`analyze_motion` read 112 keys and 55 movement segments across the master and four scene comps. It reports all 55 segments with the same 65% ease influence at both ends and speed 0; median move duration 0.30s (9 frames), 25th–75th percentile 0.30–0.45s, median hold 0.70s, and no linear segments or overshoot. The analyzer does not inspect expressions, spatial path shape, or per-dimension ease; normal-speed playback remains unverified.

## Audit summary

| Area | Finding | Evidence status | Primary category |
| --- | --- | --- | --- |
| Typography | All 29 scene text layers use `TimesNewRomanPSMT`, while Clean SaaS calls for contemporary sans serif. | Confirmed by live layer reads and contact sheet. | Implementation |
| Font availability and pairing | Arial, Calibri, Roboto, and Segoe UI candidate faces are installed in current AE. The project uses one family everywhere; no pairing is present. | Candidate availability verified; full inventory and brand suitability unverified. | Implementation |
| Hierarchy | Main message and dashboard values read in sampled previews; 18 px labels/footnote look tiny at contact-sheet scale. | Sizes confirmed from live layer reads; full-resolution legibility remains unverified. | Implementation and evaluation |
| Layout | The light canvas, centered cards, metric grouping, and repeated card form look coherent in sampled stills. Grid measurements, safe margins, and scene-to-scene anchor consistency were not inspected. | Mixed: visible still evidence, missing measurements. | Evaluation |
| Motion | All 55 analyzed segments use the same 65% ease influence at both ends; move durations cluster at 0.30–0.45s. Stills show state progression but not perceived smoothness at playback speed. | Keyframe timing/easing summary confirmed; playback remains unverified. | Implementation and evaluation |
| Transitions | The sampled transition review found the fade through the light canvas avoided the previously seen card overlap/black-gap issue. Scene continuity is still mostly independent scene fades/slides rather than a documented shared visual handoff. | Partial: sampled screenshot evidence; exact playback unavailable. | Creative/implementation |
| Technical | Master settings and target identity are confirmed. No final render exists. | Comp settings confirmed live; exhaustive expression scan and render behavior unverified. | Evaluation |

## Root-cause analysis

### 1. Typography mismatch — confirmed

- **Finding:** All 29 inspected text layers use `TimesNewRomanPSMT`, a serif face. The Clean SaaS specification asks for contemporary sans serif with clear numerals and role hierarchy.
- **Evidence:** Live reads of each text layer report the same PostScript name. The hook is 76 px; dashboard values 54 px and labels 26 px; supporting dashboard notes 21 px; the illustrative label and CTA footnote 18 px. Fresh contact sheets visibly show serif letterforms and tiny 18 px details. Arial, Calibri, Roboto, and Segoe UI faces listed above are confirmed available in this AE session.
- **Most likely cause:** Text layers were created without an explicit, verified family choice and inherited Times New Roman. The brief documented the sans-serif category, but implementation did not enforce it. Lack of an available sans-serif fallback is not the cause in this session.
- **Impact:** Brand character and UI credibility drift from the selected style. Different glyph widths could also change line breaks and alignment after a font substitution.
- **Suggested solution:** Select one verified sans family and appropriate installed weights, apply by role, then recheck line wraps, numeral clarity, and all critical frames. The audit does not choose a brand font on the user’s behalf.
- **System change needed:** `ae-production` should require checking and recording actual font family/weight; `quality-review` should compare it to the selected style. Clean SaaS can retain a font-category fallback rule; the shared standard now defines role hierarchy and a verification step.

### 2. Hierarchy and composition — mostly coherent; small text needs attention

- **Finding:** The sampled dashboard and closing frames present one main message/card, with metrics grouped consistently. Small dashboard labels and wordmark read as secondary and may be too small. The initial claim that hierarchy and composition are broadly poor is not established by the available images.
- **Evidence:** Fresh 4.5s screenshot shows three metric columns on a 1440 × 560 dashboard card at x=240, y=370; the carousel card is 1120 × 540 at x=400, y=270; the CTA card is 1160 × 470 at x=380, y=355. All are centered and stay inside the frame. Titles and numerical values are visually dominant. The 18 px illustrative label and footnote are the smallest roles and look tiny at contact-sheet scale.
- **Most likely cause:** The principal hierarchy is working in sampled frames. The actual issue is lower-priority text size, plus the absence of a shared documented grid to explain the different panel dimensions. This does not support the broad claim that the layouts are unprofessional.
- **Impact:** Secondary detail is hard to read in a small preview and may be too small at delivery size. Panel scale changes between scenes but looks centered; without a shared grid spec, that variation can feel less systematic.
- **Suggested solution:** Compare the 18–21 px labels at native preview size. Increase essential labels if needed; remove or de-emphasize nonessential ones. Record a simple column/baseline scheme and decide whether the dashboard, carousel, and CTA cards should share edges or intentionally use different widths.
- **System change needed:** The shared Visual Quality Standard supplies measurable review criteria; recommend a storyboard/production requirement to state the grid and hierarchy. A Clean SaaS style rewrite is not supported by this evidence.

### 3. Motion smoothness and character — uniform easing confirmed; playback impression unverified

- **Finding:** Motion uses familiar position/opacity entrances, full-frame slide transitions, carousel travel, and fades. Live analysis confirms one easing treatment across all 55 analyzed movement segments. Playback smoothness itself remains unverified.
- **Evidence:** `analyze_motion` reports 112 keys, 55 segments, median move 0.30s, 55/55 segments at 65% influence on both ends and speed 0, zero linear segments, zero overshoots, and median 0.70s holds. The dashboard scene moves 1920 px over 0.45s; card entrance moves 24 px over 0.45s; carousel controller moves 1920 px over 0.30s with 0.70s holds. Six fresh stills show scene states, not playback.
- **Most likely cause:** Implementation appears to apply a single Easy Ease-like influence to all movement rather than choosing curves by movement intent. This is a concrete implementation uniformity and a likely source of generic motion character. The selected techniques and scene timing themselves are plausible.
- **Impact:** Generic easing can make unrelated movement feel interchangeable; abrupt velocity changes, overly synchronized motion, or short holds can weaken polish and readability.
- **Suggested solution:** Play the comp at normal speed. For each important move, choose an intent-specific curve (ease-out arrival, ease-in exit, in/out for a complete move, linear only for deliberate constant-speed travel), inspect velocity and settle, then re-time based on reading density. Add character through coherent direction and a few motivated offsets, not extra movement on every element. Numeric easing should be judged in playback, not guessed from the current uniform influence.
- **System change needed:** `ae-production` and `quality-review` need concrete curve/playback checks. Presets should expose an easing control only where it changes the implementation in a useful, testable way; avoid adding presets or parameters solely for variety. Style-specific motion should remain in style adaptation guidance or named profiles, not hardcoded into general presets.

### 4. Scene transitions — improved but not yet a full continuity system

- **Finding:** The revised handoff uses a slide into the dashboard, a dashboard-to-carousel fade, then a fade through the light canvas into the CTA. The earlier overlap/black-gap concern was addressed in Phase 2E. The transitions are functional, but the handoff does not document a persistent spatial object or other continuity cue.
- **Evidence:** Fresh contact sheet shows the opening title fading while the dashboard headline enters at 2.75s; the dashboard is settled by 4.5s. Carousel cards are clear at 7.5s and 8.6s; CTA is clear at 14.5s. No black gap or unexpected transparency is visible in these sampled frames. Playback remains unverified.
- **Most likely cause:** The storyboard assigned a transition preset between full-frame scenes, but did not define what visual element, alignment, or movement should carry the viewer into the next scene. The storyboard treats transitions mainly by type and duration.
- **Impact:** Changes remain readable, but may feel like separate cards/chapters instead of one continuous product story. This is a refinement opportunity, not a confirmed technical defect.
- **Suggested solution:** In revision planning, choose one restrained continuity cue (consistent header/card anchor, a shared horizontal direction, or a single UI element that resolves into the next feature). Use it only where it clarifies the story. Keep the light canvas as the intentional visual bridge and preserve the successful no-gap behavior.
- **System change needed:** Storyboard Planner should ask what carries across a scene boundary and when a clean reset is preferable. Fade and Slide presets already cover the necessary mechanics; no new preset is indicated.

### 5. Technical and render quality — partially confirmed

- **Finding:** Composition dimensions, frame rate, duration, and target identity were verified and recorded in Phase 2E. Render compatibility and final quality remain unknown because no render was made.
- **Evidence:** Live MCP confirms the exact target AEP and master size, frame rate, and duration. `Comp 1` remains at 0 layers. The Phase 2E report states no final render was produced. Current on-disk AEP SHA-256 matches the saved Phase 2E hash. Representative shapes and scene layers inspected have no effects or masks; the animation analyzer does not inspect expressions.
- **Most likely cause of the evidence gap:** Phase 2E was an integration test and stopped at composition review, so output-module, codec, full-resolution render edge quality, font substitution in an export, and audio checks were out of scope.
- **Impact:** The AEP may be structurally correct while an exported file could still have problems. No render issue can be claimed without a render.
- **Suggested solution:** Before any delivery, create a review render only after implementation approval, inspect file metadata, play it at normal speed, and check edge frames, small text, audio, and output settings.
- **System change needed:** Quality Review Skill and the shared checklist should keep comp-preview and render-validation claims separate. The new standard does this.

## Visual Quality Standard

The reusable standard is in [knowledge/visual-quality-standard.md](../../../knowledge/visual-quality-standard.md). It defines verifiable typography, spacing, motion, transition, and continuity criteria; a Pass/Issue/Not verified visual checklist; a render checklist; and evidence/severity rules. Examples include verified fonts, 5% safe inset for a 1080p frame, 8 px layout rhythm, role-based text-size starting ranges, motion duration ranges in seconds/frames, explicit easing intent, and contact-sheet plus normal-speed review.

## Reusable-system recommendations

These are proposals only; no existing system file was edited in Phase 2F Stage 1.

- **`knowledge/`:** Adopt [Visual Quality Standard](../../../knowledge/visual-quality-standard.md) as the shared review contract. Add a concise visual-audit template and reference it from applicable Skills after approval.
- **Skills:** Update `ae-production` to record verified font family/weight, grid/safe-area choices, easing intent, and scene continuity cue; inspect actual keyframes and play back critical motion. Update `quality-review` to separate composition, playback, and render evidence and use Pass/Issue/Not verified with timecodes. Update `storyboard-planner` to define visual hierarchy, grid direction, and transition continuity before approval.
- **Styles:** Keep Clean SaaS’ sans-serif direction; consider role-size and font fallback guidance only if calibration shows a style-specific need. Do not add a font name until verified on the production machine. Other styles can reference shared spacing/readability standards while retaining their own art direction.
- **Animation Library:** Keep current presets. Consider adding optional easing intent/profile and a measurable settle/hold note to presets that use keyframes; document presets in seconds and frames or a conversion rule. Preserve freedom for style adaptation. Do not create new preset families based on the current evidence.

## Proposed AEP revision and validation plan

This plan is gated on your approval and is not authorization to edit now.

1. Before any future write, re-confirm the exact active project path. The audit already read the target master/scene comps, text fonts and sizes, representative positions/bounds, keyframe timing/easing summary, effects/masks on representative layers, and layer relationships. If approved, complete an exhaustive expression/property scan and inspect Graph Editor curves before editing.
2. Font candidates were checked in this AE session. Select one verified sans family only after the user accepts its brand direction; prepare a role-based typography table and measured 16:9 grid/safe-area overlay for review.
3. After approval of specific revisions, preserve the Phase 2E original. Create a separately named Phase 2F working copy/checkpoint through an explicitly verified After Effects workflow; do not assume the bridge can open arbitrary AEP files. Revise typography and measured spacing first, then tune motion curves/holds and continuity cues only where inspection shows need.
4. Recheck layer naming, frame settings, keyframes, and expressions. Preview opening, each transition boundary, each carousel stop, mid-motion states, and the final CTA at normal speed; capture a limited set of fresh screenshots and inspect detailed critical frames at native resolution.
5. Only after implementation approval, create a review render in the project render directory using an agreed export spec. Verify metadata, full duration, edge frames, legibility, playback, audio if supplied, and final output path. Report unverified properties honestly.

**Stage 1 recommendation:** Approve the audit/system direction as written, or request changes. No AEP content or implementation-system files have been changed. The screenshot tool may leave After Effects showing an unsaved-change marker because it removed a temporary render comp; no save was performed, and the AEP file on disk still matches the saved Phase 2E hash.
