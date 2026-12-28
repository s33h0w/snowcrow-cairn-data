// Faithful Cairn 2e Setting Seeds transcription tables (pure data, type-only imports; R6-guarded).
// Source: wardens-guide/setting-seeds.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Covers all 0.5-prelaunch tables verbatim (29/29 columns): Culture (20x2), Resources (20x2),
// Regional Factions (Types/Agents, Traits, Advantages, Agendas/Obstacles: 4 x 20x2),
// Terrain Die Drop + Topography Easy/Tough/Perilous (Terrain + Landmark: 3 x 20x2),
// POI Die Drop + 5 POI categories (Type + Feature: 5 x 20x2), and Path Features (Feature + Condition: 20x2).
// Strictly zero CJK.
import type { CairnPoiKind, TerrainDifficulty } from '../types';

/** Culture d20 (Character + Ambition columns, 1-indexed). */
export const CULTURE_ROWS: { roll: number; character: string; ambition: string }[] = [
  { roll: 1, character: 'Altruistic', ambition: 'Bounty' },
  { roll: 2, character: 'Artistic', ambition: 'Conquest' },
  { roll: 3, character: 'Curious', ambition: 'Control' },
  { roll: 4, character: 'Devious', ambition: 'Conversion' },
  { roll: 5, character: 'Enlightened', ambition: 'Division' },
  { roll: 6, character: 'Hardy', ambition: 'Dominance' },
  { roll: 7, character: 'Harmonious', ambition: 'Exploration' },
  { roll: 8, character: 'Inventive', ambition: 'Fealty' },
  { roll: 9, character: 'Mercantile', ambition: 'Independence' },
  { roll: 10, character: 'Nomadic', ambition: 'Knowledge' },
  { roll: 11, character: 'Reclusive', ambition: 'Natural Harmony' },
  { roll: 12, character: 'Religious', ambition: 'Peace' },
  { roll: 13, character: 'Resilient', ambition: 'Power' },
  { roll: 14, character: 'Scholarly', ambition: 'Purity' },
  { roll: 15, character: 'Stoic', ambition: 'Recognition' },
  { roll: 16, character: 'Struggling', ambition: 'Return' },
  { roll: 17, character: 'Traditional', ambition: 'Security' },
  { roll: 18, character: 'War-like', ambition: 'Stability' },
  { roll: 19, character: 'Wealthy', ambition: 'Unification' },
  { roll: 20, character: 'Xenophobic', ambition: 'Wealth' },
];

/** Resources d20 (Abundance + Scarcity columns share the same list, 1-indexed). */
export const RESOURCE_ROWS: { roll: number; abundance: string; scarcity: string }[] = [
  { roll: 1, abundance: 'Food', scarcity: 'Food' },
  { roll: 2, abundance: 'Fuel', scarcity: 'Fuel' },
  { roll: 3, abundance: 'Gemstones', scarcity: 'Gemstones' },
  { roll: 4, abundance: 'Herbs', scarcity: 'Herbs' },
  { roll: 5, abundance: 'Horses', scarcity: 'Horses' },
  { roll: 6, abundance: 'Knowledge', scarcity: 'Knowledge' },
  { roll: 7, abundance: 'Land', scarcity: 'Land' },
  { roll: 8, abundance: 'Livestock', scarcity: 'Livestock' },
  { roll: 9, abundance: 'Medicine', scarcity: 'Medicine' },
  { roll: 10, abundance: 'Ore', scarcity: 'Ore' },
  { roll: 11, abundance: 'Skilled Labor', scarcity: 'Skilled Labor' },
  { roll: 12, abundance: 'Spices', scarcity: 'Spices' },
  { roll: 13, abundance: 'Stone', scarcity: 'Stone' },
  { roll: 14, abundance: 'Textiles', scarcity: 'Textiles' },
  { roll: 15, abundance: 'Tools', scarcity: 'Tools' },
  { roll: 16, abundance: 'Trade Goods', scarcity: 'Trade Goods' },
  { roll: 17, abundance: 'Vessels', scarcity: 'Vessels' },
  { roll: 18, abundance: 'Water', scarcity: 'Water' },
  { roll: 19, abundance: 'Weapons', scarcity: 'Weapons' },
  { roll: 20, abundance: 'Wood', scarcity: 'Wood' },
];

