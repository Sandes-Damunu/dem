// ============================================================
// client/src/data/api.ts
// Centralised Axios instance — all HTTP calls go through here.
// Vite proxies /api → http://localhost:5000 (via vite.config.ts)
// React Query hooks (useQuery / useMutation) live in src/hooks/
// ============================================================
import axios from 'axios';
import {
  ScheduleByDay,
  TimetableSlot,
  SlotFormData,
  Student,
  HealthRecord,
  Reminder,
  ReminderType,
} from '../types';

// Single Axios instance — base URL handled by Vite proxy
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── TIMETABLE ─────────────────────────────────────────────────
// SRS: Teacher Dashboard — lesson planning (Section 1.6.1)
export const timetableAPI = {
  getAll:     ()                           => api.get<ScheduleByDay>('/timetable'),
  addSlot:    (slot: SlotFormData)         => api.post<TimetableSlot>('/timetable', slot),
  updateSlot: (id: number, slot: SlotFormData) => api.put<TimetableSlot>(`/timetable/${id}`, slot),
  deleteSlot: (id: number)                 => api.delete<{ message: string }>(`/timetable/${id}`),
};

// ── STUDENTS ──────────────────────────────────────────────────
// SRS: Teacher Dashboard — student progress monitoring
export const studentsAPI = {
  getAll:       ()                              => api.get<Student[]>('/students'),
  updateStatus: (id: number, status: string)   => api.patch<Student>(`/students/${id}/status`, { status }),
};

// ── HEALTH DATA ───────────────────────────────────────────────
// SRS: Digital Emergency Data (Section 1.6.1)
export const healthAPI = {
  getAll: () => api.get<HealthRecord[]>('/health'),
};

// ── REMINDERS / ANNOUNCEMENTS ─────────────────────────────────
// SRS: Parent Reminder System (Section 1.6.1)
export const remindersAPI = {
  getAll: ()                                       => api.get<Reminder[]>('/reminders'),
  send:   (message: string, type: ReminderType)   => api.post<Reminder>('/reminders', { message, type }),
};
