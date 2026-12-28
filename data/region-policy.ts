// Cairn region pointcrawl policy constants (pack-authored policy, not rulebook text; pure data, type-only imports; R6-guarded).
// Watch formula and getting-lost thresholds follow players-guide/procedures.md; the terrain-weighted event table is pack policy,
// with the documented deviation from the rulebook Wilderness Events d6 identity table (perilous omits Discovery).
import type { CairnDistance, CairnPath, TerrainDifficulty } from '../types';

/** Distance watch penalty (procedures.md Path Distance: short +1 / medium +2 / long +3). */
export const WATCH_PENALTY_DISTANCE: Record<CairnDistance, number> = { short: 1, medium: 2, long: 3 };
/** Path difficulty watch penalty (procedures.md Path Difficulty: road 0 / trail +1 / wilderness +2). */
export const WATCH_PENALTY_PATH: Record<CairnPath, number> = { road: 0, trail: 1, wilderness: 2 };
/** Terrain difficulty watch penalty (procedures.md Terrain Difficulty: easy 0 / tough +1 / perilous +2). */
export const WATCH_PENALTY_TERRAIN: Record<TerrainDifficulty, number> = { easy: 0, tough: 1, perilous: 2 };

/** Getting-lost thresholds (procedures.md: road none / trail 2-in-6 / wilderness 3-in-6). */
export const LOST_ON: Record<CairnPath, number> = { road: 0, trail: 2, wilderness: 3 };

/** Newly rolled region POI count range (WG p.21: 1 Heart + 3-8 d6 sites = 4-9 POIs). */
export const POI_COUNT: [number, number] = [4, 9];
/** Legacy seed normalization minimum (accepts 4-9 POIs for backward compat with legacy 4-5 POI test seeds). */
export const REGION_MIN_SEED_POIS = 4;
/** Upper bound delta for route count: routes.length in [pois-1, pois+3]. */
export const MAX_ROUTES_DELTA = 3;
/** Daily watch budget (used for facts/narration only; night travel mechanics are P1). */
export const WATCHES_PER_DAY = 3;

/**
 * Terrain-weighted event table (pack policy): easy preserves the d6 identity table; tough/perilous use d8.
 * All 6 event types remain reachable on tough; perilous trades Discovery (6) for higher Encounter odds (deviation documented).
 */
export const TERRAIN_EVENT_TABLE: Record<TerrainDifficulty, { die: 'd6' | 'd8'; roll: [number, number]; event: number }[]> = {
  easy: [
    { die: 'd6', roll: [1, 1], event: 1 },
    { die: 'd6', roll: [2, 2], event: 2 },
    { die: 'd6', roll: [3, 3], event: 3 },
    { die: 'd6', roll: [4, 4], event: 4 },
    { die: 'd6', roll: [5, 5], event: 5 },
    { die: 'd6', roll: [6, 6], event: 6 },
  ],
  tough: [
    { die: 'd8', roll: [1, 2], event: 1 },
    { die: 'd8', roll: [3, 4], event: 2 },
    { die: 'd8', roll: [5, 5], event: 3 },
    { die: 'd8', roll: [6, 6], event: 4 },
    { die: 'd8', roll: [7, 7], event: 5 },
    { die: 'd8', roll: [8, 8], event: 6 },
  ],
  perilous: [
    { die: 'd8', roll: [1, 3], event: 1 },
    { die: 'd8', roll: [4, 5], event: 2 },
    { die: 'd8', roll: [6, 6], event: 3 },
    { die: 'd8', roll: [7, 7], event: 4 },
    { die: 'd8', roll: [8, 8], event: 5 },
  ],
};
