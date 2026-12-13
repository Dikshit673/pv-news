# The Daily Brief

## Run locally

1. Copy `.env.example` to `.env`; the API base path defaults to `/api/v1`.
2. Start the API at `http://localhost:5585` and run `npm ci`, then `npm run dev`.

Vite proxies `/api/*` to the local API, so client requests keep the same origin.
Authentication is available at `/login` and `/register`; access tokens stay in
memory and refresh tokens use an HttpOnly cookie.

## Source layout

- `src/app` — app shell, routing, and Redux store
- `src/features` — news, saved stories, authentication, and static pages
- `src/shared` — reusable UI, types, hooks, and utilities
- `src/styles` — global design tokens and responsive styles

Run `npm run build` and `npm run lint` before shipping changes.

The root [Docker Compose setup](../README.md#run-the-full-stack-with-docker-compose)
builds the client as static assets and serves them with Nginx, which proxies API
requests to the private API container.
