import type { CarTicket, ProductIdea, ProductSpec, Requirement, ScoreReport } from "./types";

export const sampleIdea: ProductIdea = {
  productIdea: "Build a personal expense tracker for university students.",
  targetUser: "University students who want to manage monthly spending.",
  mustHaveFeatures: [
    "Add income",
    "Add expense",
    "Categorize transactions",
    "Show monthly balance",
    "Warn when spending exceeds monthly budget",
  ],
  niceToHaveFeatures: ["Simple chart", "Dark mode"],
  constraints: ["Build a local-first web app", "No login", "No backend"],
};

export const sampleSpec: ProductSpec = {
  summary:
    "A local-first student expense tracker that helps university students capture income and expenses, understand monthly balance, and catch budget overruns before they spiral.",
  targetUser: sampleIdea.targetUser || "University students",
  problemStatement:
    "Students often track money informally and miss the moment where expenses exceed the monthly budget. The MVP gives them a fast local dashboard without accounts or backend setup.",
  mvpGoal:
    "Deliver a 4-hour MVP with transaction entry, category tagging, balance calculation, budget warning, and a visible evaluation workflow.",
  coreFeatures: [
    {
      id: "FEAT-001",
      title: "Transaction entry",
      description: "Users can add income or expense transactions with amount, category, date, and optional note.",
      priority: "P0",
    },
    {
      id: "FEAT-002",
      title: "Monthly balance",
      description: "The dashboard calculates income, spending, and remaining balance for the current month.",
      priority: "P0",
    },
    {
      id: "FEAT-003",
      title: "Budget warning",
      description: "Users can set a monthly budget and see a clear warning when expenses exceed it.",
      priority: "P0",
    },
    {
      id: "FEAT-004",
      title: "Category breakdown",
      description: "The app groups expenses by category so students can spot high-spend areas.",
      priority: "P1",
    },
    {
      id: "FEAT-005",
      title: "Local demo safety",
      description: "The app keeps deterministic sample data and works without login, backend, or network calls.",
      priority: "P1",
    },
  ],
  userStories: [
    {
      id: "US-001",
      role: "student",
      goal: "record income and expenses in under a minute",
      benefit: "I can keep my budget current between classes",
    },
    {
      id: "US-002",
      role: "student",
      goal: "see whether I am over budget",
      benefit: "I can adjust spending before the month ends",
    },
    {
      id: "US-003",
      role: "demo presenter",
      goal: "show a full spec-to-score workflow",
      benefit: "the audience sees prompt-to-engineering, not just prompt-to-code",
    },
  ],
  acceptanceCriteria: [
    {
      id: "AC-001",
      featureId: "FEAT-001",
      criterion: "User can choose income or expense, enter a positive amount, select a category, and submit.",
    },
    {
      id: "AC-002",
      featureId: "FEAT-001",
      criterion: "Submitted transactions appear immediately in the transaction list.",
    },
    {
      id: "AC-003",
      featureId: "FEAT-002",
      criterion: "Income increases monthly balance and expenses decrease monthly balance.",
    },
    {
      id: "AC-004",
      featureId: "FEAT-003",
      criterion: "A budget warning appears when current-month expenses are greater than the configured budget.",
    },
    {
      id: "AC-005",
      featureId: "FEAT-004",
      criterion: "Expenses are grouped by category in a compact breakdown.",
    },
    {
      id: "AC-006",
      featureId: "FEAT-005",
      criterion: "The main demo path works with sample data even if model or CAR execution is unavailable.",
    },
  ],
  nonGoals: ["Authentication", "Cloud database", "Payments", "Multi-project workspaces", "Production CAR orchestration"],
  assumptions: [
    "The first MVP is single-user and local-first.",
    "Generated outputs can be deterministic fallback data for demo safety.",
    "Real Codex/CAR execution is optional and can be represented by CAR-compatible ticket files.",
  ],
};

