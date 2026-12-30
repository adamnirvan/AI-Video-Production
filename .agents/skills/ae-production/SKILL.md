---
name: ae-production
description: Implement an approved storyboard in the identified After Effects project using available After Effects MCP capabilities. Use for composition, layer, timing, animation, effect, or transition work; do not use before storyboard approval or when no target project can be verified.
---

# After Effects production

Translate an approved storyboard into the verified target project while preserving recoverability. Follow [AGENTS.md](../../../AGENTS.md) and use the selected project context maintained by [project-manager](../project-manager/SKILL.md). Consult the [animation library](../../../animation-library/README.md) for a suitable documented technique and its parameters; treat it as guidance, not as an installed `.ffx` preset or assumed MCP capability. When the approved storyboard cites a reference, consult its analysis/motion breakdown for general principles, map the technique to an existing preset where appropriate, and do not reproduce the source sequence frame-for-frame. Do not infer tool capabilities from the project vision.

## Inputs

- Approved storyboard and revision notes.
- Project manifest, `PROJECT_CONTEXT.md`, and exact target `.aep` identity.
- Available assets, style guidance, and relevant presets.

## Workflow

1. Confirm storyboard approval, target project, intended composition, and the active After Effects project identity. Stop if the active project cannot be verified. Do not assume the MCP bridge can open arbitrary `.aep` files.
2. Discover the After Effects MCP tools available in the current environment. Inspect the relevant tool descriptions and input schemas before execution. Use only operations actually exposed by those tools; if a needed operation is absent or unclear, report the limitation and ask for an alternative rather than inventing an API.
3. Inspect the current composition and reusable animation presets before building. Map storyboard scenes to compositions/layers, timing, text, assets, motion, effects, and transitions. Prefer the smallest edit that fulfills the approved storyboard and reuse applicable presets.
4. Establish or confirm a recovery point before major structural changes. Execute work in reviewable increments, keeping layer names and timing organized enough to inspect.
5. Validate important operations in After Effects after execution: confirm the intended comp/layers exist, timing and keyframes are plausible, media is linked, and no unintended existing elements were changed. Capture or inspect visual output when available.
6. Update `PROJECT_CONTEXT.md` with changes made, the resulting project state, preview location if produced, known issues, and next action.

## Outputs

- Changes to the verified After Effects project that implement the approved storyboard, when supported by the available tools.
- A concise change and validation report, including unsupported operations or remaining manual steps.

## Validation and error handling

After each consequential operation, verify its result through an available tool response or direct application inspection. If an operation fails, inspect the returned error and current project state before retrying. Do not repeat a potentially mutating operation blindly. If visual output cannot be inspected, describe structural checks only and leave visual validation to quality review. Stop on project identity mismatch, missing critical assets, or uncertain destructive effects.
