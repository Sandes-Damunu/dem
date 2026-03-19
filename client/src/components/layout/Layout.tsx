// ============================================================
// client/src/components/layout/Layout.tsx
// Sticky top navigation bar — wraps every page
// Uses: shadcn Button, Tailwind, lucide-react icons
// ============================================================
import { useState, useEffect, ReactNode }  from 'react';
import { useNavigate, useLocation }        from 'react-router-dom';
import { Button }                          from '@/components/ui/button';
import { LogOut, Clock }                   from 'lucide-react';
import { cn }                              from '@/lib/utils';

interface NavLink   { label: string; path: string; }
interface LayoutProps { children: ReactNode; }

const NAV_LINKS: NavLink[] = [
  { label: 'Dashboard',   path: '/dashboard' },
  { label: 'Timetable',   path: '/timetable' }, // SRS: Lesson Planning
  { label: 'Students',    path: '/students'  }, // SRS: Progress Monitoring
  { label: 'Health Data', path: '/health'    }, // SRS: Digital Emergency Data
];

const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [time,     setTime]     = useState('');
  const [greeting, setGreeting] = useState('Good afternoon');

  // Live clock — updates every second
  useEffect(() => {
    const tick = () => {
      const now  = new Date();
      const h    = now.getHours();
      const m    = now.getMinutes();
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hh   = h % 12 || 12;
      setTime(`${hh}:${String(m).padStart(2, '0')} ${ampm}`);
      setGreeting(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── STICKY TOP NAV ─────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-3">

          {/* Brand: Mochi avatar + name + greeting */}
          <div className="flex items-center gap-3">
            {/* Replace with actual 3D Mochi avatar <img src="/mochi.png" /> */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan-200 bg-cyan-100 text-xl flex-shrink-0">
              🐣
            </div>
            <div>
              <p className="text-base font-black text-slate-800">Mochi Dashboard</p>
              <p className="text-xs font-semibold text-cyan-600">{greeting} ☀️, Teacher!</p>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-bold transition-colors',
                  location.pathname === link.path
                    ? 'bg-cyan-100 text-teal-700'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: clock + logout */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
              <Clock size={12} />
              {time}
            </div>
            <Button variant="outline" size="sm" className="gap-1.5 text-slate-600">
              <LogOut size={14} />
              Log Out
            </Button>
          </div>

        </div>
      </nav>

      {/* ── PAGE CONTENT ──────────────────────────────────── */}
      <main className="mx-auto max-w-screen-xl px-6 py-6">
        {children}
      </main>

    </div>
  );
};

export default Layout;
