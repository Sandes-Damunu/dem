// ============================================================
// client/src/components/students/StudentCard.tsx
// Individual student card — shows avatar, name, age, attendance
// Clicking the status badge toggles Present ↔ Absent
// Uses: shadcn Card, Badge, Tailwind, cn
// ============================================================
import { Card, CardContent } from '@/components/ui/card';
import { cn }                from '@/lib/utils';
import { useUpdateStudentStatus } from '../../hooks/useStudents';
import { Student }           from '../../types';

// Avatar colour pairs [bgClass, textClass]
const AVATAR_COLOURS = [
  ['bg-blue-100',   'text-blue-700'  ],
  ['bg-pink-100',   'text-pink-700'  ],
  ['bg-green-100',  'text-green-700' ],
  ['bg-yellow-100', 'text-yellow-700'],
  ['bg-purple-100', 'text-purple-700'],
  ['bg-orange-100', 'text-orange-700'],
  ['bg-sky-100',    'text-sky-700'   ],
  ['bg-rose-100',   'text-rose-700'  ],
  ['bg-emerald-100','text-emerald-700'],
  ['bg-amber-100',  'text-amber-700' ],
];

interface StudentCardProps {
  student:     Student;
  colourIndex: number;
}

const StudentCard = ({ student, colourIndex }: StudentCardProps) => {
  const [bg, text] = AVATAR_COLOURS[colourIndex % AVATAR_COLOURS.length];
  const initials   = student.name.split(' ').map(w => w[0]).join('');
  const isPresent  = student.status === 'Present';

  // React Query mutation — PATCH /api/students/:id/status
  const { mutate: updateStatus, isPending } = useUpdateStudentStatus();

  const toggleAttendance = () => {
    updateStatus({
      id:     student.id,
      status: isPresent ? 'Absent' : 'Present',
    });
  };

  return (
    <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-center gap-3 p-4">

        {/* Colour-coded avatar */}
        <div className={cn(
          'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-extrabold',
          bg, text
        )}>
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">{student.name}</p>
          <p className="text-[11px] text-slate-400">
            Age {student.age} · {student.class_name}
          </p>

          {/* Clickable attendance badge — toggles Present / Absent */}
          <button
            onClick={toggleAttendance}
            disabled={isPending}
            className={cn(
              'mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors disabled:opacity-50',
              isPresent
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-red-100   text-red-500   hover:bg-red-200'
            )}
            title="Click to toggle attendance"
          >
            {isPresent ? '✓ Present' : '✗ Absent'}
          </button>
        </div>

      </CardContent>
    </Card>
  );
};

export default StudentCard;
