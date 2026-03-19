// ============================================================
// client/src/hooks/useReminders.ts
// React Query hooks for Parent Reminder System
// SRS Feature: Section 1.6.1 — Parent Reminder System
// ============================================================
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { remindersAPI } from '../data/api';
import { ReminderType } from '../types';

export const REMINDERS_KEY = ['reminders'] as const;

// Fetch recent reminders / announcements
export const useReminders = () =>
  useQuery({
    queryKey: REMINDERS_KEY,
    queryFn:  async () => {
      const res = await remindersAPI.getAll();
      return res.data;
    },
  });

// Send a new reminder or announcement
export const useSendReminder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ message, type }: { message: string; type: ReminderType }) =>
      remindersAPI.send(message, type),
    onSuccess: () => qc.invalidateQueries({ queryKey: REMINDERS_KEY }),
  });
};
