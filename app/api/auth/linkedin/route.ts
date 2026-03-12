import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { createOauthState } from "@/lib/state";

export async function GET() {
  const state = createOauthState();
  const authUrl = new URL("https://www.linkedin.com/oauth/v2/authorization");

  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("client_id", env.linkedinClientId);
  authUrl.searchParams.set("redirect_uri", env.linkedinRedirectUri);
  authUrl.searchParams.set("scope", env.linkedinScope);
  authUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authUrl);
  response.cookies.set("linkedin_oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 10
  });

  return response;
}
