// Aggregator for the Cairn 2e Simplified Chinese rulebook overlay (consumed by runtime/rulebook.ts).
// Split into PG/BG/WG volumes for readable diffs; disjoint id spaces are enforced by zh-coverage L2 tests.
// Total: 274 entries (PG 88 / BG 80 / WG 106), covering the full visible referenceEntries() set (rule/table).
// Coverage, prefixes, CJK presence, EN dice preservation, and public-build denylist checks run in zh-coverage.ts.
import { ZH_RULEBOOK_PG, type ZhRulebookMap } from './rulebook-pg';
import { ZH_RULEBOOK_BG } from './rulebook-bg';
import { ZH_RULEBOOK_WG } from './rulebook-wg';

export type { ZhRulebookMap } from './rulebook-pg';

export const ZH_RULEBOOK: ZhRulebookMap = {
  ...ZH_RULEBOOK_PG,
  ...ZH_RULEBOOK_BG,
  ...ZH_RULEBOOK_WG,
};
