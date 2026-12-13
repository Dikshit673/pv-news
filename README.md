# PV News

## Run the full stack with Docker Compose

1. Copy `.env.example` to `.env`.
2. Set `NEWS_API_KEY` and replace `JWT_ACCESS_SECRET` with a random value of
   at least 32 bytes.
3. Run `docker compose up --build`.
4. Open [http://localhost:8080](http://localhost:8080).

Compose starts the React client, TypeScript API, and MongoDB. MongoDB data is
persisted in the `mongo-data` volume. The client and API use Alpine-based
multi-stage images; the client is served by Nginx without shipping Node.js in
the final image. Open the app at [http://localhost:8080](http://localhost:8080).

Nginx serves the client and proxies `/api/v1` to the API container, so the
browser uses one origin for both. The API and database are not published to
host ports.

Stop the stack with `docker compose down`. To also remove saved MongoDB data,
run `docker compose down --volumes`.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for how the app is wired and deployed.
For a single-project Vercel deployment, see [steps.md](./steps.md).

## Local development

See [frontend/README.md](./frontend/README.md) and [backend/README.md](./backend/README.md)
for local setup and test commands.
