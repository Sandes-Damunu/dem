// ============================================================
// client/src/components/comms/ParentComms.tsx
// Parent Communication panel:
//   • Quick Reminder — short text → send
//   • Class Announcement — longer text → publish
// SRS Feature: Parent Reminder System (Section 1.6.1)
// Uses: shadcn Input, Textarea, Button, Card, Separator
//       React Query useSendReminder mutation
// ============================================================
import { useState }          from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input }             from '@/components/ui/input';
import { Textarea }          from '@/components/ui/textarea';
import { Button }            from '@/components/ui/button';
import { Separator }         from '@/components/ui/separator';
import { Send, Megaphone }   from 'lucide-react';
import { useSendReminder }   from '../../hooks/useReminders';

const ParentComms = () => {
  const [reminder,     setReminder]     = useState('');
  const [announcement, setAnnouncement] = useState('');

  // React Query mutation — POST /api/reminders
  const { mutate: sendReminder, isPending } = useSendReminder();

  const handleSendReminder = () => {
    if (!reminder.trim()) return;
    sendReminder(
      { message: reminder.trim(), type: 'reminder' },
      { onSuccess: () => setReminder('') }
    );
  };

  const handlePublishAnnouncement = () => {
    if (!announcement.trim()) return;
    sendReminder(
      { message: announcement.trim(), type: 'announcement' },
      { onSuccess: () => setAnnouncement('') }
    );
  };

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-5">

        {/* ── Quick Reminder ──────────────────────────────── */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-slate-700">
            📢 Quick Reminder
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="Type a reminder for parents…"
              value={reminder}
              onChange={e => setReminder(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendReminder()}
              className="flex-1"
            />
            <Button
              onClick={handleSendReminder}
              disabled={!reminder.trim() || isPending}
              className="gap-1.5 bg-cyan-600 hover:bg-cyan-700 text-white flex-shrink-0"
            >
              <Send size={13} />
              Send
            </Button>
          </div>
        </div>

        <Separator />

        {/* ── Class Announcement ──────────────────────────── */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-slate-700">
            📣 Class Announcement
          </label>
          <Textarea
            placeholder="Write an announcement for all parents…"
            value={announcement}
            onChange={e => setAnnouncement(e.target.value)}
            className="mb-2 resize-none"
            rows={3}
          />
          <Button
            className="w-full gap-1.5 bg-orange-500 hover:bg-orange-600 text-white"
            onClick={handlePublishAnnouncement}
            disabled={!announcement.trim() || isPending}
          >
            <Megaphone size={13} />
            Publish Announcement
          </Button>
        </div>

      </CardContent>
    </Card>
  );
};

export default ParentComms;
