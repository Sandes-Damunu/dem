// ============================================================
// server/src/routes/students.ts
// SRS: Teacher Dashboard — student progress monitoring
// ============================================================
import { Router, Request, Response } from 'express';
import pool from '../db';
import { Student } from '../types';

const router = Router();

// GET all students
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<Student>('SELECT * FROM students ORDER BY name');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

// PATCH /:id/status — toggle Present / Absent
router.patch('/:id/status', async (req: Request<{ id: string }, {}, { status: string }>, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<Student>(
      'UPDATE students SET status=$1 WHERE id=$2 RETURNING *',
      [req.body.status, req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: (err as Error).message }); }
});

export default router;
