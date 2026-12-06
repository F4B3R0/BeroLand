import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardList, Copy } from 'lucide-react';

const CLIPBOARD_ITEMS = [
  {
    id: 'clip-code',
    tag: 'Kode',
    text: 'npx create-beroland@latest --theme obsidian',
    isMono: true,
  },
  {
    id: 'clip-link',
    tag: 'Tautan',
    text: 'https://beroland.id/rilis/v1-4',
    isMono: true,
  },
  {
    id: 'clip-note',
    tag: 'Catatan',
    text: 'Rapat desain pukul 14.00 WIB, bahas animasi kapsul.',
    isMono: false,
  },
];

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

export default function ClipboardMode() {
  const [copiedId, setCopiedId] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = (item) => {
    safeCopyText(item.text);
    setCopiedId(item.id);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCopiedId(null);
    }, 1800);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ClipboardList className="h-3.5 w-3.5 text-violet-300" />
          <span className="text-xs font-semibold text-white">
            Riwayat Clipboard
          </span>
        </div>
        <span className="text-[10px] text-slate-400">3 item terbaru</span>
      </div>

      <ul className="space-y-1.5">
        {CLIPBOARD_ITEMS.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
            >
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded bg-violet-500/15 px-1.5 py-0.5 text-[9px] font-medium text-violet-200">
                  {item.tag}
                </span>
                <p
                  className={`mt-0.5 truncate text-[11px] text-slate-200 ${
                    item.isMono ? 'font-mono' : ''
                  }`}
                >
                  {item.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                  isCopied
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3 w-3" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
