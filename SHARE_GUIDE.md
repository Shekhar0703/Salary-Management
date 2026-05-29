# Share Guide

## What to share via email

1. Repository link
   - Create a public GitHub or GitLab repository and push this project.
   - Share the repository URL in your email.

2. Key files to highlight
   - `README.md` — contains setup, run, and verification instructions.
   - `TEST_PLAN.md` — documents the test plan and verification results.
   - `backend/src/seed.ts` — seed script that generates 10,000 employees.
   - `docker-compose.yml` — local deployment setup for backend and frontend.

3. What to mention in the email
   - The project is a full-stack salary management tool built with:
     - Backend: Node.js, TypeScript, Express, Prisma, SQLite
     - Frontend: React, Vite, MUI, Recharts
   - It includes employee CRUD, search, filtering, pagination, dashboard insights, and a 10,000 employee seed script.
   - Backend tests are implemented with Jest/Supertest and are passing.
   - The application has been verified end-to-end locally with both backend and frontend working.

4. Optional supporting artifacts
   - A short demo video or screen recording of the app running.
   - A note that the app can be started locally with `docker-compose up --build`.
