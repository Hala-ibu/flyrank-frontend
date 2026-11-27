# Project guidance

## Stack and workflow
- This repository contains a React 19 and TypeScript app built with Vite. The application package is in flyrank-frontend; run npm scripts from that directory.
- Reuse the existing dependencies and scripts. Avoid adding a package unless the project needs it.
- Keep components and styles close to the feature, and keep TypeScript types explicit at component boundaries.

## Frontend conventions
- Use semantic HTML and native controls where possible. Every form field needs a visible label, keyboard support, and readable validation feedback.
- Do not report a form as saved when client-side validation has failed.
- Keep layouts usable on narrow screens and preserve visible keyboard focus.

## Profile settings rules learned in the workflow drill
- Use flyrank-frontend/src/profile-validation.mjs as the single source of truth for profile form validation; do not duplicate the rules in React event handlers.
- Trim names and require at least two characters; trim and lowercase emails before validating; accept only values listed in REGIONS.
- Invalid profile values must never be written to local storage. Keep the error summary linked to invalid controls and connect each inline message with aria-describedby.
- Read and write profile settings through the northstar-profile-settings local-storage key. Treat malformed stored JSON and storage access errors as recoverable.
- Before committing profile form changes, run node --test src/profile-validation.test.mjs and npm run build from flyrank-frontend.

## Change review
- Explain behavior changes in the pull request or assignment notes.
- When a feature includes validation, cover valid, invalid, and boundary values with automated checks.
