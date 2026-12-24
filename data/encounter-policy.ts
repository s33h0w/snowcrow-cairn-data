// Cairn 2e encounter-generation policy constants (pack-authored policy, not rulebook text; pure data, zero imports).
// Engine-driven encounter events use a threat mask to exclude lethal groups; Forest Seeds d20 tables are deferred (P1).
// Upstream has no generic encounter table, so encounters roll Monster Categories (d20 group -> monster within group).
// Runtime draw/quantity helpers live in runtime/encounter-policy.ts; all group names must exist in data/bestiary.ts GROUPS.

/** Monster Categories d20 order (CN-p137-01, 1-indexed): 1 Avian ... 20 Unusual. GROUPS is keyed by name; this records d20 order. */
export const MONSTER_CATEGORIES: readonly string[] = [
  'Avian', 'Beast', 'Behemoth', 'Construct', 'Demon', 'Extraplanar', 'Fey', 'Giant', 'Goblinoid', 'Humanoid',
  'Hybrid', 'Incorporeal', 'Insectoid', 'Lizard', 'Magical', 'Mythical', 'Plant', 'Shape Shifter', 'Undead', 'Unusual',
];

/** Threat mask: exclude extreme/lethal groups (Behemoth, Giant, Extraplanar, Demon, Avian). */
export const FORBIDDEN_GROUPS: readonly string[] = ['Behemoth', 'Giant', 'Extraplanar', 'Demon', 'Avian'];

/** Fallback group per setting after bounded retries are exhausted. */
export const FALLBACK_GROUP: Record<'dungeon' | 'wilderness', string> = { dungeon: 'Humanoid', wilderness: 'Beast' };

/** Bounded retry cap for the threat mask to prevent stalling on rare sequences. */
export const MAX_CATEGORY_RETRIES = 4;

/** Band monsters ("groups of four/three or more" in flavor): roll d4+2; other social monsters d4; detachment always 1. */
export const BAND_MONSTERS: ReadonlySet<string> = new Set(['acolyte', 'bandit', 'skeleton', 'gnoll']);

/** Pacing constants: dungeon non-travel time-consuming intents (search/rest) trigger Dungeon Events every 3rd action (travel always rolls). */
export const DUNGEON_EVENT_EVERY = 3;
/** Default wilderness getting-lost threshold (Trail 2-in-6, CN-p033-04; dynamic path/terrain/weather inputs are P1). */
export const GETTING_LOST_ON_TRAIL = 2;
