// ============================================================
// client/src/pages/HealthPage.tsx
// Digital Emergency Data page
// SRS Feature (Section 1.6.1):
//   "Digital Emergency Data — allows teachers to instantly display
//    a child's emergency health information in case of an emergency"
// Uses: React Query useHealth, shadcn Button/Card, Tailwind
// ============================================================
import { useNavigate }        from 'react-router-dom';
import { ArrowLeft, AlertTriangle, ShieldAlert } from 'lucide-react';
import { Button }             from '@/components/ui/button';
import { Skeleton }           from '@/components/ui/skeleton';
import HealthCard             from '../components/health/HealthCard';
import { useHealth }          from '../hooks/useHealth';

const HealthPage = () => {
  const navigate = useNavigate();

  // React Query — fetches health records + joins student names
  const { data: records, isLoading } = useHealth();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-72 rounded-xl" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* ── PAGE HEADER ──────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={13} /> Back
        </Button>
        <h1 className="text-xl font-black text-slate-800">Health & Emergency Data</h1>

        {/* Emergency access badge */}
        <div className="ml-auto flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-500">
          <ShieldAlert size={13} />
          Emergency Access
        </div>
      </div>

      {/* ── CONFIDENTIALITY NOTICE ───────────────────────────── */}
      <div className="flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3.5 text-sm text-orange-800">
        <AlertTriangle size={16} className="flex-shrink-0 text-orange-500" />
        <span>
          This page contains <strong>confidential medical information</strong>. Only
          authorised teaching staff should access this data. Handle with care.
        </span>
      </div>

      {/* ── HEALTH RECORDS GRID ──────────────────────────────── */}
      {!records || records.length === 0 ? (
        <div className="py-16 text-center text-sm text-slate-400">
          No health records found. Add records via the admin panel.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {records.map(record => (
            <HealthCard key={record.id} record={record} />
          ))}
        </div>
      )}

    </div>
  );
};

export default HealthPage;
