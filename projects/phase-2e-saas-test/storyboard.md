# Ledgerly — 15-second storyboard

**Status:** Approved, produced, and reviewed in After Effects; no render exported  
**Format:** 1920 × 1080, 30 FPS, 15 seconds / 450 frames  
**Primary style:** [Clean SaaS](../../styles/clean-saas/STYLE.md)  
**Project:** `phase-2e-saas-test`; planned in a new composition, leaving the existing `Comp 1` unchanged.

## Scene plan

| Scene / duration | Visual composition | On-screen text | Animation technique | Required layers | Transition | Expected visual result |
| --- | --- | --- | --- | --- | --- | --- |
| **1. Open / 0.0–2.95s** (2.95s) | Open `#F7F9FC` canvas. Left-aligned title in the central safe area. Keep the rest quiet. | **Business finances.**<br>**One clear view.** | Text Reveal on the two-line hook: brief early reveal, then hold. | `BG_Canvas`; `TXT_Hook_Line01`; `TXT_Hook_Line02`; fictional wordmark. | Slide into Scene 2 from right to left over 2.5–2.95s. | Calm, legible opening; title leaves as dashboard arrives. |
| **2. Dashboard / 2.5–6.9s** (4.4s, overlaps incoming slide) | Light canvas, short benefit line above a large white dashboard surface with three evenly spaced metrics. | Header: **Know where you stand.**<br>Illustrative metrics: **Cash balance $82,450**, **Income this month $24,860**, **Bills due $6,800**.<br>Small label: **Illustrative data**. | Slide completes at ~2.95s. Card Entrance starts around 3.0s, ~0.45s with a restrained upward settle and opacity. Child UI stays grouped. | `BG_Canvas`; `TXT_DashboardHeadline`; `UI_DashboardCard`; header, metric text, label, and divider shapes. | Fade out 6.5–6.9s while the carousel fades in. | Finance overview settles into a readable state with clearly illustrative values. |
| **3. Feature carousel / 6.5–11.1s** (4.6s, overlaps transitions) | One large centered card advances horizontally through three finance features. Keep card dimensions and text baseline consistent. | **Cash flow** / “See money in and out.”; **Invoices** / “Track what’s been paid.”; **Upcoming bills** / “Know what’s due next.” The visible carousel uses short explanatory copy and sample figures where shown. | Three horizontal card states with eased movement and readable holds; no looping. | `CAROUSEL_Track`; three card groups, headings, support text, illustrative markers. | Fade carousel to the light canvas 10.8–11.1s. CTA fades up 11.1–11.4s. | Three distinct finance functions appear one at a time without competing panel motion. |
| **4. Close / 11.1–15.0s** (3.9s) | Open light canvas with a centered white CTA card, blue native button shape, and fictional Ledgerly wordmark. Hold the final layout. | **Make your next move clear.**<br>Button: **Get a clearer view**<br>Wordmark: **Ledgerly** | CTA fades up 11.1–11.4s. Text Reveal on headline runs about 11.35–11.85s. | `CTA_Card`; `TXT_Brand_Ledgerly`; `TXT_CTA_Headline`; `UI_CTA_Button`; `TXT_CTA_Button`. | Fade in from the light canvas; hold through 15.0s. | Simple branded finish with one clear CTA and enough time to read it. |

## Timing and preset adaptation

The scene ranges sum to 15 seconds. Transition time is included in the incoming scene ranges; do not add extra time beyond 450 frames.

- **Text Reveal:** use the preset’s `duration`, `direction`, `travelDistance`, `startOpacity`, and `holdAfter`; adapt to ~0.50s and 20–24px for the opening and close.
- **Card Entrance:** use `duration` ~0.45s, `offsetY` ~24px, `startOpacity` 0, and no more than a light stagger for grouped dashboard details.
- **Carousel:** use `panelCount` 3, `orientation` horizontal, `moveDuration` ~0.4s, and holds around 0.8s. Determine `stepDistance` from actual card dimensions and comp layout.
- **Slide:** incoming scene direction from right to left, 0.45s, full frame-relative travel.
- **Fade:** ~0.4s between dashboard/carousel and carousel/light canvas, then carousel/light canvas and CTA; keep a light base visible through the transition.

## Review notes and open decisions

- The composition screenshots show the default Times New Roman text face. This differs from the Clean SaaS sans-serif direction and is a review issue for a future typography pass; no unverified replacement font was assumed.
- No real logo, source assets, or CTA destination were supplied. The wordmark and all UI are fictional native graphics.
- Primary titles and metric values read clearly in the inspected screenshots. Small UI labels are secondary and would benefit from a full-resolution readability check.
- User approved the storyboard before production edits.
