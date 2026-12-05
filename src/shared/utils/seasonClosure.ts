import { useEffect, useState } from 'react';

export const SEASON_CLOSE_AT = Date.parse('2026-12-05T17:00:00Z');
export const seasonClosed = (now = Date.now()) => now >= SEASON_CLOSE_AT;
export const SEASON_CLOSED_MESSAGE = 'Season 2 has ended. The BRND archive remains available.';

export const useSeasonClosed = () => {
  const [closed, setClosed] = useState(seasonClosed);
  useEffect(() => {
    if (closed) return;
    const timer = window.setTimeout(() => setClosed(seasonClosed()), Math.max(0, SEASON_CLOSE_AT - Date.now()));
    const refresh = () => setClosed(seasonClosed());
    window.addEventListener('focus', refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', refresh);
    };
  }, [closed]);
  return closed;
};
