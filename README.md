# Salary Management Tool

This repo contains a Node.js + TypeScript backend (Express + Prisma + SQLite) and a React + Vite frontend.

Quick local development

- Backend

```bash
cd backend
npm install
npm run dev
```

- Frontend

```bash
cd frontend
npm install
npm run dev
```

Run with Docker

```bash
# build and start both services
docker-compose up --build
```

Notes

- The backend uses SQLite (file at `backend/prisma/dev.db`). The compose file mounts that file into the container so seeded data is preserved locally.
- Tests: from `backend/` run `npm test`.
