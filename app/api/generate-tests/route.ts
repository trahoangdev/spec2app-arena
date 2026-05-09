import { NextResponse } from "next/server";
import { createRequirementsFromSpec, sampleSpec } from "@/lib/sampleData";
import type { ProductSpec } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { spec?: ProductSpec };
    return NextResponse.json({ requirements: createRequirementsFromSpec(payload.spec || sampleSpec) });
  } catch {
    return NextResponse.json({ requirements: createRequirementsFromSpec(sampleSpec) });
  }
}
