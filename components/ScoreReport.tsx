import type { ScoreReport as ScoreReportType } from "@/lib/types";

type ScoreReportProps = {
  report: ScoreReportType | null;
};

export function ScoreReport({ report }: ScoreReportProps) {
  return (
    <section className="panel" aria-labelledby="score-heading">
      <div className="panel-header">
        <div>
          <span className="step-label">05 / Evaluation</span>
          <h2 id="score-heading">Score Report</h2>
        </div>
        <span className="badge">Evaluator</span>
      </div>
      <div className="panel-body">
        {!report ? (
          <div className="empty-state">Generate a score after tickets are simulated or manually updated.</div>
        ) : (
          <div className="score-card">
            <div className="summary-box">
              <span className="meta-label">Overall Score</span>
              <div className="score-number">
                {report.overallScore}
                <span>/100</span>
              </div>
            </div>
            <div className="metric-grid">
              <div className="metric-box">
                <span className="meta-label">Spec Coverage</span>
                <h3>{report.specCoverage}%</h3>
              </div>
              <div className="metric-box">
                <span className="meta-label">Passed</span>
                <h3>{report.passedRequirements.length}</h3>
              </div>
              <div className="metric-box">
                <span className="meta-label">Partial</span>
                <h3>{report.partialRequirements.length}</h3>
              </div>
              <div className="metric-box">
                <span className="meta-label">Missing</span>
                <h3>{report.missingRequirements.length}</h3>
              </div>
            </div>
            <div>
              <h3 className="compact-title">Risks</h3>
              <ul className="list">
                {report.risks.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="compact-title">Next Tickets</h3>
              <ul className="list">
                {report.suggestedNextTickets.map((ticket) => (
                  <li key={ticket.id}>
                    <strong>{ticket.title}</strong> {ticket.goal}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pitch-line">{report.demoSummary}</div>
          </div>
        )}
      </div>
    </section>
  );
}
