// Barrel combining all 100 Cairn 2e d100 Spellbooks (rolls 1-100; pure static data, R6-guarded).
// Source: wardens-guide/spellbooks.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Strictly zero CJK across every byte. Data-internal value imports are permitted by R6.
import { SPELLBOOKS_A, type SpellDuration, type SpellTag, type SpellTarget, type SpellbookEntry } from './spellbooks-a';
import { SPELLBOOKS_B } from './spellbooks-b';

export type { SpellDuration, SpellTag, SpellTarget, SpellbookEntry };
export { SPELLBOOKS_A, SPELLBOOKS_B };

/** All 100 Cairn 2e Spellbooks ordered by d100 roll 1..100. */
export const SPELLBOOKS_FULL: readonly SpellbookEntry[] = [...SPELLBOOKS_A, ...SPELLBOOKS_B];
