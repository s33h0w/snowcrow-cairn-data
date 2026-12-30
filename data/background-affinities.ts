// Cairn 2e 20-Background Declarative Causal Affinities (Item 340 Pillar C — pure static data, R6-compliant).
// Every one of the 20 backgrounds has a real, testable deterministic engine causal hook (OSR fictional positioning,
// zero +N stat bloat), surfacing transparent [BG] attribution when triggered.

export type BackgroundHookDomain =
  | 'beast_affinity'
  | 'wilderness_navigation'
  | 'canopy_scout'
  | 'road_fatigue_waiver'
  | 'water_mire_waiver'
  | 'plant_hazard_waiver'
  | 'border_ambush_waiver'
  | 'trap_craft_disarm'
  | 'subterranean_spore_panic'
  | 'surgical_recovery'
  | 'social_parley'
  | 'lore_secret_probe'
  | 'alchemical_appraisal'
  | 'fate_luck'
  | 'undead_ward'
  | 'arcane_terror_ward'
  | 'fae_spirit_affinity';

export interface BackgroundAffinitySpec {
  id: string;
  domains: readonly BackgroundHookDomain[];
  /** Reaction 2d6 +1 shift for matching monster groups (e.g. Beast / Undead / Fey / Humanoid). */
  reactionGroups?: readonly string[];
  /** Consult parley WIL-save waiver for matching denizen groups/postures. */
  parleyGroups?: readonly string[];
  /** Forestcrawl standard-trail Getting Lost mitigation (0-in-6). */
  woodlandGuide?: boolean;
  /** Forestcrawl climbTree DEX-save waiver. */
  canopyClimber?: boolean;
  /** Forestcrawl barrier kinds bypassed automatically by background expertise. */
  barrierWaivers?: readonly ('cliff' | 'briar-choke' | 'mire-ford' | 'spore-thicket' | 'warded-boundary')[];
  /** Waive Round-1 DEX ambush save on Round 1 of wilderness/forest encounters. */
  waiveOutdoorRound1Dex?: boolean;
  /** Extra STR healed when applying restorative items (Barber-Surgeon +2 STR). */
  restorativeStrBonus?: number;
  /** Waive darkness Panic WIL saves (Fungal Forager). */
  darknessPanicImmune?: boolean;
  /** Waive terror/supernatural Panic & spellbook backlash WIL saves (Hexenbane / Bonekeeper vs Undead). */
  terrorPanicGroups?: readonly string[];
  /** Waive cast-wil spellbook backlash save (Hexenbane). */
  arcaneBacklashWard?: boolean;
  /** Waive deep consult secret-probe WIL save (Scrivener). */
  waiveConsultSecretSave?: boolean;
  /** Reroll Die of Fate on 1 once (Foundling). */
  fateRerollOnOne?: boolean;
  /** Waive dark-room mechanical trap disarm DEX save & +1 mechanical hazard mitigation (Cutpurse/Kettlewright). */
  mechanicalTrapExpert?: boolean;
  /** Reduce wilderness Getting Lost threshold by 1 step in region-travel.ts (paired with woodlandGuide; Outrider). */
  roadTravelExpert?: boolean;
  /** Alchemical/mineral hazard mitigation & trade appraisal protection (Aurifex). */
  alchemicalExpert?: boolean;
  labelEn: string;
}

/** Beast Handler tableA (1..6) specialty -> bestiary monster IDs & English/Chinese family keywords. */
export const BEAST_HANDLER_SPECIALTY_FAMILIES: Readonly<
  Record<number, { familyEn: string; monsterIds: readonly string[] }>
> = {
  1: { familyEn: 'Arachnids', monsterIds: ['aranea', 'giant-scorpion'] },
  2: { familyEn: 'Felines', monsterIds: ['night-cat', 'warp-panther'] },
  3: { familyEn: 'Canines', monsterIds: ['wolf', 'werewolf', 'blink-dog'] },
  4: { familyEn: 'Birds', monsterIds: ['griffon', 'harpy'] },
  5: { familyEn: 'Rodents', monsterIds: ['cave-locust', 'kobold'] },
  6: { familyEn: 'Serpents', monsterIds: ['viper', 'naga'] },
};

