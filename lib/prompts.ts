import type { ProductIdea, ProductSpec, Requirement } from "./types";

const list = (values?: string[]) => (values?.length ? values.join("\n- ") : "Not specified");

export function generateSpecPrompt(input: ProductIdea) {
  return `You are a senior product engineer.

Turn the following product idea into an engineering-ready MVP spec.

Return valid JSON with:
- summary
- targetUser
- problemStatement
- mvpGoal
- coreFeatures
- userStories
- acceptanceCriteria
- nonGoals
- assumptions

Product idea:
${input.productIdea}

Target user:
${input.targetUser || "Not specified"}

Must-have features:
- ${list(input.mustHaveFeatures)}

Nice-to-have features:
- ${list(input.niceToHaveFeatures)}

Constraints:
- ${list(input.constraints)}

Rules:
- Keep the MVP small enough for a 4-hour build.
- Every requirement must be testable.
- Avoid vague requirements.
- Prefer local-first implementation.
- No authentication unless explicitly required.`;
}

export function generateRequirementsPrompt(spec: ProductSpec) {
  return `You are an engineering QA planner.

Given the product spec below, generate testable requirements.

Return valid JSON array. Each item must include:
- id
- featureId
- scenario
- expectedBehavior
- priority
- status

Product spec:
${JSON.stringify(spec, null, 2)}

Rules:
- Every P0 feature must have at least one requirement.
- Requirements must be observable in the UI or testable with code.
- Avoid generic requirements.`;
}

export function generateCarTicketsPrompt(spec: ProductSpec, requirements: Requirement[]) {
  return `You are an agentic engineering planner.

Given this product spec and requirements, create CAR-compatible coding tickets.

Each ticket must include:
- id
- title
- goal
- context
- acceptanceCriteria
- suggestedFiles
- validationCommand
- stopCondition
- status

Product spec:
${JSON.stringify(spec, null, 2)}

Requirements:
${JSON.stringify(requirements, null, 2)}

Rules:
- Each ticket should be independently executable by a coding agent.
- Keep tickets small.
- Prefer testable outcomes.
- Include human stop conditions for ambiguous decisions.
- Use markdown-friendly ticket content.`;
}

export function generateScoreReportPrompt(
  spec: ProductSpec,
  requirements: Requirement[],
  implementationSummary: string,
  testResults: string[],
) {
  return `You are an engineering evaluator.

Compare the original product spec with the implementation summary and test results.

Return valid JSON with:
- overallScore
- specCoverage
- passedRequirements
- missingRequirements
- partialRequirements
- risks
- suggestedNextTickets
- demoSummary

Original spec:
${JSON.stringify(spec, null, 2)}

Requirements:
${JSON.stringify(requirements, null, 2)}

Implementation summary:
${implementationSummary}

Test results:
${JSON.stringify(testResults, null, 2)}

Rules:
- Be honest and specific.
- Do not give 100 unless all P0/P1 requirements are clearly satisfied.
- Suggest concrete next tickets.
- Keep demoSummary short and pitch-ready.`;
}
