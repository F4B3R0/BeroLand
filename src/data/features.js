/**
 * Daftar mode interaktif untuk simulasi Dynamic Island di Hero dan Feature Showcase.
 */
export const DEMO_MODES = [
  {
    id: 'today',
    label: 'Hari ini & Tugas',
    shortLabel: 'Hari ini',
    accent: '#34D399',
  },
  {
    id: 'robot',
    label: 'Robot Kecil',
    shortLabel: 'Robot',
    accent: '#38BDF8',
  },
  {
    id: 'music',
    label: 'Musik & Lirik',
    shortLabel: 'Musik',
    accent: '#38BDF8',
  },
  {
    id: 'meeting',
    label: 'Mode Rapat',
    shortLabel: 'Rapat',
    accent: '#F43F5E',
  },
  {
    id: 'prayer',
    label: 'Jadwal Sholat',
    shortLabel: 'Sholat',
    accent: '#10B981',
  },
  {
    id: 'eye-rest',
    label: 'Istirahat Mata',
    shortLabel: 'Mata',
    accent: '#22D3EE',
  },
  {
    id: 'pomodoro',
    label: 'Pomodoro',
    shortLabel: 'Fokus',
    accent: '#F59E0B',
  },
  {
    id: 'shelf-share',
    label: 'Shelf & Kirim HP',
    shortLabel: 'File',
    accent: '#818CF8',
  },
  {
    id: 'clipboard',
    label: 'Clipboard',
    shortLabel: 'Clipboard',
    accent: '#A78BFA',
  },
  {
    id: 'capture',
    label: 'Tangkap & Rekam',
    shortLabel: 'Layar',
    accent: '#FB7185',
  },
  {
    id: 'agenda-notif',
    label: 'Agenda & Notif',
    shortLabel: 'Agenda',
    accent: '#38BDF8',
  },
];

/**
 * Katalog lengkap 13 fitur utama BeroLand.
 * Setiap fitur terpetakan ke `demoMode` yang valid pada `DEMO_MODES`.
 */
export const FEATURES = [
  {
    id: 'music-lyrics',
    title: 'Musik & Lirik Sinkron',
    description:
      'Kontrol pemutaran Spotify, Apple Music, atau browser langsung dari kapsul atas layar lengkap dengan lirik berjalan real-time.',
    demoMode: 'music',
    icon: 'Music',
    category: 'Hiburan',
    featured: true,
  },
  {
    id: 'meeting-mode',
    title: 'Mode Rapat',
    description:
      'Pantau status mikrofon, kamera, dan durasi panggilan Zoom, Teams, atau Meet secara instan tanpa takut lupa mute.',
    demoMode: 'meeting',
    icon: 'Mic',
    category: 'Produktivitas',
    featured: true,
  },
  {
    id: 'prayer-times',
    title: 'Jadwal Sholat & Adzan',
    description:
      'Hitung mundur waktu sholat berikutnya akurat sesuai kota Anda beserta pengingat adzan halus yang tidak mengganggu fokus.',
    demoMode: 'prayer',
    icon: 'MoonStar',
    category: 'Keseharian',
    featured: true,
  },
  {
    id: 'eye-rest',
    title: 'Pengingat Istirahat Mata',
    description:
      'Aturan 20-20-20 otomatis yang mengajak mata beristirahat sejenak setiap 20 menit menatap monitor.',
    demoMode: 'eye-rest',
    icon: 'Eye',
    category: 'Kesehatan',
    featured: false,
  },
  {
    id: 'send-to-phone',
    title: 'Kirim File ke HP',
    description:
      'Tarik file atau teks ke BeroLand untuk langsung menghasilkan QR Code transfer lokal super cepat ke Android maupun iPhone.',
    demoMode: 'shelf-share',
    icon: 'Smartphone',
    category: 'Utilitas',
    featured: true,
  },
  {
    id: 'timer-pomodoro',
    title: 'Timer & Pomodoro',
    description:
      'Atur sesi fokus 25 menit atau timer cepat dengan progress bar kapsul yang selalu terlihat tanpa memenuhi taskbar.',
    demoMode: 'pomodoro',
    icon: 'Timer',
    category: 'Produktivitas',
    featured: true,
  },
  {
    id: 'file-shelf',
    title: 'Shelf File',
    description:
      'Rak penyimpanan sementara di bagian atas layar untuk menaruh file sebelum dipindahkan ke email, chat, atau folder lain.',
    demoMode: 'shelf-share',
    icon: 'FolderUp',
    category: 'Utilitas',
    featured: false,
  },
  {
    id: 'clipboard-history',
    title: 'Riwayat Clipboard',
    description:
      'Akses cepat teks dan cuplikan yang baru saja disalin agar alur kerja salin-tempel terasa jauh lebih ringkas.',
    demoMode: 'clipboard',
    icon: 'ClipboardList',
    category: 'Utilitas',
    featured: false,
  },
  {
    id: 'screenshot',
    title: 'Tangkap Layar',
    description:
      'Ambil tangkapan layar penuh atau area pilihan dalam satu klik langsung dari pulau tanpa membuka aplikasi tambahan.',
    demoMode: 'capture',
    icon: 'Camera',
    category: 'Media',
    featured: false,
  },
  {
    id: 'screen-record',
    title: 'Rekam Layar',
    description:
      'Rekam aktivitas layar dengan indikator durasi aktif di kapsul atas beserta tombol jeda dan simpan seketika.',
    demoMode: 'capture',
    icon: 'Clapperboard',
    category: 'Media',
    featured: false,
  },
  {
    id: 'agenda',
    title: 'Agenda',
    description:
      'Lihat jadwal rapat, tenggat tugas, dan agenda harian berikutnya tepat sebelum waktunya tiba.',
    demoMode: 'agenda-notif',
    icon: 'CalendarDays',
    category: 'Produktivitas',
    featured: false,
  },
  {
    id: 'compact-notifications',
    title: 'Notifikasi Ringkas',
    description:
      'Ubah banner notifikasi Windows yang lebar menjadi kapsul ringkas yang rapi, tenang, dan mudah dibaca sekilas.',
    demoMode: 'agenda-notif',
    icon: 'BellRing',
    category: 'Produktivitas',
    featured: false,
  },
  {
    id: 'cute-robot',
    title: 'Robot Kecil yang Lucu',
    description:
      'Teman desktop interaktif dengan ekspresi menggemaskan yang berkedip, menyapa, dan bereaksi saat Anda beraktivitas.',
    demoMode: 'robot',
    icon: 'Bot',
    category: 'Personal',
    featured: true,
  },
  {
    id: 'today-todo',
    title: 'Kalender & Daftar Tugas',
    description:
      'Pantau kalender bulanan, info hari libur nasional, dan catat daftar tugas (to-do) harian langsung dari kapsul atas layar.',
    demoMode: 'today',
    icon: 'CalendarCheck2',
    category: 'Produktivitas',
    featured: true,
  },
];