/** Exhaustive 20/20 declarative causal affinity table keyed by Background ID. */
export const BACKGROUND_AFFINITIES: Readonly<Record<string, BackgroundAffinitySpec>> = {
  'beast-handler': {
    id: 'beast-handler',
    domains: ['beast_affinity'],
    reactionGroups: ['Beast'],
    parleyGroups: ['Beast'],
    labelEn: 'Beast Handler instinct',
  },
  prowler: {
    id: 'prowler',
    domains: ['wilderness_navigation', 'canopy_scout'],
    woodlandGuide: true,
    canopyClimber: true,
    labelEn: 'Prowler woodcraft',
  },
  fletchwind: {
    id: 'fletchwind',
    domains: ['wilderness_navigation', 'canopy_scout'],
    woodlandGuide: true,
    canopyClimber: true,
    labelEn: 'Fletchwind canopy craft',
  },
  greenwise: {
    id: 'greenwise',
    domains: ['wilderness_navigation', 'plant_hazard_waiver'],
    woodlandGuide: true,
    barrierWaivers: ['spore-thicket'],
    labelEn: 'Greenwise woodlore',
  },
  outrider: {
    id: 'outrider',
    domains: ['wilderness_navigation', 'road_fatigue_waiver'],
    woodlandGuide: true,
    roadTravelExpert: true,
    labelEn: 'Outrider trailcraft',
  },
  fieldwarden: {
    id: 'fieldwarden',
    domains: ['plant_hazard_waiver'],
    barrierWaivers: ['briar-choke', 'spore-thicket'],
    labelEn: 'Fieldwarden flora craft',
  },
  'rill-runner': {
    id: 'rill-runner',
    domains: ['wilderness_navigation', 'water_mire_waiver'],
    woodlandGuide: true,
    barrierWaivers: ['mire-ford'],
    labelEn: 'Rill Runner watercraft',
  },
  marchguard: {
    id: 'marchguard',
    domains: ['border_ambush_waiver'],
    waiveOutdoorRound1Dex: true,
    labelEn: 'Marchguard border vigilance',
  },
  cutpurse: {
    id: 'cutpurse',
    domains: ['trap_craft_disarm'],
    mechanicalTrapExpert: true,
    labelEn: 'Cutpurse finesse',
  },
  kettlewright: {
    id: 'kettlewright',
    domains: ['trap_craft_disarm'],
    mechanicalTrapExpert: true,
    labelEn: 'Kettlewright mechanism craft',
  },
  'fungal-forager': {
    id: 'fungal-forager',
    domains: ['subterranean_spore_panic'],
    barrierWaivers: ['spore-thicket'],
    darknessPanicImmune: true,
    labelEn: 'Fungal Forager subterranean poise',
  },
  'barber-surgeon': {
    id: 'barber-surgeon',
    domains: ['surgical_recovery'],
    restorativeStrBonus: 2,
    labelEn: 'Barber-Surgeon field surgery',
  },
  aurifex: {
    id: 'aurifex',
    domains: ['alchemical_appraisal'],
    alchemicalExpert: true,
    labelEn: 'Aurifex alchemical appraisal',
  },
  mountebank: {
    id: 'mountebank',
    domains: ['social_parley'],
    reactionGroups: ['Humanoid'],
    parleyGroups: ['Humanoid'],
    labelEn: 'Mountebank silver tongue',
  },
  jongleur: {
    id: 'jongleur',
    domains: ['social_parley'],
    reactionGroups: ['Humanoid'],
    parleyGroups: ['Humanoid'],
    labelEn: 'Jongleur stagecraft',
  },
  scrivener: {
    id: 'scrivener',
    domains: ['lore_secret_probe'],
    waiveConsultSecretSave: true,
    labelEn: 'Scrivener archival acuity',
  },
  foundling: {
    id: 'foundling',
    domains: ['fate_luck', 'social_parley'],
    reactionGroups: ['Humanoid'],
    fateRerollOnOne: true,
    labelEn: 'Foundling uncanny luck',
  },
  bonekeeper: {
    id: 'bonekeeper',
    domains: ['undead_ward'],
    reactionGroups: ['Undead'],
    parleyGroups: ['Undead'],
    terrorPanicGroups: ['Undead', 'Incorporeal'],
    labelEn: 'Bonekeeper grave-ward',
  },
  hexenbane: {
    id: 'hexenbane',
    domains: ['arcane_terror_ward'],
    terrorPanicGroups: ['Demon', 'Incorporeal', 'Fey', 'Undead'],
    arcaneBacklashWard: true,
    labelEn: 'Hexenbane witch-hunter discipline',
  },
  'half-witch': {
    id: 'half-witch',
    domains: ['fae_spirit_affinity'],
    reactionGroups: ['Fey', 'Incorporeal'],
    parleyGroups: ['Fey', 'Incorporeal'],
    barrierWaivers: ['warded-boundary'],
    labelEn: 'Half Witch fey kinship',
  },
};
