# How PV News is wired and deployed

## 1. How the pieces connect

```text
Browser
  |
  | http://localhost:8080
  v
Client container (Nginx)
  |-- /, /assets/*  -> React single-page app
  |-- /api/v1/*     -> API container:5585
                           |-- /auth/* -> authentication feature
                           |-- /news/* -> news feature -> News API
                           `-- MongoDB -> users, refresh-token hashes, and
                                         saved-story metadata
```

The browser only talks to the Nginx origin. The API and MongoDB are private
services on the Compose network. Nginx serves the React build and forwards
`/api/v1/...` requests to Express without changing the URL. The refresh token
cookie is scoped to `/api/v1/auth`; access tokens are sent in the Bearer header.
The client uses Axios for API requests, and the news feature uses Axios to
request headlines from NewsAPI.

The Express app uses Helmet for security headers, mounts versioned routes under
`/api/v1`, validates requests with Zod, and returns a shared response shape:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "News fetched successfully.",
  "data": {}
}
```

Errors use a corresponding error shape. `ApiError` carries an HTTP status,
message, and optional validation details; the final error middleware serializes
it. Unexpected errors are logged and returned as a generic 500 response.

Saved stories are private to the authenticated user. The API stores a compact
metadata snapshot and the publisher URL, not the full article body; this keeps
the reading list displayable even if a story later disappears from a news feed.
Use `GET`, `POST`, and `DELETE /api/v1/saved-stories` (with a saved-story ID for
`DELETE`) to list, add, and remove items.

## 2. How to run and deploy it

For the full local stack:

1. Copy `.env.example` to `.env`.
2. Set a real `NEWS_API_KEY` and a random `JWT_ACCESS_SECRET` of at least 32
   bytes, and set `CLIENT_URL` to the public site origin. Keep `.env` out of
   source control.
3. Run `docker compose up --build -d`.
4. Open `http://localhost:8080`.

Compose builds the client and API images, waits for MongoDB and the API health
checks, and keeps MongoDB data in the `mongo-data` volume. For a deployment,
provide the same secrets through the platform's secret manager, run the Compose
stack on the host, terminate HTTPS at a reverse proxy/load balancer, and route
the public hostname to the client container's port 80. Do not publish the API
or MongoDB ports. HTTPS is required in production for the Secure refresh-token
cookie.

`docker compose down` stops the services but preserves the database volume.
`docker compose down --volumes` also deletes persisted MongoDB data.

## 3. How client and server share one URL

The client is built with `VITE_API_URL=/api/v1`. API calls therefore use
same-origin URLs such as `/api/v1/news` and `/api/v1/auth/login`; no browser
request needs a separate API hostname or port.

In the deployed stack, Nginx handles `/api/` with an internal proxy to
`http://api:5585`, while all other paths serve the React app. Docker Compose
service discovery resolves `api` privately. In local development, Vite provides
the equivalent proxy to `http://localhost:5585`.

The public deployment exposes one hostname and one HTTPS origin. Route that
hostname to Nginx; do not point the browser directly at the API container.
