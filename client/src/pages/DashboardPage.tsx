// ============================================================
// client/src/pages/DashboardPage.tsx
// Main dashboard landing page
// Data fetched via React Query hooks (useQuery)
// Layout: Left (Quick Actions + Today's Schedule)
//         Right (Overview Panel + Parent Comms + Announcements)
// ============================================================
import { useNavigate }     from 'react-router-dom';
import { Skeleton }        from '@/components/ui/skeleton';
import HeroBanner          from '../components/dashboard/HeroBanner';
import StatsBar            from '../components/dashboard/StatsBar';
import QuickActionCard     from '../components/dashboard/QuickActionCard';
import TodaySchedule       from '../components/dashboard/TodaySchedule';
import OverviewPanel       from '../components/dashboard/OverviewPanel';
import ParentComms         from '../components/comms/ParentComms';
import AnnouncementList    from '../components/comms/AnnouncementList';
import { useTimetable }    from '../hooks/useTimetable';
import { useStudents }     from '../hooks/useStudents';
import { useReminders }    from '../hooks/useReminders';
import { QuickAction }     from '../types';

// Get current day name — used to show today's schedule
const getTodayName = (): string => {
  const map: Record<number, string> = {
    1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday',
  };
  return map[new Date().getDay()] ?? 'Thursday';
};

const DashboardPage = () => {
  const navigate = useNavigate();

  // ── React Query hooks — each fetches and caches independently ──
  const { data: schedule,  isLoading: loadingTT  } = useTimetable();
  const { data: students,  isLoading: loadingSTU } = useStudents();
  const { data: reminders, isLoading: loadingREM } = useReminders();

  const todaySlots    = schedule?.[getTodayName() as keyof typeof schedule] ?? [];
  const totalStudents = students?.length ?? 0;
  const presentToday  = students?.filter(s => s.status === 'Present').length ?? 0;

  const isLoading = loadingTT || loadingSTU || loadingREM;

  // ── Quick action card config ─────────────────────────────
  // Each card maps to a specific SRS in-scope feature (Section 1.6.1)
  const quickActions: QuickAction[] = [
    {
      id:       'revision',
      title:    'Revision Games',
      desc:     'Do some activities with kids',
      iconType: 'purple',
      badge:    5,
      // SRS: Interactive Revision — engages students in fun revision games
      onClick:  () => alert('Revision Games — connect to game module'),
    },
    {
      id:       'lesson',
      title:    'Start Lesson',
      desc:     'Create and manage lessons',
      iconType: 'teal',
      // SRS: Real-Time Visual Search & Display
      onClick:  () => navigate('/timetable'),
    },
    {
      id:       'speech',
      title:    'Speech Reports',
      desc:     'View speech analysis reports',
      iconType: 'orange',
      // SRS: Reinforced Learning and Correction
      onClick:  () => alert('Speech Reports — connect to ASR/NLP module'),
    },
    {
      id:       'calendar',
      title:    'Calendar',
      desc:     'Manage your schedule',
      iconType: 'blue',
      onClick:  () => navigate('/timetable'),
    },
    {
      id:       'health',
      title:    'Health Data',
      desc:     'View students health data',
      iconType: 'red',
      // SRS: Digital Emergency Data
      onClick:  () => navigate('/health'),
    },
    {
      id:       'reminders',
      title:    'Parent Reminders',
      desc:     'Send notifications to parents',
      iconType: 'teal',
      badge:    3,
      // SRS: Parent Reminder System
      onClick:  () => document.getElementById('parent-comms')?.scrollIntoView({ behavior: 'smooth' }),
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HERO BANNER */}
      <HeroBanner />

      {/* STATS BAR — 4 metric cards */}
      <StatsBar
        totalStudents  = {totalStudents}
        presentToday   = {presentToday}
        activitiesDone = {13}
        pendingMsgs    = {3}
        newGames       = {5}
      />

      {/* BODY GRID: Left 1fr | Right 320px */}
      <div className="grid grid-cols-[1fr_320px] gap-5">

        {/* ── LEFT COLUMN ──────────────────────────────────── */}
        <div className="space-y-5">

          {/* Quick Actions — 2 column grid matching GitHub layout */}
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="text-[15px] font-extrabold text-slate-800">Quick Actions</h2>
              <button className="text-xs font-bold text-cyan-600 hover:text-teal-700">
                View all ›
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map(action => (
                <QuickActionCard key={action.id} {...action} />
              ))}
            </div>
          </div>

          {/* Today's Schedule — read-only preview strip */}
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="text-[15px] font-extrabold text-slate-800">Today's Schedule</h2>
              <button
                className="text-xs font-bold text-cyan-600 hover:text-teal-700"
                onClick={() => navigate('/timetable')}
              >
                Full timetable ›
              </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <TodaySchedule slots={todaySlots} />
            </div>
          </div>

        </div>

        {/* ── RIGHT COLUMN ──────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Overview panel — Today's Schedule + green/yellow stat boxes */}
          <OverviewPanel
            studentTotal   = {totalStudents}
            studentPresent = {presentToday}
            activitiesDone = {13}
            onEditSchedule = {() => navigate('/timetable')}
          />

          {/* Parent Communication forms */}
          <div id="parent-comms">
            <h2 className="mb-2.5 text-[15px] font-extrabold text-slate-800">
              Parent Communication
            </h2>
            <ParentComms />
          </div>

          {/* Recent announcements */}
          <div>
            <h2 className="mb-2.5 text-[15px] font-extrabold text-slate-800">
              Recent Announcements
            </h2>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <AnnouncementList items={reminders?.slice(0, 3) ?? []} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
