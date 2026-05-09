"use client";

import type { Requirement, RequirementStatus } from "@/lib/types";

type RequirementListProps = {
  requirements: Requirement[];
  onStatusChange: (requirementId: string, status: RequirementStatus) => void;
};

const statuses: RequirementStatus[] = ["not_tested", "passed", "partial", "failed"];

export function RequirementList({ requirements, onStatusChange }: RequirementListProps) {
  return (
    <section className="panel" aria-labelledby="requirements-heading">
      <div className="panel-header">
        <div>
          <span className="step-label">03 / Verification</span>
          <h2 id="requirements-heading">Requirements</h2>
        </div>
        <span className="badge">QA Agent</span>
      </div>
      <div className="panel-body">
        {!requirements.length ? (
          <div className="empty-state">Generate tests to make acceptance measurable.</div>
        ) : (
          <div className="list" role="list">
            {requirements.map((requirement) => (
              <article className="requirement-row" key={requirement.id}>
                <div className="ticket-meta">
                  <span className="badge">{requirement.id}</span>
                  <span className={`badge badge-${requirement.priority.toLowerCase()}`}>{requirement.priority}</span>
                </div>
                <div>
                  <strong>{requirement.scenario}</strong>
                </div>
                <div>{requirement.expectedBehavior}</div>
                <select
                  className={`select status-${requirement.status}`}
                  value={requirement.status}
                  onChange={(event) => onStatusChange(requirement.id, event.target.value as RequirementStatus)}
                  aria-label={`Status for ${requirement.id}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
