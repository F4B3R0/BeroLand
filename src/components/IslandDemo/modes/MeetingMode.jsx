import { useEffect, useState } from 'react';
import { BellOff, Mic, MicOff, Video, VideoOff } from 'lucide-react';

function formatCallDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function MeetingMode() {
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [dndActive, setDndActive] = useState(true);
  const [elapsed, setElapsed] = useState(1122); // 18:42

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              micMuted ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'
            }`}
          />
          <span className="truncate text-xs font-semibold text-white">
            Google Meet
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            · {formatCallDuration(elapsed)}
          </span>
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            micMuted
              ? 'bg-rose-500/15 text-rose-300'
              : 'bg-emerald-500/15 text-emerald-300'
          }`}
        >
          {micMuted ? 'Mikrofon Dibisukan' : 'Mikrofon Aktif'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setMicMuted((prev) => !prev)}
          aria-label={micMuted ? 'Aktifkan Mikrofon' : 'Bisukan Mikrofon'}
          aria-pressed={micMuted}
          className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-medium transition ${
            micMuted
              ? 'border-rose-500/40 bg-rose-500/15 text-rose-200'
              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          {micMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          <span>{micMuted ? 'Dibisukan' : 'Mikrofon'}</span>
        </button>

        <button
          type="button"
          onClick={() => setCamOff((prev) => !prev)}
          aria-label={camOff ? 'Nyalakan Kamera' : 'Matikan Kamera'}
          aria-pressed={camOff}
          className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-medium transition ${
            camOff
              ? 'border-rose-500/40 bg-rose-500/15 text-rose-200'
              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          {camOff ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
          <span>{camOff ? 'Kamera Off' : 'Kamera'}</span>
        </button>

        <button
          type="button"
          onClick={() => setDndActive((prev) => !prev)}
          aria-label="Jangan Ganggu"
          aria-pressed={dndActive}
          className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-medium transition ${
            dndActive
              ? 'border-sky-400/40 bg-sky-400/15 text-sky-200'
              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          <BellOff className="h-4 w-4" />
          <span>DND {dndActive ? 'Aktif' : 'Mati'}</span>
        </button>
      </div>
    </div>
  );
}
