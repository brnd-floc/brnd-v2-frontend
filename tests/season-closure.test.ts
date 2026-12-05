import { describe, expect, test } from 'bun:test';
import { SEASON_CLOSE_AT, seasonClosed } from '../src/shared/utils/seasonClosure';

describe('Season 2 cutoff', () => {
  test('scheduled cutoff is 17:00 UTC', () => {
    expect(new Date(SEASON_CLOSE_AT).toISOString()).toBe('2026-12-05T17:00:00.000Z');
    expect(seasonClosed(SEASON_CLOSE_AT - 1)).toBe(false);
    expect(seasonClosed(SEASON_CLOSE_AT)).toBe(true);
  });
});
