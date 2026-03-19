// ============================================================
// client/src/components/dashboard/TodaySchedule.tsx
// Read-only strip showing today's timetable slots
// Receives slots from DashboardPage via React Query data
// Uses: shadcn Badge, Tailwind, cn
// ============================================================
import { Badge }          from '@/components/ui/badge';
import { cn }             from '@/lib/utils';
import { TimetableSlot, SlotType } from '../../types';

interface TodayScheduleProps {
  slots: TimetableSlot[];
}

// Dot colour + badge style per slot type
const TYPE_CONFIG: Record<SlotType, { dot: string; badge: string }> = {
  lesson:   { dot: 'bg-purple-600', badge: 'bg-purple-100 text-purple-700 hover:bg-purple-100' },
  activity: { dot: 'bg-cyan-500',   badge: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-100'       },
  break:    { dot: 'bg-green-500',  badge: 'bg-green-100 text-green-700 hover:bg-green-100'    },
  play:     { dot: 'bg-orange-500', badge: 'bg-orange-100 text-orange-600 hover:bg-orange-100' },
};

// Format PostgreSQL TIME "08:00:00" → "8:00"
const fmt = (t: string): string => {
  const [h, m] = t.split(':');
  const hh = parseInt(h, 10) % 12 || 12;
  return m === '00' ? `${hh}:00` : `${hh}:${m}`;
};

const TodaySchedule = ({ slots }: TodayScheduleProps) => {
  if (!slots.length) {
    return (
      <p className="py-4 text-center text-sm text-slate-400">
        No activities scheduled for today.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {slots.map(slot => {
        const cfg = TYPE_CONFIG[slot.type] ?? TYPE_CONFIG.activity;
        return (
          <div
            key={slot.id}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 transition-colors hover:border-cyan-200 hover:bg-cyan-50"
          >
            {/* Time */}
            <span className="w-24 flex-shrink-0 text-[11px] font-bold text-slate-400">
              {fmt(slot.time_from)} – {fmt(slot.time_to)}
            </span>

            {/* Colour dot */}
            <span className={cn('h-2 w-2 flex-shrink-0 rounded-full', cfg.dot)} />

            {/* Subject name */}
            <span className="flex-1 text-sm font-bold text-slate-800">{slot.subject}</span>

            {/* Type pill */}
            <Badge className={cn('text-[10px] font-bold', cfg.badge)}>
              {slot.type.charAt(0).toUpperCase() + slot.type.slice(1)}
            </Badge>
          </div>
        );
      })}
    </div>
  );
};

export default TodaySchedule;
