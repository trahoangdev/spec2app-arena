import type { CarTicket, ProductSpec, Requirement } from "./types";

export function ticketToMarkdown(ticket: CarTicket) {
  return `# Ticket: ${ticket.title}

## Goal
${ticket.goal}

## Context
${ticket.context}

## Acceptance Criteria
${ticket.acceptanceCriteria.map((criterion) => `- ${criterion}`).join("\n")}

## Suggested Files
${ticket.suggestedFiles?.map((file) => `- ${file}`).join("\n") || "- Not specified"}

## Validation
Run: ${ticket.validationCommand || "npm run build"}

## Stop Condition
${ticket.stopCondition || "Ask human if the task becomes ambiguous."}
`;
}

export function specToMarkdown(spec: ProductSpec) {
  return `# Spec2App Arena Generated Spec

## Summary
${spec.summary}

## Target User
${spec.targetUser}

## Problem Statement
${spec.problemStatement}

## MVP Goal
${spec.mvpGoal}

## Core Features
${spec.coreFeatures.map((feature) => `- **${feature.id} ${feature.title} (${feature.priority})**: ${feature.description}`).join("\n")}

## User Stories
${spec.userStories.map((story) => `- **${story.id}** As a ${story.role}, I want to ${story.goal}, so ${story.benefit}.`).join("\n")}

## Acceptance Criteria
${spec.acceptanceCriteria.map((criterion) => `- **${criterion.id}** ${criterion.criterion}`).join("\n")}

## Non-goals
${spec.nonGoals.map((goal) => `- ${goal}`).join("\n")}

## Assumptions
${spec.assumptions.map((assumption) => `- ${assumption}`).join("\n")}
`;
}

export function requirementsToJson(requirements: Requirement[]) {
  return JSON.stringify(requirements, null, 2);
}
