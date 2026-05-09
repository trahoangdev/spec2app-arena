import { NextResponse } from "next/server";
import { createTicketsFromSpec, sampleRequirements, sampleSpec } from "@/lib/sampleData";
import type { ProductSpec, Requirement } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { spec?: ProductSpec; requirements?: Requirement[] };
    return NextResponse.json({
      tickets: createTicketsFromSpec(payload.spec || sampleSpec, payload.requirements?.length ? payload.requirements : sampleRequirements),
    });
  } catch {
    return NextResponse.json({ tickets: createTicketsFromSpec(sampleSpec, sampleRequirements) });
  }
}
