import { ArrowUpRight, Bug, Heart, Tag } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const COMMUNITY_CARDS = [
  {
    id: 'releases',
    title: 'Releases',
    description:
      'Lihat riwayat versi, catatan perubahan terbaru, serta unduh berkas rilis lama langsung dari halaman rilis resmi.',
    cta: 'Lihat Releases',
    href: SITE_CONFIG.links.releases,
    icon: Tag,
    iconStyle: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  },
  {
    id: 'issues',
    title: 'Issues',
    description:
      'Temukan bug, kendala kompatibilitas Windows, atau punya ide fitur baru untuk BeroLand? Laporkan langsung di sini.',
    cta: 'Buka Issues',
    href: SITE_CONFIG.links.issues,
    icon: Bug,
    iconStyle: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
  },
  {
    id: 'donation',
    title: 'Dukungan Donasi',
    description:
      'BeroLand gratis dipakai untuk semua orang. Dukung pengembangan fitur berikutnya secara sukarela melalui donasi.',
    cta: 'Dukung via Donasi',
    href: SITE_CONFIG.links.donation,
    icon: Heart,
    iconStyle: 'border-rose-400/25 bg-rose-400/10 text-rose-300',
  },
];

export default function SupportSection() {
  return (
    <section id="komunitas" className="scroll-mt-20 border-t border-[#1B1F2B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
            Komunitas &amp; Dukungan
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Ikuti perkembangan dan bantu BeroLand tumbuh.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Setiap masukan, laporan bug, dan dukungan dari pengguna membantu menjaga BeroLand tetap
            cepat, stabil, dan relevan untuk penggunaan harian.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COMMUNITY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1B1F2B] bg-[#12141C] p-6 transition-colors hover:border-white/15"
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.iconStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1B1F2B]/80">
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
