import { useEffect, useState } from 'react';
import { MoonStar, Volume2 } from 'lucide-react';

const PRAYER_SCHEDULE = [
  { name: 'Subuh', time: '04:38' },
  { name: 'Dzuhur', time: '11:58' },
  { name: 'Ashar', time: '15:18', next: true },
  { name: 'Maghrib', time: '17:55' },
  { name: 'Isya', time: '19:06' },
];

function formatCountdown(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function PrayerMode() {
  const [remaining, setRemaining] = useState(4462); // 01:14:22
  const [adzanActive, setAdzanActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 4462));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
            <MoonStar className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-slate-400">Jakarta · Jadwal Sholat</p>
            <p className="text-xs font-semibold text-white">
              Ashar dalam{' '}
              <span className="font-mono text-emerald-300">
                {formatCountdown(remaining)}
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAdzanActive((prev) => !prev)}
          aria-pressed={adzanActive}
          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
            adzanActive
              ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
              : 'border-white/10 bg-white/5 text-slate-200 hover:border-emerald-400/40'
          }`}
        >
          <Volume2 className="h-3 w-3" />
          Simulasi Adzan
        </button>
      </div>

      {adzanActive && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">
          <p className="font-semibold text-emerald-300">Waktu Sholat Tiba — Ashar</p>
          <p className="mt-0.5 text-[11px] text-emerald-100/80">
            Pengingat adzan halus aktif. Mari sejenak menunaikan ibadah.
          </p>
        </div>
      )}

      <div className="grid grid-cols-5 gap-1.5">
        {PRAYER_SCHEDULE.map((item) => (
          <div
            key={item.name}
            className={`flex flex-col items-center rounded-xl border px-1.5 py-1.5 text-center ${
              item.next
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'border-white/10 bg-white/[0.03] text-slate-300'
            }`}
          >
            <span className="text-[10px] font-medium">{item.name}</span>
            <span className="mt-0.5 font-mono text-[10px] text-slate-400">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
