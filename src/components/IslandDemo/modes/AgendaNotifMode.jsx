import { useEffect, useRef, useState } from 'react';
import { BellRing, CalendarDays, Check, Copy, MessageSquare } from 'lucide-react';

const AGENDA_ITEMS = [
  { id: 'ag1', time: '14:00', title: 'Sinkronisasi Produk BeroLand' },
  { id: 'ag2', time: '16:30', title: 'Review Animasi Kapsul v1.4' },
];

const MESSAGE = {
  sender: 'Nadia · Tim Produk',
  channel: 'WhatsApp',
  preview: 'Build installer Windows 11 sudah siap diuji sore ini...',
  fullText:
    'Build installer Windows 11 sudah siap diuji sore ini. Tolong cek animasi kapsul saat pindah monitor dan kirim catatan sebelum jam 17.00 WIB.',
};

function safeCopyText(text) {
  try {
    const result = navigator.clipboard?.writeText?.(text);
    if (result && typeof result.catch === 'function') {
      result.catch(() => {});
    }
  } catch {
    // Fallback cleanly when Clipboard API is unavailable
  }
}

export default function AgendaNotifMode() {
  const [expanded, setExpanded] = useState(false);
  const [isRead, setIsRead] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = () => {
    safeCopyText(MESSAGE.fullText);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-sky-300" />
          <span className="text-[11px] font-semibold text-white">
            Agenda Hari Ini
          </span>
        </div>

        <ul className="space-y-1">
          {AGENDA_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px]"
            >
              <span className="font-mono font-medium text-sky-300">
                {item.time}
              </span>
              <span className="truncate text-slate-200">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Compact Notification Preview */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <MessageSquare className="h-3 w-3" />
            </span>
            <span className="truncate text-[11px] font-semibold text-white">
              {MESSAGE.sender}
            </span>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
              isRead
                ? 'bg-white/10 text-slate-400'
                : 'bg-sky-500/20 text-sky-200'
            }`}
          >
            <BellRing className="h-2.5 w-2.5" />
            {isRead ? 'Dibaca' : 'Baru'}
          </span>
        </div>

        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
          {expanded ? MESSAGE.fullText : MESSAGE.preview}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-sky-300 transition hover:bg-white/10"
          >
            {expanded ? 'Ringkas Pesan' : 'Baca Selengkapnya'}
          </button>

          {expanded && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-slate-200 transition hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsRead(true)}
                disabled={isRead}
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2 py-1 text-[10px] font-medium text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-50"
              >
                <Check className="h-3 w-3" />
                Tandai Dibaca
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
