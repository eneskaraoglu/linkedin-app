import Link from "next/link";
import { cookies } from "next/headers";
import { ActionForm } from "@/components/ActionForm";

export default async function HomePage() {
  const token = (await cookies()).get("linkedin_access_token")?.value;

  return (
    <main className="shell">
      <section className="hero">
        <span className="badge">{token ? "LinkedIn connected" : "LinkedIn not connected"}</span>
        <h1>Run LinkedIn actions from one Next.js app.</h1>
        <p>
          This starter keeps the risky parts on the server side: OAuth, token exchange, posting,
          comments, and reactions. Start with a single connected user, then move tokens into a
          database when you are ready for production.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/api/auth/linkedin">
            Connect LinkedIn
          </Link>
          <Link className="button secondary" href="https://www.linkedin.com/developers/">
            LinkedIn Developer Portal
          </Link>
        </div>
      </section>

      <section className="grid">
        <ActionForm
          title="Create Post"
          description="Publish a text post on behalf of the connected member."
          endpoint="/api/linkedin/post"
          submitLabel="Publish post"
          fields={[
            {
              name: "text",
              label: "Post text",
              type: "textarea",
              placeholder: "Share an update, lesson, or announcement..."
            }
          ]}
        />

        <ActionForm
          title="Create Comment"
          description="Leave a comment on an existing LinkedIn post or activity URN."
          endpoint="/api/linkedin/comment"
          submitLabel="Add comment"
          fields={[
            {
              name: "targetUrn",
              label: "Target post URN",
              placeholder: "urn:li:share:123456789"
            },
            {
              name: "message",
              label: "Comment text",
              type: "textarea",
              placeholder: "Thanks for sharing this..."
            }
          ]}
        />

        <ActionForm
          title="Add Reaction"
          description="React to a LinkedIn post using the connected member account."
          endpoint="/api/linkedin/reaction"
          submitLabel="Send reaction"
          fields={[
            {
              name: "targetUrn",
              label: "Target post URN",
              placeholder: "urn:li:share:123456789"
            },
            {
              name: "reactionType",
              label: "Reaction type",
              type: "select",
              options: [
                { label: "Like", value: "LIKE" },
                { label: "Celebrate", value: "PRAISE" },
                { label: "Support", value: "EMPATHY" },
                { label: "Love", value: "APPRECIATION" },
                { label: "Insightful", value: "INTEREST" }
              ]
            }
          ]}
        />
      </section>
    </main>
  );
}
