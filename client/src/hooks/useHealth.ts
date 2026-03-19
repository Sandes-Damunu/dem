// ============================================================
// client/src/hooks/useHealth.ts
// React Query hook for Digital Emergency Data
// SRS Feature: Section 1.6.1 — Digital Emergency Data
// ============================================================
import { useQuery } from '@tanstack/react-query';
import { healthAPI } from '../data/api';

export const HEALTH_KEY = ['health'] as const;

export const useHealth = () =>
  useQuery({
    queryKey: HEALTH_KEY,
    queryFn:  async () => {
      const res = await healthAPI.getAll();
      return res.data;
    },
  });
