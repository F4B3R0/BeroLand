import { Download, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import IslandDemoSection from './IslandDemo/IslandDemoSection';

export default function Hero({ activeMode, onModeChange }) {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Ambient Top Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 55% at 50% 0%, rgba(14, 165, 233, 0.14), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pt-20">
        {/* Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#1B1F2B] bg-[#12141C] px-3.5 py-1.5 text-xs text-slate-300">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
            <span className="font-mono font-medium text-sky-300">{SITE_CONFIG.version}</span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span>Gratis untuk Windows 10 &amp; 11</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Dynamic Island yang Hidup di Layar Windows-mu.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            BeroLand menyatukan kontrol musik &amp; lirik sinkron, jadwal sholat, pengingat fokus,
            transfer file cepat ke HP, hingga teman robot kecil yang lucu dalam satu kapsul rapi di
            tepi atas layar Windows.
          </p>

          {/* Hero Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#unduh"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_32px_-10px_rgba(14,165,233,0.65)] transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unduh untuk Windows</span>
            </a>

            <a
              href={SITE_CONFIG.links.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B1F2B] bg-[#12141C] px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:w-auto"
            >
              <span>Lihat Releases</span>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Dynamic Island Demo */}
        <div className="mt-12 sm:mt-14">
          <IslandDemoSection activeMode={activeMode} onModeChange={onModeChange} />
        </div>
      </div>
    </div>
  );
}
