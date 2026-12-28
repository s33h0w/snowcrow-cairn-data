// Cairn 2e Naming Procedures static data (CC BY-SA 4.0, pure static data, R6-guarded).
// Source: wardens-guide/naming-procedures.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800.
// Covers all 10 tables (460+ entries): POI Name Formulas (6), Adjectives (100), Nouns (100),
// Terrain Synonyms (24 keys, with explicit resolution of 3 upstream cross-reference rows:
// Jungle -> See forest, Sea -> See beaches, Wasteland -> See desert), Faction Group Types (20),
// Faction Name Formulas (6), Ruler Name Formulas (6), Ruler Types (20), Forest Adjectives (100),
// and Forest Nouns (100). Pure English ASCII only (0 CJK).

export type NameFormulaSlot = 'noun' | 'adj' | 'poi' | 'group' | 'ruler';

export interface NameFormulaRow {
  roll: number;
  template: string;
}

export const POI_NAME_FORMULAS: readonly NameFormulaRow[] = [
  { roll: 1, template: '(The) [Noun] [POI]' },
  { roll: 2, template: '(The) [Adjective] [POI]' },
  { roll: 3, template: '[POI] of (the) [Noun]' },
  { roll: 4, template: '[Adjective] [POI] of (the) [Noun]' },
  { roll: 5, template: '(The) [Noun] [Adjective] [POI]' },
  { roll: 6, template: '[POI] of (the) [Adjective] [Noun]' },
];

export const NAMING_ADJECTIVES: readonly string[] = [
  'Aging', 'Amber', 'Ancient', 'Angry', 'Ashen', 'Bare', 'Battered', 'Bitter', 'Blackened', 'Blazing',
  'Bleak', 'Blighted', 'Blistered', 'Blistering', 'Blustery', 'Brisk', 'Bright', 'Broad', 'Calm', 'Celestial',
  'Choking', 'Cold', 'Colorful', 'Copper', 'Cracked', 'Crimson', 'Crumbling', 'Curled', 'Curling', 'Curved',
  'Curvy', 'Dampened', 'Dark', 'Dazzling', 'Dead', 'Deathly', 'Diamond', 'Dismal', 'Dreary', 'Empty',
  'Endless', 'Fierce', 'Flaming', 'Flashing', 'Foggy', 'Forbidden', 'Forgotten', 'Fragile', 'Frayed', 'Frozen',
  'Furious', 'Gaping', 'Gleaming', 'Glow', 'Granite', 'Grim', 'Grizzled', 'Hazy', 'Heated', 'Hellish',
  'Hideous', 'Jagged', 'Lone', 'Lonely', 'Luminous', 'Lurching', 'Lustrous', 'Miserable', 'Misty', 'Mournful',
  'Muddy', 'Narrow', 'Ominous', 'Overgrown', 'Patched', 'Peeling', 'Plunging', 'Ragged', 'Rotting', 'Salty',
  'Savage', 'Shifting', 'Shimmering', 'Shining', 'Shivering', 'Shrouded', 'Singed', 'Sinking', 'Slaughter', 'Smoky',
  'Soggy', 'Sour', 'Sputtering', 'Stained', 'Starved', 'Stinking', 'Stuffed', 'Sunken', 'Thin', 'Withered',
];

export const NAMING_NOUNS: readonly string[] = [
  'Abyss', 'Alliance', 'Amber', 'Ambition', 'Apple', 'Aurora', 'Bastion', 'Black', 'Blight', 'Blue',
  'Bone', 'Bright', 'Chasm', 'Chip', 'Copper', 'Country', 'Crack', 'Crimson', 'Curl', 'Darkness',
  'Dawn', 'Dead', 'Death', 'Decay', 'Dent', 'Desolation', 'Despair', 'Devil', 'Dirt', 'Doom',
  'Doorway', 'Echo', 'Ember', 'Fate', 'Fear', 'Fire', 'Flame', 'Folly', 'Fray', 'Frost',
  'Fury', 'Ghost', 'Giant', 'Glimmer', 'God', 'Gold', 'Green', 'Harmony', 'Harvest', 'Haunt',
  'Haven', 'Horror', 'Iron', 'Island', 'Jade', 'King', 'Lavender', 'Life', 'Light', 'Marble',
  'Mist', 'Mold', 'Moon', 'Mud', 'Nightmare', 'Patch', 'Peril', 'Purple', 'Radiance', 'Rag',
  'Rain', 'Rainbow', 'Red', 'Refuge', 'Regret', 'Rot', 'Ruin', 'Shadow', 'Silver', 'Skull',
  'Sky', 'Smoke', 'Snake', 'Sorrow', 'Spark', 'Stone', 'Storm', 'Sun', 'Tempest', 'Terror',
  'Thorn', 'Thunder', 'Toxic', 'Tranquil', 'Troll', 'Valor', 'Violet', 'War', 'Whisper', 'Zephyr',
];

