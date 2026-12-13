# PV News API

## Setup

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI`, `JWT_ACCESS_SECRET`, `CLIENT_URL`, and `NEWS_API_KEY`.
   Generate a signing secret with `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"`.
3. Install dependencies with `npm ci`, then start the API with `npm run dev`.

The API listens on port `5585` by default. Local Vite development proxies
`/api/*` to this port. `CLIENT_URL` must match the browser origin. Production
refresh cookies require HTTPS. For the complete Docker stack, follow the root
[Compose instructions](../README.md#run-the-full-stack-with-docker-compose).

## Authentication

- `POST /api/v1/auth/register` and `POST /api/v1/auth/login` accept
  `{ "email", "password" }`.
- Both return `{ "success", "statusCode", "message", "data" }`; `data` contains
  `{ "user", "accessToken" }`. Send the access token as a Bearer token.
- The rotating refresh token is stored server-side as a hash and sent only in an
  HttpOnly cookie.
- `POST /api/v1/auth/refresh` rotates the refresh cookie and returns a new access token.
- `POST /api/v1/auth/logout` revokes the current refresh token.
- `GET /api/v1/auth/me` requires an `Authorization: Bearer <accessToken>` header.

Passwords are hashed with bcrypt. Access tokens are short-lived; refresh tokens
are revoked on logout and expire after 30 days.

## Saved stories

- `GET /api/v1/saved-stories` lists the signed-in user's saved stories.
- `POST /api/v1/saved-stories` saves a story metadata snapshot and publisher URL.
- `DELETE /api/v1/saved-stories/:id` removes one saved story.

Saved-story records are scoped to their owner and deduplicated by publisher URL.
They retain display metadata, not full article body content.

Request payloads and news query parameters are validated with Zod. API errors
use `{ "success": false, "statusCode", "message", "errors" }`; validation issues
are included in `errors`.

Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` to
validate the server.

## Source layout

- `src/app.ts` configures Express and mounts feature routes.
- `src/server.ts` loads local environment settings and starts the HTTP server.
- `src/features/auth` contains authentication routes, controllers, services,
  token utilities, Zod validation, middleware, and models.
- `src/features/news` contains the headlines routes, controller, provider
  service, Zod query validation, query parameters, and defaults.
- `src/config` and `src/shared` contain database setup and reusable middleware.
