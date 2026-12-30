// Cairn 2e 84-monster Bestiary runtime mechanics table (pure static data, R6-guarded, 0 CJK).
// Source: wardens-guide/bestiary.md @ 6cec052c (CC BY-SA 4.0).
// Covers all 84 monsters (71 spawnable + 13 excluded): spawn quantity tier, deterministic multi-attack
// policy, armor/direct-STR/detachment flags, morale rules, resistances/weaknesses, survival/regen hooks,
// terror auras, ability-only attacks, and structured Critical Damage effects.
import type { Die } from '../../../server/engine/types';
import type { CairnAttr, CairnInfectionKind } from '../types';

export type MonsterAttackPolicy =
  | 'primary'          // Single-attack monsters (attacks[0])
  | 'charge-round1'    // Minotaur: round 1 attacks[1] (charge d12), round 2+ attacks[0] (axe d10)
  | 'ranged-round1'    // Bandit/Centaur/Goblin/Skeleton: round 1 ranged attacks[1], round 2+ melee attacks[0]
  | 'armed-until-zero' // Kobold: attacks[1] (spear d8) while hp > 0, attacks[0] (bite d6) at 0 HP
  | 'alternate-round'  // Multi-attack beasts: (combatRound - 1) % attacks.length
  | 'ability-only';    // Boggart / Pixie / Will-o-Wisp (attacks = [])

export type MonsterCritEffect =
  | { kind: 'extra-attr'; attr: CairnAttr; die: Die; permanent?: boolean; fatalOnZero?: boolean }
  | { kind: 'permanent-str' }
  | { kind: 'infect-deprive'; infection: CairnInfectionKind; deprive: boolean }
  | { kind: 'deprive-only'; reason: 'manticore' | 'vines' | 'water' }
  | { kind: 'destroy-armor'; metalOnly: boolean }
  | { kind: 'dismember-d6' }
  | { kind: 'heal-attacker-str'; maxStr: number }
  | { kind: 'possess-wil' }
  | { kind: 'instant-death' };

export interface MonsterAbilityAttack {
  name: string;
  attr: CairnAttr;
  die: Die;
  ignoresArmor?: boolean;
}

export interface MonsterMechanics {
  id: string;
  spawnTier: 'solitary' | 'band' | 'pack' | 'excluded';
  attackPolicy: MonsterAttackPolicy;
  ignoresArmor?: boolean;
  directStrDamage?: boolean;
  detachment?: boolean;
  /** Bandit/Gnoll become a detachment when 4 or more are active in the encounter. */
  detachmentThreshold?: number;
  morale?: 'normal' | 'immune' | 'leader-wil-13' | 'commander-auto';
  /** Mundane attack defense: immune (Ghost/Shadow), impaired (Crypt Guardian/Water Elemental/Werewolf), melee-impaired (Blink Dog), gaze-impaired (Basilisk). */
  incomingMundane?: 'normal' | 'impaired' | 'immune' | 'melee-impaired' | 'gaze-impaired';
  weaknessEnhanced?: readonly ('silver' | 'iron' | 'fire')[];
  /** Immune to fire and heat damage (Hellhound, Phoenix). */
  fireImmune?: boolean;
  /** Troll survives Critical Damage saves and only truly dies at 0 STR. */
  survivesCritUntilZeroStr?: boolean;
  /** Post-death corpse disposal warning kind (no fabricated per-round combat healing). */
  corpseRegenWarn?: 'troll' | 'wood-troll' | 'vampire';
  hydraHeads?: number;
  vampireBiteHeal?: number;
  terrorAura?: 'wail' | 'hideous-gaze';
  abilityAttack?: MonsterAbilityAttack;
  critEffects?: readonly MonsterCritEffect[];
}