/** Explicit upstream cross-reference rows in naming-procedures.md Terrain Synonyms table. */
export const TERRAIN_SYNONYM_REFS: Readonly<Record<'Jungle' | 'Sea' | 'Wasteland', 'Forest' | 'Beaches' | 'Desert'>> = {
  Jungle: 'Forest',
  Sea: 'Beaches',
  Wasteland: 'Desert',
};

const BEACHES_SYNONYMS: readonly string[] = ['seaside', 'shore', 'coast', 'seaboard', 'foreshore', 'marina'];
const DESERT_SYNONYMS: readonly string[] = ['dunes', 'sands', 'vasts', 'wastes', 'blight', 'erg'];
const FOREST_SYNONYMS: readonly string[] = ['bush', 'woods', 'woodland', 'weald', 'grove', 'copse'];

export const TERRAIN_SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  Beaches: BEACHES_SYNONYMS,
  Bogs: ['marsh', 'morass', 'quad', 'slough', 'fens'],
  Canyons: ['ravine', 'chasm', 'abyss', 'gulf', 'gulch'],
  Caverns: ['grotto', 'cavity', 'tunnels', 'dugout', 'cave'],
  Cliffs: ['precipice', 'face', 'crag', 'bluff', 'ridge', 'escarpment', 'steep'],
  Desert: DESERT_SYNONYMS,
  Farmlands: ['tillage', 'holding', 'acreage', 'steading', 'grange', 'plantation'],
  Forest: FOREST_SYNONYMS,
  Grasslands: ['pasture', 'fields', 'savanna', 'greenery'],
  Hills: ['hillock', 'mound', 'mount', 'knoll', 'hummock', 'slope'],
  Hollows: ['dip', 'hole', 'pit', 'cavity', 'crater', 'trough', 'holes'],
  Jungle: FOREST_SYNONYMS,
  Lakes: ['pond', 'pool', 'tarn', 'lagoon', 'loch', 'bayou'],
  Mountains: ['peaks', 'ridge', 'range', 'summit', 'pinnacle', 'butte'],
  Oasis: ['spring', 'well', 'fountain', 'haven', 'watering hole', 'refuge'],
  Plains: ['heath', 'meadow', 'veldt', 'flats', 'lowlands', 'sward'],
  Plateau: ['uplands', 'mesa', 'highlands', 'downs', 'reach'],
  River: ['waterway', 'stream', 'brook', 'runnel creek', 'channel'],
  Sea: BEACHES_SYNONYMS,
  Swamp: ['moors', 'wetlands'],
  Thickets: ['chaparral', 'boscage', 'covert', 'coppice', 'fells'],
  Tundra: ['expanse', 'boreal', 'ley'],
  Valley: ['dale', 'vale', 'basin', 'gorge', 'gap', 'glen'],
  Wasteland: DESERT_SYNONYMS,
};

export const FACTION_GROUP_TYPES: readonly string[] = [
  'Assembly', 'Brotherhood', 'Circle', 'Clan', 'Coalition',
  'Collective', 'Covenant', 'Enclave', 'Fellowship', 'Guild',
  'Horde', 'League', 'Legion', 'Market', 'Ministry',
  'Movement', 'Network', 'Order', 'Pact', 'Syndicate',
];

export const FACTION_NAME_FORMULAS: readonly NameFormulaRow[] = [
  { roll: 1, template: '(The) [Noun] [Group]' },
  { roll: 2, template: '(The) [Adjective] [Group]' },
  { roll: 3, template: '[Group] of (the) [Noun]' },
  { roll: 4, template: '[Adjective] [Group] of (the) [Noun]' },
  { roll: 5, template: '(The) [Noun] [Adjective] [Group]' },
  { roll: 6, template: '[Group] of (the) [Adjective] [Noun]' },
];

