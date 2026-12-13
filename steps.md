# Deploy PV News as one Vercel project

This setup deploys the React client and Express API in **one Vercel project**
and serves both from the same domain:

- `/` and other frontend routes serve the Vite app.
- `/api/v1/*` is routed to the Express Vercel Function.
- MongoDB runs on MongoDB Atlas; Vercel does not run the Compose database
  container.

The root `vercel.json` builds both the API and client. The
`backend/vercel.json` file is only relevant if deploying the API directory on
its own; this guide uses the root configuration.

## 1. Prepare the database and repository

1. Push the repository to GitHub.
2. Create a MongoDB Atlas cluster and database user. Copy the connection string
   for the Vercel `MONGODB_URI` variable.
3. Configure Atlas network access for your Vercel deployment; avoid unrestricted
   access when your plan allows a narrower option.
4. Do not commit `.env` files or put secrets in `VITE_` variables.

## 2. Import one Vercel project

1. In Vercel, import the GitHub repository **once**.
2. Set **Root Directory** to the repository root (`.`).
3. Set **Framework Preset** to **Other** so Vercel uses the root `vercel.json`
   build configuration.
4. Leave the Build and Output settings controlled by `vercel.json`.
5. Add these environment variables to the project:

   | Name | Value | Used by |
   | --- | --- | --- |
   | `MONGODB_URI` | Your Atlas connection string | API at runtime |
   | `NEWS_API_KEY` | Your News API key | API at runtime |
   | `JWT_ACCESS_SECRET` | A new, long, random secret | API at runtime |
   | `CLIENT_URL` | The exact deployed app origin, without a trailing slash | API at runtime |
   | `VITE_API_URL` | `/api/v1` | Client build; public |

   Add these to the **Production** environment. Vercel's generated domain is
   available after the first deployment; set `CLIENT_URL` to that exact origin
   and redeploy if you do not know it yet. Update it if you later use a custom
   domain.

## 3. Deploy and verify

1. Deploy from the Vercel dashboard.
2. Open `https://YOUR-PROJECT.vercel.app`.
3. Visit `https://YOUR-PROJECT.vercel.app/api/v1/health`; it should return the
   API health response.
4. Test registration, sign-in, sign-out, saved stories, and direct navigation
   to a frontend route such as `/favourites`.
5. Check browser developer tools to confirm API requests stay on the app's
   domain and the refresh-token cookie is set securely.

The API currently validates one exact `CLIENT_URL`. Vercel Preview deployments
use different origins, so authenticated preview requests will be rejected
unless you configure a matching preview environment or add a carefully scoped
preview-origin allowlist.

## Deployments after setup

Connect the project to GitHub and Vercel will deploy commits to the configured
production branch. A separate GitHub Actions deployment workflow is not
required. You can add CI checks later, but keep Vercel responsible for the
deployment itself.

Keep secrets in Vercel's environment-variable settings, not in Git. `VITE_`
variables are compiled into the browser bundle and must never contain secrets.
Changing `VITE_API_URL` requires a new client build. If a value from a local
`.env` file is a real secret and has been exposed, rotate it before deployment.