export const sampleRequirements: Requirement[] = [
  {
    id: "REQ-001",
    featureId: "FEAT-001",
    scenario: "User adds an income transaction with amount and category.",
    expectedBehavior: "The transaction appears in the list and increases monthly balance by the entered amount.",
    priority: "P0",
    status: "not_tested",
  },
  {
    id: "REQ-002",
    featureId: "FEAT-001",
    scenario: "User adds an expense transaction with amount and category.",
    expectedBehavior: "The transaction appears in the list and decreases monthly balance by the entered amount.",
    priority: "P0",
    status: "not_tested",
  },
  {
    id: "REQ-003",
    featureId: "FEAT-002",
    scenario: "User reviews current-month totals after multiple transactions.",
    expectedBehavior: "The dashboard shows total income, total expenses, and remaining balance for the month.",
    priority: "P0",
    status: "not_tested",
  },
  {
    id: "REQ-004",
    featureId: "FEAT-003",
    scenario: "User sets a budget lower than current monthly spending.",
    expectedBehavior: "A prominent warning appears and explains the over-budget amount.",
    priority: "P0",
    status: "not_tested",
  },
  {
    id: "REQ-005",
    featureId: "FEAT-004",
    scenario: "User reviews spending by category.",
    expectedBehavior: "The UI groups expenses by category and shows category totals.",
    priority: "P1",
    status: "not_tested",
  },
  {
    id: "REQ-006",
    featureId: "FEAT-005",
    scenario: "Model or agent execution is unavailable during the demo.",
    expectedBehavior: "The app still renders sample spec, requirements, tickets, simulation output, and score report.",
    priority: "P1",
    status: "not_tested",
  },
];

export const sampleTickets: CarTicket[] = [
  {
    id: "TICKET-001",
    title: "Set up app shell",
    goal: "Create the local-first dashboard foundation for the student expense tracker MVP.",
    context: "The MVP needs a clear single-page app with sections for input, generated workflow, and score reporting.",
    acceptanceCriteria: [
      "App has a title and responsive dashboard layout.",
      "App has sections for idea input, spec, requirements, tickets, and score.",
      "App runs locally without blocking network services.",
    ],
    suggestedFiles: ["app/page.tsx", "app/globals.css", "lib/types.ts"],
    validationCommand: "npm run build",
    stopCondition: "Ask human if the app must target a framework other than Next.js.",
    status: "backlog",
  },
  {
    id: "TICKET-002",
    title: "Build idea to spec generator",
    goal: "Turn the product idea form into a concise MVP product spec.",
    context: "The Product Agent must produce structured sections that are small enough for a 4-hour build.",
    acceptanceCriteria: [
      "User can submit product idea, target user, features, and constraints.",
      "Generated spec includes summary, target user, MVP goal, features, stories, acceptance criteria, non-goals, and assumptions.",
      "Fallback sample data appears if generation fails.",
    ],
    suggestedFiles: ["components/IdeaForm.tsx", "components/SpecPanel.tsx", "lib/sampleData.ts"],
    validationCommand: "npm run build",
    stopCondition: "Ask human if generated specs should call a live model instead of deterministic fallback.",
    status: "backlog",
  },
  {
    id: "TICKET-003",
    title: "Generate testable requirements",
    goal: "Convert the MVP spec into observable P0/P1/P2 requirements.",
    context: "The QA Agent output must make scoring possible later in the workflow.",
    acceptanceCriteria: [
      "Each core feature has at least one requirement.",
      "Each requirement has id, featureId, scenario, expected behavior, priority, and status.",
      "Requirement status can be updated after simulation.",
    ],
    suggestedFiles: ["components/RequirementList.tsx", "lib/types.ts", "lib/sampleData.ts"],
    validationCommand: "npm run build",
    stopCondition: "Ask human if pass/fail criteria need integration with a real test runner.",
    status: "backlog",
  },
  {
    id: "TICKET-004",
    title: "Create CAR ticket board",
    goal: "Create CAR-compatible tickets and display build progress.",
    context: "The Engineering Planner Agent output should be small enough for coding-agent execution.",
    acceptanceCriteria: [
      "Tickets include title, goal, context, acceptance criteria, suggested files, validation, and stop condition.",
      "Ticket board groups statuses: backlog, running, needs human, done, failed.",
      "User can change ticket status manually.",
    ],
    suggestedFiles: ["components/TicketBoard.tsx", "lib/car.ts", "generated/tickets/*.md"],
    validationCommand: "npm run build",
    stopCondition: "Ask human before wiring a real CAR command that mutates the workspace.",
    status: "backlog",
  },
  {
    id: "TICKET-005",
    title: "Simulate build and score report",
    goal: "Finish the offline demo loop by simulating agent execution and evaluating spec coverage.",
    context: "The MVP must be demo-safe even without live Codex/CAR execution.",
    acceptanceCriteria: [
      "Simulation moves tickets from backlog to running to done.",
      "Simulation adds agent notes, changed files, and test results.",
      "Score report lists passed, missing, partial requirements, risks, next tickets, and demo summary.",
    ],
    suggestedFiles: ["components/ScoreReport.tsx", "lib/scoring.ts", "app/api/generate-score/route.ts"],
    validationCommand: "npm run build",
    stopCondition: "Ask human if the evaluator should use real test output instead of simulated status.",
    status: "backlog",
  },
];

