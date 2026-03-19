# Mochi Teacher Dashboard — CS-96

> SRS Feature: Teacher Dashboard (Section 1.6.1)
> Tech stack: React + Vite (TypeScript) + Node.js (TypeScript) + PostgreSQL

---

## Quick Start — Single Command

```bash
# 1. Set up PostgreSQL DB (once only)
psql -U postgres -c "CREATE DATABASE mochi_db;"
psql -U postgres -d mochi_db -f server/src/db/schema.sql

# 2. Copy env file and fill in your DB credentials
copy server\.env.example server\.env

# 3. From the ROOT folder — installs everything and starts both servers
npm run setup
```

That's it. One command (`npm run setup`) installs all dependencies and starts both the client and server together.

- **Client** → http://localhost:3000
- **Server** → http://localhost:5000

---

## After First Setup

Once dependencies are installed, just run from the root:

```bash
npm run dev
```

---

## Project Structure

```
mochi-dashboard/
├── package.json              ← run everything from here
├── client/                   ← React + Vite + TypeScript
│   ├── index.html
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx
│       ├── index.tsx
│       ├── types/index.ts
│       ├── data/api.ts
│       ├── styles/global.css
│       ├── components/
│       │   ├── layout/Layout.tsx
│       │   ├── dashboard/    (HeroBanner, StatsBar, QuickActionCard...)
│       │   ├── timetable/    (SlotModal, DayColumn)
│       │   ├── students/     (StudentCard)
│       │   ├── health/       (HealthCard)
│       │   └── comms/        (ParentComms, AnnouncementList)
│       └── pages/
│           ├── DashboardPage.tsx
│           ├── TimetablePage.tsx   ← editable timetable
│           ├── StudentsPage.tsx
│           └── HealthPage.tsx      ← SRS: Digital Emergency Data
└── server/                   ← Node.js + Express + TypeScript
    └── src/
        ├── index.ts
        ├── db/
        │   ├── index.ts      ← PostgreSQL pool
        │   └── schema.sql    ← DB setup + seed data
        ├── types/index.ts
        ├── routes/
        │   ├── timetable.ts
        │   ├── students.ts
        │   ├── health.ts
        │   └── reminders.ts
        └── controllers/
            └── timetableController.ts
```

---

## API Endpoints

| Method | Endpoint                 | Description                |
|--------|--------------------------|----------------------------|
| GET    | /api/timetable           | Full week schedule by day  |
| POST   | /api/timetable           | Add new slot               |
| PUT    | /api/timetable/:id       | Update existing slot       |
| DELETE | /api/timetable/:id       | Delete a slot              |
| GET    | /api/students            | All students + attendance  |
| PATCH  | /api/students/:id/status | Toggle Present/Absent      |
| GET    | /api/health              | Emergency health records   |
| GET    | /api/reminders           | Recent reminders           |
| POST   | /api/reminders           | Send reminder/announcement |

---

## SRS Feature Mapping

| Feature                | SRS Section | File                   |
|------------------------|-------------|------------------------|
| Teacher Dashboard      | 1.6.1       | DashboardPage.tsx      |
| Lesson Planning        | 1.6.1       | TimetablePage.tsx      |
| Digital Emergency Data | 1.6.1       | HealthPage.tsx         |
| Parent Reminder System | 1.6.2       | ParentComms.tsx        |
| Interactive Revision   | 1.6.1       | QuickActionCard (stub) |
| Speech Reports         | 1.6.1       | QuickActionCard (stub) |
