// Faithful Cairn 2e Forest Seeds transcription tables (pure static data, type-only imports; R6-guarded).
// Source: wardens-guide/forest-seeds.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Covers all 10 tables / 330 cells: Forest Description (2x20), Spirit Traits (2x20), Forest Agenda (2x20),
// Forest Die Drop (d6 -> 4 buckets), Trail Types & Markers (2x20), Monster & Activity (2x20),
// Ruins & Features (2x20), Shelter & Features (2x20), Hazard & Features (2x20), and Example Encounters (6 rows).
// Fidelity note: upstream Obstacle rows 19 and 20 both print 'Vulnerability' verbatim; preserved 1:1.
// Strictly zero CJK. All d20 lists are 0-based (roll value = index + 1).
import type { ForestClearingKind } from '../types-forest';

/** Table 1: Forest Description d20 - Column A (0-based). */
export const FOREST_DESCRIPTIONS_A: readonly string[] = [
  'Barren', 'Crystalline', 'Diseased', 'Dying', 'Flowering',
  'Glowing', 'Hallowed', 'Mossy', 'Murky', 'Perilous',
  'Petrified', 'Polluted', 'Primeval', 'Scorched', 'Secluded',
  'Suffocating', 'Timeless', 'Uncharted', 'Unspoilt', 'Winding',
];

/** Table 1: Forest Description d20 - Column B (0-based). */
export const FOREST_DESCRIPTIONS_B: readonly string[] = [
  'Ancient', 'Awakening', 'Buzzing', 'Decaying', 'Flooded',
  'Foggy', 'Frigid', 'Frozen', 'Fungal', 'Hidden',
  'Infested', 'Misty', 'Mossy', 'Overgrown', 'Sacred',
  'Secluded', 'Silent', 'Smoldering', 'Sunlit', 'Wild',
];

/** Table 2: Spirit of the Forest Traits d20 - Virtues (0-based). */
export const FOREST_SPIRIT_VIRTUES: readonly string[] = [
  'Adaptive', 'Balanced', 'Brave', 'Clever', 'Cultivating',
  'Empathic', 'Enduring', 'Graceful', 'Hardy', 'Harmonious',
  'Independent', 'Learned', 'Nurturing', 'Observant', 'Purifying',
  'Resolute', 'Sensible', 'Sharp', 'Stable', 'Trusting',
];

/** Table 2: Spirit of the Forest Traits d20 - Vices (0-based). */
export const FOREST_SPIRIT_VICES: readonly string[] = [
  'Aggressive', 'Aloof', 'Covetous', 'Detached', 'Dominating',
  'Doubtful', 'Invasive', 'Judgmental', 'Naive', 'Obscuring',
  'Overzealous', 'Parasitic', 'Passive', 'Polluting', 'Predatory',
  'Prideful', 'Rigid', 'Scatterbrained', 'Selfish', 'Territorial',
];

/** Table 3: Forest Agenda d20 - Goal (0-based). */
export const FOREST_SPIRIT_GOALS: readonly string[] = [
  'Abundance', 'Awakening', 'Balance', 'Cleansing', 'Conservation',
  'Defense', 'Discovery', 'Emancipation', 'Enrichment', 'Evolution',
  'Expansion', 'Harmony', 'Healing', 'Integration', 'Justice',
  'Metamorphosis', 'Purification', 'Rebirth', 'Tranquility', 'Unity',
];

/** Table 3: Forest Agenda d20 - Obstacle (0-based; rows 19 & 20 are verbatim 'Vulnerability' in upstream). */
export const FOREST_SPIRIT_OBSTACLES: readonly string[] = [
  'Agreements', 'Belief', 'Contamination', 'Disease', 'Exploitation',
  'Fragmentation', 'Frailty', 'Greed', 'Ignorance', 'Infestation',
  'Invasion', 'Isolation', 'Leadership', 'Oppression', 'Pollution',
  'Scarcity', 'Stasis', 'Turmoil', 'Vulnerability', 'Vulnerability',
];

