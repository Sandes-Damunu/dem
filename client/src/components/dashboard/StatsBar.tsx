// ============================================================
// client/src/components/dashboard/StatsBar.tsx
// 4 metric cards across the top of the dashboard
// Uses: shadcn Card, lucide-react icons, Tailwind
// ============================================================
import { Card, CardContent } from '@/components/ui/card';
import { Users, CheckSquare, Bell, Star } from 'lucide-react';

interface StatsBarProps {
  totalStudents:  number;
  presentToday:   number;
  activitiesDone: number;
  pendingMsgs:    number;
  newGames:       number;
}

const StatsBar = ({
  totalStudents,
  presentToday,
  activitiesDone,
  pendingMsgs,
  newGames,
}: StatsBarProps) => {
  const stats = [
    {
      label:   'Total Students',
      value:   totalStudents,
      note:    `${presentToday} present today`,
      icon:    <Users size={22} className="text-teal-600" />,
      iconBg:  'bg-teal-100',
      delay:   'animation-delay-[40ms]',
    },
    {
      label:   'Activities Done',
      value:   activitiesDone,
      note:    '5 remaining today',
      icon:    <CheckSquare size={22} className="text-green-600" />,
      iconBg:  'bg-green-100',
      delay:   'animation-delay-[80ms]',
    },
    {
      label:   'Pending Reminders',
      value:   pendingMsgs,
      note:    'Parent messages',
      icon:    <Bell size={22} className="text-orange-500" />,
      iconBg:  'bg-orange-100',
      delay:   'animation-delay-[120ms]',
    },
    {
      label:   'Revision Games',
      value:   newGames,
      note:    'Ready to play',
      icon:    <Star size={22} className="text-yellow-500" />,
      iconBg:  'bg-yellow-100',
      delay:   'animation-delay-[160ms]',
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-4 gap-3">
      {stats.map(stat => (
        <Card
          key={stat.label}
          className={`animate-fade-up transition-shadow hover:shadow-md ${stat.delay}`}
        >
          <CardContent className="flex items-center gap-3 p-4">
            {/* Icon wrapper */}
            <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {stat.label}
              </p>
              <p className="text-2xl font-black leading-tight text-slate-800">
                {stat.value}
              </p>
              <p className="text-[11px] text-slate-400">{stat.note}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsBar;
