// Barrel combining all 100 Simplified Chinese Cairn 2e d100 Spellbooks (rolls 1-100; pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made. Comments are strictly English-only.
import { ZH_SPELLBOOKS_A, type ZhSpellbookEntry } from './spellbooks-a';
import { ZH_SPELLBOOKS_B } from './spellbooks-b';

export type { ZhSpellbookEntry };
export { ZH_SPELLBOOKS_A, ZH_SPELLBOOKS_B };

/** All 100 Cairn 2e Spellbooks in Simplified Chinese ordered by d100 roll 1..100. */
export const ZH_SPELLBOOKS_FULL: readonly ZhSpellbookEntry[] = [...ZH_SPELLBOOKS_A, ...ZH_SPELLBOOKS_B];
