// Faithful Cairn 2e Setting Seeds transcription tables (pure data, type-only imports; R6-guarded).
// Source: wardens-guide/setting-seeds.md @ 6cec052c (CC BY-SA 4.0; full Culture/Resources tables + Terrain/POI Die Drop).
// Fidelity check: tests/engine/l2-rulebook/rulebook.ts verifies cells against upstream markdown when reference/ is present.
// Pack-authored simplified word lists live in region-vocab.ts to keep provenance cleanly separated for CC BY-SA 4.0 attribution.
import type { CairnPoiKind, TerrainDifficulty } from '../types';

/** Culture d20 (Character + Ambition columns, 1-indexed). */
export const CULTURE_ROWS: { roll: number; character: string; ambition: string }[] = [
  { roll: 1, character: 'Altruistic', ambition: 'Bounty' },
  { roll: 2, character: 'Artistic', ambition: 'Conquest' },
  { roll: 3, character: 'Curious', ambition: 'Control' },
  { roll: 4, character: 'Devious', ambition: 'Conversion' },
  { roll: 5, character: 'Enlightened', ambition: 'Division' },
  { roll: 6, character: 'Hardy', ambition: 'Dominance' },
  { roll: 7, character: 'Harmonious', ambition: 'Exploration' },
  { roll: 8, character: 'Inventive', ambition: 'Fealty' },
  { roll: 9, character: 'Mercantile', ambition: 'Independence' },
  { roll: 10, character: 'Nomadic', ambition: 'Knowledge' },
  { roll: 11, character: 'Reclusive', ambition: 'Natural Harmony' },
  { roll: 12, character: 'Religious', ambition: 'Peace' },
  { roll: 13, character: 'Resilient', ambition: 'Power' },
  { roll: 14, character: 'Scholarly', ambition: 'Purity' },
  { roll: 15, character: 'Stoic', ambition: 'Recognition' },
  { roll: 16, character: 'Struggling', ambition: 'Return' },
  { roll: 17, character: 'Traditional', ambition: 'Security' },
  { roll: 18, character: 'War-like', ambition: 'Stability' },
  { roll: 19, character: 'Wealthy', ambition: 'Unification' },
  { roll: 20, character: 'Xenophobic', ambition: 'Wealth' },
];

/** Resources d20 (Abundance + Scarcity columns share the same list, 1-indexed). */
export const RESOURCE_ROWS: { roll: number; abundance: string; scarcity: string }[] = [
  { roll: 1, abundance: 'Food', scarcity: 'Food' },
  { roll: 2, abundance: 'Fuel', scarcity: 'Fuel' },
  { roll: 3, abundance: 'Gemstones', scarcity: 'Gemstones' },
  { roll: 4, abundance: 'Herbs', scarcity: 'Herbs' },
  { roll: 5, abundance: 'Horses', scarcity: 'Horses' },
  { roll: 6, abundance: 'Knowledge', scarcity: 'Knowledge' },
  { roll: 7, abundance: 'Land', scarcity: 'Land' },
  { roll: 8, abundance: 'Livestock', scarcity: 'Livestock' },
  { roll: 9, abundance: 'Medicine', scarcity: 'Medicine' },
  { roll: 10, abundance: 'Ore', scarcity: 'Ore' },
  { roll: 11, abundance: 'Skilled Labor', scarcity: 'Skilled Labor' },
  { roll: 12, abundance: 'Spices', scarcity: 'Spices' },
  { roll: 13, abundance: 'Stone', scarcity: 'Stone' },
  { roll: 14, abundance: 'Textiles', scarcity: 'Textiles' },
  { roll: 15, abundance: 'Tools', scarcity: 'Tools' },
  { roll: 16, abundance: 'Trade Goods', scarcity: 'Trade Goods' },
  { roll: 17, abundance: 'Vessels', scarcity: 'Vessels' },
  { roll: 18, abundance: 'Water', scarcity: 'Water' },
  { roll: 19, abundance: 'Weapons', scarcity: 'Weapons' },
  { roll: 20, abundance: 'Wood', scarcity: 'Wood' },
];

/** Terrain Die Drop (d6 -> terrain difficulty tier). */
export const TERRAIN_DIE: { roll: [number, number]; terrain: TerrainDifficulty }[] = [
  { roll: [1, 3], terrain: 'easy' },
  { roll: [4, 5], terrain: 'tough' },
  { roll: [6, 6], terrain: 'perilous' },
];

/** POI Die Drop (d6 -> category; 1 = Waypoint or Settlement, resolved by a follow-up roll). */
export type PoiDieKind = 'settlement-or-waypoint' | 'curiosity' | 'lair' | 'dungeon';
export const POI_KIND_DIE: { roll: [number, number]; kind: PoiDieKind }[] = [
  { roll: [1, 1], kind: 'settlement-or-waypoint' },
  { roll: [2, 3], kind: 'curiosity' },
  { roll: [4, 4], kind: 'lair' },
  { roll: [5, 6], kind: 'dungeon' },
];

/** Categories directly produced by POI Die Drop (rows 2-3, 4, and 5-6). */
export const POI_DIE_KIND_SET: ReadonlySet<CairnPoiKind> = new Set(['settlement', 'waypoint', 'curiosity', 'lair', 'dungeon']);
