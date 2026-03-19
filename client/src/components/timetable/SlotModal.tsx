// ============================================================
// client/src/components/timetable/SlotModal.tsx
// Modal for adding or editing a timetable slot
// Uses: shadcn Dialog, Select, Input, Button, Label
//       React Query useAddSlot / useUpdateSlot mutations
// ============================================================
import { useState, useEffect }              from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button }                           from '@/components/ui/button';
import { Input }                            from '@/components/ui/input';
import { Label }                            from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddSlot, useUpdateSlot }        from '../../hooks/useTimetable';
import { SlotFormData, DayName, SlotType, ModalMode, TimetableSlot } from '../../types';

const DAYS: DayName[]   = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TYPES: SlotType[] = ['activity', 'lesson', 'break', 'play'];

interface SlotModalProps {
  mode:    ModalMode;
  day:     DayName;
  slot?:   TimetableSlot;      // provided only in edit mode
  onClose: () => void;
}

const SlotModal = ({ mode, day, slot, onClose }: SlotModalProps) => {
  // Form state — pre-filled when editing an existing slot
  const [subject,   setSubject]   = useState(slot?.subject   ?? '');
  const [timeFrom,  setTimeFrom]  = useState(slot?.time_from?.slice(0, 5) ?? '08:00');
  const [timeTo,    setTimeTo]    = useState(slot?.time_to?.slice(0, 5)   ?? '09:00');
  const [slotType,  setSlotType]  = useState<SlotType>(slot?.type ?? 'activity');
  const [slotDay,   setSlotDay]   = useState<DayName>(day);
  const [error,     setError]     = useState('');

  // Sync state when slot prop changes (switching between edit targets)
  useEffect(() => {
    setSubject(slot?.subject ?? '');
    setTimeFrom(slot?.time_from?.slice(0, 5) ?? '08:00');
    setTimeTo(slot?.time_to?.slice(0, 5)     ?? '09:00');
    setSlotType(slot?.type ?? 'activity');
    setSlotDay(day);
    setError('');
  }, [slot, day]);

  // React Query mutations — cache auto-invalidated on success
  const { mutate: addSlot,    isPending: adding   } = useAddSlot();
  const { mutate: updateSlot, isPending: updating } = useUpdateSlot();

  const isPending = adding || updating;

  const handleSave = () => {
    // Validation
    if (!subject.trim()) { setError('Subject name is required.'); return; }
    if (!timeFrom || !timeTo) { setError('Please enter a valid time range.'); return; }
    if (timeFrom >= timeTo)   { setError('Start time must be before end time.'); return; }

    const data: SlotFormData = {
      day:       slotDay,
      time_from: timeFrom,
      time_to:   timeTo,
      subject:   subject.trim(),
      type:      slotType,
    };

    if (mode === 'edit' && slot) {
      updateSlot({ id: slot.id, slot: data }, { onSuccess: onClose });
    } else {
      addSlot(data, { onSuccess: onClose });
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">

        <DialogHeader>
          <DialogTitle className="text-base font-black text-slate-800">
            {mode === 'edit' ? 'Edit Schedule Slot' : 'Add Schedule Slot'}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-2">

          {/* Subject / Activity Name */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-bold text-slate-700">
              Subject / Activity Name
            </Label>
            <Input
              placeholder="e.g. Morning Circle"
              value={subject}
              onChange={e => { setSubject(e.target.value); setError(''); }}
            />
          </div>

          {/* Day selector */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-bold text-slate-700">Day</Label>
            <Select value={slotDay} onValueChange={v => setSlotDay(v as DayName)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DAYS.map(d => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Time range — side by side */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-bold text-slate-700">Time</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="mb-1 text-[11px] text-slate-400">From</p>
                <Input
                  type="time"
                  value={timeFrom}
                  onChange={e => { setTimeFrom(e.target.value); setError(''); }}
                />
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-400">To</p>
                <Input
                  type="time"
                  value={timeTo}
                  onChange={e => { setTimeTo(e.target.value); setError(''); }}
                />
              </div>
            </div>
          </div>

          {/* Type dropdown */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-bold text-slate-700">Type</Label>
            <Select value={slotType} onValueChange={v => setSlotType(v as SlotType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TYPES.map(t => (
                  <SelectItem key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Validation error */}
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-500">
              {error}
            </p>
          )}

        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isPending}
            className="bg-cyan-600 hover:bg-cyan-700 text-white"
          >
            {isPending ? 'Saving…' : 'Save'}
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
};

export default SlotModal;
