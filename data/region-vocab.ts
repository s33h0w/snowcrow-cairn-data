// Full Cairn 2e region vocabulary projections backed by verbatim setting-seeds.ts tables (pure data, R6-guarded).
// Upgraded in Item 202 Wave 2 from 6-8 word slices to full 20/20 upstream tables while keeping legacy HEART_NAMES fallback.
// Strictly zero CJK (player-visible EN zero-CJK invariant).
import type { CairnPoiKind, TerrainDifficulty } from '../types';
import { PATH_FEATURES_FULL, SETTING_POI_TABLES, TOPOGRAPHY_TABLES } from './setting-seeds';

/** Full terrain word pools per difficulty tier (20 words each, verbatim from setting-seeds.md). */
export const TERRAIN_WORDS: Record<TerrainDifficulty, string[]> = {
  easy: TOPOGRAPHY_TABLES.easy.map((r) => r.terrain),
  tough: TOPOGRAPHY_TABLES.tough.map((r) => r.terrain),
  perilous: TOPOGRAPHY_TABLES.perilous.map((r) => r.terrain),
};

/** Legacy Heart base-type pool (used for legacy seeds without ecosystem procedural naming). */
export const HEART_NAMES: string[] = ['Hamlet', 'Hold', 'Steading', 'Crossroads', 'Hearth', 'Village'];

/** Full 20/20 POI word lists per category (verbatim from setting-seeds.md). */
export const POI_VOCAB: Record<Exclude<CairnPoiKind, 'heart'>, { names: string[]; features: string[] }> = {
  settlement: { names: [...SETTING_POI_TABLES.settlement.types], features: [...SETTING_POI_TABLES.settlement.features] },
  waypoint: { names: [...SETTING_POI_TABLES.waypoint.types], features: [...SETTING_POI_TABLES.waypoint.features] },
  curiosity: { names: [...SETTING_POI_TABLES.curiosity.types], features: [...SETTING_POI_TABLES.curiosity.features] },
  lair: { names: [...SETTING_POI_TABLES.lair.types], features: [...SETTING_POI_TABLES.lair.features] },
  dungeon: { names: [...SETTING_POI_TABLES.dungeon.types], features: [...SETTING_POI_TABLES.dungeon.features] },
};

/** Feature pool for the Heart POI (reuses full 20 settlement features; Heart nameIdx indexes HEART_NAMES). */
export const HEART_FEATURES: string[] = POI_VOCAB.settlement.features;

/** Full 20/20 Path Features word lists (Feature + Condition columns, verbatim from setting-seeds.md). */
export const PATH_FEATURES: { features: string[]; conditions: string[] } = {
  features: PATH_FEATURES_FULL.map((r) => r.feature),
  conditions: PATH_FEATURES_FULL.map((r) => r.condition),
};
