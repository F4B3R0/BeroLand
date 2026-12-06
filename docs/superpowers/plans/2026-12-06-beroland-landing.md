# BeroLand Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, responsive Indonesian landing page for **BeroLand** (Dynamic Island for Windows 10 & 11) featuring a live interactive browser demo of the Dynamic Island capsule, all 13 core features, clear Installer & Portable download cards, Windows 10/11 system requirements, SmartScreen & auto-update notes, and centralized Releases/Issues/Donation links.

**Architecture:** Single-page Vite + React + Tailwind CSS v4 application with a single-source-of-truth config (`src/config/siteConfig.js`), a typed feature catalog (`src/data/features.js`), a modular `IslandDemo` subsystem with 10 interactive mode views covering all 13 features, and clean landing page sections wired together in `src/App.jsx` so clicking "Coba di Demo" on any feature activates that mode in the live capsule.

**Tech Stack:** Vite, React 19, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`, Vitest + React Testing Library (`jsdom`).

**Spec:** `docs/superpowers/specs/2026-12-06-beroland-landing-design.md`

## Global Constraints

- Brand name is **BeroLand** throughout all UI copy, metadata, and code.
- Language of all user-facing copy is natural, concise **Bahasa Indonesia**.
- Theme: *Refined Dark Obsidian* (`#0A0B0F` base, `#12141C` cards, `#1B1F2B` borders, `#000000` Dynamic Island capsule with subtle `rgba(255,255,255,0.12)` rim, `#38BDF8` / `#0EA5E9` primary accent).
- Typography: `Plus Jakarta Sans` (body/headings) and `JetBrains Mono` (timers, versions, schedules).
- Must explicitly cover all **13 features**: Musik & Lirik Sinkron, Mode Rapat, Jadwal Sholat & Adzan, Pengingat Istirahat Mata, Kirim File ke HP, Timer & Pomodoro, Shelf File, Riwayat Clipboard, Tangkap Layar, Rekam Layar, Agenda, Notifikasi Ringkas, Robot Kecil yang Lucu.
- All external URLs (Installer `.exe`, Portable `.zip`, Releases, Issues, Donasi) must live exclusively in `src/config/siteConfig.js`.
- Respect `prefers-reduced-motion` and remain fully usable via click/tap on mobile (no hover-only controls).

## Review Focus

- **Timer leaks on mode switch:** Switching away from Pomodoro, Eye-Rest, Music, or Screen Recorder while active must cleanly clear intervals without console warnings or runaway state updates.
- **Clipboard API fallback in non-HTTPS / jsdom environments:** Clicking copy on a Clipboard History item must not throw if `navigator.clipboard` is unavailable; it must gracefully show copied feedback.
- **Mobile viewport overflow:** The Windows desktop preview frame and mode selector dock must not cause horizontal page overflow on 375px viewports.
- **Feature-to-Demo sync:** Clicking "Coba di Demo" on any of the 13 feature cards must activate the matching mode in `IslandDemoSection` and expand the capsule.
- **Missing or placeholder links:** All external links must open safely (`target="_blank" rel="noopener noreferrer"`) and come from `siteConfig.js`.

---

### Task 1: Project Scaffolding, Theme Tokens, & Centralized Config/Data

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/index.css`
- Create: `src/config/siteConfig.js`
- Create: `src/data/features.js`
- Create: `src/test/setup.js`
- Test: `src/data/features.test.js`

**Interfaces:**
- Produces:
  - `SITE_CONFIG` from `src/config/siteConfig.js`: `{ appName, tagline, version, releaseDate, architecture, downloads: { installer: { label, fileName, size, url, badge, highlights }, portable: { label, fileName, size, url, badge, highlights } }, links: { releases, issues, donation, github } }`
  - `DEMO_MODES` from `src/data/features.js`: array of `{ id, label, shortLabel, accent }` for the 10 interactive demo modes (`robot`, `music`, `meeting`, `prayer`, `eye-rest`, `pomodoro`, `shelf-share`, `clipboard`, `capture`, `agenda-notif`)
  - `FEATURES` from `src/data/features.js`: array of 13 `{ id, title, description, demoMode, icon, category, featured }`

- [ ] **Step 1: Initialize Vite + React + Tailwind v4 + Vitest workspace**
  Create `package.json`, `vite.config.js` (with `@vitejs/plugin-react`, `@tailwindcss/vite`, and Vitest `jsdom` config), `src/test/setup.js` (`@testing-library/jest-dom`), `index.html` (`lang="id"`, Google Fonts `Plus Jakarta Sans` & `JetBrains Mono`), `src/main.jsx`, and `src/index.css` (Tailwind v4 `@import "tailwindcss";`, custom obsidian CSS variables, spring transition helper `.island-spring`, and `@media (prefers-reduced-motion: reduce)` override). Run `npm install`.

- [ ] **Step 2: Write the failing test in `src/data/features.test.js`**

```js
import { describe, it, expect } from 'vitest';
import { FEATURES, DEMO_MODES } from './features';
import { SITE_CONFIG } from '../config/siteConfig';

