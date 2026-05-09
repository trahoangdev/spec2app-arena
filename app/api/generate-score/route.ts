import { NextResponse } from "next/server";
import { sampleImplementationSummary, sampleRequirements, sampleTickets } from "@/lib/sampleData";
import { createScoreReport } from "@/lib/scoring";
import type { CarTicket, Requirement } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      requirements?: Requirement[];
      implementationSummary?: string;
      tickets?: CarTicket[];
    };

    const requirements = payload.requirements?.length ? payload.requirements : sampleRequirements;
    const tickets = payload.tickets?.length ? payload.tickets : sampleTickets;
    const implementationSummary = payload.implementationSummary || sampleImplementationSummary;

    return NextResponse.json({ scoreReport: createScoreReport(requirements, tickets, implementationSummary) });
  } catch {
    return NextResponse.json({
      scoreReport: createScoreReport(sampleRequirements, sampleTickets, sampleImplementationSummary),
    });
  }
}
