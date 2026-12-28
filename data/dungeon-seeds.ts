// Faithful Cairn 2e Dungeon Seeds transcription tables (pure data, type-only imports; R6-guarded).
// Source: wardens-guide/dungeon-seeds.md @ 6cec052c (CC BY-SA 4.0; Purpose/Construction/Ruination,
// Lore Room Type/Clue, Monster/Special/Trap Stock, and Dungeon Die Drop d6).
// Fidelity check: tests/engine/l2-rulebook/rulebook.ts verifies cells against upstream markdown when reference/ is present.
// Strictly zero CJK. All d20 lists are 0-based (roll value = index + 1).
import type { DungeonRoomKind } from '../types';

/** Purpose d20 - Original Use (1-indexed, stored 0-based). */
export const DUNGEON_ORIGINAL_USES: readonly string[] = [
  'Ancestral Rites', 'Arcane Library', 'Astral Trading Hub', 'Bestial Creations', 'Breeding Grounds',
  'Burial Site', 'Celestial Observations', 'Covert Experiments', 'Forbidden Trysts', 'Forge for a Great Weapon',
  'Hideout', 'Impenetrable Vault', 'Invasion of Dreams', 'Isolated Refuge', 'Military Outpost',
  'Observatory', 'Pilgrimage Site', 'Protection of Rare Artifacts', 'Secret Meeting Place', 'Treasure Horde',
];

/** Purpose d20 - Built By (1-indexed, stored 0-based). */
export const DUNGEON_BUILT_BY: readonly string[] = [
  'A Fallen Hero', 'A Fanatical Cult', 'A Forgotten Empire', 'A Long-Dead Poet', 'A Militant Order',
  'A Renowned Alchemist', 'A Royal Dynasty', 'A Secret Society', 'A Tyrannical Ruler', 'A Warrior Tribe',
  'A Wealthy Recluse', 'Desperate Rebels', 'Heretical Alchemists', 'Heretical Monks', 'Immoral Sorcerers',
  'Inverted Astrologers', 'Mob Families', 'Opulent Merchants', 'Pilgrims to a Dead God', 'Rogue Scholars',
];

/** Construction d20 - Entrance (1-indexed, stored 0-based). */
export const DUNGEON_ENTRANCES: readonly string[] = [
  "A Creature's Lair", 'A Dream', 'A Massive Tree', 'A Well', 'An Enormous Grave',
  'Behind a Waterfall', 'Between Menhirs', 'Cave', 'Center of a Maze', 'Cliff door',
  'Hollow Statue', 'Illusory Wall', 'Mine Shaft', 'Sinking Sand', 'Skyward Beam of Light',
  'Starlight Path', 'Through a Painting', 'Under a Bridge', 'Underwater Tunnel', 'Veil of Mist',
];

/** Construction d20 - Composition (1-indexed, stored 0-based). */
export const DUNGEON_COMPOSITIONS: readonly string[] = [
  'Bone', 'Coral', 'Crystal', 'Earth', 'Ethereal Fabric',
  'Flesh', 'Floating Platforms', 'Fungi', 'Glass', 'Ice',
  'Living Plants', 'Marble', 'Metal', 'Obsidian', 'Petrified Wood',
  'Sand', 'Shadow Material', 'Stone', 'Webs', 'Wood',
];

/** Ruination d20 - Condition (1-indexed, stored 0-based). */
export const DUNGEON_CONDITIONS: readonly string[] = [
  'Corpse', 'Crumbling', 'Cursed', 'Desecrated', 'Devoured',
  'Displaced', 'Divided', 'Frozen', 'Haunted', 'Infested',
  'Overgrown', 'Overpopulated', 'Petrified', 'Plundered', 'Poisoned',
  'Scorched', 'Shrouded in Mist', 'Submerged', 'Unending', 'Warped',
];

/** Ruination d20 - Cause (1-indexed, stored 0-based). */
export const DUNGEON_CAUSES: readonly string[] = [
  'Alchemical Accident', 'Ancient Curse', 'Cataclysmic Flood', 'Civil War', 'Competing Rituals',
  'Consumed by a Beast', 'Disease', 'Hedonism', 'Invasion', 'Long-Term Abandonment',
  'Magic Gone Awry', 'Magical Seal', 'Natural Disaster', 'Natural Erosion', 'Obfuscation',
  'Overrun with Monsters', 'Sudden Change in Climate', 'Teleported to Another Realm', 'Turned to Stone', 'Unresolved Spirits',
];

/** Lore d20 - Room Type (1-indexed, stored 0-based; sole source of non-entrance room names). */
export const DUNGEON_ROOM_TYPES: readonly string[] = [
  'Armory', 'Barracks', 'Bath', 'Cistern', 'Court',
  'Crypt', 'Den', 'Dining Hall', 'Guard Post', 'Infirmary',
  'Kitchen', 'Latrine', 'Library', 'Shrine', 'Smith',
  'Stable', 'Storage', 'Study', 'Vault', 'Workshop',
];

/** Monster Stock d20 - Group (1-indexed, stored 0-based). */
export const DUNGEON_MONSTER_GROUPS: readonly string[] = [
  'Avian', 'Beast', 'Behemoth', 'Construct', 'Demon',
  'Extraplanar', 'Fey', 'Giant', 'Goblinoid', 'Humanoid',
  'Hybrid', 'Incorporeal', 'Insectoid', 'Lizard', 'Magical',
  'Mythical', 'Plant', 'Shape Shifter', 'Undead', 'Unusual',
];

