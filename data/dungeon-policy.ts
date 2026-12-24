// Cairn dungeon pointcrawl policy constants (pack-authored policy, not rulebook text; pure data, type-only imports; R6-guarded).
// Room count 5-7 is a deliberate reduction from "Roll 6-20 d6" (dungeon-seeds.md Create the Map), matching the region POI 4-6 cap.
// Passage count upper bound delta and the standard-heavy / conditional / hidden die buckets are pack policy.
import type { DungeonPassageKind } from '../types';

/** Dungeon room count range (1 entrance + 4-6 chambers). */
export const DUNGEON_ROOM_COUNT: [number, number] = [5, 7];
/** Upper bound delta for passage count: passages.length in [rooms-1, rooms+2]. */
export const DUNGEON_MAX_PASSAGES_DELTA = 2;
/** Bounded retry cap when a generated room name (roomTypeIdx) collides. */
export const DUNGEON_NAME_RETRIES = 20;

/** Passage kind die buckets (d6: 1-4 standard / 5 conditional / 6 hidden; pack frequency policy for WG Path Types). */
export const DUNGEON_PASSAGE_KIND_DIE: { roll: [number, number]; kind: DungeonPassageKind }[] = [
  { roll: [1, 4], kind: 'standard' },
  { roll: [5, 5], kind: 'conditional' },
  { roll: [6, 6], kind: 'hidden' },
];
