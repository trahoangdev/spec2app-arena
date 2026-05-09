export type ProductIdea = {
  productIdea: string;
  targetUser?: string;
  mustHaveFeatures?: string[];
  niceToHaveFeatures?: string[];
  constraints?: string[];
};

export type Priority = "P0" | "P1" | "P2";

export type Feature = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
};

export type UserStory = {
  id: string;
  role: string;
  goal: string;
  benefit: string;
};

export type AcceptanceCriterion = {
  id: string;
  featureId: string;
  criterion: string;
};

export type ProductSpec = {
  summary: string;
  targetUser: string;
  problemStatement: string;
  mvpGoal: string;
  coreFeatures: Feature[];
  userStories: UserStory[];
  acceptanceCriteria: AcceptanceCriterion[];
  nonGoals: string[];
  assumptions: string[];
};

export type RequirementStatus = "not_tested" | "passed" | "failed" | "partial";

export type Requirement = {
  id: string;
  featureId: string;
  scenario: string;
  expectedBehavior: string;
  priority: Priority;
  status: RequirementStatus;
};

export type TicketStatus = "backlog" | "running" | "needs_human" | "done" | "failed";

export type CarTicket = {
  id: string;
  title: string;
  goal: string;
  context: string;
  acceptanceCriteria: string[];
  suggestedFiles?: string[];
  validationCommand?: string;
  stopCondition?: string;
  status: TicketStatus;
  agentNotes?: string;
  filesChanged?: string[];
  testResult?: string;
};

export type ScoreReport = {
  overallScore: number;
  specCoverage: number;
  passedRequirements: Requirement[];
  missingRequirements: Requirement[];
  partialRequirements: Requirement[];
  risks: string[];
  suggestedNextTickets: CarTicket[];
  demoSummary: string;
};
