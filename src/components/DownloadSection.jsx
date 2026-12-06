import { Check, Download, ExternalLink, Package, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function DownloadSection() {
  const { installer, portable } = SITE_CONFIG.downloads;

  return (
    <section id="unduh" className="scroll-mt-20 border-t border-[#1B1F2B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
            Unduh BeroLand
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Pilih paket yang paling pas untuk Windows-mu.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Tersedia versi Installer untuk pemakaian harian dengan pembaruan otomatis, atau versi
            Portable yang bisa langsung dijalankan tanpa instalasi.
          </p>
        </div>

        {/* 2-Column Download Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Installer Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-500/35 bg-[#12141C] p-6 shadow-[0_24px_60px_-30px_rgba(14,165,233,0.35)] sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">Installer (.exe)</h3>
                    <p className="font-mono text-xs text-slate-400">{SITE_CONFIG.architecture}</p>
                  </div>
                </div>
                <span className="rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-200">
                  {installer.badge}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] px-3.5 py-2.5 font-mono text-xs text-slate-300">
                <span className="break-all text-slate-200">{installer.fileName}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="shrink-0 text-sky-300">{installer.size}</span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {installer.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <a
                href={installer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh Installer</span>
              </a>
            </div>
          </div>

          {/* Portable Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1B1F2B] bg-[#12141C] p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] text-slate-300">
                    <Package className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">Portable (.zip)</h3>
                    <p className="font-mono text-xs text-slate-400">{SITE_CONFIG.architecture}</p>
                  </div>
                </div>
                <span className="rounded-full border border-[#1B1F2B] bg-[#0A0B0F] px-3 py-1 text-xs font-medium text-slate-300">
                  {portable.badge}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] px-3.5 py-2.5 font-mono text-xs text-slate-300">
                <span className="break-all text-slate-200">{portable.fileName}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="shrink-0 text-slate-300">{portable.size}</span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {portable.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <a
                href={portable.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh Portable</span>
              </a>
            </div>
          </div>
        </div>

        {/* Release Metadata Footer Strip */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#1B1F2B] bg-[#12141C]/70 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              Versi terbaru:{' '}
              <strong className="font-mono font-semibold text-slate-200">
                {SITE_CONFIG.version}
              </strong>
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>
              Rilis:{' '}
              <strong className="font-medium text-slate-200">{SITE_CONFIG.releaseDate}</strong>
            </span>
          </div>

          <a
            href={SITE_CONFIG.links.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-sky-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            <span>Halaman Releases</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
