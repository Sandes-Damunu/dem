// ============================================================
// client/src/components/dashboard/OverviewPanel.tsx
// Right sidebar overview — matches GitHub screenshot exactly:
//   • Today's Schedule (empty state + Edit button)
//   • Total Students (green-tinted box)
//   • Activities Done (yellow-tinted box)
// Uses: shadcn Card, Button, Tailwind
// ============================================================
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button }                                   from '@/components/ui/button';
import { CalendarDays, Pencil }                     from 'lucide-react';

interface OverviewPanelProps {
  studentTotal:   number;
  studentPresent: number;
  activitiesDone: number;
  onEditSchedule: () => void;
}

const OverviewPanel = ({
  studentTotal,
  studentPresent,
  activitiesDone,
  onEditSchedule,
}: OverviewPanelProps) => (
  <div className="flex flex-col gap-3">

    {/* Today's Schedule card — matches GitHub "Overview" panel */}
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3 pt-4 px-4">
        <CardTitle className="flex items-center gap-2 text-sm font-extrabold text-slate-800">
          <CalendarDays size={15} className="text-cyan-600" />
          Today's Schedule
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 gap-1 rounded-full bg-cyan-50 px-3 text-[11px] font-bold text-cyan-600 hover:bg-cyan-100"
          onClick={onEditSchedule}
        >
          <Pencil size={11} />
          Edit Schedule
        </Button>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {/* Empty state — populated when schedule has activities */}
        <p className="py-3 text-center text-sm text-slate-400">
          No activities for today.
        </p>
      </CardContent>
    </Card>

    {/* Total Students — green tinted (matches GitHub green box) */}
    <div className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-green-100 p-4">
      <p className="mb-1 text-xs font-semibold text-slate-500">Total Students</p>
      <p className="text-[30px] font-black leading-tight text-slate-800">{studentTotal}</p>
      <p className="mt-0.5 text-[11px] font-semibold text-green-700">
        {studentPresent} present · {studentTotal - studentPresent} absent today
      </p>
    </div>

    {/* Activities Done — yellow tinted (matches GitHub yellow box) */}
    <div className="rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100 p-4">
      <p className="mb-1 text-xs font-semibold text-slate-500">Activities Done</p>
      <p className="text-[30px] font-black leading-tight text-slate-800">{activitiesDone}</p>
      <p className="mt-0.5 text-[11px] font-semibold text-amber-700">
        5 remaining for today
      </p>
    </div>

  </div>
);

export default OverviewPanel;
