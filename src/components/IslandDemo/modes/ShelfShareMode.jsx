import { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText, FolderUp, Plus, Smartphone, X } from 'lucide-react';

const INITIAL_FILES = [
  { id: 'f1', name: 'Proposal_Q4.pdf', size: '2.4 MB' },
  { id: 'f2', name: 'Mockup_UI.fig', size: '8.1 MB' },
];

const EXTRA_SAMPLES = [
  { name: 'Ringkasan_Rapat.docx', size: '640 KB' },
  { name: 'Banner_Rilis.png', size: '3.2 MB' },
  { name: 'Aset_BeroLand.zip', size: '14.6 MB' },
];

const TRANSFER_URL = 'http://192.168.1.14:8420';

function safeCopyText(text) {
  try {
    const result = navigator.clipboard?.writeText?.(text);
    if (result && typeof result.catch === 'function') {
      result.catch(() => {});
    }
  } catch {
    // Fallback silently when Clipboard API is unavailable
  }
}

function LocalQrSvg() {
  const cells = [
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1],
    [0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0],
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  ];

  return (
    <svg
      viewBox="0 0 13 13"
      className="h-16 w-16 shrink-0 rounded-lg bg-white p-1.5"
      role="img"
      aria-label="QR Code Kirim ke HP"
    >
      {cells.map((row, y) =>
        row.map((val, x) =>
          val ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill="#0A0B0F"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function ShelfShareMode() {
  const [tab, setTab] = useState('shelf');
  const [files, setFiles] = useState(INITIAL_FILES);
  const [sampleCursor, setSampleCursor] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleAddSample = () => {
    const sample = EXTRA_SAMPLES[sampleCursor % EXTRA_SAMPLES.length];
    setSampleCursor((prev) => prev + 1);
    setFiles((prev) => [
      ...prev,
      {
        id: `sample-${Date.now()}-${sampleCursor}`,
        name: sample.name,
        size: sample.size,
      },
    ]);
  };

  const handleRemoveFile = (id) => {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyUrl = () => {
    safeCopyText(TRANSFER_URL);
    setCopiedUrl(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedUrl(false);
    }, 1800);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
        <button
          type="button"
          onClick={() => setTab('shelf')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
            tab === 'shelf'
              ? 'bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FolderUp className="h-3.5 w-3.5" />
          Shelf File
        </button>

        <button
          type="button"
          onClick={() => setTab('phone')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
            tab === 'phone'
              ? 'bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          Kirim ke HP
        </button>
      </div>

      {tab === 'shelf' ? (
        <div className="flex flex-col gap-1.5">
          {files.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/15 px-3 py-3 text-center text-[11px] text-slate-400">
              Rak sementara kosong. Tambahkan file contoh untuk mencoba.
            </p>
          ) : (
            <ul className="max-h-28 space-y-1.5 overflow-y-auto pr-0.5">
              {files.map((file) => (
                <li
                  key={file.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
                    <span className="truncate text-xs text-slate-100">
                      {file.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500">
                      {file.size}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(file.id)}
                    aria-label={`Hapus ${file.name}`}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={handleAddSample}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1.5 text-[11px] font-medium text-indigo-200 transition hover:bg-indigo-500/25"
          >
            <Plus className="h-3.5 w-3.5" />
            + Tambah File Contoh
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <LocalQrSvg />
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-xs font-semibold text-white">
              Transfer Wi-Fi Lokal
            </p>
            <p className="truncate font-mono text-[11px] text-indigo-300">
              {TRANSFER_URL}
            </p>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Salin Tautan
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
