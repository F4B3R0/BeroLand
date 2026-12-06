/**
 * Konfigurasi terpusat untuk seluruh URL eksternal, info rilis, dan tautan unduhan BeroLand.
 *
 * PANDUAN PENGUBAHAN URL:
 * - Ubah seluruh URL unduhan (Installer .exe dan Portable .zip) pada bagian `downloads`.
 * - Ubah URL halaman Rilis, Lapor Bug/Issues, Donasi, dan repositori GitHub pada bagian `links`.
 * - Pastikan tidak menaruh URL unduhan atau tautan eksternal secara hardcode di komponen UI.
 */
export const SITE_CONFIG = {
  appName: 'BeroLand',
  tagline: 'Dynamic Island yang hidup dan produktif untuk Windows 10 & 11',
  version: 'v1.4.0',
  releaseDate: 'Desember 2026',
  architecture: 'Windows 10 & 11 (64-bit)',

  downloads: {
    installer: {
      label: 'Unduh Installer (.exe)',
      fileName: 'BeroLand-Setup-1.4.0-x64.exe',
      size: '18.4 MB',
      // Ganti URL di bawah ini dengan tautan langsung file Installer (.exe) rilis terbaru Anda
      url: 'https://github.com/beroland-app/beroland/releases/latest/download/BeroLand-Setup-1.4.0-x64.exe',
      badge: 'Direkomendasikan',
      highlights: [
        'Instalasi otomatis dengan pembaruan ringan',
        'Pintasan Start Menu & opsi buka saat Windows menyala',
        'Cocok untuk penggunaan harian jangka panjang',
      ],
    },
    portable: {
      label: 'Unduh Portable (.zip)',
      fileName: 'BeroLand-Portable-1.4.0-x64.zip',
      size: '16.9 MB',
      // Ganti URL di bawah ini dengan tautan langsung file Portable (.zip) rilis terbaru Anda
      url: 'https://github.com/beroland-app/beroland/releases/latest/download/BeroLand-Portable-1.4.0-x64.zip',
      badge: 'Tanpa Instalasi',
      highlights: [
        'Langsung jalan dari folder mana saja atau USB',
        'Tidak mengubah registry sistem Windows',
        'Ideal untuk pengujian cepat atau perangkat kantor',
      ],
    },
  },

  links: {
    // Ganti URL halaman daftar rilis & catatan pembaruan (Changelog / GitHub Releases)
    releases: 'https://github.com/beroland-app/beroland/releases',
    // Ganti URL halaman pelaporan bug & permintaan fitur (GitHub Issues)
    issues: 'https://github.com/beroland-app/beroland/issues',
    // Ganti URL dukungan/donasi (mis. Saweria, Trakteer, Ko-fi, atau GitHub Sponsors)
    donation: 'https://saweria.co/beroland',
    // Ganti URL repositori utama GitHub proyek BeroLand
    github: 'https://github.com/beroland-app/beroland',
  },
};
