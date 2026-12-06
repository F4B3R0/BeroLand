import { useEffect, useState } from 'react';
import { Eye, Pause, Play, RotateCcw } from 'lucide-react';

const TOTAL_SECONDS = 20;

export default function EyeRestMode() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running]);

  const progress = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const handleToggle = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(TOTAL_SECONDS);
      setRunning(true);
      return;
    }
    setRunning((prev) => !prev);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(TOTAL_SECONDS);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
          <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="3.5"
            />
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="#22D3EE"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          </svg>
          <span className="absolute font-mono text-xs font-semibold text-cyan-300">
            {secondsLeft}d
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-cyan-300" />
            <span className="text-xs font-semibold text-white">
              Istirahat Mata 20-20-20
            </span>
          </div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">
            {secondsLeft === 0
              ? 'Selesai! Mata kembali segar untuk lanjut berkarya.'
              : 'Alihkan pandangan ke objek sejauh 6 meter selama 20 detik.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggle}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          {running ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current" />
              Jeda
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              {secondsLeft === 0 ? 'Ulangi 20d' : 'Mulai Istirahat 20d'}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset Istirahat Mata"
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