describe('BeroLand catalog and config', () => {
  it('defines all 13 required features mapped to valid demo modes', () => {
    expect(FEATURES).toHaveLength(13);
    const modeIds = new Set(DEMO_MODES.map((m) => m.id));
    for (const feature of FEATURES) {
      expect(feature.title.length).toBeGreaterThan(2);
      expect(feature.description.length).toBeGreaterThan(10);
      expect(modeIds.has(feature.demoMode)).toBe(true);
    }
  });

  it('exposes Installer, Portable, Releases, Issues, and Donation URLs in SITE_CONFIG', () => {
    expect(SITE_CONFIG.appName).toBe('BeroLand');
    expect(SITE_CONFIG.downloads.installer.url).toMatch(/^https?:\/\//);
    expect(SITE_CONFIG.downloads.portable.url).toMatch(/^https?:\/\//);
    expect(SITE_CONFIG.links.releases).toMatch(/^https?:\/\//);
    expect(SITE_CONFIG.links.issues).toMatch(/^https?:\/\//);
    expect(SITE_CONFIG.links.donation).toMatch(/^https?:\/\//);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**
  Run: `npx vitest run src/data/features.test.js`
  Expected: FAIL (missing `features.js` and `siteConfig.js`).

- [ ] **Step 4: Implement `src/config/siteConfig.js` and `src/data/features.js`**
  Define `SITE_CONFIG` with clear Indonesian comments showing where the user can paste their own Releases, Installer, Portable, Issues, and Donation URLs. Define `DEMO_MODES` (10 modes) and `FEATURES` (all 13 features in clear Indonesian copy).

- [ ] **Step 5: Run test to verify it passes**
  Run: `npx vitest run src/data/features.test.js`
  Expected: PASS (2/2 tests green).

---

### Task 2: Interactive Dynamic Island Demo (`IslandDemo`)

**Files:**
- Create: `src/components/IslandDemo/modes/RobotMode.jsx`
- Create: `src/components/IslandDemo/modes/MusicMode.jsx`
- Create: `src/components/IslandDemo/modes/MeetingMode.jsx`
- Create: `src/components/IslandDemo/modes/PrayerMode.jsx`
- Create: `src/components/IslandDemo/modes/EyeRestMode.jsx`
- Create: `src/components/IslandDemo/modes/PomodoroMode.jsx`
- Create: `src/components/IslandDemo/modes/ShelfShareMode.jsx`
- Create: `src/components/IslandDemo/modes/ClipboardMode.jsx`
- Create: `src/components/IslandDemo/modes/CaptureMode.jsx`
- Create: `src/components/IslandDemo/modes/AgendaNotifMode.jsx`
- Create: `src/components/IslandDemo/DynamicIsland.jsx`
- Create: `src/components/IslandDemo/IslandDemoSection.jsx`
- Test: `src/components/IslandDemo/IslandDemoSection.test.jsx`

**Interfaces:**
- Consumes: `DEMO_MODES` from `src/data/features.js`
- Produces:
  - `IslandDemoSection({ activeMode, onModeChange })` — renders the interactive Windows 11 desktop preview frame with the live `DynamicIsland` capsule at top center, expand/collapse toggle, and responsive mode switcher dock below.

- [ ] **Step 1: Write the failing test in `src/components/IslandDemo/IslandDemoSection.test.jsx`**

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import IslandDemoSection from './IslandDemoSection';

function DemoHarness({ initialMode = 'robot' }) {
  const [mode, setMode] = useState(initialMode);
  return <IslandDemoSection activeMode={mode} onModeChange={setMode} />;
}

describe('IslandDemoSection', () => {
  it('switches modes via the mode dock and renders interactive controls', () => {
    render(<DemoHarness initialMode="robot" />);
    expect(screen.getByTestId('island-capsule')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Pomodoro/i }));
    expect(screen.getByText('25:00')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Mulai/i }));
    expect(screen.getByRole('button', { name: /Jeda/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mode Rapat/i }));
    const micBtn = screen.getByRole('button', { name: /Bisukan Mikrofon/i });
    fireEvent.click(micBtn);
    expect(screen.getByRole('button', { name: /Aktifkan Mikrofon/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Clipboard/i }));
    const copyBtns = screen.getAllByRole('button', { name: /Salin/i });
    fireEvent.click(copyBtns[0]);
    expect(screen.getByText(/Tersalin/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run src/components/IslandDemo/IslandDemoSection.test.jsx`
  Expected: FAIL (module not found).

- [ ] **Step 3: Implement the 10 mode components**
  Build each mode under `src/components/IslandDemo/modes/`:
  - `RobotMode.jsx`: Animated cute robot eyes that track pointer coordinates inside the desktop preview, blink periodically, and cycle expressions (Senang, Kaget, Mengantuk, Cinta) on click.
  - `MusicMode.jsx`: Album art badge, track title/artist, play/pause button, live progress bar, and synchronized lyrics highlighting the active line. Clean up `setInterval` on unmount.
  - `MeetingMode.jsx`: Active call badge (e.g. "Google Meet · 18:42"), toggleable mic (`Bisukan Mikrofon` / `Aktifkan Mikrofon`), camera toggle, and Do Not Disturb toggle.
  - `PrayerMode.jsx`: Countdown to next prayer time (e.g. Ashar), 5-time schedule pills (Subuh, Dzuhur, Ashar, Maghrib, Isya), and "Simulasi Adzan" toggle banner.
  - `EyeRestMode.jsx`: 20-20-20 rule reminder with interactive 20-second countdown timer (`Mulai Istirahat 20d` / `Selesai`). Clean up interval on unmount.
  - `PomodoroMode.jsx`: Working `25:00` countdown timer with `Mulai` / `Jeda`, `Reset`, and mode pill (`Fokus 25m` / `Istirahat 5m`). Clean up interval on unmount.
  - `ShelfShareMode.jsx`: Temporary file shelf with 2 sample files, `+ Tambah File Contoh` button, remove button, and `Kirim ke HP` tab showing a crisp SVG QR code + local Wi-Fi transfer link.
  - `ClipboardMode.jsx`: 3 realistic recent clipboard snippets with 1-click `Salin` button (safe `navigator.clipboard?.writeText` with fallback) showing `Tersalin` badge.
  - `CaptureMode.jsx`: Quick `Tangkap Layar` trigger (shows flash & saved toast) + `Rekam Layar` toggle with live elapsed `00:00` red recording indicator. Clean up interval on unmount.
  - `AgendaNotifMode.jsx`: Today's upcoming agenda items + interactive compact message notification preview (expandable/collapsible with `Salin` & `Tandai Dibaca`).

- [ ] **Step 4: Implement `DynamicIsland.jsx` and `IslandDemoSection.jsx`**
  `DynamicIsland.jsx` renders the sleek black pill (`data-testid="island-capsule"`) with smooth `.island-spring` expansion/collapse between compact pill state and rich expanded state, adapting width/height per mode. `IslandDemoSection.jsx` wraps it inside a subtle Windows 11 desktop preview (wallpaper glow, minimal taskbar at bottom, pointer tracking passed to `RobotMode`) plus a scrollable/wrappable mode selector bar underneath.

- [ ] **Step 5: Run test to verify it passes**
  Run: `npx vitest run src/components/IslandDemo/IslandDemoSection.test.jsx`
  Expected: PASS.

---

### Task 3: Landing Sections & Full App Assembly

**Files:**
- Create: `src/components/Navbar.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/FeaturesSection.jsx`
- Create: `src/components/DownloadSection.jsx`
- Create: `src/components/RequirementsSection.jsx`
- Create: `src/components/SupportSection.jsx`
- Create: `src/components/Footer.jsx`
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: `SITE_CONFIG` (`src/config/siteConfig.js`), `FEATURES` (`src/data/features.js`), `IslandDemoSection` (`src/components/IslandDemo/IslandDemoSection.jsx`)
- Produces: Complete `App` component coordinating `activeMode` state between `FeaturesSection` ("Coba di Demo") and `IslandDemoSection`.

- [ ] **Step 1: Write the failing test in `src/App.test.jsx`**

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { FEATURES } from './data/features';

describe('BeroLand Landing Page', () => {
  it('renders all 13 features, download options, requirements, SmartScreen, auto-update, and community links', () => {
    render(<App />);

    expect(screen.getAllByText(/BeroLand/i).length).toBeGreaterThan(0);

    for (const feature of FEATURES) {
      expect(screen.getByText(feature.title)).toBeInTheDocument();
    }

    expect(screen.getByText(/Installer/i)).toBeInTheDocument();
    expect(screen.getByText(/Portable/i)).toBeInTheDocument();
    expect(screen.getByText(/Windows 10/i)).toBeInTheDocument();
    expect(screen.getByText(/Windows 11/i)).toBeInTheDocument();
    expect(screen.getByText(/SmartScreen/i)).toBeInTheDocument();
    expect(screen.getByText(/Pembaruan Otomatis/i)).toBeInTheDocument();

    expect(screen.getAllByRole('link', { name: /Releases/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /Issues/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /Donasi|Dukung/i }).length).toBeGreaterThan(0);
  });

  it('activates the matching demo mode when clicking Coba di Demo on a feature card', () => {
    render(<App />);
    const tryButtons = screen.getAllByRole('button', { name: /Coba di Demo/i });
    expect(tryButtons.length).toBe(13);
    fireEvent.click(tryButtons[5]); // Timer & Pomodoro
    expect(screen.getByText('25:00')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run src/App.test.jsx`
  Expected: FAIL.

- [ ] **Step 3: Implement all landing components and `src/App.jsx`**
  - `Navbar.jsx`: Sticky translucent bar with BeroLand logo mark, anchor links (`Demo`, `Fitur`, `Unduh`, `Persyaratan`, `Komunitas`), mobile menu toggle, and primary `Unduh` button.
  - `Hero.jsx`: Clean headline, concise Indonesian subtitle explaining BeroLand for Windows 10 & 11, primary CTA (`Unduh untuk Windows`) + secondary CTA (`Lihat Releases`), and embeds `IslandDemoSection` directly in view.
  - `FeaturesSection.jsx`: Bento/grid layout displaying all 13 features from `FEATURES`, category filter pills (Semua, Produktivitas, Utilitas, Keseharian), and a `Coba di Demo` button on every card that activates the mode and scrolls smoothly to `#demo`.
  - `DownloadSection.jsx`: Clear two-column comparison for **Installer (`.exe`)** (Direkomendasikan, auto-update, Start Menu) and **Portable (`.zip`)** (Tanpa instalasi, langsung jalan), reading version/size/URLs from `SITE_CONFIG`, plus a link to `SITE_CONFIG.links.releases`.
  - `RequirementsSection.jsx`: Three clean cards/panels:
    1. **Persyaratan Windows 10 & Windows 11** (Windows 10 versi 1903+ / Windows 11 64-bit, RAM 4 GB+, ~150 MB ruang kosong, dukungan DPI tinggi & multi-monitor).
    2. **Catatan Windows SmartScreen** (penjelasan singkat & transparan soal aplikasi independen + langkah *More info -> Run anyway*).
    3. **Pembaruan Otomatis** (cek rilis berkala di latar belakang, pasang pembaruan tanpa reset pengaturan untuk versi Installer; pembaruan manual lewat Releases untuk Portable).
  - `SupportSection.jsx`: Warm, clean community & support strip with cards/links to **Releases**, **Issues**, and **Dukungan Donasi** (from `SITE_CONFIG.links`).
  - `Footer.jsx`: Minimal footer with BeroLand branding, quick anchors, and external links.
  - `App.jsx`: Holds `activeMode` state (default `'robot'`), passes `onSelectDemoMode` to `FeaturesSection` which sets `activeMode` and scrolls `#demo` into view cleanly.

- [ ] **Step 4: Run all tests to verify they pass**
  Run: `npx vitest run`
  Expected: PASS (all test files green).

---

### Task 4: Production Build & Browser Visual Verification

**Files:**
- Verify: `dist/` build output and live rendered page

- [ ] **Step 1: Run production build**
  Run: `npm run build`
  Expected: Clean exit 0 with bundled assets in `dist/` and zero warnings/errors.

- [ ] **Step 2: Run full test suite**
  Run: `npx vitest run`
  Expected: All tests PASS.

- [ ] **Step 3: Visually verify the live app**
  Start `npm run preview` (or dev server) and verify the rendered page in desktop and mobile layouts, confirming the interactive Dynamic Island capsule, all 13 features, download cards, requirements/SmartScreen/auto-update notes, and links work cleanly with no layout overflow or console errors.
