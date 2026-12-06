import { useEffect, useState } from 'react';
import {
  BellRing,
  Bot,
  CalendarCheck2,
  Camera,
  ClipboardList,
  Eye,
  Folder,
  FolderUp,
  Globe,
  Mic,
  MoonStar,
  Music,
  Search,
  Terminal,
  Timer,
  Volume2,
  Wifi,
} from 'lucide-react';
import { DEMO_MODES } from '../../data/features';
import DynamicIsland from './DynamicIsland';

const MODE_ICONS = {
  today: CalendarCheck2,
  robot: Bot,
  music: Music,
  meeting: Mic,
  prayer: MoonStar,
  'eye-rest': Eye,
  pomodoro: Timer,
  'shelf-share': FolderUp,
  clipboard: ClipboardList,
  capture: Camera,
  'agenda-notif': BellRing,
};

export default function IslandDemoSection({
  activeMode = 'robot',
  onModeChange,
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  // Automatically expand capsule whenever activeMode changes
  useEffect(() => {
    setIsExpanded(true);
  }, [activeMode]);

  const handleSelectMode = (modeId) => {
    setIsExpanded(true);
    if (onModeChange) {
      onModeChange(modeId);
    }
  };

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: normX, y: normY });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      id="demo"
      aria-label="Demo Interaktif BeroLand"
      className="w-full max-w-full overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-4xl">
        {/* Windows 11 Desktop Preview Frame */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#1B1F2B] bg-[#0A0C12] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] sm:min-h-[430px]"
        >
          {/* Dark Abstract Obsidian Wallpaper Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 20% 22%, rgba(56, 189, 248, 0.16), transparent 46%), radial-gradient(circle at 82% 28%, rgba(14, 165, 233, 0.12), transparent 44%), radial-gradient(circle at 52% 85%, rgba(99, 102, 241, 0.14), transparent 50%)',
            }}
          />

          {/* Subtle Desktop Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />

          {/* Floating Dynamic Island Capsule at Top Center */}
          <div className="relative z-20 flex w-full justify-center px-3 pt-4 sm:px-6 sm:pt-5">
            <DynamicIsland
              activeMode={activeMode}
              isExpanded={isExpanded}
              onToggleExpand={() => setIsExpanded((prev) => !prev)}
              pointer={pointer}
            />
          </div>

          {/* Subtle Decorative Desktop Workspace Hint */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 mx-auto my-4 hidden w-[86%] max-w-xl rounded-2xl border border-white/[0.06] bg-[#12141C]/55 p-3.5 backdrop-blur-sm sm:block"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[10px] text-slate-500">
                workspace — Windows 11
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-2/3 rounded-full bg-white/[0.07]" />
              <div className="h-2 w-1/2 rounded-full bg-sky-400/15" />
              <div className="h-2 w-3/4 rounded-full bg-white/[0.05]" />
            </div>
          </div>

          {/* Minimalist Windows 11 Taskbar */}
          <div className="relative z-20 mt-auto flex items-center justify-between border-t border-white/10 bg-[#0D1017]/90 px-3 py-2 backdrop-blur-md sm:px-4">
            <div className="hidden items-center gap-1.5 text-[10px] text-slate-400 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>BeroLand Aktif</span>
            </div>

            {/* Center Taskbar Icons */}
            <div className="mx-auto flex items-center gap-2 sm:mx-0">
              <span
                aria-hidden="true"
                className="grid h-6 w-6 grid-cols-2 gap-0.5 rounded-md bg-white/5 p-1"
              >
                <span className="rounded-[1px] bg-sky-400" />
                <span className="rounded-[1px] bg-sky-400" />
                <span className="rounded-[1px] bg-sky-500" />
                <span className="rounded-[1px] bg-sky-500" />
              </span>

              <span
                aria-hidden="true"
                className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-400 sm:inline-flex"
              >
                <Search className="h-3 w-3" />
                Cari
              </span>

              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white/5 text-amber-300"
              >
                <Folder className="h-3.5 w-3.5" />
              </span>

              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white/5 text-sky-300"
              >
                <Globe className="h-3.5 w-3.5" />
              </span>

              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white/5 text-slate-300"
              >
                <Terminal className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* System Tray Clock */}
            <div className="flex items-center gap-2 text-slate-300">
              <Wifi className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
              <Volume2 className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
              <span className="font-mono text-[10px] font-medium text-slate-300">
                14:02 WIB
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Mode Selector Dock */}
        <div
          role="group"
          aria-label="Pilih Mode Dynamic Island"
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {DEMO_MODES.map((mode) => {
            const Icon = MODE_ICONS[mode.id] || Bot;
            const isActive = activeMode === mode.id;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleSelectMode(mode.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'border-sky-400/60 bg-sky-400/15 text-sky-200 shadow-[0_0_20px_-6px_rgba(56,189,248,0.6)]'
                    : 'border-[#1B1F2B] bg-[#12141C] text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: isActive ? mode.accent : undefined }}
                />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
