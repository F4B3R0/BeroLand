import { Monitor, RefreshCw, ShieldAlert } from 'lucide-react';

export default function RequirementsSection() {
  return (
    <section id="persyaratan" className="scroll-mt-20 border-t border-[#1B1F2B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
            Persyaratan &amp; Catatan
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Siap jalan ringan di Windows 10 &amp; Windows 11.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Hal penting sebelum memasang BeroLand, termasuk panduan singkat Windows SmartScreen dan
            cara kerja pembaruan otomatis.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Card 1: System Requirements */}
          <article className="flex flex-col rounded-2xl border border-[#1B1F2B] bg-[#12141C] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
              <Monitor className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
              Persyaratan Sistem Windows 10 &amp; Windows 11
            </h3>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#1B1F2B] pb-2.5">
                <dt className="text-slate-400">Sistem Operasi</dt>
                <dd className="text-right font-medium text-slate-200">
                  Windows 10 (1903+) &amp; Windows 11
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#1B1F2B] pb-2.5">
                <dt className="text-slate-400">Arsitektur</dt>
                <dd className="font-mono text-xs font-medium text-slate-200">64-bit (x64)</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#1B1F2B] pb-2.5">
                <dt className="text-slate-400">Memori (RAM)</dt>
                <dd className="font-mono text-xs font-medium text-slate-200">Minimal 4 GB</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#1B1F2B] pb-2.5">
                <dt className="text-slate-400">Penyimpanan</dt>
                <dd className="font-mono text-xs font-medium text-slate-200">~150 MB ruang kosong</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-slate-400">Tampilan</dt>
                <dd className="text-right font-medium text-slate-200">
                  Dukungan HiDPI &amp; multi-monitor
                </dd>
              </div>
            </dl>
          </article>

          {/* Card 2: Windows SmartScreen */}
          <article className="flex flex-col rounded-2xl border border-[#1B1F2B] bg-[#12141C] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
              Catatan Izin Windows SmartScreen
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Karena BeroLand adalah aplikasi independen tanpa sertifikat penandatanganan berbayar,
              Windows SmartScreen mungkin menampilkan pesan{' '}
              <span className="italic text-slate-200">&ldquo;Windows protected your PC&rdquo;</span>{' '}
              saat pertama kali dijalankan.
            </p>

            <ol className="mt-4 space-y-2.5 rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] p-4 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 font-mono text-xs font-semibold text-amber-300">
                  1
                </span>
                <span>
                  Klik <strong className="text-white">&ldquo;More info&rdquo;</strong> atau{' '}
                  <strong className="text-white">&ldquo;Info selengkapnya&rdquo;</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 font-mono text-xs font-semibold text-amber-300">
                  2
                </span>
                <span>
                  Klik <strong className="text-white">&ldquo;Run anyway&rdquo;</strong> atau{' '}
                  <strong className="text-white">&ldquo;Tetap jalankan&rdquo;</strong>.
                </span>
              </li>
            </ol>
          </article>

          {/* Card 3: Auto-Update */}
          <article className="flex flex-col rounded-2xl border border-[#1B1F2B] bg-[#12141C] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
              Pembaruan Otomatis
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              BeroLand versi <strong className="font-medium text-slate-200">Installer</strong>{' '}
              mengecek rilis baru secara berkala di latar belakang dan mengunduh pembaruan tanpa
              menghapus pengaturan pengguna.
            </p>

            <div className="mt-4 rounded-xl border border-[#1B1F2B] bg-[#0A0B0F] p-4 text-sm leading-relaxed text-slate-400">
              Untuk versi <strong className="font-medium text-slate-200">Portable</strong>,
              pembaruan dapat diunduh secara manual kapan saja melalui halaman Releases tanpa
              mengubah sistem Windows.
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
