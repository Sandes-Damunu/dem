// ============================================================
// server/src/controllers/timetableController.ts
// CRUD for timetable_slots table
// SRS Feature: Teacher Dashboard — editable lesson planning
// ============================================================

import { Request, Response } from 'express';
import pool                   from '../db';
import { TimetableSlotBody, ScheduleByDay, TimetableSlot } from '../types';

// GET /api/timetable — full week grouped by day
export const getAll = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<TimetableSlot>(
      `SELECT * FROM timetable_slots
       ORDER BY CASE day
         WHEN 'Monday'    THEN 1 WHEN 'Tuesday'   THEN 2
         WHEN 'Wednesday' THEN 3 WHEN 'Thursday'  THEN 4
         WHEN 'Friday'    THEN 5 END, time_from`
    );
    // Group by day for frontend consumption
    const grouped: ScheduleByDay = {};
    rows.forEach(row => {
      if (!grouped[row.day]) grouped[row.day] = [];
      grouped[row.day]!.push(row);
    });
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

// GET /api/timetable/:day — single day
export const getByDay = async (req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query<TimetableSlot>(
      'SELECT * FROM timetable_slots WHERE day = $1 ORDER BY time_from',
      [req.params.day]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

// POST /api/timetable — add new slot
export const addSlot = async (req: Request<{}, {}, TimetableSlotBody>, res: Response): Promise<void> => {
  try {
    const { day, time_from, time_to, subject, type } = req.body;
    const { rows } = await pool.query<TimetableSlot>(
      `INSERT INTO timetable_slots (day, time_from, time_to, subject, type)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [day, time_from, time_to, subject, type]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

// PUT /api/timetable/:id — update slot
export const updateSlot = async (req: Request<{ id: string }, {}, TimetableSlotBody>, res: Response): Promise<void> => {
  try {
    const { day, time_from, time_to, subject, type } = req.body;
    const { rows } = await pool.query<TimetableSlot>(
      `UPDATE timetable_slots
       SET day=$1, time_from=$2, time_to=$3, subject=$4, type=$5
       WHERE id=$6 RETURNING *`,
      [day, time_from, time_to, subject, type, req.params.id]
    );
    if (!rows.length) { res.status(404).json({ error: 'Slot not found' }); return; }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

// DELETE /api/timetable/:id
export const deleteSlot = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    await pool.query('DELETE FROM timetable_slots WHERE id=$1', [req.params.id]);
    res.json({ message: 'Slot deleted' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
