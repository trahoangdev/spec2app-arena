"use client";

import { ticketToMarkdown } from "@/lib/car";
import type { CarTicket, TicketStatus } from "@/lib/types";

type TicketBoardProps = {
  tickets: CarTicket[];
  isSimulating: boolean;
  onStatusChange: (ticketId: string, status: TicketStatus) => void;
  onSimulate: () => void;
  onGenerateScore: () => void;
};

const columns: { status: TicketStatus; label: string }[] = [
  { status: "backlog", label: "Backlog" },
  { status: "running", label: "Running" },
  { status: "needs_human", label: "Needs Human" },
  { status: "done", label: "Done" },
  { status: "failed", label: "Failed" },
];

const statusOptions: TicketStatus[] = ["backlog", "running", "needs_human", "done", "failed"];

export function TicketBoard({ tickets, isSimulating, onStatusChange, onSimulate, onGenerateScore }: TicketBoardProps) {
  const doneCount = tickets.filter((ticket) => ticket.status === "done").length;
  const progress = tickets.length ? Math.round((doneCount / tickets.length) * 100) : 0;

  async function copyTickets() {
    await navigator.clipboard.writeText(tickets.map(ticketToMarkdown).join("\n---\n"));
  }

  return (
    <section className="panel" aria-labelledby="ticket-heading">
      <div className="panel-header">
        <div>
          <span className="step-label">04 / Build</span>
          <h2 id="ticket-heading">CAR Ticket Board</h2>
        </div>
        <span className="badge">{progress}% Done</span>
      </div>
      <div className="panel-body">
        {!tickets.length ? (
          <div className="empty-state">Generate CAR tickets to prepare scoped coding-agent work.</div>
        ) : (
          <>
            <div className="progress-track" aria-label="Ticket completion progress">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="button-row">
              <button className="btn btn-primary" type="button" onClick={onSimulate} disabled={isSimulating}>
                {isSimulating ? "Simulating..." : "Simulate Build"}
              </button>
              <button className="btn btn-dark" type="button" onClick={onGenerateScore}>
                Generate Score
              </button>
              <button className="btn" type="button" onClick={copyTickets}>
                Copy Tickets MD
              </button>
            </div>
            <div className="ticket-board" style={{ marginTop: 14 }}>
              {columns.map((column) => (
                <div className="ticket-column" key={column.status}>
                  <h3>{column.label}</h3>
                  {tickets
                    .filter((ticket) => ticket.status === column.status)
                    .map((ticket) => (
                      <article className="ticket-card" key={ticket.id}>
                        <div className="ticket-meta">
                          <span className="badge">{ticket.id}</span>
                          <span className={`badge status-${ticket.status}`}>{ticket.status.replace("_", " ")}</span>
                        </div>
                        <h4>{ticket.title}</h4>
                        <p>{ticket.goal}</p>
                        <select
                          className="select"
                          value={ticket.status}
                          onChange={(event) => onStatusChange(ticket.id, event.target.value as TicketStatus)}
                          aria-label={`Status for ${ticket.id}`}
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status.replace("_", " ")}
                            </option>
                          ))}
                        </select>
                        {ticket.agentNotes ? <p><strong>Agent:</strong> {ticket.agentNotes}</p> : null}
                        {ticket.filesChanged?.length ? (
                          <p><strong>Files:</strong> {ticket.filesChanged.join(", ")}</p>
                        ) : null}
                        {ticket.testResult ? <p><strong>Validation:</strong> {ticket.testResult}</p> : null}
                      </article>
                    ))}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
