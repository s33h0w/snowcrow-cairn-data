// Faithful Cairn 2e Wilderness Weather, Watches/Day-Night, Supply, Transport & Downtime/Growth tables (R6-guarded).
// Sources: players-guide/procedures.md, wardens-guide/wilderness-exploration.md, wardens-guide/setting-seeds.md,
// wardens-guide/vald.md, wardens-guide/growth.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Strictly zero CJK across every byte. All d6/d20 arrays are 0-based (roll value = index + 1).
import type { Die } from '../../../server/engine/types';
import type { CairnAttr } from '../types';

export type CairnSeason = 'spring' | 'summer' | 'fall' | 'winter';
export type ValdSeason = 'dead' | 'dry' | 'wet' | 'harvest';
export type WeatherSeverity = 'nice' | 'fair' | 'unpleasant' | 'inclement' | 'extreme' | 'catastrophic';
export type WatchSlotId = 'morning' | 'afternoon' | 'night';
export type DowntimeCostId = 'gold' | 'resources' | 'reputation' | 'loss';
export type DowntimeActionId = 'research' | 'training' | 'strengthening_ties';

export interface WeatherDifficultySpec {
  readonly severity: WeatherSeverity;
  readonly label: string;
  readonly fatigueDelta: number;
  readonly watchDelta: number;
  /** 'either' = add Fatigue OR +1 watch; 'both' = add Fatigue AND +1 watch; 'impassable' = travel blocked. */
  readonly costChoice: 'none' | 'either' | 'both' | 'impassable';
  readonly terrainDifficultyStep: number;
  readonly impassable: boolean;
  readonly effect: string;
  readonly examples: readonly string[];
}

export interface DayWatchSpec {
  readonly id: WatchSlotId;
  readonly order: 1 | 2 | 3;
  readonly label: string;
  readonly durationHours: number;
  readonly isNight: boolean;
  readonly defaultCampWatch: boolean;
  readonly wildernessEventRolls: 1 | 2;
}

export interface TransportWatchSpec {
  readonly id: 'horse' | 'mule' | 'cart' | 'wagon';
  readonly name: string;
  readonly slotBonus: number;
  readonly slow: boolean;
  readonly watchModifier: number;
  readonly requiresRationsOrFeed: boolean;
  readonly note: string;
}

export interface DowntimeCostSpec {
  readonly id: DowntimeCostId;
  readonly label: string;
  readonly description: string;
}

export interface DowntimeActionSpec {
  readonly id: DowntimeActionId;
  readonly label: string;
  readonly prerequisite: string;
  readonly summary: string;
  readonly canonicalExamples: readonly string[];
}

export interface GrowthTriggerPattern {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
}

export const CAIRN_SEASONS: readonly CairnSeason[] = ['spring', 'summer', 'fall', 'winter'];
export const VALD_SEASONS: readonly ValdSeason[] = ['dead', 'dry', 'wet', 'harvest'];
export const WEATHER_SEVERITY_TIERS: readonly WeatherSeverity[] = [
  'nice', 'fair', 'unpleasant', 'inclement', 'extreme', 'catastrophic',
];

/**
 * Canonical Weather Type d6 table by season (players-guide/procedures.md; 0-based, roll = index + 1).
 * Rolling 'extreme' twice in a row escalates weather to 'catastrophic'.
 */
export const WEATHER_TYPE_BY_SEASON: Readonly<Record<CairnSeason, readonly WeatherSeverity[]>> = {
  spring: ['nice', 'fair', 'fair', 'unpleasant', 'inclement', 'extreme'],
  summer: ['nice', 'nice', 'fair', 'unpleasant', 'inclement', 'extreme'],
  fall: ['fair', 'fair', 'unpleasant', 'inclement', 'inclement', 'extreme'],
  winter: ['fair', 'unpleasant', 'inclement', 'inclement', 'extreme', 'extreme'],
};

/** Consecutive 'extreme' rolls trigger 'catastrophic' escalation (procedures.md). */
export const WEATHER_CATASTROPHIC_RULE = {
  triggerSeverity: 'extreme' as WeatherSeverity,
  consecutiveCountRequired: 2,
  escalatedSeverity: 'catastrophic' as WeatherSeverity,
} as const;

