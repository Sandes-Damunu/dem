// ============================================================
// client/src/pages/TimetablePage.tsx
// Fully editable weekly timetable
// SRS Feature: Teacher Dashboard — lesson planning (Section 1.6.1)
//   - View 5-day schedule in columns
//   - Click any slot → SlotModal (edit mode)
//   - Click + Add → SlotModal (add mode)
//   - Delete slot via × button
//   - All changes persist to PostgreSQL via Node.js API
// Uses: React Query useTimetable, shadcn Button/Badge, Tailwind
// ============================================================
import { useState }          from 'react';
import { useNavigate }       from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { Button }            from '@/components/ui/button';
import { Badge }             from '@/components/ui/badge';
import { Skeleton }          from '@/components/ui/skeleton';
import DayColumn             from '../components/timetable/DayColumn';
import SlotModal             from '../components/timetable/SlotModal';
import { useTimetable }      from '../hooks/useTimetable';
import { TimetableSlot, DayName, SlotType, ModalMode } from '../types';

const DAYS: DayName[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Determine today's day name for orange highlight
const getTodayName = (): DayName => {
  const map: Record<number, DayName> = {
    1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday',
  };
  return map[new Date().getDay()] ?? 'Thursday';
};

// Tailwind classes for legend dots
const LEGEND_DOTS: Record<SlotType, string> = {
  lesson:   'bg-purple-600',
  activity: 'bg-cyan-500',
  break:    'bg-green-500',
  play:     'bg-orange-500',
};

const TimetablePage = () => {
  const navigate  = useNavigate();
  const todayName = getTodayName();

  // ── React Query — fetches and caches the full week schedule ──
  const { data: schedule, isLoading } = useTimetable();

  // ── Modal state ───────────────────────────────────────────
  const [modalOpen,   setModalOpen]   = useState(false);
  const [modalMode,   setModalMode]   = useState<ModalMode>('add');
  const [modalDay,    setModalDay]    = useState<DayName>('Monday');
  const [editingSlot, setEditingSlot] = useState<TimetableSlot | undefined>(undefined);

  const openAdd = (day: DayName) => {
    setModalDay(day);
    setModalMode('add');
    setEditingSlot(undefined);
    setModalOpen(true);
  };

  const openEdit = (slot: TimetableSlot) => {
    setModalDay(slot.day);
    setModalMode('edit');
    setEditingSlot(slot);
    setModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-96 rounded-xl" />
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
        <h1 className="text-xl font-black text-slate-800">Weekly Timetable</h1>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={12} /> Export
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Printer size={12} /> Print
          </Button>
        </div>
      </div>

      {/* ── CLASS INFO BANNER ─────────────────────────────────── */}
      <div className="flex items-center justify-between rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 to-blue-50 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 text-lg">
            📚
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-800">
              Kindergarten A – Weekly Schedule
            </p>
            <p className="text-xs text-slate-500">
              Academic Year 2026 · Week 12 · Click any slot to edit · Click + to add
            </p>
          </div>
        </div>
        <Badge className="bg-white text-teal-700 border border-cyan-200 hover:bg-white font-bold">
          20 Students
        </Badge>
      </div>

      {/* ── LEGEND ───────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3">
        {(Object.entries(LEGEND_DOTS) as [SlotType, string][]).map(([type, dot]) => (
          <div key={type} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <div className={`h-2.5 w-2.5 rounded-sm ${dot}`} />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </div>
        ))}
      </div>

      {/* ── 5-COLUMN TIMETABLE GRID ───────────────────────────── */}
      <div className="grid grid-cols-5 gap-3">
        {DAYS.map(day => (
          <DayColumn
            key={day}
            day={day}
            slots={schedule?.[day] ?? []}
            isToday={day === todayName}
            onEdit={openEdit}
            onAdd={openAdd}
          />
        ))}
      </div>

      {/* ── WEEKLY NOTES ─────────────────────────────────────── */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3.5">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-yellow-100 text-sm">
            📝
          </div>
          <h3 className="text-sm font-extrabold text-slate-800">Weekly Notes</h3>
        </div>
        <div className="flex flex-col gap-2 px-5 py-4">
          {[
            'Field trip to the local farm on Wednesday – ensure permission slips are collected',
            'Friday is Show & Tell day – remind parents to help children prepare',
            'PE sessions require proper footwear – send reminder on Monday',
          ].map((note, i) => (
            <div key={i} className="flex gap-2 text-sm text-slate-600">
              <span className="font-bold text-cyan-500">•</span>
              {note}
            </div>
          ))}
        </div>
      </div>

      {/* ── EDIT / ADD SLOT MODAL ─────────────────────────────── */}
      {modalOpen && (
        <SlotModal
          mode    = {modalMode}
          day     = {modalDay}
          slot    = {editingSlot}
          onClose = {() => setModalOpen(false)}
        />
      )}

    </div>
  );
};

export default TimetablePage;
