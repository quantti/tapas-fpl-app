import { getBranding } from './config/branding';

export const BRANDING = getBranding(import.meta.env);

// App configuration
// League IDs per season (database season ID -> FPL classic league ID)
// Current FPL season (2026-27 season = ID 2 in our database)
export const CURRENT_SEASON_ID = 2;

// League IDs per season (database season ID -> FPL classic league ID)
export const LEAGUE_IDS: Record<number, number> = {
  1: 242017, // 2025/26
  2: 101407, // 2026/27
};
export const LEAGUE_ID = LEAGUE_IDS[CURRENT_SEASON_ID] ?? 101407;

// Season labels for display (database season ID -> label)
export const SEASON_LABELS: Record<number, string> = {
  1: '2025/26',
  2: '2026/27',
};

// Refresh intervals (in milliseconds)
export const LIVE_REFRESH_INTERVAL = 60_000; // 1 minute during live games
export const IDLE_REFRESH_INTERVAL = 300_000; // 5 minutes when no games

/**
 * Cache time constants (in milliseconds)
 * Use these instead of inline calculations like `5 * 60 * 1000`
 */
export const CACHE_TIMES = {
  ONE_MINUTE: 60_000,
  FIVE_MINUTES: 5 * 60_000,
  TEN_MINUTES: 10 * 60_000,
  THIRTY_MINUTES: 30 * 60_000,
  ONE_HOUR: 60 * 60_000,
} as const;