/** Table 4: Forest Die Drop (d6 -> clearing kind: 1 Monster, 2-3 Ruins, 4 Shelter, 5-6 Hazard). */
export const FOREST_POI_KIND_DIE: readonly { roll: [number, number]; kind: Exclude<ForestClearingKind, 'entrance'> }[] = [
  { roll: [1, 1], kind: 'monster' },
  { roll: [2, 3], kind: 'ruins' },
  { roll: [4, 4], kind: 'shelter' },
  { roll: [5, 6], kind: 'hazard' },
];

/** Table 5: Trail Types d20 - Type (0-based). */
export const FOREST_TRAIL_TYPES: readonly string[] = [
  'Animal Path', "Bandit's Run", 'Bouldered Way', 'Cloistered Grove', 'Deer Crossing',
  'Dry Riverbed', 'Fae Passage', 'Farm Trail', 'Foraging Path', "Hunter's Track",
  "King's March", "Merchant's Road", 'Old Logging Road', 'Orchard Path', "Pilgrim's Footpath",
  'Spore Saturated', 'Sticky Sap Path', 'Trail Tree', 'Treeline Heights', 'War Route',
];

/** Table 5: Trail Types d20 - Marker (0-based). */
export const FOREST_TRAIL_MARKERS: readonly string[] = [
  'Bear Rubbings', 'Bent Trees', 'Claw Marks', 'Damaged Flora', 'Deer Tracks',
  'Distant Singing', 'Faint Laughter', 'Fox Prints', 'Fresh Spiderwebs', 'Giant Feathers',
  'Glowing Toadstools', 'Muted Bells', 'Peripheral Images', 'Rabbit Droppings', 'Serpent Traces',
  'Smoke', 'Stillness', 'Stone Piles', 'Swaying Plants', 'Tree Carvings',
];

/** Table 6: Monster d20 - Monster name (0-based). */
export const FOREST_MONSTERS: readonly string[] = [
  'Bandit', 'Blink Dog', 'Blood Elk', 'Centaur', 'Dryad',
  'Ettin', 'Gargoyle', 'Green Dragon', 'Grizzly Bear', 'Killer Bees',
  'Naga', 'Night Cat', 'Owlbear', 'Pixie', 'Skeleton',
  'Treant', 'Unicorn', 'Will-o-Wisp', 'Wolf', 'Wood Troll',
];

/** 1:1 bestiary.ts ID bindings for Table 6 Monster d20 (0-based). */
export const FOREST_MONSTER_IDS: readonly string[] = [
  'bandit', 'blink-dog', 'blood-elk', 'centaur', 'dryad',
  'ettin', 'gargoyle', 'green-dragon', 'grizzly-bear', 'killer-bees',
  'naga', 'night-cat', 'owlbear', 'pixie', 'skeleton',
  'treant', 'unicorn', 'will-o-wisp', 'wolf', 'wood-troll',
];

/** Table 6: Monster d20 - Activity (0-based). */
export const FOREST_MONSTER_ACTIVITIES: readonly string[] = [
  'Burrowing', 'Burying', 'Destroying', 'Devouring', 'Dying',
  'Fighting', 'Foraging', 'Guarding', 'Hiding', 'Hunting',
  'Killing', 'Mating', 'Mourning', 'Patrolling', 'Prowling',
  'Recuperating', 'Scouting', 'Stalking', 'Torturing', 'Trapped',
];

/** Table 7: Ruins d20 - Ruin (0-based). */
export const FOREST_RUINS: readonly string[] = [
  'Abandoned Manor', 'Broken Sundial', 'Chipped Bell Tower', 'Collapsed Megalith', 'Crumbled Watchtower',
  'Decomposed Canoes', 'Entangled Pavilion', 'Exposed Workshop', 'Flooded Monastery', 'Moldering Farmhouse',
  'Neglected Shrine', 'Overrun Estate', 'Petrified Campsite', 'Rotted Mill', 'Ruined Cloister',
  'Rusted Market', 'Shattered Bridge', 'Splintered Obelisk', 'Sunken Gazebo', 'Toppled Statue',
];