/** Faction Types d20 (Type + Agent columns, 1-indexed). */
export const FACTION_TYPES_AGENTS: readonly { roll: number; type: string; agent: string }[] = [
  { roll: 1, type: 'Artisans', agent: 'Academic' },
  { roll: 2, type: 'Commoners', agent: 'Assassin' },
  { roll: 3, type: 'Criminals', agent: 'Blacksmith' },
  { roll: 4, type: 'Cultists', agent: 'Farmer' },
  { roll: 5, type: 'Exiles', agent: 'General' },
  { roll: 6, type: 'Explorers', agent: 'Gravedigger' },
  { roll: 7, type: 'Industrialists', agent: 'Guard' },
  { roll: 8, type: 'Merchants', agent: 'Healer' },
  { roll: 9, type: 'Military', agent: 'Jailer' },
  { roll: 10, type: 'Nobles', agent: 'Laborer' },
  { roll: 11, type: 'Nomads', agent: 'Lord' },
  { roll: 12, type: 'Pilgrims', agent: 'Merchant' },
  { roll: 13, type: 'Protectors', agent: 'Monk' },
  { roll: 14, type: 'Religious', agent: 'Mystic' },
  { roll: 15, type: 'Revolutionaries', agent: 'Outlander' },
  { roll: 16, type: 'Rulers', agent: 'Peddler' },
  { roll: 17, type: 'Scholars', agent: 'Politician' },
  { roll: 18, type: 'Settlers', agent: 'Spy' },
  { roll: 19, type: 'Spies', agent: 'Thief' },
  { roll: 20, type: 'Tribe', agent: 'Thug' },
];

/** Faction Traits d20 (Trait 1 + Trait 2 columns, 1-indexed). */
export const FACTION_TRAITS: readonly { roll: number; trait1: string; trait2: string }[] = [
  { roll: 1, trait1: 'Cautious', trait2: 'Adaptable' },
  { roll: 2, trait1: 'Connected', trait2: 'Bankrupt' },
  { roll: 3, trait1: 'Decadent', trait2: 'Brutal' },
  { roll: 4, trait1: 'Disciplined', trait2: 'Collaborative' },
  { roll: 5, trait1: 'Discreet', trait2: 'Corrupt' },
  { roll: 6, trait1: 'Dogmatic', trait2: 'Craven' },
  { roll: 7, trait1: 'Enigmatic', trait2: 'Cruel' },
  { roll: 8, trait1: 'Fierce', trait2: 'Cunning' },
  { roll: 9, trait1: 'Incorruptible', trait2: 'Cynical' },
  { roll: 10, trait1: 'Intellectual', trait2: 'Deceptive' },
  { roll: 11, trait1: 'Judicious', trait2: 'Generous' },
  { roll: 12, trait1: 'Keen', trait2: 'Incompetent' },
  { roll: 13, trait1: 'Loyal', trait2: 'Manipulative' },
  { roll: 14, trait1: 'Meticulous', trait2: 'Mercurial' },
  { roll: 15, trait1: 'Popular', trait2: 'Repressed' },
  { roll: 16, trait1: 'Pragmatic', trait2: 'Ruthless' },
  { roll: 17, trait1: 'Resourceful', trait2: 'Selfish' },
  { roll: 18, trait1: 'Secretive', trait2: 'Stealthy' },
  { roll: 19, trait1: 'Shrewd', trait2: 'Threatened' },
  { roll: 20, trait1: 'Tenacious', trait2: 'Xenophobic' },
];

/** Faction Advantages d20 (# of Advantages + Advantage columns, 1-indexed). */
export const FACTION_ADVANTAGES: readonly { roll: number; count: number; advantage: string }[] = [
  { roll: 1, count: 1, advantage: 'Alliances' },
  { roll: 2, count: 1, advantage: 'Anonymity' },
  { roll: 3, count: 1, advantage: 'Apparatus' },
  { roll: 4, count: 1, advantage: 'Beliefs' },
  { roll: 5, count: 1, advantage: 'Charisma' },
  { roll: 6, count: 1, advantage: 'Conviction' },
  { roll: 7, count: 1, advantage: 'Fealty' },
  { roll: 8, count: 2, advantage: 'Force' },
  { roll: 9, count: 2, advantage: 'Information' },
  { roll: 10, count: 2, advantage: 'Lineage' },
  { roll: 11, count: 2, advantage: 'Magic' },
  { roll: 12, count: 2, advantage: 'Members' },
  { roll: 13, count: 3, advantage: 'Popularity' },
  { roll: 14, count: 3, advantage: 'Position' },
  { roll: 15, count: 3, advantage: 'Renown' },
  { roll: 16, count: 3, advantage: 'Resources' },
  { roll: 17, count: 3, advantage: 'Ruthlessness' },
  { roll: 18, count: 4, advantage: 'Specialization' },
  { roll: 19, count: 4, advantage: 'Subterfuge' },
  { roll: 20, count: 4, advantage: 'Wealth' },
];

