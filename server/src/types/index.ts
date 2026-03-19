// ============================================================
// server/src/types/index.ts
// Shared TypeScript interfaces for all server models
// These mirror the PostgreSQL table columns from schema.sql
// ============================================================

// ── Timetable slot (table: timetable_slots) ───────────────────
export interface TimetableSlot {
  id:         number;
  day:        'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  time_from:  string;   // stored as TIME in PostgreSQL e.g. "08:00:00"
  time_to:    string;
  subject:    string;
  type:       'lesson' | 'activity' | 'break' | 'play';
  created_at?: Date;
}

// Grouped schedule returned from GET /api/timetable
export type ScheduleByDay = Partial<Record<TimetableSlot['day'], TimetableSlot[]>>;

// Body for POST / PUT timetable
export interface TimetableSlotBody {
  day:        TimetableSlot['day'];
  time_from:  string;
  time_to:    string;
  subject:    string;
  type:       TimetableSlot['type'];
}

// ── Student (table: students) ─────────────────────────────────
export interface Student {
  id:         number;
  name:       string;
  age:        number;
  class_name: string;
  status:     'Present' | 'Absent';
  created_at?: Date;
}

// ── Health record (table: health_records) ─────────────────────
// SRS Feature: Digital Emergency Data (Section 1.6.1)
export interface HealthRecord {
  id:                number;
  student_id:        number;
  student_name?:     string;   // joined from students table
  condition:         string;
  allergy:           string;
  medication:        string;
  emergency_contact: string;
  contact_phone:     string;
  created_at?:       Date;
}

// ── Reminder / Announcement (table: reminders) ───────────────
// SRS Feature: Parent Reminder System (Section 1.6.1)
export interface Reminder {
  id:         number;
  message:    string;
  type:       'reminder' | 'announcement';
  sent_by:    string;
  created_at: Date;
}
