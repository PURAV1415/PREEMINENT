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
  - Email: `admin@preeminent.local`
  - Password: `Admin@12345`
  - *(Or simply click the "⚡ One-Click Sign In as Admin" button in the app)*
- **Demo Student** (`/dashboard`):
  - Email: `student@preeminent.local`
  - Password: `Student@12345`
