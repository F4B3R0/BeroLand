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
