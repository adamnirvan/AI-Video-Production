# AI Video Production Engine

A practical foundation for an extensible AI-assisted video production workspace. Codex Desktop is the orchestration and development environment; After Effects 2026 is the primary motion graphics and compositing engine. The planned integration bridge is Engine Room After Effects MCP, with FFmpeg for media utilities.

The workspace is organized to grow into multiple production styles without committing to automation or dependencies before their requirements are known.

## Workspace map

- `.agents/skills/` — reusable, task-focused skills. Add only working skills with clear instructions.
- `core/` — architecture and operating specifications.
- `knowledge/` — reference material grouped by production discipline.
- `styles/` — reusable visual direction and style definitions.
- `animation-library/` — reusable animation patterns organized by type.
- `asset-library/` — shared footage, images, audio, SFX, fonts, and generated assets.
- `templates/` — After Effects and project templates.
- `tools/scripts/` — approved utility scripts.
- `projects/` — individual video projects, each with its own manifest and project context.

## Project management

Each project directory should contain a `project.json` manifest and a concise `PROJECT_CONTEXT.md` describing decisions and current state. Read [the project-management specification](core/project-management.md) before initializing, registering, or editing a project. The starter manifest is [templates/project/project.json](templates/project/project.json).

Project paths in the manifest are relative to the directory containing `project.json`. Keep project-specific assets, references, previews, renders, and reports inside the project unless there is a clear reason to use a shared library.

## Intended production workflow

Follow the stages in [the production workflow](knowledge/video-production/workflow.md):

Brief → Project Selection → Creative Planning → Asset Preparation → Storyboard → After Effects Production → Preview → Quality Review → Final Render.

## Visual styles

Visual styles define reusable art direction, separately from operational skills and animation presets. Read the [visual style system](knowledge/video-production/visual-style-system.md) to select a primary direction and browse the [Clean SaaS](styles/clean-saas/STYLE.md), [Corporate](styles/corporate/STYLE.md), [Cinematic](styles/cinematic/STYLE.md), and [Editorial](styles/editorial/STYLE.md) specifications.

## Reference knowledge

User-provided video references can be analyzed and cataloged for future planning. See the [reference knowledge system](knowledge/references/README.md) for source handling, frame sampling, analysis structure, and reusable motion patterns. Sources stay in their existing locations; the library stores attribution, findings, and only a small number of representative frames.

## Working rules

See [AGENTS.md](AGENTS.md) for persistent workspace and safety rules.
