# PREEMINENT project context for AI assistants

Read this file at the start of a new AI chat, then inspect the relevant source files before making changes. This is a handoff summary, not a substitute for checking the current code and deployment settings.

Last checked: 2026-11-26

## Project summary

PREEMINENT is a full-stack online exam-preparation platform for JEE Main, JEE Advanced, MHT-CET, and NEET UG. It provides public test listings, student accounts and dashboards, timed test attempts, and an administrator portal for managing tests, questions, and users.

## Live system and connections

```text
Browser
  -> Vercel static React/Vite site
  -> same-origin /api/* rewrite
  -> Vercel Node function at api/index.ts
  -> Express app in server/src/index.ts
  -> Prisma ORM
  -> Railway-hosted MySQL, using DATABASE_URL

GitHub repository PURAV1415/PREEMINENT
  -> Vercel project "preeminent" (repository root is the project root)
```

### Verified deployment facts

- Production Vercel URL checked successfully: https://preeminent-purav1415s-projects.vercel.app
- The Vercel deployment was Ready, and `GET /api/health` returned `status: ok`, `databaseConfigured: true`, and `databaseConnected: true` on 2026-11-24.
- `CLIENT_URL` was corrected in the Vercel Production environment and the production deployment was redeployed through the Vercel CLI on 2026-11-24.
- The previous API 500 was caused by `CLIENT_URL` failing URL validation at server startup. A bad environment value prevents the Express app from loading.
- Railway hosts the MySQL database. Vercel's successful database health check confirms the production app can currently reach it. Railway CLI access was not authenticated during the last check.
- `preeminentedu.in` is the intended custom domain, but the owner reported it was not active. Do not assume it resolves; use the verified Vercel URL unless DNS and Vercel domain status have been checked again.
- Never store or request the actual `DATABASE_URL`, `JWT_SECRET`, passwords, or CLI tokens in this document, source control, or an AI chat.

### Environment variables

Vercel Production had these variable names configured at the last CLI check; values are intentionally omitted:

- `DATABASE_URL`: Railway MySQL connection string. Required for database-backed behavior even though the server schema marks it optional.
- `JWT_SECRET`: production JWT signing secret; use a random secret of at least 32 characters.
- `NODE_ENV`: set to `production`.
- `CLIENT_URL`: must be a complete URL including `https://`, with no surrounding quotes or whitespace. Current production origin is the verified Vercel URL above.

`server/src/index.ts` also supports `PORT` (positive integer, default `4000`). The frontend can use `VITE_API_URL`; it defaults to `/api`, which is appropriate for the single-origin Vercel deployment.

Check the environment scope for the exact deployment being tested. The last verified deployment was Production; Preview deployments may need their own environment variables. After changing a Vercel variable, redeploy before testing.

The sample values in `.env.example` are for local development only. Never copy them into production.

## Runtime and routing

- Frontend: `client/` — React 18, TypeScript, Vite, React Router.
- API: `server/` — Express, TypeScript, Prisma, MySQL.
- Vercel function entry point: `api/index.ts`, which imports and exports the Express app.
- `vercel.json` rewrites `/api/:path*` to `/api`, then sends other paths to `/index.html` for SPA routing.
- On Vercel, use `GET /api/health` to check API and database connectivity. `/health` is the Express health route for local/standalone hosting; under the current Vercel rewrites, it may serve the SPA instead.
- Local Vite proxies `/api` to `http://localhost:4000`; both development and production API paths are prefixed with `/api`.
- Production session cookies are HTTP-only, secure, and `SameSite=None`. Frontend requests that use sessions must include credentials.
- CORS allows the configured `CLIENT_URL`, localhost development origins, and `.vercel.app` subdomains.

## Main application areas

Frontend routes are defined in `client/src/App.tsx`:

- `/`: landing page
- `/difficulty`: difficulty selection (`Basic`, `Moderate`, `Hard`) after choosing class/exam
- `/subjects`: subject/mock selection (`Physics`, `Chemistry`, `Mathematics`, `Mock Test`)
- `/series`: test series
- `/test/:id`: take a test
- `/login`, `/register`: student authentication
- `/dashboard`: student dashboard
- `/qp-setter` (`/teacher` alias): QP setter (Teacher) portal for adding, editing, and deleting tests and questions without full admin controls
- `/admin`: administrator portal
- `/pricing`, `/about`, `/contact`: supporting pages

