import { afterEach, describe, expect, it, vi } from 'vitest';

import { getBranding } from './branding';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('getBranding', () => {
  it('connects Vite environment settings to the shared app config', async () => {
    vi.stubEnv('VITE_LEAGUE_NAME', 'Example League');
    vi.stubEnv('VITE_OWNER_NAME', 'Example Owner');
    const { BRANDING } = await import('src/config');
    expect(BRANDING).toEqual({ leagueName: 'Example League', ownerName: 'Example Owner' });
  });
  it('uses generic defaults without personal settings', () => {
    expect(getBranding({})).toEqual({ leagueName: 'FPL League', ownerName: '' });
  });

  it('reads display names from environment settings', () => {
    expect(
      getBranding({ VITE_LEAGUE_NAME: ' Example League ', VITE_OWNER_NAME: ' Example Owner ' })
    ).toEqual({ leagueName: 'Example League', ownerName: 'Example Owner' });
  });

  it('treats whitespace-only settings as unset', () => {
    expect(getBranding({ VITE_LEAGUE_NAME: ' ', VITE_OWNER_NAME: ' ' })).toEqual({
      leagueName: 'FPL League',
      ownerName: '',
    });
  });
});
