import { NextRequest, NextResponse } from "next/server";
import { createLinkedInPost } from "@/lib/linkedin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const text = String(body.text ?? "").trim();

    if (!text) {
      return NextResponse.json({ error: "Post text is required." }, { status: 400 });
    }

    const result = await createLinkedInPost(text);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
