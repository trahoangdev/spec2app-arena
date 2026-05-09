"use client";

import { specToMarkdown } from "@/lib/car";
import type { ProductSpec } from "@/lib/types";

type SpecPanelProps = {
  spec: ProductSpec | null;
  isGeneratingRequirements: boolean;
  isGeneratingTickets: boolean;
  onGenerateRequirements: () => void;
  onGenerateTickets: () => void;
};

export function SpecPanel({
  spec,
  isGeneratingRequirements,
  isGeneratingTickets,
  onGenerateRequirements,
  onGenerateTickets,
}: SpecPanelProps) {
  async function copySpec() {
    if (!spec) {
      return;
    }

    await navigator.clipboard.writeText(specToMarkdown(spec));
  }

  return (
    <section className="panel" aria-labelledby="spec-heading">
      <div className="panel-header">
        <div>
          <span className="step-label">02 / Structure</span>
          <h2 id="spec-heading">Product Spec</h2>
        </div>
        <span className="badge">MVP</span>
      </div>
      <div className="panel-body">
        {!spec ? (
          <div className="empty-state">Generate a spec to reveal the Product Agent output.</div>
        ) : (
          <>
            <div className="summary-box">
              <h3>Summary</h3>
              <p>{spec.summary}</p>
            </div>
            <div className="two-col" style={{ marginTop: 12 }}>
              <div className="summary-box">
                <h3>Target User</h3>
                <p>{spec.targetUser}</p>
              </div>
              <div className="summary-box">
                <h3>MVP Goal</h3>
                <p>{spec.mvpGoal}</p>
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <h3 className="compact-title">Core Features</h3>
              <div className="feature-grid">
                {spec.coreFeatures.map((feature) => (
                  <article className="feature-card" key={feature.id}>
                    <div className="ticket-meta">
                      <span className={`badge badge-${feature.priority.toLowerCase()}`}>{feature.priority}</span>
                      <span className="badge">{feature.id}</span>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="two-col" style={{ marginTop: 14 }}>
              <div>
                <h3 className="compact-title">Acceptance</h3>
                <ul className="list">
                  {spec.acceptanceCriteria.map((criterion) => (
                    <li key={criterion.id}>
                      <strong>{criterion.id}</strong> {criterion.criterion}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="compact-title">Non-goals</h3>
                <ul className="list">
                  {spec.nonGoals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="button-row">
              <button className="btn btn-primary" type="button" onClick={onGenerateRequirements} disabled={isGeneratingRequirements}>
                {isGeneratingRequirements ? "Generating..." : "Generate Tests"}
              </button>
              <button className="btn btn-dark" type="button" onClick={onGenerateTickets} disabled={isGeneratingTickets}>
                {isGeneratingTickets ? "Generating..." : "Generate CAR Tickets"}
              </button>
              <button className="btn" type="button" onClick={copySpec}>
                Copy Spec MD
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
