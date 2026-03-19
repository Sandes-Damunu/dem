// ============================================================
// client/src/components/dashboard/QuickActionCard.tsx
// Individual quick action card — 2-col grid on dashboard
// iconType controls the gradient colour of the icon pill
// SRS: each card maps to an in-scope feature (Section 1.6.1)
// Uses: shadcn Card, Tailwind, cn utility
// ============================================================
import { Card, CardContent } from '@/components/ui/card';
import { Badge }             from '@/components/ui/badge';
import { cn }                from '@/lib/utils';
import { QuickAction, IconColour } from '../../types';

// Gradient map per icon colour variant
const ICON_GRADIENTS: Record<IconColour, string> = {
  teal:   'from-cyan-400 to-teal-600',
  green:  'from-green-400 to-green-600',
  orange: 'from-orange-400 to-orange-600',
  purple: 'from-purple-400 to-purple-600',
  blue:   'from-blue-400 to-blue-600',
  yellow: 'from-yellow-300 to-amber-500',
  red:    'from-rose-400 to-red-600',
};

// Bottom accent bar colour per icon variant
const ACCENT_COLOURS: Record<IconColour, string> = {
  teal:   'group-hover:bg-cyan-500',
  green:  'group-hover:bg-green-500',
  orange: 'group-hover:bg-orange-500',
  purple: 'group-hover:bg-purple-600',
  blue:   'group-hover:bg-blue-500',
  yellow: 'group-hover:bg-yellow-400',
  red:    'group-hover:bg-red-500',
};

const QuickActionCard = ({ title, desc, iconType, badge, onClick }: QuickAction) => (
  <Card
    className="group relative cursor-pointer overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    onClick={onClick}
  >
    <CardContent className="flex items-center gap-4 p-5">

      {/* Gradient icon pill */}
      <div className={cn(
        'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white text-xl',
        ICON_GRADIENTS[iconType]
      )}>
        ✦
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black text-slate-800">{title}</p>
        <p className="text-xs font-medium text-slate-500">{desc}</p>
      </div>

      {/* Notification badge */}
      {badge && (
        <Badge variant="destructive" className="ml-auto flex-shrink-0 text-[10px]">
          {badge}
        </Badge>
      )}

    </CardContent>

    {/* Coloured bottom accent bar — appears on hover */}
    <div className={cn(
      'absolute bottom-0 left-0 right-0 h-0.5 opacity-0 transition-all duration-200 group-hover:opacity-100 bg-gradient-to-r',
      ICON_GRADIENTS[iconType]
    )} />

  </Card>
);

export default QuickActionCard;