export const RULER_NAME_FORMULAS: readonly NameFormulaRow[] = [
  { roll: 1, template: '(The) [Noun] [Rulers]' },
  { roll: 2, template: '(The) [Adjective] [Rulers]' },
  { roll: 3, template: '[Rulers] of (the) [Noun]' },
  { roll: 4, template: '[Adjective] [Rulers] of (the) [Noun]' },
  { roll: 5, template: '(The) [Noun] [Adjective] [Rulers]' },
  { roll: 6, template: '[Rulers] of (the) [Adjective] [Noun]' },
];

export const RULER_TYPES: readonly string[] = [
  'Alliance', 'Barony', 'Commonwealth', 'Confederation', 'Dominion',
  'Ecclesiarchy', 'Empire', 'Federacy', 'Fiefdom', 'Grand Duchy',
  'Hegemony', 'Kingdom', 'Monarchy', 'Principality', 'Protectorate',
  'Realm', 'Regency', 'Republic', 'State', 'Union',
];

export const FOREST_ADJECTIVES: readonly string[] = [
  'Abandoned', 'Ancient', 'Beckoning', 'Blooming', 'Bountiful', 'Celestial', 'Charmed', 'Crystal', 'Dappled', 'Dense',
  'Desolate', 'Distant', 'Echoing', 'Eerie', 'Emerald', 'Enchanted', 'Enigmatic', 'Ephemeral', 'Eternal', 'Ethereal',
  'Exotic', 'Fabled', 'Flourishing', 'Forgotten', 'Forsaken', 'Fragrant', 'Frosty', 'Gentle', 'Glistening', 'Gloomy',
  'Gnarled', 'Golden', 'Grassy', 'Harmonious', 'Haunted', 'Hidden', 'Hushed', 'Illuminated', 'Jagged', 'Lavish',
  'Leafy', 'Lonely', 'Looming', 'Lost', 'Luminescent', 'Luminous', 'Lush', 'Majestic', 'Melancholy', 'Menacing',
  'Misty', 'Moonlit', 'Mossy', 'Murmuring', 'Mysterious', 'Mystic', 'Opulent', 'Overgrown', 'Precarious', 'Primeval',
  'Pristine', 'Quaint', 'Radiant', 'Roaring', 'Rugged', 'Rustling', 'Sacred', 'Secluded', 'Serene', 'Serpentine',
  'Shadowy', 'Shimmering', 'Shrouded', 'Silent', 'Smoky', 'Somber', 'Spectral', 'Splendid', 'Stark', 'Sturdy',
  'Sunlit', 'Sunny', 'Swirling', 'Tangled', 'Timeless', 'Towering', 'Tranquil', 'Trickling', 'Twilight', 'Twisted',
  'Unseen', 'Unyielding', 'Veiled', 'Verdant', 'Vibrant', 'Weathered', 'Weeping', 'Whispering', 'Wild', 'Winding',
];

export const FOREST_NOUNS: readonly string[] = [
  'Arbors', 'Arch', 'Blossoms', 'Bogs', 'Boughs', 'Brake', 'Brambles', 'Branches', 'Briar', 'Bridge',
  'Brook', 'Brush', 'Camp', 'Canopy', 'Cascade', 'Cave', 'Cavern', 'Chase', 'Clearing', 'Clump',
  'Coppice', 'Copse', 'Crags', 'Creek', 'Dale', 'Dell', 'Dew', 'Fell', 'Fen', 'Ferns',
  'Foliage', 'Forest', 'Fungi', 'Gill', 'Glade', 'Glen', 'Gorge', 'Granite', 'Green', 'Grotto',
  'Grove', 'Growth', 'Heath', 'Henge', 'Hollow', 'Horizon', 'Knar', 'Knoll', 'Leaves', 'Light',
  'Loam', 'Loom', 'Marsh', 'Meadow', 'Mire', 'Morass', 'Oak', 'Oasis', 'Orchard', 'Pass',
  'Passages', 'Path', 'Pathway', 'Pine', 'Roots', 'Sanctuary', 'Shade', 'Shadows', 'Shelter', 'Shrub',
  'Slope', 'Spring', 'Stirs', 'Stones', 'Stream', 'Stump', 'Swale', 'Sward', 'Sway', 'Tangle',
  'Thicket', 'Thistles', 'Timber', 'Timberland', 'Tower', 'Trails', 'Trees', 'Trunks', 'Underbrush', 'Undergrowth',
  'Understory', 'Vines', 'Waterway', 'Weald', 'Wildwood', 'Woodland', 'Woodlot', 'Woods', 'Yonder', 'Zephyr',
];
