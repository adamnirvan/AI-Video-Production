---
name: project-manager
description: Initialize, register, or select a video project and maintain its manifest and context before production work begins. Use when a brief needs a project workspace or an existing After Effects project must be identified; do not use for storyboard authoring or composition edits.
---

# Project manager

Use this skill when establishing or selecting the project that subsequent creative or production work will use. Follow the workspace rules in [AGENTS.md](../../../AGENTS.md) and the detailed manifest and path procedures in [core/project-management.md](../../../core/project-management.md).

## Inputs

- The brief or project identity, if available.
- Whether this is a new project or an existing project to register/continue.
- The known project directory and candidate `.aep` files for existing work.
- Any known style, asset, reference, or delivery requirements.

## Workflow

1. Inspect the workspace and relevant project files before changing anything. For a new project, create a uniquely named directory under `projects/`, copy the manifest template, and replace its example values. Do not set `primaryAep` to a nonexistent file.
2. For an existing project, preserve its location and files while registering it. Identify candidate `.aep` files and ask the user to resolve ambiguity when the intended primary file cannot be determined from the request or project context.
3. Read `project.json`. Check required fields and allowed status; check that `projectId` is unique among registered projects; resolve relative paths from the manifest directory; check expected target types and reject undocumented paths that escape the project directory. Record missing required paths as issues instead of silently moving files.
4. Before an edit in After Effects, identify the target `.aep` and verify the active project identity in After Effects. The manifest selection alone does not prove that the intended project is open. Do not assume MCP can open an arbitrary `.aep`; use only a verified capability and state clearly when project switching is unavailable.
5. Create only the project-local asset, reference, preview, render, and report directories needed for the brief. Keep existing assets in place unless instructed otherwise.
6. Create or update `PROJECT_CONTEXT.md` with the brief summary, audience, selected style, target `.aep` and its origin, current stage, constraints, asset provenance when known, open issues, and next action. Keep machine-readable identity and paths in the manifest.
7. Before consequential `.aep` edits, ensure a recoverable checkpoint exists using the approved backup process. Never overwrite the only copy.
8. Report the project directory, manifest status, selected `.aep` (or that none is selected), context updates, unresolved paths, and any decisions needed from the user.

## Outputs

- A new or registered project directory with a valid `project.json` when requested.
- Updated `PROJECT_CONTEXT.md` when context is available.
- A clear target project and primary `.aep` selection, or a concise list of unresolved choices.

## Validation and recovery

Re-read the saved manifest and context after changes. Confirm JSON parses, required fields are present, IDs are unique, and each local path resolves to the expected type. If validation fails, report the exact field/path and leave original project files untouched. If the project file or active After Effects identity cannot be confirmed, stop before editing compositions.