/** Canonical Weather Difficulty modifiers across all 6 tiers (players-guide/procedures.md). */
export const WEATHER_DIFFICULTY_SPECS: Readonly<Record<WeatherSeverity, WeatherDifficultySpec>> = {
  nice: {
    severity: 'nice',
    label: 'Nice',
    fatigueDelta: 0,
    watchDelta: 0,
    costChoice: 'none',
    terrainDifficultyStep: 0,
    impassable: false,
    effect: 'Favorable conditions for travel.',
    examples: ['Clear skies', 'Sunny'],
  },
  fair: {
    severity: 'fair',
    label: 'Fair',
    fatigueDelta: 0,
    watchDelta: 0,
    costChoice: 'none',
    terrainDifficultyStep: 0,
    impassable: false,
    effect: 'Favorable conditions for travel.',
    examples: ['Overcast', 'Breezy'],
  },
  unpleasant: {
    severity: 'unpleasant',
    label: 'Unpleasant',
    fatigueDelta: 1,
    watchDelta: 1,
    costChoice: 'either',
    terrainDifficultyStep: 0,
    impassable: false,
    effect: 'Add a Fatigue or add one watch to the journey.',
    examples: ['Gusting winds', 'Rain showers', 'Sweltering heat', 'Chill air'],
  },
  inclement: {
    severity: 'inclement',
    label: 'Inclement',
    fatigueDelta: 1,
    watchDelta: 1,
    costChoice: 'either',
    terrainDifficultyStep: 1,
    impassable: false,
    effect: 'Add a Fatigue or add +1 watch. Increase terrain Difficulty by a step.',
    examples: ['Thunderstorms', 'Lightning', 'Rain', 'Muddy ground'],
  },
  extreme: {
    severity: 'extreme',
    label: 'Extreme',
    fatigueDelta: 1,
    watchDelta: 1,
    costChoice: 'both',
    terrainDifficultyStep: 1,
    impassable: false,
    effect: 'Add a Fatigue and add +1 watch. Increase terrain Difficulty by a step.',
    examples: ['Blizzards', 'Freezing winds', 'Flooding', 'Mud slides'],
  },
  catastrophic: {
    severity: 'catastrophic',
    label: 'Catastrophic',
    fatigueDelta: 0,
    watchDelta: 0,
    costChoice: 'impassable',
    terrainDifficultyStep: 0,
    impassable: true,
    effect: 'Most parties cannot travel under these conditions.',
    examples: ['Tornados', 'Tidal waves', 'Hurricane', 'Volcanic eruption'],
  },
};

/** Canonical Regional Seasonal Weather d6 table (wardens-guide/setting-seeds.md; 0-based, roll = index + 1). */
export const REGIONAL_SEASONAL_WEATHER: Readonly<Record<CairnSeason, readonly string[]>> = {
  spring: ['Mild and sunny', 'Nice and drizzly', 'Cool and breezy', 'Mild and cloudy', 'Cold and windy', 'Cold and rainy'],
  summer: ['Hot and sunny', 'Nice and cloudy', 'Mild and rainy', 'Cool and stormy', 'Hot and humid', 'Sweltering and humid'],
  fall: ['Nice and breezy', 'Mild and windy', 'Cool and foggy', 'Cold and cloudy', 'Cool and rainy', 'Chilly and stormy'],
  winter: ['Mild and clear', 'Cool and windy', 'Cold and raining', 'Frigid and stormy', 'Freezing and snowing', 'Freezing and hailing'],
};

/** Canonical Unusual Weather d20 table (wardens-guide/setting-seeds.md; 0-based, roll = index + 1). */
export const UNUSUAL_WEATHER_TABLE: readonly string[] = [
  'An annual fog appears randomly, turning metallic surfaces to gold on contact.',
  'An aurora that is visible even during the day.',
  'Birds fly backwards, yet somehow still move forward.',
  'Days are erratic. The Sun goes backwards for a time, then jumps forward as night rapidly sets in.',
  'Distant chimes instead of thunder. A smoky, sweet wind blows in from the West.',
  'Enormous, fleshy eyes peer down from the skies, their pupils lighting up the night sky.',
  'Flashes of movement in the periphery that always amount to nothing.',
  'Fog that fills the belly (no need for rations). Tomorrow, vomiting.',
  'Lakes and streams evaporate in minutes, filling storm clouds that drench the landscape.',
  'Periodic rains of small aquatic creatures (tadpoles, frogs, small fish). No one knows where they come from.',
  'Rainbows lack most of their colors and occasionally flicker. Raindrops fall in various colors.',
  'Rolling dust clouds that smell of cinnamon. The coughing lasts long after they have moved on.',
  'Shadows disappear at random. Animals become more reluctant.',
  'The air is thicker than usual, and breathing is difficult.',
  'The clouds are shaped like faces. They appear to be laughing.',
  'The moon appears larger and softly hums at night.',
  'The rain glows gently at night. It can be gathered, but the light eventually fades.',
  'The stars rearrange themselves in intricate patterns, making navigation difficult.',
  'The winds carry whispers. Some say they tell hints of the future.',
  'When it snows, the flakes are warm and dry.',
];

