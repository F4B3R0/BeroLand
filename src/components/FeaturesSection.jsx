import { useState } from 'react';
import {
  ArrowUpRight,
  BellRing,
  Bot,
  CalendarCheck2,
  CalendarDays,
  Camera,
  Clapperboard,
  ClipboardList,
  Eye,
  FolderUp,
  Mic,
  MoonStar,
  Music,
  Smartphone,
  Timer,
} from 'lucide-react';
import { FEATURES } from '../data/features';

const FEATURE_ICONS = {
  Music,
  Mic,
  MoonStar,
  Eye,
  Smartphone,
  Timer,
  FolderUp,
  ClipboardList,
  Camera,
  Clapperboard,
  CalendarDays,
  CalendarCheck2,
  BellRing,
  Bot,
};

const FILTER_GROUPS = [
  { id: 'Semua', label: 'Semua', categories: null },
  { id: 'Produktivitas', label: 'Produktivitas', categories: ['Produktivitas'] },
  { id: 'Utilitas', label: 'Utilitas', categories: ['Utilitas', 'Media'] },
  {
    id: 'Keseharian',
    label: 'Keseharian',
    categories: ['Keseharian', 'Hiburan', 'Kesehatan', 'Personal'],
  },
];

export default function FeaturesSection({ onSelectDemoMode }) {
  const [selectedFilter, setSelectedFilter] = useState('Semua');

  const activeGroup = FILTER_GROUPS.find((g) => g.id === selectedFilter) || FILTER_GROUPS[0];
  const visibleFeatures = activeGroup.categories
    ? FEATURES.filter((feature) => activeGroup.categories.includes(feature.category))
    : FEATURES;

  return (
    <section id="fitur" className="scroll-mt-20 border-t border-[#1B1F2B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
              14 Fitur Utama
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Semua aktivitas penting, satu kapsul di atas layar.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Dirancang ringan untuk menemani kerja harian di Windows tanpa perlu bolak-balik
              jendela. Klik tombol di setiap kartu untuk langsung mencobanya pada demo di atas.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter kategori fitur"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_GROUPS.map((group) => {
              const isActive = selectedFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedFilter(group.id)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'border-sky-400/60 bg-sky-400/15 text-sky-200'
                      : 'border-[#1B1F2B] bg-[#12141C] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Features Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon] || Bot;
            const isBentoSpan =
              selectedFilter === 'Semua' &&
              (index === 0 || index === visibleFeatures.length - 1);

            return (
              <article
                key={feature.id}
                className={`group flex flex-col justify-between rounded-2xl border bg-[#12141C] p-5 transition-colors hover:border-white/15 sm:p-6 ${
                  feature.featured ? 'border-[#232A3B]' : 'border-[#1B1F2B]'
                } ${isBentoSpan ? 'lg:col-span-2' : ''}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        feature.featured
                          ? 'border-sky-400/30 bg-sky-400/10 text-sky-300'
                          : 'border-[#1B1F2B] bg-[#0A0B0F] text-slate-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#1B1F2B] bg-[#0A0B0F] px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                      {feature.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-white sm:text-lg">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1B1F2B]/80">
                  <button
                    type="button"
                    onClick={() => onSelectDemoMode?.(feature.demoMode)}
                    className="inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-sky-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <span>Coba di Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
