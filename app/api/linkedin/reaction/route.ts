import { NextRequest, NextResponse } from "next/server";
import { createLinkedInReaction } from "@/lib/linkedin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const targetUrn = String(body.targetUrn ?? "").trim();
    const reactionType = String(body.reactionType ?? "").trim();

    if (!targetUrn || !reactionType) {
      return NextResponse.json(
        { error: "Both targetUrn and reactionType are required." },
        { status: 400 }
      );
    }

    const result = await createLinkedInReaction(targetUrn, reactionType);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
