# Contact

Visitor contact form: validation, submission messaging, and the contact page script.

## Layout

- `validation.ts` — field and email validation for the form
- `submission.ts` — user-facing result text (no false delivery claims)
- `form-init.ts` — browser wiring for `contact.html`
- `dist/` — compiled browser modules (`npm run build`)

## Entry points

- Page: `contact.html` at the repo root (preview copy: `preview/contact.html` after `npm run build`)
- Tests: `contact/**/*.test.ts` via `npm test`

## Related docs

- Feature map: [docs/feature-map/contact.md](../docs/feature-map/contact.md)