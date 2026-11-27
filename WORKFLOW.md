# Week 2: AI-assisted workflow drill

## Feature and branches

I built a profile settings form for a Northstar workspace mockup. Both implementations start from the same Week 1 baseline on separate branches: workflow-vague and workflow-precise. The form edits a name, email, and region; settings stay in this browser.

## Round 1: vague prompt

Prompt: “Add a profile settings page with a form to edit name, email, region and a save button.”

I accepted the first pass without file references or follow-up constraints. It produced a responsive page with controlled React fields, visible labels, save status, and native required and email checks. The build passed. Review found a correctness mistake: spaces alone satisfy required, uppercase email is not normalized, and the success message claims saving although nothing persists. These gaps were easy to miss on the happy path.

## Round 2: precise prompt and verification

Prompt: “In flyrank-frontend/src/App.tsx and src/App.css, build the same profile settings form. Keep the current React and TypeScript stack and add no dependencies. Put validation in a reusable helper: trim the name and require at least two characters, trim and lowercase a syntactically valid email, and accept only the listed regions. Show field-level errors and a linked error summary with aria-invalid, aria-describedby, and live announcements. Do not save invalid values. Persist valid values to browser storage, handle malformed stored data and storage failures, then write tests for valid normalization, a short name, missing or malformed email, an unsupported region, and multiple simultaneous errors. Run the tests and production build.”

The second version centralizes rules in profile-validation.mjs, saves validated values to local storage, and handles malformed data or blocked storage. Five Node tests cover normalization, invalid fields, and simultaneous errors. npm run build, node --test src/profile-validation.test.mjs, and npm run lint pass.

## Comparison

The vague branch is smaller and quicker to scan, but native checks conceal edge cases and offer no inline guidance. Spaces pass as a name, email casing stays unchanged, and “saved” is inaccurate. The precise branch adds a helper, declarations, tests, and UI states. Review is clearer: invalid fields are grouped and linked to controls, valid values are normalized, and storage failures do not claim success.

Both versions use visible labels and keyboard-operable controls. The precise version adds focusable error links, field-to-error associations, and a live summary, improving screen-reader and keyboard feedback. Round one was quicker to create but needed more manual review and follow-up. Round two took longer to implement; its tests and build made review more repeatable. I did not record stopwatch timings, so this comparison describes relative effort, not measured duration.

## Rules carried forward

The updated CLAUDE.md records the testable validation, accessibility, persistence, and verification rules learned here. This feature is a frontend exercise; settings stay in the current browser and are not sent to a service.