/** Canonical Weather in Vald d6 table across Vald's 4 seasons (wardens-guide/vald.md; 0-based, roll = index + 1). */
export const VALD_WEATHER_BY_SEASON: Readonly<Record<ValdSeason, readonly string[]>> = {
  dead: ['Cold and clear', 'Frosty mornings', 'Overcast skies', 'Light snow', 'Snow showers', 'Freezing rain'],
  dry: ['Hot and sunny', 'Warm and sunny', 'Warm and breezy', 'Hot and humid', 'Occasional heatwave', 'Dry and windy'],
  wet: ['Light rain', 'Overcast', 'Breezy', 'Heavy rain', 'Thunderstorms', 'Occasional showers'],
  harvest: ['Mild and sunny', 'Cool and clear', 'Warm and sunny', 'Warm and breezy', 'Light rain', 'Heavy rain'],
};

/** Canonical 3-Watch day cycle (players-guide/procedures.md: 3 eight-hour segments per day). */
export const DAY_WATCHES: readonly DayWatchSpec[] = [
  { id: 'morning', order: 1, label: 'Morning', durationHours: 8, isNight: false, defaultCampWatch: false, wildernessEventRolls: 1 },
  { id: 'afternoon', order: 2, label: 'Afternoon', durationHours: 8, isNight: false, defaultCampWatch: false, wildernessEventRolls: 1 },
  { id: 'night', order: 3, label: 'Night', durationHours: 8, isNight: true, defaultCampWatch: true, wildernessEventRolls: 2 },
];

/** Sleep deprivation & camp recovery parameters (players-guide/procedures.md). */
export const SLEEP_DEPRIVATION_RULES = {
  watchesPerDay: 3,
  hoursPerWatch: 8,
  skipCampFatigueDelta: 1,
  skipCampSetsDeprived: true,
  sleepDeprivedTerrainStepDelta: 1,
  makeCampConsumesRationsPerMember: 1,
  makeCampConsumesRationsPerMount: 1,
  makeCampClearsAllFatigue: true,
} as const;

/** Light source and darkness parameters (players-guide/procedures.md). */
export const LIGHT_SOURCE_SPECS = {
  radiusFt: 40,
  darknessPanicSaveAttr: 'wil' as CairnAttr,
  torch: { id: 'torch', maxLightsBeforeDegrade: 3, requiresOilCan: false, windExtinguishable: true },
  lantern: { id: 'lantern', relightsPerOilCan: 6, requiresOilCan: true, windExtinguishable: false },
} as const;

/** Mount & vehicle watch-speed and capacity reference (players-guide/procedures.md & marketplace.md). */
export const TRANSPORT_WATCH_SPECS: readonly TransportWatchSpec[] = [
  { id: 'horse', name: 'Horse', slotBonus: 4, slow: false, watchModifier: -1, requiresRationsOrFeed: true, note: 'Mounts increase travel speed on roads/trails and consume 1 ration or feed when making camp.' },
  { id: 'mule', name: 'Mule', slotBonus: 6, slow: true, watchModifier: 0, requiresRationsOrFeed: true, note: 'Sure-footed pack beast (+6 slots, slow) that consumes feed when making camp.' },
  { id: 'cart', name: 'Cart', slotBonus: 4, slow: false, watchModifier: 0, requiresRationsOrFeed: false, note: 'Hand-pulled or draft cart (+4 slots); impeded by rough wilderness terrain.' },
  { id: 'wagon', name: 'Wagon', slotBonus: 8, slow: true, watchModifier: 1, requiresRationsOrFeed: false, note: 'Heavy transport (+8 slots, slow); confined to roads or open terrain.' },
];

/** Supply (foraging, hunting, fishing & village resupply) yield specification (players-guide/procedures.md). */
export const SUPPLY_YIELD_SPEC = {
  baseDie: 'd4' as Die,
  dieLadder: ['d4', 'd6', 'd8', 'd10', 'd12'] as readonly Die[],
  maxDie: 'd12' as Die,
  usesPerRation: 3,
  stepUpPerExtraParticipant: 1,
  stepUpForRelevantExpertiseOrGear: 1,
  villageResupplyWatches: 1,
} as const;

/** Downtime procedure rules (players-guide/procedures.md). */
export const DOWNTIME_RULES = {
  maxConcurrentActionsPerPc: 1,
  minMilestones: 1,
  maxMilestones: 5,
  requiresSafeLocation: true,
  forbiddenDuringRecovery: true,
  costReductionSaveAttr: 'wil' as CairnAttr,
} as const;

