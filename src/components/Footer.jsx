import { SITE_CONFIG } from '../config/siteConfig';

const ANCHOR_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Unduh', href: '#unduh' },
  { label: 'Persyaratan', href: '#persyaratan' },
  { label: 'Komunitas', href: '#komunitas' },
];

const EXTERNAL_LINKS = [
  { label: 'Releases', href: SITE_CONFIG.links.releases },
  { label: 'Issues', href: SITE_CONFIG.links.issues },
  { label: 'Donasi', href: SITE_CONFIG.links.donation },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1B1F2B] bg-[#08090D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand Column */}
          <div className="max-w-sm">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-10 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </span>
              <span className="text-base font-bold tracking-tight text-white">
                {SITE_CONFIG.appName}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{SITE_CONFIG.tagline}.</p>
            <p className="mt-2 font-mono text-xs text-slate-500">
              {SITE_CONFIG.version} · {SITE_CONFIG.architecture}
            </p>
          </div>

          {/* Links Columns */}
          <div className="flex flex-wrap gap-10 sm:gap-14">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Navigasi
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {ANCHOR_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Tautan
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {EXTERNAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#1B1F2B] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BeroLand. Dibuat untuk pengguna Windows 10 &amp; 11.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Rilis {SITE_CONFIG.releaseDate}
          </p>
        </div>
      </div>
    </footer>
  );
}
