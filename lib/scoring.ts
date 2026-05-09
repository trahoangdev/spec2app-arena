import { sampleTickets } from "./sampleData";
import type { CarTicket, Requirement, RequirementStatus, ScoreReport } from "./types";

const weightByPriority = {
  P0: 50,
  P1: 25,
  P2: 0,
};

function statusCredit(status: RequirementStatus) {
  if (status === "passed") {
    return 1;
  }

  if (status === "partial") {
    return 0.5;
  }

  return 0;
}

function weightedRequirementScore(requirements: Requirement[], priority: "P0" | "P1") {
  const scoped = requirements.filter((requirement) => requirement.priority === priority);

  if (!scoped.length) {
    return weightByPriority[priority];
  }

  const earned = scoped.reduce((total, requirement) => total + statusCredit(requirement.status), 0);
  return (earned / scoped.length) * weightByPriority[priority];
}

export function markRequirementsFromTickets(requirements: Requirement[], tickets: CarTicket[]): Requirement[] {
  const doneRatio = tickets.length
    ? tickets.filter((ticket) => ticket.status === "done").length / tickets.length
    : 0;

  return requirements.map((requirement, index) => {
    if (doneRatio >= 0.9) {
      const status: RequirementStatus = requirement.priority === "P0" ? "passed" : index % 2 === 0 ? "passed" : "partial";
      return { ...requirement, status };
    }

    if (doneRatio >= 0.5) {
      const status: RequirementStatus = requirement.priority === "P0" && index < 3 ? "passed" : "partial";
      return { ...requirement, status };
    }

    const status: RequirementStatus = doneRatio > 0 ? "partial" : "not_tested";
    return { ...requirement, status };
  });
}

export function createScoreReport(
  requirements: Requirement[],
  tickets: CarTicket[],
  implementationSummary: string,
): ScoreReport {
  const evaluatedRequirements = markRequirementsFromTickets(requirements, tickets);
  const doneTickets = tickets.filter((ticket) => ticket.status === "done");
  const failedTickets = tickets.filter((ticket) => ticket.status === "failed" || ticket.status === "needs_human");
  const engineeringCompleteness = tickets.length ? Math.round((doneTickets.length / tickets.length) * 15) : 0;
  const hasSummary = implementationSummary.trim().length > 40;
  const demoReadiness = doneTickets.length === tickets.length && hasSummary ? 10 : doneTickets.length ? 7 : 3;
  const score = Math.round(
    weightedRequirementScore(evaluatedRequirements, "P0") +
      weightedRequirementScore(evaluatedRequirements, "P1") +
      engineeringCompleteness +
      demoReadiness,
  );
  const cappedScore = Math.min(score, evaluatedRequirements.every((requirement) => requirement.status === "passed") ? 100 : 94);
  const passedRequirements = evaluatedRequirements.filter((requirement) => requirement.status === "passed");
  const missingRequirements = evaluatedRequirements.filter(
    (requirement) => requirement.status === "failed" || requirement.status === "not_tested",
  );
  const partialRequirements = evaluatedRequirements.filter((requirement) => requirement.status === "partial");

  return {
    overallScore: cappedScore,
    specCoverage: Math.round((passedRequirements.length + partialRequirements.length * 0.5) / evaluatedRequirements.length * 100),
    passedRequirements,
    missingRequirements,
    partialRequirements,
    risks: [
      ...(failedTickets.length ? ["Some tickets still need human attention or failed validation."] : []),
      ...(implementationSummary.toLowerCase().includes("simulated")
        ? ["Build execution is simulated; real Codex/CAR hook should be validated before a production demo."]
        : []),
      "Scoring is deterministic fallback logic until a model evaluator or real test runner is connected.",
    ],
    suggestedNextTickets:
      cappedScore < 90
        ? sampleTickets.slice(2, 5).map((ticket) => ({ ...ticket, status: "backlog" }))
        : [
            {
              ...sampleTickets[4],
              id: "TICKET-NEXT-001",
              title: "Connect real Codex/CAR execution hook",
              status: "backlog",
            },
          ],
    demoSummary:
      "Spec2App Arena shows the next step after prompting: humans define intent, agents execute structured work, and the system validates whether the result actually matches the original product goal.",
  };
}