export const MONSTER_MECHANICS: Readonly<Record<string, MonsterMechanics>> = {
  // —— 71 Spawnable Monsters (48 solitary + 4 band + 19 pack) ——
  acolyte: { id: 'acolyte', spawnTier: 'band', attackPolicy: 'primary' },
  aranea: { id: 'aranea', spawnTier: 'solitary', attackPolicy: 'primary', weaknessEnhanced: ['fire'] },
  bandit: {
    id: 'bandit',
    spawnTier: 'band',
    attackPolicy: 'ranged-round1',
    detachmentThreshold: 4,
    morale: 'leader-wil-13',
  },
  banshee: {
    id: 'banshee',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    weaknessEnhanced: ['iron'],
    terrorAura: 'wail',
  },
  basilisk: {
    id: 'basilisk',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    incomingMundane: 'gaze-impaired',
  },
  'blink-dog': {
    id: 'blink-dog',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    incomingMundane: 'melee-impaired',
  },
  'blood-elk': {
    id: 'blood-elk',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd6' }],
  },
  boggart: {
    id: 'boggart',
    spawnTier: 'solitary',
    attackPolicy: 'ability-only',
    abilityAttack: { name: 'telekinetic fling', attr: 'str', die: 'd4' },
  },
  'bone-construct': {
    id: 'bone-construct',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    detachment: true,
    morale: 'immune',
  },
  bugbear: { id: 'bugbear', spawnTier: 'pack', attackPolicy: 'primary' },
  'burrowing-horror': {
    id: 'burrowing-horror',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    critEffects: [{ kind: 'dismember-d6' }],
  },
  'cave-locust': { id: 'cave-locust', spawnTier: 'pack', attackPolicy: 'primary' },
  centaur: { id: 'centaur', spawnTier: 'pack', attackPolicy: 'ranged-round1' },
  cobblehounds: {
    id: 'cobblehounds',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    morale: 'immune',
  },
  'creeping-vines': {
    id: 'creeping-vines',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'deprive-only', reason: 'vines' }],
  },
  'crypt-guardian': {
    id: 'crypt-guardian',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    morale: 'immune',
    incomingMundane: 'impaired',
  },
  dryad: { id: 'dryad', spawnTier: 'solitary', attackPolicy: 'primary' },
  'frost-elf': { id: 'frost-elf', spawnTier: 'solitary', attackPolicy: 'primary' },
  gargoyle: {
    id: 'gargoyle',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    morale: 'immune',
  },
  'gelatinous-ooze': {
    id: 'gelatinous-ooze',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    morale: 'immune',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd6' }],
  },
  ghost: {
    id: 'ghost',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    incomingMundane: 'immune',
    critEffects: [{ kind: 'possess-wil' }],
  },
  ghoul: {
    id: 'ghoul',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    morale: 'immune',
    critEffects: [{ kind: 'infect-deprive', infection: 'ghoul-necrosis', deprive: true }],
  },
  'giant-scorpion': {
    id: 'giant-scorpion',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd8', permanent: true }],
  },
  gnoll: {
    id: 'gnoll',
    spawnTier: 'band',
    attackPolicy: 'primary',
    detachmentThreshold: 4,
  },
  goblin: { id: 'goblin', spawnTier: 'pack', attackPolicy: 'ranged-round1' },
  griffon: {
    id: 'griffon',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    detachment: true,
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd4' }],
  },
  'grizzly-bear': {
    id: 'grizzly-bear',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd6' }],
  },
  harpy: { id: 'harpy', spawnTier: 'solitary', attackPolicy: 'primary' },
  hobgoblin: {
    id: 'hobgoblin',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    morale: 'commander-auto',
  },
  'hooded-men': {
    id: 'hooded-men',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'wil', die: 'd4' }],
  },
  hydra: {
    id: 'hydra',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    detachment: true,
    hydraHeads: 9,
  },
  'invisible-stalker': {
    id: 'invisible-stalker',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    directStrDamage: true,
  },
  'killer-bees': {
    id: 'killer-bees',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    detachment: true,
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd4' }],
  },
  kobold: { id: 'kobold', spawnTier: 'pack', attackPolicy: 'armed-until-zero' },
  lamia: {
    id: 'lamia',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'wil', die: 'd6' }],
  },
  lich: { id: 'lich', spawnTier: 'solitary', attackPolicy: 'primary' },
  manticore: {
    id: 'manticore',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    critEffects: [{ kind: 'deprive-only', reason: 'manticore' }],
  },
  mimic: { id: 'mimic', spawnTier: 'solitary', attackPolicy: 'primary' },
  minotaur: { id: 'minotaur', spawnTier: 'solitary', attackPolicy: 'charge-round1' },
  mummy: {
    id: 'mummy',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    morale: 'immune',
    critEffects: [{ kind: 'infect-deprive', infection: 'mummy-rot', deprive: true }],
  },
  naga: { id: 'naga', spawnTier: 'solitary', attackPolicy: 'alternate-round' },
  'night-cat': {
    id: 'night-cat',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd4' }],
  },
  'night-hag': { id: 'night-hag', spawnTier: 'solitary', attackPolicy: 'primary' },
  ogre: { id: 'ogre', spawnTier: 'solitary', attackPolicy: 'primary' },
  owlbear: {
    id: 'owlbear',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    critEffects: [{ kind: 'destroy-armor', metalOnly: false }],
  },
  pixie: {
    id: 'pixie',
    spawnTier: 'pack',
    attackPolicy: 'ability-only',
    abilityAttack: { name: 'sleep spell', attr: 'wil', die: 'd4', ignoresArmor: true },
  },
  'red-cap': {
    id: 'red-cap',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'heal-attacker-str', maxStr: 6 }],
  },
  reptilian: { id: 'reptilian', spawnTier: 'pack', attackPolicy: 'primary' },
  'root-goblin': { id: 'root-goblin', spawnTier: 'pack', attackPolicy: 'primary' },
  'root-witch': { id: 'root-witch', spawnTier: 'solitary', attackPolicy: 'primary' },
  'rust-monster': {
    id: 'rust-monster',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'destroy-armor', metalOnly: true }],
  },
  'sea-hag': {
    id: 'sea-hag',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    terrorAura: 'hideous-gaze',
  },
  shadow: {
    id: 'shadow',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    ignoresArmor: true,
    incomingMundane: 'immune',
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd4', fatalOnZero: true }],
  },
  'shambling-mound': {
    id: 'shambling-mound',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    detachment: true,
    critEffects: [{ kind: 'instant-death' }],
  },
  skeleton: {
    id: 'skeleton',
    spawnTier: 'band',
    attackPolicy: 'ranged-round1',
    morale: 'immune',
  },
  'swine-thing': { id: 'swine-thing', spawnTier: 'solitary', attackPolicy: 'primary' },
  treant: { id: 'treant', spawnTier: 'solitary', attackPolicy: 'primary' },
  triton: { id: 'triton', spawnTier: 'pack', attackPolicy: 'primary' },
  troll: {
    id: 'troll',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    survivesCritUntilZeroStr: true,
    corpseRegenWarn: 'troll',
  },
  unicorn: {
    id: 'unicorn',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    ignoresArmor: true,
  },
  vampire: {
    id: 'vampire',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    vampireBiteHeal: 6,
    corpseRegenWarn: 'vampire',
    critEffects: [{ kind: 'extra-attr', attr: 'wil', die: 'd12', fatalOnZero: true }],
  },
  viper: {
    id: 'viper',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'infect-deprive', infection: 'viper-venom', deprive: true }],
  },
  'warp-panther': { id: 'warp-panther', spawnTier: 'solitary', attackPolicy: 'alternate-round' },
  'warrior-snail': { id: 'warrior-snail', spawnTier: 'solitary', attackPolicy: 'primary' },
  'water-elemental': {
    id: 'water-elemental',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    incomingMundane: 'impaired',
    critEffects: [{ kind: 'deprive-only', reason: 'water' }],
  },
  werewolf: {
    id: 'werewolf',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    incomingMundane: 'impaired',
    weaknessEnhanced: ['silver'],
    critEffects: [{ kind: 'infect-deprive', infection: 'lycanthropy', deprive: true }],
  },
  wight: {
    id: 'wight',
    spawnTier: 'solitary',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'permanent-str' }],
  },
  'will-o-wisp': {
    id: 'will-o-wisp',
    spawnTier: 'solitary',
    attackPolicy: 'ability-only',
    abilityAttack: { name: 'bewitching light', attr: 'wil', die: 'd4', ignoresArmor: true },
  },
  wolf: { id: 'wolf', spawnTier: 'pack', attackPolicy: 'primary' },
  'wood-troll': {
    id: 'wood-troll',
    spawnTier: 'solitary',
    attackPolicy: 'alternate-round',
    corpseRegenWarn: 'wood-troll',
    critEffects: [{ kind: 'infect-deprive', infection: 'bark-rot', deprive: true }],
  },
  zombie: {
    id: 'zombie',
    spawnTier: 'pack',
    attackPolicy: 'primary',
    morale: 'immune',
    critEffects: [{ kind: 'infect-deprive', infection: 'zombie-plague', deprive: true }],
  },

  // —— 13 Excluded Monsters (threat-masked groups + ungrouped Sphinx) ——
  ettin: { id: 'ettin', spawnTier: 'excluded', attackPolicy: 'primary' },
  'eye-of-terror': { id: 'eye-of-terror', spawnTier: 'excluded', attackPolicy: 'primary' },
  'green-dragon': { id: 'green-dragon', spawnTier: 'excluded', attackPolicy: 'primary', detachment: true },
  hellhound: { id: 'hellhound', spawnTier: 'excluded', attackPolicy: 'alternate-round', fireImmune: true },
  'mind-lasher': {
    id: 'mind-lasher',
    spawnTier: 'excluded',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'instant-death' }],
  },
  nightmare: {
    id: 'nightmare',
    spawnTier: 'excluded',
    attackPolicy: 'primary',
    incomingMundane: 'melee-impaired',
  },
  phoenix: { id: 'phoenix', spawnTier: 'excluded', attackPolicy: 'primary', fireImmune: true },
  'purple-worm': {
    id: 'purple-worm',
    spawnTier: 'excluded',
    attackPolicy: 'primary',
    detachment: true,
    critEffects: [{ kind: 'extra-attr', attr: 'str', die: 'd8' }],
  },
  'sky-giant': { id: 'sky-giant', spawnTier: 'excluded', attackPolicy: 'primary', detachment: true },
  sphinx: { id: 'sphinx', spawnTier: 'excluded', attackPolicy: 'alternate-round' },
  'storm-giant': { id: 'storm-giant', spawnTier: 'excluded', attackPolicy: 'primary', detachment: true },
  titan: { id: 'titan', spawnTier: 'excluded', attackPolicy: 'primary', detachment: true },
  wyvern: {
    id: 'wyvern',
    spawnTier: 'excluded',
    attackPolicy: 'primary',
    critEffects: [{ kind: 'instant-death' }],
  },
};