/** Faction Agendas d20 (Agenda + Obstacle columns, 1-indexed). */
export const FACTION_AGENDAS_OBSTACLES: readonly { roll: number; agenda: string; obstacle: string }[] = [
  { roll: 1, agenda: 'Ascend to a Higher Plane', obstacle: 'A geographic barrier or impassable terrain.' },
  { roll: 2, agenda: 'Collect Artifacts', obstacle: 'A key piece of information must first be discovered.' },
  { roll: 3, agenda: 'Cultivate a Rare Resource', obstacle: 'A particular object or Relic is required.' },
  { roll: 4, agenda: 'Defend Something', obstacle: 'A powerful figure or foe must be eliminated.' },
  { roll: 5, agenda: 'Destroy Something', obstacle: 'A rare but necessary resource must first be acquired.' },
  { roll: 6, agenda: 'Dominate Others', obstacle: 'A serious debt forces the faction to make dire choices.' },
  { roll: 7, agenda: 'Enrich Themselves', obstacle: 'A well-known prophecy predicts imminent failure.' },
  { roll: 8, agenda: 'Establish a Colony', obstacle: 'An alliance with an enemy must first be brokered.' },
  { roll: 9, agenda: 'Establish a New Order', obstacle: 'An internal schism threatens to tear the faction apart.' },
  { roll: 10, agenda: 'Explore Uncharted Lands', obstacle: 'Another faction has the same goal.' },
  { roll: 11, agenda: 'Forge an Alliance', obstacle: 'Another faction stands in opposition.' },
  { roll: 12, agenda: 'Infiltrate Another Faction', obstacle: 'Commoners stand openly in opposition.' },
  { roll: 13, agenda: 'Preserve the Status Quo', obstacle: 'Considerable capital is required.' },
  { roll: 14, agenda: 'Protect a Secret', obstacle: 'Contravenes an established code, with a heavy penalty.' },
  { roll: 15, agenda: 'Purge the Land', obstacle: 'Hindered by cultural taboos.' },
  { roll: 16, agenda: 'Reveal a Secret', obstacle: 'Many must die, either as a necessity or consequence.' },
  { roll: 17, agenda: 'Revenge', obstacle: 'Must be carried out at a rare or exact moment.' },
  { roll: 18, agenda: 'Revive a Former Power', obstacle: 'Must be carried out in absolute secrecy.' },
  { roll: 19, agenda: 'Seek New Leadership', obstacle: 'Requires a specialist of an uncommon sort.' },
  { roll: 20, agenda: 'Spread a Belief', obstacle: 'The outcome would lead to unavoidable war.' },
];

/** Terrain Die Drop (d6 -> terrain difficulty tier). */
export const TERRAIN_DIE: { roll: [number, number]; terrain: TerrainDifficulty }[] = [
  { roll: [1, 3], terrain: 'easy' },
  { roll: [4, 5], terrain: 'tough' },
  { roll: [6, 6], terrain: 'perilous' },
];

