import { cookies } from "next/headers";
import { env } from "./env";

const API_VERSION = "202401";

type LinkedInUserInfo = {
  sub: string;
  name?: string;
  email?: string;
};

async function linkedinFetch<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data as T;
}

export async function exchangeCodeForToken(code: string) {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: env.linkedinRedirectUri,
    client_id: env.linkedinClientId,
    client_secret: env.linkedinClientSecret
  });

  return linkedinFetch<{ access_token: string; expires_in: number }>(
    "https://www.linkedin.com/oauth/v2/accessToken",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body
    }
  );
}

export async function getLinkedInUserInfo(accessToken: string) {
  return linkedinFetch<LinkedInUserInfo>("https://api.linkedin.com/v2/userinfo", {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
}

export async function getStoredAccessToken() {
  return (await cookies()).get("linkedin_access_token")?.value;
}

async function withMemberContext() {
  const accessToken = await getStoredAccessToken();

  if (!accessToken) {
    throw new Error("Missing LinkedIn access token. Connect your account first.");
  }

  const profile = await getLinkedInUserInfo(accessToken);

  if (!profile.sub) {
    throw new Error("LinkedIn user info did not include a member id.");
  }

  return {
    accessToken,
    personUrn: `urn:li:person:${profile.sub}`
  };
}

export async function createLinkedInPost(text: string) {
  const { accessToken, personUrn } = await withMemberContext();

  return linkedinFetch<Record<string, unknown>>("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0"
    },
    body: JSON.stringify({
      author: personUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text },
          shareMediaCategory: "NONE"
        }
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
      }
    })
  });
}

export async function createLinkedInComment(targetUrn: string, message: string) {
  const { accessToken } = await withMemberContext();

  return linkedinFetch<Record<string, unknown>>(
    `https://api.linkedin.com/rest/socialActions/${encodeURIComponent(targetUrn)}/comments`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "Linkedin-Version": API_VERSION,
        "X-Restli-Protocol-Version": "2.0.0"
      },
      body: JSON.stringify({
        actor: "urn:li:person:me",
        message: {
          text: message
        }
      })
    }
  );
}

export async function createLinkedInReaction(targetUrn: string, reactionType: string) {
  const { accessToken, personUrn } = await withMemberContext();

  const url = new URL("https://api.linkedin.com/rest/reactions");
  url.searchParams.set("actor", personUrn);
  url.searchParams.set("entity", targetUrn);

  return linkedinFetch<Record<string, unknown>>(url.toString(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "Linkedin-Version": API_VERSION,
      "X-Restli-Protocol-Version": "2.0.0"
    },
    body: JSON.stringify({
      root: targetUrn,
      reactionType
    })
  });
}
