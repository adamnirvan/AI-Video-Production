# Project management specification

## Manifest

Every managed video project has a `project.json` at the root of its project directory. The manifest is the stable index for project identity, selected style, status, primary After Effects file, and project-local paths. The starter file at `templates/project/project.json` is valid JSON and uses relative paths from the manifest directory.

Required fields:

- `projectId`: unique, immutable ID. Use a UUID string.
- `projectName`: human-readable name.
- `description`: short project purpose and audience/context.
- `primaryAep`: path to the selected primary `.aep`, relative to the manifest directory.
- `visualStyle`: selected style identifier or `null` before selection.
- `status`: one of `planning`, `in_progress`, `review`, `complete`, or `archived`.
- `directories`: project-local paths for assets, references, render outputs, previews, and reports.
- `references`: list of reference records, with a label and path or URL.

Keep `project.json` machine-readable. Record creative rationale, decisions, open questions, and handoff notes in `PROJECT_CONTEXT.md`, not in ad hoc manifest fields. The manifest example is included in the template; explanatory notes are in this document. JSON itself must not contain comments.

## Initialize a project

1. Create a uniquely named directory under `projects/` and copy `templates/project/project.json` into it.
2. Replace the example identity and description, generate a unique `projectId`, and set an initial status.
3. Create only the directories needed for that project, following the manifest paths. Add `PROJECT_CONTEXT.md` with the brief, current decisions, and next actions.
4. Set `primaryAep` only after the target project file has been created or selected. Do not imply the bridge creates or opens it.
5. Check that all relative paths resolve within the intended project directory, then update the manifest as the project changes.

## Register an existing project

Create a project directory and manifest that point to the existing project using a relative path. Preserve the original file and its directory unless the owner directs otherwise. Record its origin, known version, and any known dependencies in `PROJECT_CONTEXT.md`. Do not move, rename, or duplicate an existing `.aep` as part of registration.

## Select an existing `.aep`

Identify the project directory and candidate files, then confirm the exact `.aep` to be treated as primary. Record its relative path in `primaryAep` and note the selection in `PROJECT_CONTEXT.md`. A project may contain other `.aep` files, including backups; only the explicitly selected file is primary. Before editing, verify the selected path and the open After Effects project identity.

The current After Effects MCP bridge is not assumed to open arbitrary `.aep` files. Opening a file through the bridge is a separate capability that must be implemented and verified before relying on it.

## Validate paths

Resolve each manifest path against the directory containing `project.json`. Confirm expected file or directory type, and reject paths that escape the project directory unless the manifest explicitly documents an approved shared-library location. For external references, use a URL or an explicitly documented absolute path. Check for missing targets before production or render operations. Do not silently repair paths by changing or moving source files.

## Backups and versioning

Before a consequential edit, preserve a recoverable version of the `.aep` using a timestamped copy or the team's approved version-control/backup process. Never overwrite the only copy. Keep backups separate from active deliverables and label them clearly. Version milestones and notable changes in `PROJECT_CONTEXT.md`; use version control for text-based documentation and scripts. Do not assume binary `.aep` files merge cleanly in version control.

## Maintain project context

Keep `PROJECT_CONTEXT.md` current with the brief link or summary, target audience, selected style, decisions, asset provenance or licensing notes, current stage, known constraints, open issues, and next action. Update it at handoffs and when the selected `.aep`, style, or production status changes. Avoid duplicating the full manifest.