/** Topography Easy / Tough / Perilous d20 tables (Terrain + Landmark columns, 1-indexed). */
export const TOPOGRAPHY_TABLES: Readonly<Record<TerrainDifficulty, readonly { roll: number; terrain: string; landmark: string }[]>> = {
  easy: [
    { roll: 1, terrain: 'Bluffs', landmark: 'Broken Sundial' },
    { roll: 2, terrain: 'Dells', landmark: 'Circle of Menhirs' },
    { roll: 3, terrain: 'Farmlands', landmark: 'Circular Maze' },
    { roll: 4, terrain: 'Fells', landmark: 'Cloud Stairway' },
    { roll: 5, terrain: 'Foothills', landmark: 'Dead Aqueduct' },
    { roll: 6, terrain: 'Glens', landmark: 'Enormous Footprint' },
    { roll: 7, terrain: 'Grasslands', landmark: 'Fallen Column' },
    { roll: 8, terrain: 'Gulleys', landmark: 'False Oasis' },
    { roll: 9, terrain: 'Heaths', landmark: "Giant's Throne" },
    { roll: 10, terrain: 'Lowlands', landmark: 'Glittering Cascade' },
    { roll: 11, terrain: 'Meadows', landmark: 'Golden Bridge' },
    { roll: 12, terrain: 'Moors', landmark: 'Great Stone Face' },
    { roll: 13, terrain: 'Pampas', landmark: 'Great Waterwheel' },
    { roll: 14, terrain: 'Pastures', landmark: 'Heart Tree' },
    { roll: 15, terrain: 'Plains', landmark: 'Opaque Lake' },
    { roll: 16, terrain: 'Plateaus', landmark: 'Petrified Forest' },
    { roll: 17, terrain: 'Prairies', landmark: 'Pit of Cold Fire' },
    { roll: 18, terrain: 'Savannas', landmark: 'Silver Face' },
    { roll: 19, terrain: 'Steppes', landmark: 'Sinkhole' },
    { roll: 20, terrain: 'Valleys', landmark: 'Titanic Gate' },
  ],
  tough: [
    { roll: 1, terrain: 'Barrens', landmark: 'Algae Falls' },
    { roll: 2, terrain: 'Canyons', landmark: 'Basalt Columns' },
    { roll: 3, terrain: 'Chaparral', landmark: 'Behemoth Graveyard' },
    { roll: 4, terrain: 'Coral Reefs', landmark: 'Canyon Bridge' },
    { roll: 5, terrain: 'Deserts', landmark: 'Cinder Cones' },
    { roll: 6, terrain: 'Dunes', landmark: 'Flame Pits' },
    { roll: 7, terrain: 'Estuaries', landmark: 'Forest of Arrows' },
    { roll: 8, terrain: 'Fens', landmark: 'Frozen Waterfall' },
    { roll: 9, terrain: 'Forests', landmark: 'Fungal Forest' },
    { roll: 10, terrain: 'Heathlands', landmark: 'Half-Buried Ark' },
    { roll: 11, terrain: 'Hills', landmark: 'Hanging Valley' },
    { roll: 12, terrain: 'Mangroves', landmark: 'Inverted Lighthouse' },
    { roll: 13, terrain: 'Marshlands', landmark: 'Leviathan Bones' },
    { roll: 14, terrain: 'Moorlands', landmark: 'Massive Crater' },
    { roll: 15, terrain: 'Rainforests', landmark: 'Massive Dung Ball' },
    { roll: 16, terrain: 'Scrublands', landmark: 'Salt Flat Mirrors' },
    { roll: 17, terrain: 'Taiga', landmark: 'Shrouded Ziggurat' },
    { roll: 18, terrain: 'Thickets', landmark: 'Stalagmite Forest' },
    { roll: 19, terrain: 'Tundra', landmark: 'Sunken Colossus' },
    { roll: 20, terrain: 'Woodlands', landmark: "Titan's Table" },
  ],
  perilous: [
    { roll: 1, terrain: 'Alpine Meadows', landmark: 'Active Volcano' },
    { roll: 2, terrain: 'Bogs', landmark: 'Ammonia Caves' },
    { roll: 3, terrain: 'Boulders', landmark: 'Bone Mountain' },
    { roll: 4, terrain: 'Caverns', landmark: 'Crystalline Forest' },
    { roll: 5, terrain: 'Cliffs', landmark: 'Dome of Darkness' },
    { roll: 6, terrain: 'Craters', landmark: 'Enormous Hive' },
    { roll: 7, terrain: 'Crevasses', landmark: 'Floating Object' },
    { roll: 8, terrain: 'Geysers', landmark: 'Inactive Automaton' },
    { roll: 9, terrain: 'Glaciers', landmark: 'Land Scar' },
    { roll: 10, terrain: 'Gorges', landmark: 'Large Vents' },
    { roll: 11, terrain: 'Hollows', landmark: 'Magma Sculptures' },
    { roll: 12, terrain: 'Ice Fields', landmark: 'Man on the Mountain' },
    { roll: 13, terrain: 'Jungles', landmark: 'Meteor Garden' },
    { roll: 14, terrain: 'Lava Fields', landmark: 'Obsidian Needle' },
    { roll: 15, terrain: 'Mountains', landmark: 'Reverse Waterfall' },
    { roll: 16, terrain: 'Peatlands', landmark: 'River of Sulfur' },
    { roll: 17, terrain: 'Quagmires', landmark: 'Siren Stones' },
    { roll: 18, terrain: 'Ravine', landmark: 'Sky-Root' },
    { roll: 19, terrain: 'Swamps', landmark: 'Titanic Ribcage' },
    { roll: 20, terrain: 'Wastelands', landmark: 'Weeping Bubble' },
  ],
};

