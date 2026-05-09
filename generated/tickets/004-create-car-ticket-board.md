# Ticket: Create CAR ticket board

## Goal
Create CAR-compatible tickets and display build progress.

## Context
The Engineering Planner Agent output should be small enough for coding-agent execution.

## Acceptance Criteria
- Tickets include title, goal, context, acceptance criteria, suggested files, validation, and stop condition.
- Ticket board groups statuses: backlog, running, needs human, done, failed.
- User can change ticket status manually.

## Suggested Files
- components/TicketBoard.tsx
- lib/car.ts
- generated/tickets/*.md

## Validation
Run: npm run build

## Stop Condition
Ask human before wiring a real CAR command that mutates the workspace.
