// ============================================================
// client/src/components/timetable/DayColumn.tsx
// Single day column in the timetable grid
// Renders all slots for one day + Add button
// Uses: shadcn Badge, Button, Tailwind, cn, lucide-react
// ============================================================
import { Badge }         from '@/components/ui/badge';
import { Button }        from '@/components/ui/button';
import { Plus, Trash2 }  from 'lucide-react';
import { cn }            from '@/lib/utils';
import { useDeleteSlot } from '../../hooks/useTimetable';
import { TimetableSlot, DayName, SlotType } from '../../types';

// Tailwind classes per slot type
const TYPE_CLASSES: Record<SlotType, string> = {
  lesson:   'bg-purple-100 text-purple-700',
  activity: 'bg-cyan-100   text-cyan-700',
  break:    'bg-green-100  text-green-700',
  play:     'bg-orange-100 text-orange-600',
};

// Format PostgreSQL TIME "08:00:00" → "8:00"
const fmt = (t: string): string => {
  const [h, m] = t.split(':');
  const hh = parseInt(h, 10) % 12 || 12;
  return m === '00' ? `${hh}:00` : `${hh}:${m}`;
};

interface DayColumnProps {
  day:      DayName;
  slots:    TimetableSlot[];
  isToday:  boolean;
  onEdit:   (slot: TimetableSlot) => void;
  onAdd:    (day: DayName) => void;
}

const DayColumn = ({ day, slots, isToday, onEdit, onAdd }: DayColumnProps) => {
  // React Query delete mutation — auto-invalidates cache
  const { mutate: deleteSlot } = useDeleteSlot();

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation(); // prevent triggering edit modal
    if (!window.confirm('Delete this slot?')) return;
    deleteSlot(id);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Day header — orange highlight for today */}
      <div className={cn(
        'px-3 py-2.5 text-center text-[13px] font-extrabold text-white',
        isToday
          ? 'bg-gradient-to-r from-orange-400 to-amber-500'
          : 'bg-gradient-to-r from-cyan-600 to-teal-700'
      )}>
        {day}{isToday ? ' ★' : ''}
      </div>

      {/* Slot list */}
      <div className="flex flex-col gap-1.5 p-2">
        {slots.map(slot => (
          <div
            key={slot.id}
            className={cn(
              'group relative cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] transition-all hover:opacity-80 hover:scale-[1.01]',
              TYPE_CLASSES[slot.type]
            )}
            onClick={() => onEdit(slot)}
            title="Click to edit"
          >
            <p className="font-bold">{fmt(slot.time_from)}–{fmt(slot.time_to)}</p>
            <p className="font-semibold">{slot.subject}</p>

            {/* Delete button — visible on hover */}
            <button
              className="absolute right-1.5 top-1.5 hidden h-4 w-4 items-center justify-center rounded-full bg-black/15 transition-colors hover:bg-black/30 group-hover:flex"
              onClick={e => handleDelete(e, slot.id)}
              title="Delete slot"
            >
              <Trash2 size={9} />
            </button>
          </div>
        ))}

        {/* Add slot button */}
        <Button
          variant="ghost"
          size="sm"
          className="mt-0.5 w-full justify-center gap-1 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-400 hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600"
          onClick={() => onAdd(day)}
        >
          <Plus size={12} /> Add slot
        </Button>
      </div>

    </div>
  );
};

export default DayColumn;