/** POI Die Drop (d6 -> category; 1 = Waypoint or Settlement, resolved by a follow-up roll). */
export type PoiDieKind = 'settlement-or-waypoint' | 'curiosity' | 'lair' | 'dungeon';
export const POI_KIND_DIE: { roll: [number, number]; kind: PoiDieKind }[] = [
  { roll: [1, 1], kind: 'settlement-or-waypoint' },
  { roll: [2, 3], kind: 'curiosity' },
  { roll: [4, 4], kind: 'lair' },
  { roll: [5, 6], kind: 'dungeon' },
];

/** Categories directly produced by POI Die Drop (rows 2-3, 4, and 5-6). */
export const POI_DIE_KIND_SET: ReadonlySet<CairnPoiKind> = new Set(['settlement', 'waypoint', 'curiosity', 'lair', 'dungeon']);

/** Full 20x2 POI tables verbatim from setting-seeds.md (note upstream cross-category nouns Outpost/Stronghold/Temple). */
export const SETTING_POI_TABLES: Readonly<Record<Exclude<CairnPoiKind, 'heart'>, { types: readonly string[]; features: readonly string[] }>> = {
  settlement: {
    types: [
      'Academy', 'Caravan', 'Citadel', 'City', 'Commune',
      'Compound', 'Convent', 'Farmstead', 'Fortress', 'Garrison',
      'Hamlet', 'Keep', 'Monastery', 'Outpost', 'Plantation',
      'Prison', 'Stronghold', 'Town', 'Villa', 'Village',
    ],
    features: [
      'Built Atop Ruins', 'Built on Bones of Giants', 'Center of Learning', 'Close-Knit', 'Divided',
      'Emits a Mysterious Hum', 'Famous for its Artisans', 'Famous for its Festivals', 'Guarded by Trained Beasts', 'Hides a Dangerous Portal',
      'High Population Density', 'Impregnable', 'Integrated with Nature', 'Known for its Hospitality', 'Location of a Legendary Forge',
      'Moves or Revolves', 'Protected by a Great Warrior', 'Ruled by a Powerful Faction', 'Steeped in Tradition', 'Trading Hub',
    ],
  },
  waypoint: {
    types: [
      'Archive', 'Asylum', 'Bazaar', 'Beacon Tower', 'Bunker',
      'Cabin', 'Campground', 'Guildhall', 'Hospice', 'Hunting Lodge',
      'Inn', 'Observatory', 'Reservoir', 'Sanatorium', 'Sanctuary',
      'Shrine', 'Temple', 'Trading Post', 'Watchtower', 'Work Camp',
    ],
    features: [
      'A Haven for Outcasts', 'Built on Sacred Grounds', 'Contains a Powerful Artifact', 'Cursed By Previous Occupants', 'Decrepit Buildings',
      'Distrustful Occupants', 'Does Not Appear on Any Map', 'Front for Illegal Operations', 'Host to a Renowned Artisan', 'Known for its Elaborate Defenses',
      'Occupants Are Lawful to a Fault', 'Occupants Are Overly Formal', 'Outsiders Are Barred', 'Outsiders Cannot Carry Weapons', 'Part of an Illegal Trade Route',
      'Popular Pilgrim Destination', 'Protects a Powerful Object', 'Reclusive Occupants', 'Sits on Natural Deposits', 'Technologically Advanced',
    ],
  },
  curiosity: {
    types: [
      'Ancient Tree', 'Broken Tower', 'Buried Megalith', 'Collapsed Mill', 'Cracked Bell',
      'Crystal Spire', 'Dripping Archway', 'Echoing Fields', 'Enormous Fist', 'Enormous Footprint',
      'Floating Island', 'Frozen Graveyard', 'Hanging Bridges', 'Illegible Signpost', 'Leviathan Skeleton',
      'Oddly-Shaped Lake', 'Petrified Trees', 'Purple Geysers', 'Singing Stones', 'Sunken City',
    ],
    features: [
      'Abandoned Vessel', 'Ancient Trash Heap', 'Buried Ley Line', 'Buried Library', 'Carnivorous Plants',
      'Celestial Mirror', 'Cult Ritual Site', 'Edible Fungus', 'Floating Debris', 'Hidden Market',
      'Illusory', 'Impossible Music', 'Infested With Vermin', 'Irregular Gravity', 'Isolated Weather',
      'Only Appears at Night', 'Perpetual Mist', 'Perpetual Shadows', 'Site of Ancient Battle', 'Unstable Ground',
    ],
  },
  lair: {
    types: [
      'Abandoned Tower', 'Ancient Prison', 'Collapsed Mine', 'Colossal Hive', 'Crashed Ship',
      'Crumbling Fort', 'Dry Aqueduct', 'Enormous Stump', 'Forgotten Graveyard', 'Hidden Burrow',
      'Hollow Obelisk', 'Overgrown Garden', 'Primeval Menhirs', 'Primitive Bridge', 'Rotted Mill',
      'Ruined Town', 'Rusted Construct', 'Spiked Cave', 'Sunken Grotto', 'Unruly Copse',
    ],
    features: [
      'Abandoned', 'At Crossroads', 'Baited Entrance', 'Bioluminescence', 'Constant Screaming',
      'Entry Forbidden', 'Faction Hideout', 'Hidden Exit', 'Odd Machinery', 'Piles of Bones',
      'Previously Occupied', 'Religious Graffiti', 'Scattered Traps', 'Scavengers Prowl', 'Signs Posted',
      'Something Sleeps', 'Symbiotic Entity', 'Training Camp', 'Underwater', 'Waste Pit',
    ],
  },
  dungeon: {
    types: [
      'Burial Ground', 'Cave', 'Cellar', 'Crypt', 'Den',
      'Estate', 'Fort', 'Great Hall', 'Laboratory', 'Manor',
      'Mine', 'Outpost', 'Palace', 'Prison', 'Ruined City',
      'Stronghold', 'Temple', 'Tomb', 'Tower', 'Workshop',
    ],
    features: [
      'Abandoned', 'Buried', 'Burnt', 'Clockwork', 'Collapsed',
      'Crumbling', 'Crystalline', 'Floating', 'Flooded', 'Fungal',
      'Inverted', 'Isolated', 'Mirrored', 'Otherworldly', 'Overgrown',
      'Petrified', 'Remote', 'Sealed', 'Toxic', 'Warped',
    ],
  },
};

