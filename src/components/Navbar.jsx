import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Unduh', href: '#unduh' },
  { label: 'Persyaratan', href: '#persyaratan' },
  { label: 'Komunitas', href: '#komunitas' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B1F2B] bg-[#0A0B0F]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand Mark */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-11 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black shadow-[0_0_16px_-4px_rgba(56,189,248,0.45)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          </span>
          <span className="text-base font-bold tracking-tight text-white">
            {SITE_CONFIG.appName}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md px-1 py-0.5"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#unduh"
            className="hidden items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh Gratis</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1B1F2B] bg-[#12141C] text-slate-200 transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1B1F2B] bg-[#0A0B0F]/95 px-4 py-4 md:hidden">
          <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-[#12141C] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#unduh"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unduh Gratis</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
