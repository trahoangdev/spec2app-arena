import { NextResponse } from "next/server";
import { createSpecFromIdea, sampleIdea } from "@/lib/sampleData";
import type { ProductIdea } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<ProductIdea>;
    const input: ProductIdea = {
      productIdea: payload.productIdea?.trim() || sampleIdea.productIdea,
      targetUser: payload.targetUser?.trim() || sampleIdea.targetUser,
      mustHaveFeatures: payload.mustHaveFeatures?.length ? payload.mustHaveFeatures : sampleIdea.mustHaveFeatures,
      niceToHaveFeatures: payload.niceToHaveFeatures?.length ? payload.niceToHaveFeatures : sampleIdea.niceToHaveFeatures,
      constraints: payload.constraints?.length ? payload.constraints : sampleIdea.constraints,
    };

    return NextResponse.json({ spec: createSpecFromIdea(input) });
  } catch {
    return NextResponse.json({ spec: createSpecFromIdea(sampleIdea) });
  }
}