/** Monster Stock d20 - Activity (1-indexed, stored 0-based). */
export const DUNGEON_MONSTER_ACTIVITIES: readonly string[] = [
  'Building', 'Devouring', 'Dying', 'Fighting', 'Growing',
  'Haunting', 'Hiding', 'Killing', 'Mating', 'Mourning',
  'Patrolling', 'Praying', 'Protecting', 'Recuperating', 'Scheming',
  'Sleeping', 'Stalking', 'Torturing', 'Training', 'Trapped',
];

/** Lore Stock d20 - Clue (1-indexed, stored 0-based). */
export const DUNGEON_LORE_CLUES: readonly string[] = [
  'Decay', 'Decor', 'Draft', 'Echoes', 'Footprints',
  'Leavings', 'Light', 'Markings', 'Moisture', 'Noise',
  'Paraphernalia', 'Residue', 'Scurrying', 'Signs', 'Smell',
  'Stains', 'Tapping', 'Temperature', 'Vibrations', 'Writing',
];

/** Special Stock d20 - Object (1-indexed, stored 0-based). */
export const DUNGEON_SPECIAL_OBJECTS: readonly string[] = [
  'Books', 'Bridge', 'Contraption', 'Creature', 'Door',
  'Flames', 'Furniture', 'Hole', 'Liquid', 'Mirror',
  'Mural', 'Pool', 'Shadows', 'Smoke', 'Statue',
  'Surface', 'Treasure', 'Voices', 'Wheel', 'Writing',
];

/** Special Stock d20 - Feature (1-indexed, stored 0-based). */
export const DUNGEON_SPECIAL_FEATURES: readonly string[] = [
  'Ages', 'Alarms', 'Animates', 'Attracts', 'Charges',
  'Closes', 'Falls', 'Glows', 'Grows', 'Illusion',
  'Levitates', 'Locks', 'Opens', 'Reflects', 'Repels',
  'Reveals', 'Shifts', 'Silences', 'Teleport', 'Transforms',
];

/** Trap Stock d20 - Effect (1-indexed, stored 0-based). */
export const DUNGEON_TRAP_EFFECTS: readonly string[] = [
  'Ages', 'Burns', 'Captures', 'Carries', 'Confuses',
  'Crushes', 'Curses', 'Cuts', 'Deafens', 'Drops',
  'Drowns', 'Freezes', 'Glues', 'Hypnotizes', 'Impales',
  'Infects', 'Lifts', 'Poisons', 'Shocks', 'Shoots',
];

/** Trap Stock d20 - Trigger (1-indexed, stored 0-based). */
export const DUNGEON_TRAP_TRIGGERS: readonly string[] = [
  'Activating', 'Breaking', 'Crossing', 'Disturbing', 'Entering',
  'Extinguishing', 'Focusing', 'Interacting', 'Lighting', 'Moving',
  'Opening', 'Pulling', 'Pushing', 'Reading', 'Speaking',
  'Stepping', 'Taking', 'Talking', 'Touching', 'Tripping',
];

/** Dungeon Die Drop (d6 -> room kind; WG dungeon-seeds.md: 1=Monster, 2-3=Lore, 4=Special, 5-6=Trap). */
export const DUNGEON_ROOM_KIND_DIE: { roll: [number, number]; kind: DungeonRoomKind }[] = [
  { roll: [1, 1], kind: 'monster' },
  { roll: [2, 3], kind: 'lore' },
  { roll: [4, 4], kind: 'special' },
  { roll: [5, 6], kind: 'trap' },
];

/** Dungeon Denizens Traits d20 - Virtues (1-indexed, stored 0-based; verbatim from wardens-guide/dungeon-seeds.md). */
export const DUNGEON_DENIZEN_VIRTUES: readonly string[] = [
  'Compassionate', 'Courageous', 'Creative', 'Deductive', 'Honest',
  'Incisive', 'Incorruptible', 'Individualistic', 'Loyal', 'Methodical',
  'Polite', 'Practical', 'Resilient', 'Scholarly', 'Self-Sufficient',
  'Solid', 'Studious', 'Suave', 'Unwavering', 'Witty',
];

/** Dungeon Denizens Traits d20 - Vices (1-indexed, stored 0-based; verbatim from wardens-guide/dungeon-seeds.md). */
export const DUNGEON_DENIZEN_VICES: readonly string[] = [
  'Absent-Minded', 'Aloof', 'Critical', 'Cynical', 'Greedy',
  'Impulsive', 'Inflexible', 'Naive', 'Obstinate', 'Passive',
  'Pedantic', 'Perfectionist', 'Sarcastic', 'Selfish', 'Skeptical',
  'Stubborn', 'Superficial', 'Unfocused', 'Unimaginative', 'Vain',
];

/** Dungeon Factions Agendas d20 - Goal (1-indexed, stored 0-based; verbatim from wardens-guide/dungeon-seeds.md). */
export const DUNGEON_FACTION_GOALS: readonly string[] = [
  'Ascension', 'Creation', 'Destruction', 'Dominion', 'Enlightenment',
  'Exploration', 'Growth', 'Innovation', 'Justice', 'Knowledge',
  'Liberation', 'Peace', 'Power', 'Preservation', 'Protection',
  'Redemption', 'Revenge', 'Survival', 'Transformation', 'Wealth',
];

/** Dungeon Factions Agendas d20 - Obstacle (1-indexed, stored 0-based; verbatim from wardens-guide/dungeon-seeds.md). */
export const DUNGEON_FACTION_OBSTACLES: readonly string[] = [
  'Conflict', 'Corruption', 'Cost', 'Danger', 'Decay',
  'Discord', 'Division', 'Dogma', 'Exposure', 'Factionalism',
  'Fear', 'Ignorance', 'Incompetence', 'Injustice', 'Isolation',
  'Opposition', 'Sacrifice', 'Stagnation', 'Tradition', 'Weakness',
];
