import { useEffect, useState } from 'react';
import { Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';

const DURATION = 204; // 03:24

const LYRICS = [
  { time: 0, text: 'Langit senja perlahan meredup di balik kaca' },
  { time: 35, text: 'Lampu kota menyala, irama tenang menyapa' },
  { time: 72, text: 'Di atas layar gelap, melodi mengalir pelan' },
  { time: 112, text: 'Menjaga fokus tetap utuh hingga malam datang' },
  { time: 155, text: 'Biarkan ritme ini menemani setiap baris kode' },
];

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function MusicMode() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(72);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setElapsed((prev) => (prev + 1 >= DURATION ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  let activeLyricIndex = 0;
  for (let i = LYRICS.length - 1; i >= 0; i -= 1) {
    if (elapsed >= LYRICS[i].time) {
      activeLyricIndex = i;
      break;
    }
  }

  const nextLyric = LYRICS[(activeLyricIndex + 1) % LYRICS.length];
  const progress = Math.min(100, (elapsed / DURATION) * 100);

  const handleStep = (delta) => {
    setElapsed((prev) => {
      const next = prev + delta;
      if (next < 0) return 0;
      if (next >= DURATION) return 0;
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/35 via-indigo-500/30 to-slate-900 ring-1 ring-white/15">
          <Music2 className="h-5 w-5 text-sky-300" />
          {isPlaying && (
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-sky-400 text-[8px] font-bold text-slate-950">
              ♪
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-white">
            Senja di Langit Jakarta
          </p>
          <p className="truncate text-[11px] text-slate-400">
            BeroWave Collective · Spotify
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleStep(-15)}
            aria-label="Mundur 15 detik"
            className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-400 text-slate-950 transition hover:bg-sky-300"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleStep(15)}
            aria-label="Maju 15 detik"
            className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-slate-400">
          <span>{formatTime(elapsed)}</span>
          <span>{formatTime(DURATION)}</span>
        </div>
      </div>

      {/* Synchronized lyrics */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
        <p className="text-xs font-medium text-sky-300">
          {LYRICS[activeLyricIndex].text}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-slate-500">
          {nextLyric.text}
        </p>
      </div>
    </div>
  );
}
