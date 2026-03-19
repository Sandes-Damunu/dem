// ============================================================
// client/src/hooks/useStudents.ts
// React Query hooks for student data + attendance toggle
// ============================================================
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsAPI } from '../data/api';

export const STUDENTS_KEY = ['students'] as const;

// Fetch all students with their attendance status
export const useStudents = () =>
  useQuery({
    queryKey: STUDENTS_KEY,
    queryFn:  async () => {
      const res = await studentsAPI.getAll();
      return res.data;
    },
  });

// Toggle a student's attendance — invalidates students cache
export const useUpdateStudentStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      studentsAPI.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: STUDENTS_KEY }),
  });
};
