// ============================================================
// server/src/routes/health.ts
// SRS Feature: Digital Emergency Data (Section 1.6.1)
// "Instantly display a child's emergency health information"
// ============================================================
import { Router, Request, Response } from 'express';
import pool from '../db';
import { HealthRecord } from '../types';

const router = Router();

// GET all health records joined with student names
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<HealthRecord>(
      `SELECT h.*, s.name AS student_name
       FROM health_records h
       JOIN students s ON h.student_id = s.id
       ORDER BY s.name`
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

// POST — add new health record
router.post('/', async (req: Request<{}, {}, Omit<HealthRecord, 'id' | 'created_at'>>, res: Response): Promise<void> => {
  try {
    const { student_id, condition, allergy, medication, emergency_contact, contact_phone } = req.body;
    const { rows } = await pool.query<HealthRecord>(
      `INSERT INTO health_records
         (student_id, condition, allergy, medication, emergency_contact, contact_phone)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [student_id, condition, allergy, medication, emergency_contact, contact_phone]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

export default router;
