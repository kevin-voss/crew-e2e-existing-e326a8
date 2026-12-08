# Project structure

Group new code by domain, not by technical layer alone.

## Folder size

- Prefer at most 5 behavior files per folder.
- Soft limit: about 200 lines per file.
- Hard limit: 400 lines per file.
- Existing files over the cap stay as they are until someone asks for a refactor story.

## New domains

When you introduce a new domain:

1. Give it its own folder.
2. Add a README in that folder describing the domain.
3. Add a `docs/` folder under that domain for domain-specific notes.

## Additive changes

Do not move, rename, or split application code unless the task explicitly asks for a refactor. Keep the kit and docs additive.
