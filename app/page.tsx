"use client";

import { useEffect, useMemo, useState } from "react";
import { IdeaForm } from "@/components/IdeaForm";
import { RequirementList } from "@/components/RequirementList";
import { ScoreReport } from "@/components/ScoreReport";
import { SpecPanel } from "@/components/SpecPanel";
import { TicketBoard } from "@/components/TicketBoard";
import {
  createRequirementsFromSpec,
  createSpecFromIdea,
  createTicketsFromSpec,
  sampleIdea,
  sampleImplementationSummary,
  sampleRequirements,
  sampleSpec,
  sampleTickets,
} from "@/lib/sampleData";
import { createScoreReport, markRequirementsFromTickets } from "@/lib/scoring";
import type { CarTicket, ProductIdea, ProductSpec, Requirement, RequirementStatus, ScoreReport as ScoreReportType, TicketStatus } from "@/lib/types";

type PersistedSession = {
  idea: ProductIdea;
  spec: ProductSpec | null;
  requirements: Requirement[];
  tickets: CarTicket[];
  scoreReport: ScoreReportType | null;
  implementationSummary: string;
};

const storageKey = "spec2app-arena-session-v1";

function sleep(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default function Home() {
  const [idea, setIdea] = useState<ProductIdea>(sampleIdea);
  const [spec, setSpec] = useState<ProductSpec | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [tickets, setTickets] = useState<CarTicket[]>([]);
  const [scoreReport, setScoreReport] = useState<ScoreReportType | null>(null);
  const [implementationSummary, setImplementationSummary] = useState(sampleImplementationSummary);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  useEffect(() => {
    const raw = window.localStorage.getItem(storageKey);

    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as PersistedSession;
      setIdea(parsed.idea || sampleIdea);
      setSpec(parsed.spec || null);
      setRequirements(parsed.requirements || []);
      setTickets(parsed.tickets || []);
      setScoreReport(parsed.scoreReport || null);
      setImplementationSummary(parsed.implementationSummary || sampleImplementationSummary);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    const payload: PersistedSession = { idea, spec, requirements, tickets, scoreReport, implementationSummary };
    window.localStorage.setItem(storageKey, JSON.stringify(payload));
  }, [idea, spec, requirements, tickets, scoreReport, implementationSummary]);

  const workflowState = useMemo(
    () => [
      { label: "Idea", active: Boolean(idea.productIdea) },
      { label: "Spec", active: Boolean(spec) },
      { label: "Tests", active: requirements.length > 0 },
      { label: "Tickets", active: tickets.length > 0 },
      { label: "Score", active: Boolean(scoreReport) },
    ],
    [idea.productIdea, requirements.length, scoreReport, spec, tickets.length],
  );

  async function postJson<TResponse>(url: string, body: unknown): Promise<TResponse> {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json() as Promise<TResponse>;
  }

  async function handleGenerateSpec(nextIdea: ProductIdea) {
    setBusyAction("spec");
    setIdea(nextIdea);
    setScoreReport(null);

    try {
      const response = await postJson<{ spec: ProductSpec }>("/api/generate-spec", nextIdea);
      setSpec(response.spec);
      setRequirements([]);
      setTickets([]);
    } catch {
      setSpec(createSpecFromIdea(nextIdea));
      setRequirements([]);
      setTickets([]);
    } finally {
      setBusyAction(null);
    }
  }

  async function handleGenerateRequirements() {
    const activeSpec = spec || sampleSpec;
    setBusyAction("requirements");
    setScoreReport(null);

    try {
      const response = await postJson<{ requirements: Requirement[] }>("/api/generate-tests", { spec: activeSpec });
      setRequirements(response.requirements);
    } catch {
      setRequirements(createRequirementsFromSpec(activeSpec));
    } finally {
      setBusyAction(null);
    }
  }

  async function handleGenerateTickets() {
    const activeSpec = spec || sampleSpec;
    const activeRequirements = requirements.length ? requirements : sampleRequirements;
    setBusyAction("tickets");
    setScoreReport(null);

    try {
      const response = await postJson<{ tickets: CarTicket[] }>("/api/generate-tickets", {
        spec: activeSpec,
        requirements: activeRequirements,
      });
      setTickets(response.tickets);
    } catch {
      setTickets(createTicketsFromSpec(activeSpec, activeRequirements));
    } finally {
      setBusyAction(null);
    }
  }

  function updateRequirementStatus(requirementId: string, status: RequirementStatus) {
    setRequirements((current) =>
      current.map((requirement) => (requirement.id === requirementId ? { ...requirement, status } : requirement)),
    );
    setScoreReport(null);
  }

  function updateTicketStatus(ticketId: string, status: TicketStatus) {
    setTickets((current) => current.map((ticket) => (ticket.id === ticketId ? { ...ticket, status } : ticket)));
    setScoreReport(null);
  }

  async function simulateBuild() {
    if (!tickets.length) {
      setTickets(sampleTickets);
      return;
    }

    setBusyAction("simulate");
    setScoreReport(null);

    for (const ticket of tickets) {
      setTickets((current) =>
        current.map((item) =>
          item.id === ticket.id
            ? {
                ...item,
                status: "running",
                agentNotes: "Coding agent has picked up this scoped ticket.",
              }
            : item,
        ),
      );
      await sleep(420);
      setTickets((current) =>
        current.map((item) =>
          item.id === ticket.id
            ? {
                ...item,
                status: "done",
                agentNotes: "Implemented through demo-safe simulation. Ready for evaluator pass.",
                filesChanged: item.suggestedFiles?.slice(0, 3) || ["app/page.tsx"],
                testResult: `${item.validationCommand || "npm run build"} passed in simulation mode`,
              }
            : item,
        ),
      );
      await sleep(220);
    }

    setImplementationSummary(sampleImplementationSummary);
    setTickets((currentTickets) => {
      setRequirements((currentRequirements) => markRequirementsFromTickets(currentRequirements.length ? currentRequirements : sampleRequirements, currentTickets));
      return currentTickets;
    });
    setBusyAction(null);
  }

  async function generateScore() {
    const activeRequirements = requirements.length ? requirements : sampleRequirements;
    const activeTickets = tickets.length ? tickets : sampleTickets;
    setBusyAction("score");

    try {
      const response = await postJson<{ scoreReport: ScoreReportType }>("/api/generate-score", {
        spec: spec || sampleSpec,
        requirements: activeRequirements,
        implementationSummary,
        testResults: activeTickets.map((ticket) => ticket.testResult || `${ticket.id}: ${ticket.status}`),
        tickets: activeTickets,
      });
      setScoreReport(response.scoreReport);
    } catch {
      setScoreReport(createScoreReport(activeRequirements, activeTickets, implementationSummary));
    } finally {
      setBusyAction(null);
    }
  }

  function resetSession() {
    window.localStorage.removeItem(storageKey);
    setIdea(sampleIdea);
    setSpec(null);
    setRequirements([]);
    setTickets([]);
    setScoreReport(null);
    setImplementationSummary(sampleImplementationSummary);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <span className="eyebrow">Spec2App Arena / From vague idea to tested MVP</span>
          <h1 className="title">Prompt-to-Engineering Control Room</h1>
          <p className="tagline">
            Idea to spec, testable requirements, CAR tickets, simulated build, and evaluator score in one local-first demo loop.
          </p>
        </div>
        <div className="signal-strip" aria-label="Demo signals">
          <div className="signal">
            <span className="meta-label">Tickets</span>
            <strong>{tickets.length || 0}</strong>
          </div>
          <div className="signal">
            <span className="meta-label">Requirements</span>
            <strong>{requirements.length || 0}</strong>
          </div>
          <div className="signal">
            <span className="meta-label">Score</span>
            <strong>{scoreReport ? scoreReport.overallScore : "--"}</strong>
          </div>
          <div className="signal">
            <span className="meta-label">Mode</span>
            <strong>Local</strong>
          </div>
        </div>
      </header>

      <nav className="workflow-rail" aria-label="Workflow progress">
        {workflowState.map((step) => (
          <div className={`rail-step ${step.active ? "active" : ""}`} key={step.label}>
            <span className="meta-label">{step.active ? "Ready" : "Waiting"}</span>
            <strong>{step.label}</strong>
          </div>
        ))}
      </nav>

      <div className="button-row" style={{ marginBottom: 18 }}>
        <button className="btn" type="button" onClick={resetSession}>
          Reset Demo
        </button>
        <button className="btn btn-dark" type="button" onClick={handleGenerateRequirements} disabled={!spec || busyAction !== null}>
          Quick Tests
        </button>
        <button className="btn btn-dark" type="button" onClick={handleGenerateTickets} disabled={!spec || busyAction !== null}>
          Quick Tickets
        </button>
      </div>

      <div className="main-grid">
        <div style={{ display: "grid", gap: 18 }}>
          <IdeaForm initialIdea={idea} isLoading={busyAction === "spec"} onSubmit={handleGenerateSpec} />
          <ScoreReport report={scoreReport} />
        </div>

        <div style={{ display: "grid", gap: 18 }}>
          <SpecPanel
            spec={spec}
            isGeneratingRequirements={busyAction === "requirements"}
            isGeneratingTickets={busyAction === "tickets"}
            onGenerateRequirements={handleGenerateRequirements}
            onGenerateTickets={handleGenerateTickets}
          />
          <RequirementList requirements={requirements} onStatusChange={updateRequirementStatus} />
        </div>

        <TicketBoard
          tickets={tickets}
          isSimulating={busyAction === "simulate"}
          onStatusChange={updateTicketStatus}
          onSimulate={simulateBuild}
          onGenerateScore={generateScore}
        />
      </div>
    </main>
  );
}
