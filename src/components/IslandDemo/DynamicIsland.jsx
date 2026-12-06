import {
  BellRing,
  Bot,
  CalendarCheck2,
  Camera,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eye,
  FolderUp,
  Mic,
  MoonStar,
  Music,
  Timer,
} from 'lucide-react';
import TodayTodoMode from './modes/TodayTodoMode';
import RobotMode from './modes/RobotMode';
import MusicMode from './modes/MusicMode';
import MeetingMode from './modes/MeetingMode';
import PrayerMode from './modes/PrayerMode';
import EyeRestMode from './modes/EyeRestMode';
import PomodoroMode from './modes/PomodoroMode';
import ShelfShareMode from './modes/ShelfShareMode';
import ClipboardMode from './modes/ClipboardMode';
import CaptureMode from './modes/CaptureMode';
import AgendaNotifMode from './modes/AgendaNotifMode';

const MODE_META = {
  today: {
    icon: CalendarCheck2,
    label: 'Hari ini & Tugas',
    compactText: 'Hari ini · Daftar Tugas',
    accent: '#34D399',
  },
  robot: {
    icon: Bot,
    label: 'Robot Kecil',
    compactText: 'BeroBot · Aktif',
    accent: '#38BDF8',
  },
  music: {
    icon: Music,
    label: 'Musik & Lirik',
    compactText: 'Senja di Langit Jakarta',
    accent: '#38BDF8',
  },
  meeting: {
    icon: Mic,
    label: 'Mode Rapat',
    compactText: 'Google Meet · 18:42',
    accent: '#F43F5E',
  },
  prayer: {
    icon: MoonStar,
    label: 'Jadwal Sholat',
    compactText: 'Ashar · 15:18 WIB',
    accent: '#10B981',
  },
  'eye-rest': {
    icon: Eye,
    label: 'Istirahat Mata',
    compactText: 'Aturan 20-20-20',
    accent: '#22D3EE',
  },
  pomodoro: {
    icon: Timer,
    label: 'Pomodoro',
    compactText: 'Fokus · 25:00',
    accent: '#F59E0B',
  },
  'shelf-share': {
    icon: FolderUp,
    label: 'Shelf & Kirim HP',
    compactText: '2 File di Rak',
    accent: '#818CF8',
  },
  clipboard: {
    icon: ClipboardList,
    label: 'Clipboard',
    compactText: '3 Salinan Terbaru',
    accent: '#A78BFA',
  },
  capture: {
    icon: Camera,
    label: 'Tangkap & Rekam',
    compactText: 'Siap Tangkap Layar',
    accent: '#FB7185',
  },
  'agenda-notif': {
    icon: BellRing,
    label: 'Agenda & Notif',
    compactText: '14:00 · Sinkronisasi',
    accent: '#38BDF8',
  },
};

export default function DynamicIsland({
  activeMode = 'robot',
  isExpanded = true,
  onToggleExpand,
  pointer = { x: 0, y: 0 },
}) {
  const meta = MODE_META[activeMode] || MODE_META.robot;
  const ModeIcon = meta.icon;

  const renderModeContent = () => {
    switch (activeMode) {
      case 'today':
        return <TodayTodoMode key="today" />;
      case 'music':
        return <MusicMode key="music" />;
      case 'meeting':
        return <MeetingMode key="meeting" />;
      case 'prayer':
        return <PrayerMode key="prayer" />;
      case 'eye-rest':
        return <EyeRestMode key="eye-rest" />;
      case 'pomodoro':
        return <PomodoroMode key="pomodoro" />;
      case 'shelf-share':
        return <ShelfShareMode key="shelf-share" />;
      case 'clipboard':
        return <ClipboardMode key="clipboard" />;
      case 'capture':
        return <CaptureMode key="capture" />;
      case 'agenda-notif':
        return <AgendaNotifMode key="agenda-notif" />;
      case 'robot':
      default:
        return <RobotMode key="robot" pointer={pointer} />;
    }
  };

  return (
    <div
      data-testid="island-capsule"
      className={`island-capsule island-spring mx-auto w-full border border-white/15 bg-black text-left ${
        isExpanded
          ? activeMode === 'today'
            ? 'max-w-[468px] rounded-[26px] p-3.5 sm:p-4'
            : 'max-w-[368px] rounded-[26px] p-3.5 sm:p-4'
          : 'max-w-[260px] rounded-full px-3.5 py-2'
      }`}
    >
      {isExpanded ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${meta.accent}22`,
                  color: meta.accent,
                }}
              >
                <ModeIcon className="h-3 w-3" />
              </span>
              <span className="truncate text-[11px] font-semibold tracking-wide text-slate-200">
                BeroLand · {meta.label}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-label="Ciutkan Kapsul"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Ringkas
              <ChevronUp className="h-3 w-3" />
            </button>
          </div>

          <div>{renderModeContent()}</div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: `${meta.accent}24`,
                color: meta.accent,
              }}
            >
              <ModeIcon className="h-3.5 w-3.5" />
            </span>
            <span className="truncate text-xs font-medium text-slate-100">
              {meta.compactText}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-label="Perluas Kapsul"
            className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-sky-300 transition hover:bg-white/15"
          >
            Perluas
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}