The admin portal has test, question, and user management areas. Admin API routes are protected by a role check (`ADMIN`), while QP Setter routes (`/api/qp/*`) allow `TEACHER` or `ADMIN` roles.

## API route groups

Routes are implemented in `server/src/index.ts`:

- Health: `GET /health`, `GET /api/health`
- Authentication: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- Student: `GET /api/user/dashboard`
- Public tests: `GET /api/tests`, `GET /api/tests/:id`
- Test attempts: start, save answers, and submit under `/api/tests/...`
- QP Setter (Teacher/Admin): test & question CRUD and auto-linking under `/api/qp/...`
- Admin: overview, test/question CRUD, and user listing/update under `/api/admin/...`

Login failures with HTTP 401/403 are authentication or authorization outcomes, not server-startup failures. HTTP 500 or non-JSON responses require checking the latest Vercel Function Logs and the failing API route.

## Data model

The MySQL/Prisma schema is `prisma/schema.prisma`. Main entities:

- Users and student profiles
- Subjects, chapters, questions, and question options
- Tests, sections, test-question ordering, test attempts, and submitted answers
- Subscriptions, payments, audit logs, and platform settings

The schema includes payment and subscription records, but no external payment gateway integration was found in the application source. No email, SMS, or OAuth provider integration was found in the source search.

## Local development and validation

Use Node.js 24.x as declared in the root `package.json`.

```powershell
npm install
docker compose up -d
npm run setup
npm run dev
```

Useful checks:

```powershell
npm run build
npm test
```

`npm run setup` generates Prisma Client, pushes the schema to the configured database, and runs the seed script. Do not run setup, seed, schema push, or migrations against production without explicit authorization and a backup/understood impact.

`server/src/seed.ts` upserts demo administrator, teacher (QP setter), and student users with fixed demo credentials and sample exam content. Treat these credentials as public/demo-only; do not use them in production without changing them.

## Deployment notes and cautions

- Vercel is the verified production path: root-level build, `client/dist` static output, and `api/index.ts` function.
- `render.yaml` appears to describe an alternate deployment, but its start command references `prisma:migrate:deploy`, which is not currently defined in `server/package.json`. Verify/fix that before using the Render configuration.
- `docker-compose.yml` provides a local MySQL container; it is not the production database.
- `prisma/schema.local.prisma` is a local schema copy. Check both schema and migration files before changing database structure.
- Do not disable authentication to work around login problems. Provision or reset an admin account through an authorized process.
- Do not overwrite or revert existing worktree changes. Check `git status` before editing; preserve unrelated changes.

## Useful source files

- `README.md`: setup and deployment overview
- `vercel.json`: Vercel build output and rewrites
- `api/index.ts`: Vercel API function entry
- `client/src/App.tsx`: frontend routes, API calls, and main UI flows
- `client/src/components/ContentManager.tsx`: shared test & question management UI (create, inline edit, auto-link, delete)
- `client/src/pages/QpSetterPage.tsx`: lazy-loaded QP setter (Teacher) portal at `/qp-setter`
- `client/src/api.ts`: JSON response parsing
- `client/vite.config.ts`: local API proxy
- `server/src/index.ts`: environment validation, middleware, auth, and API routes
- `server/src/seed.ts`: demo data setup
- `server/src/index.test.ts`, `client/src/App.test.tsx`: current API/client tests
- `prisma/schema.prisma`, `prisma/migrations/`: production data model and migration history
- `.env.example`: local-only environment variable template; contains example values, not production credentials

## Prompt for a future AI chat

> Read `AI_CONTEXT.md` first, then inspect the relevant source files and current `git status`. Treat the document's deployment facts as last-checked information and verify live settings before changing them. Do not expose secrets, overwrite unrelated local changes, or make production/database changes without explaining the impact and getting my approval. Make the smallest necessary change and run the relevant tests/build.
