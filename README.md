# Sunny Garden Shop

Static site for Sunny Garden Shop: a home page and a visitor contact form.

## Setup

```bash
npm install
```

## Commands

| Script | Purpose |
| --- | --- |
| `npm test` | Run Vitest specs under `contact/` |
| `npm run build` | Compile contact browser modules and copy HTML plus `contact/dist` into `preview/` |

## Layout

- `index.html` — home page
- `contact.html` — contact form page
- `contact/` — validation, submission messaging, and form behavior (see [contact/README.md](./contact/README.md))

Open `index.html` or `contact.html` in a browser after a build so the contact script path resolves, or use the files under `preview/` after `npm run build`.