/** Canonical Downtime Cost categories (players-guide/procedures.md). */
export const DOWNTIME_COST_CATEGORIES: readonly DowntimeCostSpec[] = [
  { id: 'gold', label: 'Gold', description: 'Direct payment of gold from a character inventory.' },
  { id: 'resources', label: 'Resources', description: 'Non-monetary costs such as material goods or specific common items.' },
  { id: 'reputation', label: 'Reputation', description: 'Betting on renown, personality, presence, or social connections.' },
  { id: 'loss', label: 'Loss', description: 'Offering something specific and unique such as a finger, a soul, or a Relic.' },
];

/** Canonical Downtime Actions (players-guide/procedures.md). */
export const DOWNTIME_ACTION_SPECS: readonly DowntimeActionSpec[] = [
  {
    id: 'research',
    label: 'Research',
    prerequisite: 'A clearly formulated question from play and a Source of knowledge (or a prior action to locate one).',
    summary: 'Investigate lost lore, a missing item, a cure, or the whereabouts of an important NPC.',
    canonicalExamples: [
      'Locate the Lost Temple of East Nipoor.',
      'Find someone in Fortune City who can crack an ancient vault.',
      'Discover the cure to curly sickness.',
    ],
  },
  {
    id: 'training',
    label: 'Training',
    prerequisite: 'A concrete skill or item goal inspired by play and a Master willing to train the character.',
    summary: 'Improve capability with an item or ability with clear narrative or mechanical outcomes.',
    canonicalExamples: [
      'The Two-Handed Parry: fighting with one hand free temporarily increases HP by 1d4.',
      'Herbology: craft a Healing Salve (restores 1d4 STR, 1 use) as a Downtime Action.',
      'Troutmaster: Supply Rations gathered near cold freshwater sources increase by one die step.',
    ],
  },
  {
    id: 'strengthening_ties',
    label: 'Strengthening Ties',
    prerequisite: 'A target NPC or Faction and a specific intent (trust, mending friendship, membership, or alliance).',
    summary: 'Advance or repair a relationship through concrete Milestones and Costs.',
    canonicalExamples: [
      'Secretly raise and train a hatched eyeless devourer brought back from the Roots.',
      'Pursue initiation and Oath milestones with the Order of the Helm.',
      'Provide redress to a faction after an agent perished under the party care.',
    ],
  },
];

/** Growth Trigger framework criteria (wardens-guide/growth.md: good triggers engage >= 2 of 3). */
export const GROWTH_TRIGGER_FRAMEWORK = {
  minCriteriaRequired: 2,
  criteria: [
    'A focused, consistent pattern of behavior around a single objective or course of action.',
    'Taking an obvious risk with potentially serious consequences, especially when the outcome is unknown.',
    'Interacting with a unique item, creature, or entity.',
  ] as readonly string[],
} as const;

/** Nine canonical Growth Trigger patterns (wardens-guide/growth.md). */
export const GROWTH_TRIGGER_PATTERNS: readonly GrowthTriggerPattern[] = [
  { id: 'unknown_interaction', label: 'Interacting With Something Unknown', summary: 'Repeatedly engaging with a mysterious item or entity despite warnings (e.g., ingesting a Heartseed).' },
  { id: 'magic_exposure', label: 'Long-Term Exposure to Spellbook or Relic', summary: 'Sustained manipulation or risky casting under duress reshaping mastery over an arcane artifact.' },
  { id: 'patron_bond', label: 'Forging a Relationship With a Powerful Being', summary: 'Binding oneself to a deity, spirit, or uncanny patron in exchange for transformative change.' },
  { id: 'overcoming_foe', label: 'Overcoming a Long-Time Woe or Foe', summary: 'Defeating or absorbing a nemesis through risky action, altering WIL or psyche.' },
  { id: 'injury_contamination', label: 'Injury or Contamination', summary: 'Exposure to strange toxins, fungi, or reagents producing lasting physiological adaptation.' },
  { id: 'trial_and_error', label: 'Learning Through Trial and Error', summary: 'Persistent, inventive tactical practice eventually turning a risky maneuver into reliable mastery.' },
  { id: 'against_type', label: 'Success or Failure Despite Natural Ability', summary: 'Stepping up despite a low attribute and prevailing under pressure to earn a lasting affinity.' },
  { id: 'faction_advancement', label: 'Faction Advancement', summary: 'Completing faction Milestones, training with a Master, and taking a binding Oath.' },
  { id: 'bond_or_omen_resolution', label: 'Resolution of a Bond or Omen', summary: 'Tracking down a Master or remedy to lift a starting Bond curse or fulfill an Omen.' },
];
