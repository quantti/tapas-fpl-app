export function getBranding(env: Record<string, string | undefined>) {
  return {
    leagueName: env.VITE_LEAGUE_NAME?.trim() || 'FPL League',
    ownerName: env.VITE_OWNER_NAME?.trim() || '',
  };
}
