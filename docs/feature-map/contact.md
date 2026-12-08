# Contact form

## Sub-features

- Name, email, and message fields with visible labels
- Required-field and email-format validation with per-field errors
- Submit action and result banner (no claim that email was delivered when no backend is configured)

## How to get to it (user POV)

From any page, choose **Contact** in the main header. Fill in the form and choose **Send message**.

## Driving it

- Open `contact.html` after `npm run build` (loads `contact/dist/form-init.js`), or use `preview/contact.html` from the build output.
- Empty submit shows field errors; invalid email shows an email error; valid submit shows the result banner from `describeContactSubmissionResult` (currently thanks without delivery wording because `DESTINATION_CONFIGURED` is false in `contact/form-init.ts`).
- Run `npm test` to exercise validation, submission copy, and page markup.

## Gotchas

- Edit TypeScript under `contact/` then run `npm run build` so `contact/dist/` and `preview/` stay in sync.
- The form uses `novalidate`; validation is implemented in `contact/validation.ts`, not native browser constraints alone.