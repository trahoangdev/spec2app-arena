# Ticket: Simulate build and score report

## Goal
Finish the offline demo loop by simulating agent execution and evaluating spec coverage.

## Context
The MVP must be demo-safe even without live Codex/CAR execution.

## Acceptance Criteria
- Simulation moves tickets from backlog to running to done.
- Simulation adds agent notes, changed files, and test results.
- Score report lists passed, missing, partial requirements, risks, next tickets, and demo summary.

## Suggested Files
- components/ScoreReport.tsx
- lib/scoring.ts
- app/api/generate-score/route.ts

## Validation
Run: npm run build

## Stop Condition
Ask human if the evaluator should use real test output instead of simulated status.
