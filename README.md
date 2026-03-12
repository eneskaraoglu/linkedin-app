# LinkedIn MVP with Next.js

This is a starter project for a LinkedIn app that can:

- connect a LinkedIn user with OAuth
- create a post
- create a comment on a target post
- react to a target post

## Stack

- Next.js App Router
- Route Handlers for backend APIs
- TypeScript

## Before you run it

1. Create a LinkedIn developer app.
2. Enable the products and permissions your app needs.
3. Set the callback URL to:
   - `http://localhost:3000/api/auth/linkedin/callback`
4. Copy `.env.example` to `.env.local` and fill in the values.

## Install and run

```bash
npm install
npm run dev
```

## Important notes

- This starter stores the access token in an `httpOnly` cookie for local development simplicity.
- For production, move tokens into a database and encrypt them at rest.
- LinkedIn API access and scopes can vary by product approval. Confirm your app has access to posting, comments, and reactions before relying on those routes.
