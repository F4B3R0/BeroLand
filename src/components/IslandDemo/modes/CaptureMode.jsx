import { useEffect, useRef, useState } from 'react';
import { Camera, Clapperboard, Crop, Square, AppWindow } from 'lucide-react';

function formatRecording(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function CaptureMode() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (!isRecording) return undefined;
    const interval = setInterval(() => {
      setRecordSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast('');
    }, 2200);
  };

  const handleScreenshot = (kind) => {
    showToast(
      kind === 'area'
        ? 'Tangkapan area tersimpan ke Clipboard.'
        : 'Tangkapan jendela aktif tersimpan.'
    );
  };

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      showToast(`Rekaman ${formatRecording(recordSeconds)} tersimpan.`);
      setRecordSeconds(0);
    } else {
      setRecordSeconds(0);
      setIsRecording(true);
    }
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Camera className="h-3.5 w-3.5 text-rose-300" />
          <span className="text-xs font-semibold text-white">
            Tangkap & Rekam Layar
          </span>
        </div>

        {isRecording && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-rose-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
            {formatRecording(recordSeconds)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleScreenshot('area')}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
        >
          <Crop className="h-3.5 w-3.5 text-sky-300" />
          Tangkap Area
        </button>

        <button
          type="button"
          onClick={() => handleScreenshot('window')}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
        >
          <AppWindow className="h-3.5 w-3.5 text-sky-300" />
          Tangkap Jendela
        </button>
      </div>

      <button
        type="button"
        onClick={handleToggleRecord}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
          isRecording
            ? 'bg-rose-500 text-white hover:bg-rose-400'
            : 'border border-rose-400/35 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
        }`}
      >
        {isRecording ? (
          <>
            <Square className="h-3.5 w-3.5 fill-current" />
            Hentikan Rekam
          </>
        ) : (
          <>
            <Clapperboard className="h-3.5 w-3.5" />
            Mulai Rekam
          </>
        )}
      </button>

      {toast && (
        <p
          role="status"
          className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1.5 text-[11px] text-sky-200"
        >
          {toast}
        </p>
      )}
    </div>
  );
}
