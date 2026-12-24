// Pack-authored simplified word lists for Cairn region generation (pure data, type-only imports; R6-guarded).
// These are reduced subsets of the Setting Seeds d20 tables, not verbatim upstream transcriptions.
// Faithful transcriptions live in setting-seeds.ts; kept separate for clean CC BY-SA 4.0 provenance and "changes were made" notices.
// Strictly zero CJK (player-visible EN zero-CJK invariant).
import type { CairnPoiKind, TerrainDifficulty } from '../types';

/** Simplified terrain words per difficulty tier (6 words each, subset of setting-seeds.md terrain d20 tables). */
export const TERRAIN_WORDS: Record<TerrainDifficulty, string[]> = {
  easy: ['Bluffs', 'Dells', 'Farmlands', 'Grasslands', 'Lowlands', 'Meadows'],
  tough: ['Barrens', 'Canyons', 'Deserts', 'Forests', 'Hills', 'Woodlands'],
  perilous: ['Bogs', 'Caverns', 'Cliffs', 'Mountains', 'Swamps', 'Wastelands'],
};

/** Heart name pool (separate from other POI categories to avoid collisions; generation also deduplicates). */
export const HEART_NAMES: string[] = ['Hamlet', 'Hold', 'Steading', 'Crossroads', 'Hearth', 'Village'];

/** Simplified POI word lists (8 names + 6 features per category, subset of setting-seeds.md d20 tables). */
export const POI_VOCAB: Record<Exclude<CairnPoiKind, 'heart'>, { names: string[]; features: string[] }> = {
  settlement: {
    names: ['Academy', 'Caravan', 'Citadel', 'Commune', 'Farmstead', 'Hamlet', 'Outpost', 'Village'],
    features: ['Built Atop Ruins', 'Close-Knit', 'Trading Hub', 'Divided', 'Impregnable', 'Steeped in Tradition'],
  },
  waypoint: {
    names: ['Archive', 'Bazaar', 'Beacon Tower', 'Cabin', 'Campground', 'Inn', 'Sanctuary', 'Watchtower'],
    features: ['A Haven for Outcasts', 'Built on Sacred Grounds', 'Distrustful Occupants', 'Host to a Renowned Artisan', 'Reclusive Occupants', 'Popular Pilgrim Destination'],
  },
  curiosity: {
    names: ['Ancient Tree', 'Broken Tower', 'Crystal Spire', 'Echoing Fields', 'Enormous Footprint', 'Petrified Trees', 'Singing Stones', 'Sunken City'],
    features: ['Abandoned Vessel', 'Cult Ritual Site', 'Edible Fungus', 'Illusory', 'Perpetual Mist', 'Site of Ancient Battle'],
  },
  lair: {
    names: ['Abandoned Tower', 'Ancient Prison', 'Collapsed Mine', 'Colossal Hive', 'Crumbling Fort', 'Forgotten Graveyard', 'Hollow Obelisk', 'Rotted Mill'],
    features: ['Abandoned', 'At Crossroads', 'Baited Entrance', 'Faction Hideout', 'Scavengers Prowl', 'Something Sleeps'],
  },
  dungeon: {
    names: ['Burial Ground', 'Cave', 'Crypt', 'Laboratory', 'Mine', 'Ruined City', 'Temple', 'Tomb'],
    features: ['Abandoned', 'Burnt', 'Collapsed', 'Flooded', 'Overgrown', 'Sealed'],
  },
};

/** Feature pool for the Heart POI (reuses settlement features; Heart nameIdx indexes HEART_NAMES). */
export const HEART_FEATURES: string[] = POI_VOCAB.settlement.features;

/** Simplified path feature word lists (8 features + 8 conditions, subset of setting-seeds.md Path Features d20 tables). */
export const PATH_FEATURES: { features: string[]; conditions: string[] } = {
  features: ['Abandoned Fields', 'Buried Charms', 'Constant Patrols', 'Frequent Pilgrims', 'Mile Markers', 'Overgrown', 'Rusted Tools', 'Twisted'],
  conditions: ['Bandit Ambushes', 'Confusing to Navigate', 'Dense Bramble', 'Night Predators', 'Steep Climb', 'Uneven, Soggy Ground', 'Thick Evening Mist', 'Erratic Weather'],
};
