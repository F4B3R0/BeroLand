import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { FEATURES } from './data/features';

describe('BeroLand Landing Page', () => {
  it('renders all 13 features, download options, requirements, SmartScreen, auto-update, and community links', () => {
    render(<App />);

    expect(screen.getAllByText(/BeroLand/i).length).toBeGreaterThan(0);

    for (const feature of FEATURES) {
      expect(
        screen.getByRole('heading', { name: feature.title }),
      ).toBeInTheDocument();
    }

    expect(screen.getAllByText(/Installer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Portable/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Windows 10/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Windows 11/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/SmartScreen/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Pembaruan Otomatis/i).length).toBeGreaterThan(0);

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

  it('sets target=_blank and rel=noopener noreferrer on all external links', () => {
    render(<App />);
    const externalLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.startsWith('http'));
    expect(externalLinks.length).toBeGreaterThanOrEqual(5);
    for (const link of externalLinks) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
    }
  });
});
