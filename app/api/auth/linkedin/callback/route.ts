import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { exchangeCodeForToken } from "@/lib/linkedin";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const error = request.nextUrl.searchParams.get("error");
  const errorDescription = request.nextUrl.searchParams.get("error_description");

  if (error) {
    return NextResponse.json(
      {
        error,
        errorDescription
      },
      { status: 400 }
    );
  }

  const cookieStore = await cookies();
  const expectedState = cookieStore.get("linkedin_oauth_state")?.value;

  if (!code || !state || state !== expectedState) {
    return NextResponse.json(
      { error: "Invalid OAuth callback. State or code is missing." },
      { status: 400 }
    );
  }

  const token = await exchangeCodeForToken(code);
  const response = NextResponse.redirect(new URL("/", env.appBaseUrl));

  response.cookies.set("linkedin_access_token", token.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: token.expires_in
  });

  response.cookies.set("linkedin_oauth_state", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });

  return response;
}
