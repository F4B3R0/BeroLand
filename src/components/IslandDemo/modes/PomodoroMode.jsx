import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

const PRESETS = [
  { id: 'focus', label: 'Fokus 25m', seconds: 25 * 60 },
  { id: 'break', label: 'Istirahat 5m', seconds: 5 * 60 },
];

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function PomodoroMode() {
  const [presetId, setPresetId] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const currentPreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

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

  const handleSelectPreset = (preset) => {
    setRunning(false);
    setPresetId(preset.id);
    setSecondsLeft(preset.seconds);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(currentPreset.seconds);
  };

  const progress =
    ((currentPreset.seconds - secondsLeft) / currentPreset.seconds) * 100;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Timer className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-semibold text-white">Pomodoro</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-0.5">
          {PRESETS.map((preset) => {
            const active = preset.id === presetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition ${
                  active
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-2xl font-bold tracking-tight text-white">
          {formatTimer(secondsLeft)}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                Jeda
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Mulai
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset Pomodoro"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 transition hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-300 transition-all duration-300"
          style={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>
    </div>
  );
}
