# Ticket: Set up app shell

## Goal
Create the local-first dashboard foundation for the student expense tracker MVP.

## Context
The MVP needs a clear single-page app with sections for input, generated workflow, and score reporting.

## Acceptance Criteria
- App has a title and responsive dashboard layout.
- App has sections for idea input, spec, requirements, tickets, and score.
- App runs locally without blocking network services.

## Suggested Files
- app/page.tsx
- app/globals.css
- lib/types.ts

## Validation
Run: npm run build

## Stop Condition
Ask human if the app must target a framework other than Next.js.
