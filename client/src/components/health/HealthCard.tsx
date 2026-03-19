// ============================================================
// client/src/components/health/HealthCard.tsx
// Single student health / emergency data card
// SRS Feature: Digital Emergency Data (Section 1.6.1)
//   "Instantly display a child's emergency health information"
// Uses: shadcn Card, Badge, Tailwind
// ============================================================
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge }                          from '@/components/ui/badge';
import { Phone, AlertCircle }             from 'lucide-react';
import { HealthRecord }                   from '../../types';

interface HealthCardProps {
  record: HealthRecord;
}

const HealthCard = ({ record }: HealthCardProps) => {
  const hasAllergy = record.allergy && record.allergy !== 'None' && record.allergy !== '';

  return (
    <Card className="transition-all duration-200 hover:shadow-md">

      {/* Card header: student name + allergy badge */}
      <CardHeader className="flex flex-row items-center justify-between pb-3 pt-4 px-5">
        <div className="flex items-center gap-2">
          <span className="text-lg">🧒</span>
          <h3 className="text-[15px] font-extrabold text-slate-800">{record.student_name}</h3>
        </div>
        <Badge
          className={
            hasAllergy
              ? 'bg-red-100 text-red-500 border-red-200 hover:bg-red-100'
              : 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100'
          }
        >
          {hasAllergy ? '⚠ Allergy' : '✓ No Allergy'}
        </Badge>
      </CardHeader>

      {/* Health details */}
      <CardContent className="flex flex-col gap-2 px-5 pb-5">
        <div className="flex gap-2 text-sm text-slate-500">
          <span className="font-bold text-slate-700 w-24 flex-shrink-0">Condition:</span>
          {record.condition || 'None'}
        </div>
        <div className="flex gap-2 text-sm text-slate-500">
          <span className="font-bold text-slate-700 w-24 flex-shrink-0">Allergy:</span>
          <span className={hasAllergy ? 'font-semibold text-red-500' : ''}>
            {record.allergy || 'None'}
          </span>
        </div>
        <div className="flex gap-2 text-sm text-slate-500">
          <span className="font-bold text-slate-700 w-24 flex-shrink-0">Medication:</span>
          {record.medication || 'None'}
        </div>

        {/* Emergency contact — red-tinted box */}
        <div className="mt-1 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2">
          <Phone size={13} className="flex-shrink-0 text-red-400" />
          <div className="text-xs text-slate-600">
            <span className="font-bold text-slate-700">Emergency: </span>
            {record.emergency_contact} · {record.contact_phone}
          </div>
        </div>
      </CardContent>

    </Card>
  );
};

export default HealthCard;
