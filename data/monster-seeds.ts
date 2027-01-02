// Faithful Cairn 2e Creating Monsters 4x(d20x2) tables and stat benchmarks (pure static data, R6-guarded).
// Source: wardens-guide/creating-monsters.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Strictly zero CJK across every byte. All d20 lists are 0-based (roll value = index + 1).
import type { CairnAttr } from '../types';

export interface MonsterSeedTablePair {
  readonly id: 'appearance' | 'traits' | 'attacks' | 'abilities';
  readonly colALabel: string;
  readonly colBLabel: string;
  readonly colA: readonly string[];
  readonly colB: readonly string[];
}

export interface MonsterHpTier {
  readonly id: 'average' | 'hardier' | 'serious';
  readonly minHp: number;
  readonly summary: string;
}

export interface MonsterAbilityTier {
  readonly id: 'deficient' | 'weak' | 'average' | 'noteworthy' | 'legendary';
  readonly score: number;
}

export interface MoraleToWilRow {
  readonly morale: number;
  readonly wil: number;
}

export interface SavingThrowAbilityRow {
  readonly id: string;
  readonly savingThrow: string;
  readonly abilities: readonly CairnAttr[];
}

/** Monster Appearance d20 - Physique (0-based; roll = index + 1). */
export const MONSTER_APPEARANCE_PHYSIQUE: readonly string[] = [
  'Albino', 'Black', 'Crystalline', 'Emaciated', 'Eyeless',
  'Feathered', 'Gelatinous', 'Glowing', 'Hardened', 'Headless',
  'Horned', 'Hunched', 'Iridescent', 'Polyocular', 'Scaled',
  'Segmented', 'Skeletal', 'Slimy', 'Translucent', 'Twisted',
];

/** Monster Appearance d20 - Feature (0-based; roll = index + 1). */
export const MONSTER_APPEARANCE_FEATURE: readonly string[] = [
  'Antennae', 'Beak', 'Carapace', 'Claws', 'Fangs',
  'Feathers', 'Fur', 'Gilled', 'Horns', 'Markings',
  'Scales', 'Shell', 'Snout', 'Tail', 'Talons',
  'Tentacles', 'Trunk', 'Tusks', 'Voice', 'Wings',
];

/** Monster Traits d20 - Quirks (0-based; roll = index + 1). */
export const MONSTER_TRAIT_QUIRKS: readonly string[] = [
  'Alters Its Size at Will', 'Changes Color at Will', 'Collects Rare Flowers', 'Collects Trophies', 'Does Not Die of Old Age',
  'Draws Symbols', 'Fascinated by Fire', 'Hoards Books', 'Loves a Specific Color', 'Reborn Each Day',
  'Loves Shiny Objects', 'Mimics Voices', 'Moves in a Straight Line', 'Narrates Everything', 'Obsessively Cleans',
  'Plants Grow in Its Wake', 'Sleeps Upside Down', 'Speaks in Rhymes', 'Sweats Rare Minerals', 'Reproduces Asexually',
];

/** Monster Traits d20 - Non-Violent Weakness (0-based; roll = index + 1). */
export const MONSTER_TRAIT_WEAKNESSES: readonly string[] = [
  'Alcohol', 'Cold', 'Conversation', 'Flattery', 'Games',
  'Gifts', 'Iron', 'Loud Noises', 'Mirrors', 'Bright Colors',
  'Moonlight', 'Music', 'Prepared Meals', 'Puzzles', 'Religious Icons',
  'Salt', 'Silver', 'Sunlight', 'True Name', 'Weak Spot',
];

/** Monster Attacks d20 - Type (0-based; roll = index + 1). */
export const MONSTER_ATTACK_TYPES: readonly string[] = [
  'Bites', 'Blunts', 'Burns', 'Freezes', 'Gases',
  'Kicks', 'Punches', 'Shoots', 'Slams', 'Slashes',
  'Slices', 'Smashes', 'Sprays', 'Squeezes', 'Stabs',
  'Stings', 'Throws', 'Touches', 'Whips', 'Zaps',
];

