// ============================================================
// client/src/pages/StudentsPage.tsx
// Student list with attendance tracking
// SRS Feature: Teacher Dashboard — student progress monitoring
// Uses: React Query useStudents, shadcn Input/Card, Tailwind
// ============================================================
import { useState }           from 'react';
import { useNavigate }        from 'react-router-dom';
import { ArrowLeft, Search, Users, CheckCircle, XCircle } from 'lucide-react';
import { Button }             from '@/components/ui/button';
import { Input }              from '@/components/ui/input';
import { Skeleton }           from '@/components/ui/skeleton';
import { Card, CardContent }  from '@/components/ui/card';
import StudentCard            from '../components/students/StudentCard';
import { useStudents }        from '../hooks/useStudents';

const StudentsPage = () => {
  const navigate         = useNavigate();
  const [search, setSearch] = useState('');

  // React Query — fetches students and caches them
  const { data: students, isLoading } = useStudents();

  // Filter list by search query
  const filtered = students?.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  const total   = students?.length ?? 0;
  const present = students?.filter(s => s.status === 'Present').length ?? 0;
  const absent  = total - present;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-56 rounded-xl" />
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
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
        <h1 className="text-xl font-black text-slate-800">Student List</h1>
        <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-700">
          {total} students
        </span>
        {/* Search box */}
        <div className="relative ml-auto">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search students…"
            className="w-56 pl-8"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── ATTENDANCE SUMMARY — 3 stat cards ────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 flex-shrink-0">
              <Users size={20} className="text-teal-600" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Total</p>
              <p className="text-2xl font-black text-slate-800">{total}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 flex-shrink-0">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Present</p>
              <p className="text-2xl font-black text-slate-800">{present}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 flex-shrink-0">
              <XCircle size={20} className="text-orange-500" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Absent</p>
              <p className="text-2xl font-black text-slate-800">{absent}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── STUDENT GRID ─────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-400">
          No students match "{search}"
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((student, i) => (
            <StudentCard
              key={student.id}
              student={student}
              colourIndex={i}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default StudentsPage;
