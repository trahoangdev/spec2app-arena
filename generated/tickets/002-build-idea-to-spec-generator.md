# Ticket: Build idea to spec generator

## Goal
Turn the product idea form into a concise MVP product spec.

## Context
The Product Agent must produce structured sections that are small enough for a 4-hour build.

## Acceptance Criteria
- User can submit product idea, target user, features, and constraints.
- Generated spec includes summary, target user, MVP goal, features, stories, acceptance criteria, non-goals, and assumptions.
- Fallback sample data appears if generation fails.

## Suggested Files
- components/IdeaForm.tsx
- components/SpecPanel.tsx
- lib/sampleData.ts

## Validation
Run: npm run build

## Stop Condition
Ask human if generated specs should call a live model instead of deterministic fallback.
