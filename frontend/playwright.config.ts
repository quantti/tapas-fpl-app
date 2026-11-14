import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    baseURL: 'http://localhost:4173',
    trace: 'on-first-retry',
    // Use Chromium for all tests
    ...devices['Desktop Chrome'],
  },

  // Build and serve production bundle for tests
  // This ensures no dev-only features (like React Query Devtools) appear in screenshots
  webServer: {
    command: 'npm run build && npm run preview',
    env: { VITE_LEAGUE_NAME: 'FPL League', VITE_OWNER_NAME: '' },
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
