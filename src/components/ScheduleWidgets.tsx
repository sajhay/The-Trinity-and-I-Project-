import { useEffect, useMemo, useState } from 'react';
import { CalendarPlus, Clock, ExternalLink, Globe } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface NextOccurrence {
  title: string;
  dayName: string;
  utcTimestamp: number;
  timeDisplayWat: string;
}

function parseHourMinute(timeStr: string): { hour24: number; minute: number } {
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(a\.?m\.?|p\.?m\.?)?/i);
  if (!match) return { hour24: 22, minute: 0 };
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const meridiem = (match[3] || 'pm').toLowerCase().replace(/\./g, '');
  if (meridiem === 'pm' && hour < 12) hour += 12;
  if (meridiem === 'am' && hour === 12) hour = 0;
  return { hour24: hour, minute };
}

function getNextMeetingOccurrence(
  wedTime: string,
  satTime: string
): NextOccurrence {
  const now = new Date();
  const candidates: NextOccurrence[] = [];

  const schedules = [
    { targetDay: 3, title: 'Wednesday Bible Study', rawTime: wedTime },
    { targetDay: 6, title: 'Saturday Prayer Experience', rawTime: satTime },
  ];

  // Calculate next occurrence in WAT (UTC+1)
  const watOffsetMs = 60 * 60 * 1000;
  const watNow = new Date(now.getTime() + watOffsetMs);

  for (const sched of schedules) {
    const { hour24, minute } = parseHourMinute(sched.rawTime);
    const currentWatDay = watNow.getUTCDay();
    let daysAhead = (sched.targetDay - currentWatDay + 7) % 7;

    const candidateWat = new Date(
      Date.UTC(
        watNow.getUTCFullYear(),
        watNow.getUTCMonth(),
        watNow.getUTCDate() + daysAhead,
        hour24,
        minute,
        0
      )
    );
    const candidateUtcMs = candidateWat.getTime() - watOffsetMs;
    if (candidateUtcMs <= now.getTime()) {
      candidates.push({
        title: sched.title,
        dayName: sched.targetDay === 3 ? 'Wednesday' : 'Saturday',
        utcTimestamp: candidateUtcMs + 7 * 24 * 60 * 60 * 1000,
        timeDisplayWat: `${sched.rawTime} WAT`,
      });
    } else {
      candidates.push({
        title: sched.title,
        dayName: sched.targetDay === 3 ? 'Wednesday' : 'Saturday',
        utcTimestamp: candidateUtcMs,
        timeDisplayWat: `${sched.rawTime} WAT`,
      });
    }
  }

  candidates.sort((a, b) => a.utcTimestamp - b.utcTimestamp);
  return candidates[0];
}

export function downloadMeetingIcs(
  title: string,
  utcTimestamp: number,
  joinUrl: string
) {
  const start = new Date(utcTimestamp);
  const end = new Date(utcTimestamp + 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Trinity and I//Gathering Schedule//EN',
    'BEGIN:VEVENT',
    `UID:${start.getTime()}@trinityandi.org`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Trinity and I — ${title}`,
    `DESCRIPTION:Online gathering of Trinity and I. Joining details are shared in the WhatsApp community: ${joinUrl}`,
    `LOCATION:${joinUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `trinity-and-i-${title.toLowerCase().replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function NextMeetingBannerWidget({ compact = false }: { compact?: boolean }) {
  const { settings } = useSiteData();
  const [showLocalTime, setShowLocalTime] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const nextMeeting = useMemo(
    () =>
      getNextMeetingOccurrence(settings.wednesdayTime, settings.saturdayTime),
    [settings.wednesdayTime, settings.saturdayTime]
  );

  const diffMs = Math.max(0, nextMeeting.utcTimestamp - nowMs);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);

  const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
  const localFormatted = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date(nextMeeting.utcTimestamp));

  return (
    <div
      className={`border border-[#529B6B]/45 bg-[#122D21]/92 text-[#FFF6EC] ${
        compact ? 'p-4 rounded-xl' : 'p-5 sm:p-6 rounded-2xl shadow-md'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
            <Clock className="w-3.5 h-3.5 text-[#F5A33B]" aria-hidden="true" />
            <span>Next Community Gathering</span>
          </div>
          <p className="font-display-sora font-bold text-base sm:text-lg text-white">
            {nextMeeting.title} ·{' '}
            <span className="text-[#F9C68D]">
              {showLocalTime ? localFormatted : `${nextMeeting.dayName} · ${settings.wednesdayTime} ${settings.meetingTimezone}`}
            </span>
          </p>
          <p className="text-xs sm:text-sm text-[#D7EAD9]">
            In{' '}
            <span className="font-semibold text-white tabular-nums">
              {days > 0 ? `${days}d ` : ''}
              {hours}h {minutes}m
            </span>{' '}
            · Joining details are shared in the WhatsApp community
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowLocalTime((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#529B6B]/45 bg-[#1B4230] hover:bg-[#265B43] text-xs font-medium text-[#FFF6EC] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[#93D3A3]" aria-hidden="true" />
            <span>{showLocalTime ? 'Show WAT (UTC+1)' : `Your Time (${visitorTz.split('/').pop()?.replace(/_/g, ' ') || 'Local'})`}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadMeetingIcs(
                nextMeeting.title,
                nextMeeting.utcTimestamp,
                settings.communityJoinUrl
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#F07824]/45 bg-[#5E1D07] hover:bg-[#7A270B] text-xs font-medium text-[#FFF6EC] transition-colors cursor-pointer whitespace-nowrap"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#F5A33B]" aria-hidden="true" />
            <span>Add to Calendar</span>
          </button>

          <a
            href={settings.communityJoinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F07824] hover:bg-[#B94F1D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <span>WhatsApp Community</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
