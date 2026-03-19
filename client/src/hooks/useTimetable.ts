// ============================================================
// client/src/hooks/useTimetable.ts
// React Query hooks for timetable CRUD
// useQuery  → fetches and caches schedule data
// useMutation → add / update / delete with auto cache invalidation
// ============================================================
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { timetableAPI } from '../data/api';
import { SlotFormData } from '../types';

// Cache key — used to invalidate after mutations
export const TIMETABLE_KEY = ['timetable'] as const;

// Fetch full week schedule grouped by day
export const useTimetable = () =>
  useQuery({
    queryKey: TIMETABLE_KEY,
    queryFn:  async () => {
      const res = await timetableAPI.getAll();
      return res.data;
    },
  });

// Add a new slot — invalidates timetable cache on success
export const useAddSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (slot: SlotFormData) => timetableAPI.addSlot(slot),
    onSuccess:  () => qc.invalidateQueries({ queryKey: TIMETABLE_KEY }),
  });
};

// Update an existing slot by ID
export const useUpdateSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, slot }: { id: number; slot: SlotFormData }) =>
      timetableAPI.updateSlot(id, slot),
    onSuccess: () => qc.invalidateQueries({ queryKey: TIMETABLE_KEY }),
  });
};

// Delete a slot by ID
export const useDeleteSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => timetableAPI.deleteSlot(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: TIMETABLE_KEY }),
  });
};
