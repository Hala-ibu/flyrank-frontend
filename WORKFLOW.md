# Week 2: AI-assisted workflow drill

## Feature and branches

I used a small profile settings form for a Northstar workspace mockup. Both implementations start from the same Week 1 repository baseline and live on separate branches: workflow-vague and workflow-precise. The feature edits a name, email address, and region; successful settings are saved in this browser only.

## Round 1: vague prompt

Prompt: “Add a profile settings page with a form to edit name, email, region and a save button.”

I accepted the first pass with no file references or follow-up constraints. It produced a complete responsive page, controlled React fields, visible labels, a save status, and native required and type=email checks. The production build passed. The UI looked plausible, but review found a concrete correctness mistake: a name containing only spaces passes the browser’s required check, and an uppercase email is stored without normalization. The success message also overstated the work because nothing was persisted. These gaps were easy to miss by looking only at the happy path.

## Round 2: precise prompt and verification

Prompt: “In flyrank-frontend/src/App.tsx and src/App.css, build the same profile settings form. Keep the current React and TypeScript stack and add no dependencies. Put validation in a reusable helper: trim the name and require at least two characters, trim and lowercase a syntactically valid email, and accept only the listed regions. Show field-level errors and a linked error summary with aria-invalid, aria-describedby, and live announcements. Do not save invalid values. Persist valid values to browser storage, handle malformed stored data and storage failures, then write tests for valid normalization, a short name, missing or malformed email, an unsupported region, and multiple simultaneous errors. Run the tests and production build.”

The second version centralizes those rules in profile-validation.mjs, saves only validated values to local storage, and recovers safely from bad stored data or blocked storage. Five Node test cases cover the requested cases. npm run build, node --test src/profile-validation.test.mjs, and npm run lint pass.

## Comparison

The vague branch is smaller and quicker to scan, but its native browser checks conceal edge cases and provide no actionable inline feedback. Its whitespace-only name passes, its email casing is preserved, and its “saved” message is inaccurate. The precise branch adds a helper, declarations, tests, and more UI states. That extra structure makes correctness easier to inspect: invalid fields are identified together, linked to their controls, and announced; valid values are normalized before saving; storage failures do not claim success.

Both versions use visible labels and keyboard-operable controls. The precise version adds explicit focusable error links, field-to-error associations, and a live error summary, so screen-reader and keyboard users receive more useful feedback. Round one took less time to create but required more manual review and follow-up. Round two took longer to implement, while its five tests and build made review more repeatable. I did not record stopwatch timings, so this is a relative review-effort comparison rather than a measured duration.

## Rules carried forward

The updated CLAUDE.md records the testable validation, accessibility, persistence, and verification rules learned here. This feature is a frontend exercise; settings stay in the current browser and are not sent to a service.
