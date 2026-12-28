// Single source of truth for Cairn intent vocabulary IDs (pure data, zero imports).
// Keeps three sites aligned: INTENT_VOCABULARY.proposals in cairn.mjs, intent triggers in rules/, and entries in data/actions.ts.
// validate-pack enforces vocabulary closure and zero orphan actions.
export const INTENT_KINDS = [
  'save', 'attack', 'cast', 'search', 'rest', 'travel', 'use-item',
  'examine', 'consult', 'chatter', 'trade', 'inventory', 'hire', 'command', 'fate',
] as const;

export type CairnIntentKind = (typeof INTENT_KINDS)[number];

export const INTENT_SAVE: CairnIntentKind = 'save';
export const INTENT_ATTACK: CairnIntentKind = 'attack';
export const INTENT_CAST: CairnIntentKind = 'cast';
export const INTENT_SEARCH: CairnIntentKind = 'search';
export const INTENT_REST: CairnIntentKind = 'rest';
export const INTENT_TRAVEL: CairnIntentKind = 'travel';
export const INTENT_USE_ITEM: CairnIntentKind = 'use-item';
export const INTENT_EXAMINE: CairnIntentKind = 'examine';
export const INTENT_CONSULT: CairnIntentKind = 'consult';
export const INTENT_CHATTER: CairnIntentKind = 'chatter';
export const INTENT_TRADE: CairnIntentKind = 'trade';
export const INTENT_INVENTORY: CairnIntentKind = 'inventory';
export const INTENT_HIRE: CairnIntentKind = 'hire';
export const INTENT_COMMAND: CairnIntentKind = 'command';
export const INTENT_FATE: CairnIntentKind = 'fate';
