import { NextRequest, NextResponse } from "next/server";
import { createLinkedInComment } from "@/lib/linkedin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const targetUrn = String(body.targetUrn ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!targetUrn || !message) {
      return NextResponse.json(
        { error: "Both targetUrn and message are required." },
        { status: 400 }
      );
    }

    const result = await createLinkedInComment(targetUrn, message);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