/** Monster Attacks d20 - Critical Damage (0-based; roll = index + 1). */
export const MONSTER_ATTACK_CRITICAL_DAMAGE: readonly string[] = [
  'Asphyxiates', 'Bleeds', 'Blinds', 'Breaks', 'Crushes',
  'Decays', 'Dissolves', 'Ensnares', 'Explodes', 'Grapples',
  'Incapacitates', 'Lacerates', 'Liquefies', 'Paralyzes', 'Petrifies',
  'Poisons', 'Punctures', 'Severs', 'Tramples', 'Weakens',
];

/** Monster Abilities d20 - Ability (0-based; roll = index + 1). */
export const MONSTER_ABILITY_ACTIONS: readonly string[] = [
  'Absorbs', 'Amplifies', 'Attracts', 'Binds', 'Camouflages',
  'Conjures', 'Controls', 'Disables', 'Duplicates', 'Grows',
  'Manipulates', 'Reflects', 'Regenerates', 'Resists', 'Reverses',
  'Shapes', 'Shrinks', 'Transforms', 'Traps', 'Zaps',
];

/** Monster Abilities d20 - Target (0-based; roll = index + 1; row 20 verbatim 'Weakens'). */
export const MONSTER_ABILITY_TARGETS: readonly string[] = [
  'Body', 'Dreams', 'Element', 'Emotions', 'Energy',
  'Health', 'Hearing', 'Illusions', 'Light', 'Memory',
  'Metal', 'Plants', 'Spirit', 'Stone', 'Surroundings',
  'Time', 'Vision', 'Water', 'Weather', 'Weakens',
];

/** All four canonical d20x2 Strange Monster Generator tables (4 x 20 pairs = 160 cells). */
export const MONSTER_SEED_TABLES: readonly MonsterSeedTablePair[] = [
  { id: 'appearance', colALabel: 'Physique', colBLabel: 'Feature', colA: MONSTER_APPEARANCE_PHYSIQUE, colB: MONSTER_APPEARANCE_FEATURE },
  { id: 'traits', colALabel: 'Quirks', colBLabel: 'Weakness', colA: MONSTER_TRAIT_QUIRKS, colB: MONSTER_TRAIT_WEAKNESSES },
  { id: 'attacks', colALabel: 'Type', colBLabel: 'Critical Damage', colA: MONSTER_ATTACK_TYPES, colB: MONSTER_ATTACK_CRITICAL_DAMAGE },
  { id: 'abilities', colALabel: 'Ability', colBLabel: 'Target', colA: MONSTER_ABILITY_ACTIONS, colB: MONSTER_ABILITY_TARGETS },
];

/** Canonical monster creation stat benchmarks (wardens-guide/creating-monsters.md). */
export const MONSTER_STAT_BENCHMARKS = {
  armorRange: [1, 3] as readonly [number, number],
  baseDex: 10,
  baseStr: 10,
  hpTiers: [
    { id: 'average', minHp: 3, summary: 'Average creature' },
    { id: 'hardier', minHp: 6, summary: 'Hardier creature' },
    { id: 'serious', minHp: 10, summary: 'Serious threat (10 or higher)' },
  ] as readonly MonsterHpTier[],
  abilityTiers: [
    { id: 'deficient', score: 3 },
    { id: 'weak', score: 6 },
    { id: 'average', score: 10 },
    { id: 'noteworthy', score: 14 },
    { id: 'legendary', score: 18 },
  ] as readonly MonsterAbilityTier[],
  moraleToWil: [
    { morale: 4, wil: 6 },
    { morale: 8, wil: 12 },
    { morale: 10, wil: 15 },
    { morale: 12, wil: 18 },
  ] as readonly MoraleToWilRow[],
  savingThrowToAbility: [
    { id: 'death-or-poison', savingThrow: 'Death or Poison', abilities: ['str'] },
    { id: 'wands', savingThrow: 'Wands', abilities: ['dex'] },
    { id: 'paralysis-or-petrification', savingThrow: 'Paralysis or Petrification', abilities: ['wil', 'str'] },
    { id: 'breath-attacks', savingThrow: 'Breath Attacks', abilities: ['dex', 'str'] },
    { id: 'spells-rods-or-staves', savingThrow: 'Spells, Rods or Staves', abilities: ['wil'] },
  ] as readonly SavingThrowAbilityRow[],
} as const;
