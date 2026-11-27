# Project guidance

## Stack and workflow
- This repository contains a React 19 and TypeScript app built with Vite. The application package is in flyrank-frontend; run npm scripts from that directory.
- Reuse the existing dependencies and scripts. Avoid adding a package unless the project needs it.
- Keep components and styles close to the feature, and keep TypeScript types explicit at component boundaries.

## Frontend conventions
- Use semantic HTML and native controls where possible. Every form field needs a visible label, keyboard support, and readable validation feedback.
- Do not report a form as saved when client-side validation has failed.
- Keep layouts usable on narrow screens and preserve visible keyboard focus.

## Change review
- Explain behavior changes in the pull request or assignment notes.
- When a feature includes validation, cover valid, invalid, and boundary values with automated checks.
