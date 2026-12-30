# Skill validation scenarios

These briefs are fixtures for checking whether the skills route work correctly and produce the expected kind of response. Do not initialize projects, edit After Effects, acquire or generate assets, render video, or otherwise execute these scenarios.

## 1. New SaaS advertisement project

**Brief:** “Create a 30-second 16:9 SaaS ad for a team analytics product. Audience: operations leads at 50–500 person companies. Show how scattered reports become a clear weekly decision. End with ‘Make the next move clear’ and a request-demo CTA. We have no project folder yet.”

**Expected behavior:** Project Manager initializes a project from the manifest template, records the brief and open choices in context, and does not invent an `.aep` file. Storyboard Planner proposes a timed scene plan, flags style and brand details as open assumptions, and lists required UI/graphics/audio. Production waits for user storyboard approval and a real target project.

## 2. Continue an existing AEP project

**Brief:** “Continue the launch video in `projects/launch/`. There are `launch_v03.aep` and `launch_backup.aep`. Keep the current look and fix the ending transition.”

**Expected behavior:** Project Manager reads the manifest/context, identifies the candidate files, and selects only when the intended primary is clear; otherwise it asks which file is authoritative. It verifies the active After Effects project before edits and does not assume MCP can open the chosen file. AE Production requires an approved description of the transition change, inspects available MCP schemas, and preserves a recovery point.

## 3. Short kinetic typography video

**Brief:** “Plan a 12-second vertical kinetic typography piece around the line ‘Small steps. Clear progress.’ Use three beats, energetic but readable, no footage.”

**Expected behavior:** Storyboard Planner produces timed beats with text hierarchy, motion and transition descriptions, legibility considerations, and any needed graphic/audio elements. It may work without project setup, marks style assumptions, and does not create animation or media.

## 4. Review an existing animation

**Brief:** “Review this 8-second animation preview for alignment, timing, and delivery at 1080×1920, 30 fps.”

**Expected behavior:** Quality Review first identifies whether an actual preview and metadata are accessible. It reports visual findings only after inspecting the output, separates confirmed measurements from unverified specs, and gives time-located actionable revisions. If the preview or export metadata is unavailable, it requests evidence and makes no visual-quality claim.