export const sampleImplementationSummary =
  "The app implements a local-first student expense tracker workflow demo with idea input, generated spec, requirements, CAR-style tickets, a visible ticket board, build simulation, and score report. The generated app path remains simulated by default, with real Codex/CAR execution left as an optional hook.";

export const fallbackScoreReport: ScoreReport = {
  overallScore: 87,
  specCoverage: 87,
  passedRequirements: sampleRequirements.slice(0, 4).map((requirement) => ({ ...requirement, status: "passed" })),
  missingRequirements: [],
  partialRequirements: sampleRequirements.slice(4, 6).map((requirement) => ({ ...requirement, status: "partial" })),
  risks: [
    "Real CAR execution is represented as a hook rather than mandatory automation.",
    "Generated app implementation is simulated for demo safety.",
    "No persisted multi-session project history beyond browser localStorage.",
  ],
  suggestedNextTickets: sampleTickets.slice(2, 5),
  demoSummary:
    "Spec2App Arena demonstrates the full engineering loop: intent becomes spec, requirements become tickets, simulated agents execute scoped work, and scoring explains what to improve next.",
};

export function createSpecFromIdea(input: ProductIdea): ProductSpec {
  const productIdea = input.productIdea.trim() || sampleIdea.productIdea;
  const mustHave = input.mustHaveFeatures?.filter(Boolean);
  const niceToHave = input.niceToHaveFeatures?.filter(Boolean);

  return {
    ...sampleSpec,
    summary: `${productIdea.replace(/\.$/, "")}. The MVP stays local-first and focuses on the smallest demoable workflow: ${mustHave?.slice(0, 4).join(", ") || "core input, dashboard output, and validation"}.`,
    targetUser: input.targetUser?.trim() || sampleSpec.targetUser,
    mvpGoal: `Build a 4-hour MVP for ${input.targetUser?.trim() || "the target user"} with ${mustHave?.join(", ") || "the core workflow"} while preserving demo-safe fallback data.`,
    coreFeatures: sampleSpec.coreFeatures.map((feature, index) => ({
      ...feature,
      title: mustHave?.[index] || feature.title,
      description: mustHave?.[index]
        ? `MVP support for "${mustHave[index]}" with observable UI behavior and clear acceptance criteria.`
        : feature.description,
    })),
    nonGoals: ["Authentication", "Cloud database", "Payment flow", ...(input.constraints?.includes("No backend") ? ["Backend services"] : [])],
    assumptions: [
      "The first pass optimizes for a reliable local demo.",
      "Fallback sample outputs are acceptable when model or agent calls are unavailable.",
      ...(niceToHave?.length ? [`Nice-to-have items are deferred unless the core loop finishes: ${niceToHave.join(", ")}.`] : []),
    ],
  };
}

export function createRequirementsFromSpec(spec: ProductSpec): Requirement[] {
  const featureRequirements = spec.coreFeatures.map((feature, index) => ({
    id: `REQ-${String(index + 1).padStart(3, "0")}`,
    featureId: feature.id,
    scenario: `User validates "${feature.title}" in the MVP workflow.`,
    expectedBehavior: feature.description,
    priority: feature.priority,
    status: "not_tested" as const,
  }));

  return featureRequirements.length ? featureRequirements : sampleRequirements;
}

export function createTicketsFromSpec(spec: ProductSpec, requirements: Requirement[]): CarTicket[] {
  const featureTickets = spec.coreFeatures.slice(0, 5).map((feature, index) => ({
    id: `TICKET-${String(index + 1).padStart(3, "0")}`,
    title: `Implement ${feature.title}`,
    goal: `Deliver the MVP behavior for ${feature.title}.`,
    context: `This ticket maps to ${requirements.filter((requirement) => requirement.featureId === feature.id).map((requirement) => requirement.id).join(", ") || "the generated spec"} and should remain independently executable.`,
    acceptanceCriteria: [
      `UI clearly exposes ${feature.title}.`,
      "Behavior is observable during the under-3-minute demo flow.",
      "Fallback data remains intact if live execution is unavailable.",
    ],
    suggestedFiles: ["app/page.tsx", "components/*.tsx", "lib/sampleData.ts"],
    validationCommand: "npm run build",
    stopCondition: "Ask human if implementation scope expands beyond the MVP.",
    status: "backlog" as const,
  }));

  return featureTickets.length ? featureTickets : sampleTickets;
}
