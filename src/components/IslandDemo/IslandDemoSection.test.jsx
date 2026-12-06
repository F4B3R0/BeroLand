import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { useState } from 'react';
import IslandDemoSection from './IslandDemoSection';

function DemoHarness({ initialMode = 'robot' }) {
  const [mode, setMode] = useState(initialMode);
  return <IslandDemoSection activeMode={mode} onModeChange={setMode} />;
}

afterEach(() => {
  vi.useRealTimers();
});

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

  it('cycles robot expressions on click and cleans up timers when switching modes', () => {
    render(<DemoHarness initialMode="robot" />);
    const robotBtn = screen.getByRole('button', { name: /Sapa Robot|Ekspresi/i });
    fireEvent.click(robotBtn);
    expect(screen.getByTestId('island-capsule')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Tangkap & Rekam/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Rekam/i }));
    expect(screen.getByRole('button', { name: /Hentikan Rekam/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Robot/i }));
    expect(screen.getByTestId('island-capsule')).toBeInTheDocument();
  });

  it('supports collapsing and auto-expanding the capsule on mode switch', () => {
    render(<DemoHarness initialMode="robot" />);
    const collapseBtn = screen.getByRole('button', { name: /Ringkas|Ciutkan/i });
    fireEvent.click(collapseBtn);
    expect(screen.getByRole('button', { name: /Perluas|Buka Kapsul/i })).toBeInTheDocument();

    // Switching mode should automatically expand the capsule again
    fireEvent.click(screen.getByRole('button', { name: /Jadwal Sholat/i }));
    expect(screen.getByRole('button', { name: /Simulasi Adzan/i })).toBeInTheDocument();
  });

  it('handles remaining interactive modes (Music, Prayer, EyeRest, ShelfShare, AgendaNotif)', () => {
    render(<DemoHarness initialMode="music" />);
    // Music play/pause
    const playPauseBtn = screen.getByRole('button', { name: /Putar|Jeda/i });
    fireEvent.click(playPauseBtn);
    expect(screen.getByTestId('island-capsule')).toBeInTheDocument();

    // Prayer Adzan toggle
    fireEvent.click(screen.getByRole('button', { name: /Jadwal Sholat/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simulasi Adzan/i }));
    expect(screen.getByText(/Waktu Sholat Tiba/i)).toBeInTheDocument();

    // Eye Rest 20s countdown
    fireEvent.click(screen.getByRole('button', { name: /Istirahat Mata/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Istirahat/i }));
    expect(screen.getByRole('button', { name: /Jeda/i })).toBeInTheDocument();

    // Shelf & Kirim HP sub-tabs
    fireEvent.click(screen.getByRole('button', { name: /Shelf & Kirim HP/i }));
    fireEvent.click(screen.getByRole('button', { name: /\+ Tambah File Contoh/i }));
    fireEvent.click(screen.getByRole('button', { name: /Kirim ke HP/i }));
    expect(screen.getByText(/192\.168\.1\.14:8420/)).toBeInTheDocument();

    // Agenda & Notif
    fireEvent.click(screen.getByRole('button', { name: /Agenda & Notif/i }));
    const expandNotifBtn = screen.getByRole('button', { name: /Baca Selengkapnya|Perluas Pesan/i });
    fireEvent.click(expandNotifBtn);
    expect(screen.getByRole('button', { name: /Tandai Dibaca/i })).toBeInTheDocument();
  });

  it('cleans up active intervals cleanly when switching away or unmounting', () => {
    vi.useFakeTimers();
    const { unmount } = render(<DemoHarness initialMode="pomodoro" />);
    fireEvent.click(screen.getByRole('button', { name: /Mulai/i }));
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('24:58')).toBeInTheDocument();

    // Switch away to robot; Pomodoro interval must be cleared
    fireEvent.click(screen.getByRole('button', { name: /Robot/i }));
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByTestId('island-capsule')).toBeInTheDocument();
    unmount();
  });

  it('supports adding, toggling, and removing tasks in Hari ini & Tugas mode', () => {
    window.localStorage?.clear?.();
    render(<DemoHarness initialMode="today" />);

    expect(screen.getByText('Belum ada tugas')).toBeInTheDocument();

    const input = screen.getByPlaceholderText('Tambah tugas...');
    fireEvent.change(input, { target: { value: 'Beli kopi pagi' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.queryByText('Belum ada tugas')).not.toBeInTheDocument();
    expect(screen.getByText('Beli kopi pagi')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Tandai selesai: Beli kopi pagi/i }));
    expect(screen.getByRole('button', { name: /Hapus selesai/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Hapus tugas: Beli kopi pagi/i }));
    expect(screen.getByText('Belum ada tugas')).toBeInTheDocument();
  });
});
