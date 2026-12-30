# Skill catalog

Skills live at `.agents/skills/{skill-name}/SKILL.md` and contain operational steps, inputs, outputs, and validation criteria.

| Skill | Responsibilities | Activate when | Does not cover |
| --- | --- | --- | --- |
| [project-manager](../.agents/skills/project-manager/SKILL.md) | Initialize or register projects, validate manifests and paths, identify the primary `.aep`, maintain project context, organize project directories, and verify active project identity. | A project needs setup, registration, selection, or context maintenance before work. | Storyboard writing or composition changes. |
| [storyboard-planner](../.agents/skills/storyboard-planner/SKILL.md) | Interpret briefs, plan narrative and timed scenes, visual hierarchy, transitions, and asset needs; produce a reviewable storyboard. | A brief needs a storyboard or a storyboard needs revision. | Asset acquisition/generation or After Effects edits. |
| [ae-production](../.agents/skills/ae-production/SKILL.md) | Implement an approved storyboard in the verified After Effects project using discovered, schema-inspected MCP tools and reusable presets. | The storyboard is approved and the target project is verified. | Unapproved creative planning or assumed MCP operations. |
| [quality-review](../.agents/skills/quality-review/SKILL.md) | Inspect compositions and previews, identify visual/audio/timing defects, recommend revisions, and check export requirements. | A composition or preview and relevant criteria are available for review. | Claims about visual output that has not been inspected. |
| [reference-analyst](../.agents/skills/reference-analyst/SKILL.md) | Analyze accessible user-provided video references, preserve source attribution, extract sparse representative frames when supported, and document observed facts separately from implementation inferences. | A user-provided video is available for analysis or reference knowledge needs to be recorded. | Finding/downloading videos, producing animations, or claiming unobserved implementation details. |

## Relationships and order

Recommended sequence:

**Project Manager → Storyboard Planner → User Approval → AE Production → Quality Review → Revision if necessary**

Project Manager establishes a project target and context. Reference Analyst can run independently when a supplied video should become reusable knowledge; Storyboard Planner consults relevant catalog entries when useful and can also work without references. Storyboard Planner uses project context when present. User approval gates production. AE Production depends on an approved storyboard and verified project identity. Quality Review can independently assess an existing composition or preview without the earlier skills, provided review criteria are supplied. If review finds issues, return the findings to AE Production for an approved revision, then review the new output.

## Validation scenarios

See [skill validation scenarios](skill-validation-scenarios.md). They are test inputs for checking the instructions and expected behavior; they are not production requests and must not be executed as projects.
