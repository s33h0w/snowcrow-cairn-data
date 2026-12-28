// Simplified Chinese static data for Cairn region-generation word lists (pure static data, R6-guarded).
// Backed by full 20/20 ZH_TOPOGRAPHY_TABLES, ZH_SETTING_POI_TABLES, and ZH_PATH_FEATURES_FULL.
// All code comments are strictly English (0 CJK in comments). Zero HARD_LIST / MB_NOUNS hits.
import type { CairnPoiKind, TerrainDifficulty } from '../../types';
import { ZH_PATH_FEATURES_FULL, ZH_SETTING_POI_TABLES, ZH_TOPOGRAPHY_TABLES } from './setting-seeds';

/** Full terrain word lists per difficulty tier (aligned with EN TERRAIN_WORDS, 3x20). */
export const ZH_TERRAIN_WORDS: Readonly<Record<TerrainDifficulty, readonly string[]>> = {
  easy: ZH_TOPOGRAPHY_TABLES.easy.map((r) => r.terrain),
  tough: ZH_TOPOGRAPHY_TABLES.tough.map((r) => r.terrain),
  perilous: ZH_TOPOGRAPHY_TABLES.perilous.map((r) => r.terrain),
};

/** Legacy Heart base-type pool (aligned with EN HEART_NAMES, 6 words). */
export const ZH_HEART_NAMES: readonly string[] = ['小村', '堡寨', '农庄', '十字路口', '炉火居', '村落'];

/** Full 20/20 POI word lists (aligned with EN POI_VOCAB: 20 names + 20 features per category). */
export const ZH_POI_VOCAB: Readonly<Record<Exclude<CairnPoiKind, 'heart'>, { names: readonly string[]; features: readonly string[] }>> = {
  settlement: { names: ZH_SETTING_POI_TABLES.settlement.types, features: ZH_SETTING_POI_TABLES.settlement.features },
  waypoint: { names: ZH_SETTING_POI_TABLES.waypoint.types, features: ZH_SETTING_POI_TABLES.waypoint.features },
  curiosity: { names: ZH_SETTING_POI_TABLES.curiosity.types, features: ZH_SETTING_POI_TABLES.curiosity.features },
  lair: { names: ZH_SETTING_POI_TABLES.lair.types, features: ZH_SETTING_POI_TABLES.lair.features },
  dungeon: { names: ZH_SETTING_POI_TABLES.dungeon.types, features: ZH_SETTING_POI_TABLES.dungeon.features },
};

/** Heart feature pool (reuses full 20 settlement features; Heart nameIdx indexes ZH_HEART_NAMES). */
export const ZH_HEART_FEATURES: readonly string[] = ZH_POI_VOCAB.settlement.features;

/** Full 20/20 path feature word lists (aligned with EN PATH_FEATURES: 20 features + 20 conditions). */
export const ZH_PATH_FEATURES: Readonly<{ features: readonly string[]; conditions: readonly string[] }> = {
  features: ZH_PATH_FEATURES_FULL.map((r) => r.feature),
  conditions: ZH_PATH_FEATURES_FULL.map((r) => r.condition),
};
