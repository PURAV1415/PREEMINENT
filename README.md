# PREEMINENT

Full-stack online examination platform for JEE Main, JEE Advanced, MHT-CET, and NEET UG.

## Architecture

- `client/`: React 18, Vite, TypeScript frontend (`http://localhost:5173`).
- `server/`: Express, TypeScript, Prisma API (`http://localhost:4000`).
- `prisma/`: Plain MySQL data model (`prisma/schema.prisma`).

---

## How to Run After Cloning

### 1. Database Setup (Choose One)
- **Option A (Local MySQL)**: Make sure MySQL is running on port 3306.
- **Option B (Docker)**: Run `docker compose up -d` to launch a MySQL container automatically.

### 2. Configure Environment
Copy `.env.example` to `.env` (in root and/or `server/.env`) and adjust your MySQL password:
```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/preeminent"
```

### 3. Install & Initialize
Run the following in the project root:
```bash
# 1. Install dependencies
npm install

# 2. Sync schema and seed sample data
npm run setup

# 3. Start the project
npm run dev
```

---

## Default Testing Accounts

- **Administrator** (`/admin`):
  - Username: `Admin`
  - Password: `Admin1q#`
- **Demo Student** (`/dashboard`):
  - Email: `student@preeminent.local`
  - Password: `Student@12345`

---

## Deploy on Vercel

The repository is configured for a single Vercel deployment:

1. Import `PURAV1415/PREEMINENT` as a Vercel project.
2. Keep the project root as the repository root. Do not set a separate root directory.
3. Create a reachable MySQL database and set these Vercel environment variables:
   - `DATABASE_URL`: pooled MySQL connection string for the hosted database.
   - `JWT_SECRET`: a random string of at least 32 characters.
   - `NODE_ENV`: `production`.
   - `CLIENT_URL`: the deployed Vercel URL (for example, `https://project-name.vercel.app`).
4. Apply the Prisma migrations to the hosted database:
   ```bash
   npx prisma migrate deploy --schema prisma/schema.prisma
   npm run db:seed
   ```
5. Deploy the project. Vercel builds the React app from `client/` and serves Express from `api/index.ts` under `/api`.

### Add Starter Practice Tests

The starter-test seeder adds the two existing free, 15-question practice tests, one-question chapter previews for topics in the supplied JEE Main Class 12 and MHT-CET Class 11 lists, and previews from existing published, chapter-linked JEE questions. If a chapter/difficulty group already has 50 published JEE questions, it creates a complete 50-question test for that group; smaller groups are clearly labeled previews. Tests are separate and subject-filterable. The seeder does not delete existing tests or questions. Preview production changes first, then apply them:

```powershell
railway run --service MySQL --environment production --no-local -- npm run seed:starter-tests --workspace server -- --dry-run
railway run --service MySQL --environment production --no-local -- npm run seed:starter-tests --workspace server -- --apply
```

The seeder only permits writes when run through the linked Railway production MySQL service.

### Publish Complete JEE Chapter Tests

The JEE question bank is maintained by subject in `server/src/questionBanks/`. The importer validates answers, option structure, unique IDs, and exact group size. It publishes only chapter/difficulty groups containing exactly 50 questions, links all 50 questions to each test, and requires an active premium subscription to attempt them. Incomplete groups are reported and skipped. Run a dry-run before applying:

```powershell
railway run --service MySQL --environment production --no-local -- npm run seed:jee-chapter-bank --workspace server -- --dry-run
railway run --service MySQL --environment production --no-local -- npm run seed:jee-chapter-bank --workspace server -- --apply
```
