// ============================================================
// client/src/types/index.ts
// Shared TypeScript interfaces for all client components
// Mirror the server types so API responses are fully typed
// ============================================================

// ── Timetable ─────────────────────────────────────────────────
export type SlotType = 'lesson' | 'activity' | 'break' | 'play';
export type DayName  = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export interface TimetableSlot {
  id:        number;
  day:       DayName;
  time_from: string;  // e.g. "08:00:00"
  time_to:   string;
  subject:   string;
  type:      SlotType;
}

// Slot form data used in the edit/add modal
export interface SlotFormData {
  day:       DayName;
  time_from: string;
  time_to:   string;
  subject:   string;
  type:      SlotType;
}

// API response: object keyed by day name
export type ScheduleByDay = Partial<Record<DayName, TimetableSlot[]>>;

// ── Students ──────────────────────────────────────────────────
export type AttendanceStatus = 'Present' | 'Absent';

export interface Student {
  id:         number;
  name:       string;
  age:        number;
  class_name: string;
  status:     AttendanceStatus;
}

// ── Health Records ────────────────────────────────────────────
// SRS Feature: Digital Emergency Data (Section 1.6.1)
export interface HealthRecord {
  id:                number;
  student_id:        number;
  student_name:      string;
  condition:         string;
  allergy:           string;
  medication:        string;
  emergency_contact: string;
  contact_phone:     string;
}

// ── Reminders / Announcements ─────────────────────────────────
// SRS Feature: Parent Reminder System (Section 1.6.1)
export type ReminderType = 'reminder' | 'announcement';

export interface Reminder {
  id:         number;
  message:    string;
  type:       ReminderType;
  sent_by:    string;
  created_at: string;
}

// ── Dashboard stats ───────────────────────────────────────────
export interface DashboardStats {
  totalStudents:  number;
  presentToday:   number;
  activitiesDone: number;
  pendingMsgs:    number;
  newGames:       number;
}

// ── Quick action card config ──────────────────────────────────
export type IconColour = 'teal' | 'green' | 'orange' | 'purple' | 'blue' | 'yellow' | 'red';

export interface QuickAction {
  id:        string;
  title:     string;
  desc:      string;
  iconType:  IconColour;
  badge?:    number;
  onClick:   () => void;
}

// ── Slot modal mode ───────────────────────────────────────────
export type ModalMode = 'add' | 'edit';
