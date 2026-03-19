// ============================================================
// server/src/routes/reminders.ts
// SRS Feature: Parent Reminder System (Section 1.6.1)
// ============================================================
import { Router, Request, Response } from 'express';
import pool from '../db';
import { Reminder } from '../types';

const router = Router();

// GET recent reminders
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<Reminder>(
      'SELECT * FROM reminders ORDER BY created_at DESC LIMIT 20'
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

// POST — send reminder or announcement
router.post('/', async (req: Request<{}, {}, { message: string; type: Reminder['type'] }>, res: Response): Promise<void> => {
  try {
    const { message, type } = req.body;
    const { rows } = await pool.query<Reminder>(
      'INSERT INTO reminders (message, type) VALUES ($1,$2) RETURNING *',
      [message, type || 'reminder']
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

export default router;