/** Table 7: Ruins d20 - Feature (0-based). */
export const FOREST_RUIN_FEATURES: readonly string[] = [
  'A Forest Spirit, Ready to Die', 'A Hag, Foraging for Ingredients', 'A Mirror of Itself', 'A Self-Obsessed Sprite', 'A Silent, Ghostly Concert',
  'A Very Tiny Ruined Village', 'Bound by an Unbreakable Curse', 'Bound Creature', 'Broken Portal', 'Fresh Corpses',
  'Hidden Cache', 'Hooded Men Completing a Ritual', 'Inaudible Whispers from All Directions', 'Marked by Battles Of Yore', 'Overrun with Unusual Flora',
  'Realistic Toy Soldiers', 'Remnants of a Failed Ritual', 'The Veil Between Worlds Is Thin', 'Visions of the Past', 'Warded Grounds',
];

/** Table 8: Shelter d20 - Shelter (0-based). */
export const FOREST_SHELTERS: readonly string[] = [
  'Bandit Hideout', "Falconer's Tower", 'Fishing Hut', 'Forgotten Ruins', "Hermit's Cabin",
  'Hidden Village', 'Hillside Cave', 'Hollow Tree', "Hunter's Lodge", 'Hut with Legs',
  'Ivy-Wrapped Tower', 'Lean-To', 'Lumber Site', 'Monastic Retreat', 'Mossy Pool',
  'Night Market', 'Pale Folk Stable', "Ranger's Outpost", 'Smoky Cabin', 'Tattered Windmill',
];

/** Table 8: Shelter d20 - Feature (0-based). */
export const FOREST_SHELTER_FEATURES: readonly string[] = [
  'Abandoned, for Now', 'Attracts Wild Beasts', 'Built in Defiance of Customs', 'Constructed Within a Giant Tree', 'Forest-Knight Offers a Challenge',
  'Guarded by Trained Animals', 'Haunted by Unhelpful Ghosts', 'Hides a Powerful Artifact', 'Hunting Is Forbidden', 'Inhabited by a Supernatural Entity',
  'Occupied by Army Deserters', 'Overrun with Cultists', 'Pale Folk Dinner Locale', 'Parasitic Foliage', 'Pig Folk Hunting Grounds',
  'Popular with Smugglers', 'Presents a Ready Meal', 'Protected by a Playful Spirit', 'Site of an Ancient Murder', "Thieves' Camp",
];

/** Table 9: Hazard d20 - Hazard (0-based). */
export const FOREST_HAZARDS: readonly string[] = [
  'Animal Trap', 'Bog Shadows', 'Bone Orchard', 'Bramble Tunnels', 'Frozen Troll',
  'Giant Spider Nest', 'Insect Swarm', 'Moving Thickets', 'Poisonous Plants', 'Psychic Fog',
  'Sap Trap', 'Sleeping Giant', 'Slippery Moss', 'Slow Quicksand', 'Spiked Pit',
  'Stinging Nettles', 'Thorny Thickets', 'Toxic Spores', 'Troll Den', 'Unstable Ground',
];

/** Table 9: Hazard d20 - Feature (0-based). */
export const FOREST_HAZARD_FEATURES: readonly string[] = [
  'A Pet Basilisk', 'A Spell Gone Wrong', 'Animated Armor', 'Bird Spies', 'Bleeding Trees',
  'Ghosts Trapped in Crystal', 'Giant Rodent Feeding Grounds', 'Highly Localized Weather', 'Howling Stones', 'Injured Creature',
  'Invisible Webs', 'Living Scarecrows', 'Memory Stealers', 'Mimic Vines', 'Paths that Change Randomly',
  'Scavengers that Wait', 'Watchful Dead', 'Tracks Erased by Mist', 'Trees that Grow From Bones', 'Will-o-Wisps Congregate',
];

/** Table 10: Example Forest Encounters (6 verbatim rows from forest-seeds.md:582-589, 0-based). */
export const FOREST_EXAMPLE_ENCOUNTERS: readonly string[] = [
  'A tiny bearded man argues with a squawking raven. It holds something shiny in its beak.',
  'A dryad sits atop a stone, a purple fungus lining her arms. There is violence in her eyes.',
  'A patch of quicksand is disguised as soft ground. A broken spool of rope lies nearby.',
  'A snarling pack of wolves surround a fresh kill. They are not keen to share.',
  'Wild berries grow here in abundance. None have been eaten, not even by birds.',
  'A trap, hastily set and poorly concealed. It smells strongly of urine.',
];
