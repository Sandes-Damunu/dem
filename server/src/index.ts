// ============================================================
// server/src/index.ts
// Mochi Dashboard — Express server entry point
// Tech stack from SRS CS-96:
//   - Node.js + Express (REST API)
//   - PostgreSQL via pg driver
//   - TypeScript for type safety
// ============================================================

import express, { Application } from 'express';
import cors                      from 'cors';
import dotenv                    from 'dotenv';

import timetableRoutes  from './routes/timetable';
import studentsRoutes   from './routes/students';
import healthRoutes     from './routes/health';
import remindersRoutes  from './routes/reminders';

dotenv.config();

const app: Application = express();
const PORT: number     = Number(process.env.PORT) || 5000;

// ── MIDDLEWARE ────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ── ROUTES ───────────────────────────────────────────────────
app.use('/api/timetable',  timetableRoutes);
app.use('/api/students',   studentsRoutes);
app.use('/api/health',     healthRoutes);
app.use('/api/reminders',  remindersRoutes);

// Health check
app.get('/api/ping', (_req, res) => {
  res.json({ message: 'Mochi server running ✓' });
});

// ── START ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Mochi server running → http://localhost:${PORT}`);
});

export default app;
