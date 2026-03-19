// ============================================================
// client/src/components/comms/AnnouncementList.tsx
// Recent announcements/reminders list
// Uses: Tailwind, cn utility
// ============================================================
import { cn }       from '@/lib/utils';
import { Reminder } from '../../types';

interface AnnouncementListProps {
  items: Reminder[];
}

// Dot colour per reminder type
const DOT_COLOUR: Record<string, string> = {
  announcement: 'bg-cyan-500',
  reminder:     'bg-orange-500',
};

// Format ISO date → "Today · 9:15 AM" style
const fmtDate = (iso: string): string => {
  const d    = new Date(iso);
  const now  = new Date();
  const diff = now.getDate() - d.getDate();
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (diff === 0) return `Today · ${time}`;
  if (diff === 1) return `Yesterday · ${time}`;
  return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${time}`;
};

// Static fallback shown when API has no data yet
const FALLBACK: Omit<Reminder, 'id'>[] = [
  { message: 'Field trip permission slips due',     type: 'announcement', sent_by: 'Teacher', created_at: new Date().toISOString() },
  { message: 'Friday Show & Tell reminder',          type: 'reminder',     sent_by: 'Teacher', created_at: new Date(Date.now() - 86400000).toISOString() },
  { message: 'PE footwear reminder sent to parents', type: 'reminder',     sent_by: 'Teacher', created_at: new Date(Date.now() - 86400000 * 3).toISOString() },
];

const AnnouncementList = ({ items }: AnnouncementListProps) => {
  const list = items.length ? items : FALLBACK as Reminder[];

  return (
    <div className="flex flex-col gap-1.5">
      {list.slice(0, 3).map((item, i) => (
        <div
          key={i}
          className="flex gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 transition-colors hover:bg-cyan-50"
        >
          {/* Colour dot */}
          <div className={cn(
            'mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full',
            DOT_COLOUR[item.type] ?? 'bg-green-500'
          )} />
          <div>
            <p className="text-sm font-bold text-slate-800">{item.message}</p>
            <p className="text-[11px] text-slate-400">{fmtDate(item.created_at)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnnouncementList;