/** Path Features d20 (Feature + Condition columns, 1-indexed, verbatim from setting-seeds.md). */
export const PATH_FEATURES_FULL: readonly { roll: number; feature: string; condition: string }[] = [
  { roll: 1, feature: 'Abandoned Fields', condition: 'Bandit Ambushes' },
  { roll: 2, feature: 'Blood-Red', condition: 'Blocked by Giant Boulder' },
  { roll: 3, feature: 'Buried Charms', condition: 'Collapsed Bridge' },
  { roll: 4, feature: 'Cattle Prints', condition: 'Confusing to Navigate' },
  { roll: 5, feature: 'Constant Patrols', condition: 'Dense Bramble' },
  { roll: 6, feature: 'Dead Vegetation', condition: 'Divided by Political Dispute' },
  { roll: 7, feature: 'Disappearing', condition: 'Erratic Weather' },
  { roll: 8, feature: 'Diseased Animals', condition: 'Frequent Flash Floods' },
  { roll: 9, feature: 'Follows the Stars', condition: 'Gets Extremely Cold' },
  { roll: 10, feature: 'Frequent Pilgrims', condition: 'Heavy Toll Required' },
  { roll: 11, feature: 'Massive Grooves', condition: 'Labyrinthine Canyons' },
  { roll: 12, feature: 'Mile Markers', condition: 'Night Predators' },
  { roll: 13, feature: 'Mineral Flecks', condition: 'Occasional Stampedes' },
  { roll: 14, feature: 'Newly Made', condition: 'Overcrowded' },
  { roll: 15, feature: 'Overgrown', condition: 'Passes over Rapids' },
  { roll: 16, feature: 'Rusted Tools', condition: 'Poisonous Fruit' },
  { roll: 17, feature: 'Shriveled Away', condition: 'Smoke-filled' },
  { roll: 18, feature: 'Shredded', condition: 'Steep Climb' },
  { roll: 19, feature: 'Twisted', condition: 'Thick Evening Mist' },
  { roll: 20, feature: 'Ubiquitous Footprints', condition: 'Uneven, Soggy Ground' },
];
