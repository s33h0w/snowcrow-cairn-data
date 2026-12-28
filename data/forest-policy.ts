// Cairn 2e Forestcrawl policy constants & authored procedural templates (pure static data, type-only imports; R6-guarded).
// Cleanly separate from packs/cairn/data/forest-seeds.ts (pure upstream CC BY-SA 4.0 transcription).
// Strictly zero CJK.
import type { CairnAttr } from '../types';
import type { ForestBarrierKind, ForestLandmarkSense, ForestTrailKind } from '../types-forest';

/** Newly rolled forest clearing count range (WG p.60: 8-12 d6 POIs = Entrance + interior clearings incl. Heart Tree + Exit). */
export const FOREST_CLEARING_COUNT: readonly [number, number] = [8, 12];
/** Seed normalization minimum (accepts 6..12 clearings for backward compat with legacy 6-10 clearing saves). */
export const FOREST_MIN_SEED_CLEARINGS = 6;
/** Upper bound delta for trail count: trails.length in [clearings - 1, clearings + 4]. */
export const FOREST_MAX_TRAILS_DELTA = 4;

/** Close-quarters Forestcrawl time cadence: 4 Forest Turns = 1 Watch (3 Watches/day; Watch 3 = night canopy darkness). */
export const FOREST_TURNS_PER_WATCH = 4;
/** Stationary search/short-rest turns between automatic Forest Event d6 checks. */
export const FOREST_EVENT_EVERY = 3;

/** Deterministic d6 Getting Lost thresholds in Forestcrawl. */
export const FOREST_LOST_ON = {
  blazed: 0,
  faint: 1,
  obscure: 2,
  offTrail: 3,
} as const;

/** Trail kind die buckets (d6: 1-3 standard / 4-5 conditional / 6 hidden). */
export const FOREST_TRAIL_KIND_DIE: readonly { roll: [number, number]; kind: ForestTrailKind }[] = [
  { roll: [1, 3], kind: 'standard' },
  { roll: [4, 5], kind: 'conditional' },
  { roll: [6, 6], kind: 'hidden' },
];

/** Authored woodland trail footing & canopy conditions (d12, 0-based). */
export const FOREST_TRAIL_CONDITIONS: readonly string[] = [
  'Packed leaf-mold underfoot, firm and clear beneath high boughs.',
  'Slick wet moss and tangled roots threaten every hasty step.',
  'Low clinging mist dims markers beyond a stone throw.',
  'Fallen branches and bramble runners crowd both edges of the track.',
  'Soft loamy ruts hold fresh mud and crisp animal tracks.',
  'Drifting fungal spores hang motionless in damp pockets of air.',
  'Twisted birch and ash arches lean overhead like woven ribs.',
  'Cold rainwater trickles down the center of the sunken footpath.',
  'Unnatural silence presses in; not a single bird calls above.',
  'Dappled sunbeams cut through tall evergreens onto dry pine needles.',
  'Rotting fallen trunks bridge shallow hollows filled with black water.',
  'Curling pale ferns sway lightly despite dead-calm air.',
];

export interface ForestBarrierSpec {
  kind: ForestBarrierKind;
  label: string;
  attr: CairnAttr;
  failPenalty: 'fatigue' | 'hazard-d4';
  bypassKeywords: readonly string[];
  bypassHint: string;
  /** True for physical barriers permanently cleared/rigged once crossed; false for living/arcane barriers. */
  permanentClear: boolean;
}

/** Deterministic specifications for all 5 conditional trail barrier kinds. */
export const FOREST_BARRIER_SPECS: Readonly<Record<ForestBarrierKind, ForestBarrierSpec>> = {
  cliff: {
    kind: 'cliff',
    label: 'sheer mossy cliff face',
    attr: 'dex',
    failPenalty: 'hazard-d4',
    bypassKeywords: ['rope', 'grappling', 'hook', 'piton', 'spike', 'ladder', 'climbing'],
    bypassHint: 'Rope or Grappling Hook',
    permanentClear: true,
  },
  'briar-choke': {
    kind: 'briar-choke',
    label: 'wall of iron-hard briars',
    attr: 'str',
    failPenalty: 'fatigue',
    bypassKeywords: ['hatchet', 'axe', 'handaxe', 'sword', 'machete', 'billhook', 'sickle', 'cleaver', 'saw'],
    bypassHint: 'Hatchet, Axe, or heavy blade',
    permanentClear: true,
  },
  'mire-ford': {
    kind: 'mire-ford',
    label: 'deep sucking bog ford',
    attr: 'dex',
    failPenalty: 'fatigue',
    bypassKeywords: ['pole', 'staff', 'boots', 'raft', 'canoe', 'boat', 'plank', 'rope'],
    bypassHint: 'Pole, Boots, or Rope',
    permanentClear: false,
  },
  'spore-thicket': {
    kind: 'spore-thicket',
    label: 'choking toxic spore thicket',
    attr: 'str',
    failPenalty: 'hazard-d4',
    bypassKeywords: ['torch', 'lantern', 'herb', 'antitoxin', 'salve', 'incense', 'mask', 'sponge', 'perfume'],
    bypassHint: 'Torch, Herbs, or Antitoxin',
    permanentClear: false,
  },
  'warded-boundary': {
    kind: 'warded-boundary',
    label: 'ancient warded wood-boundary',
    attr: 'wil',
    failPenalty: 'fatigue',
    bypassKeywords: ['compass', 'key', 'ward', 'amulet', 'charm', 'talisman', 'bell', 'salt', 'lantern', 'relic'],
    bypassHint: 'Strange Compass, Ward Charm, or Ancient Key',
    permanentClear: false,
  },
};

export const FOREST_BARRIER_KINDS: readonly ForestBarrierKind[] = [
  'cliff',
  'briar-choke',
  'mire-ford',
  'spore-thicket',
  'warded-boundary',
];

export interface ForestLandmarkTemplate {
  name: string;
  sense: ForestLandmarkSense;
}

/** Authored woodland landmarks (d12, 0-based): towering/acoustic visible at Turn 0; canopy-sight requires climbTree. */
export const FOREST_CANOPY_LANDMARKS: readonly ForestLandmarkTemplate[] = [
  { name: 'Lightning-Split Ironwood Spire', sense: 'towering-sight' },
  { name: 'Moss-Crowned Watchtower Crown', sense: 'towering-sight' },
  { name: 'Bleached Limestone Crag Above the Canopy', sense: 'towering-sight' },
  { name: 'Circling Murder of White Ravens', sense: 'towering-sight' },
  { name: 'Distant Bronze Bell Tolling in the Wind', sense: 'acoustic' },
  { name: 'Hollow Roar of an Unseen Waterfall', sense: 'acoustic' },
  { name: 'Rhythmic Woodpecker Drumming from Deep Timber', sense: 'acoustic' },
  { name: 'Low Creaking of Giant Boughs Against Stone', sense: 'acoustic' },
  { name: 'Sunken Emerald Glade Ringed by Pale Birch', sense: 'canopy-sight' },
  { name: 'Column of Thin Woodsmoke Rising Through Pines', sense: 'canopy-sight' },
  { name: 'Broken Stone Arch Piercing the Green Sea', sense: 'canopy-sight' },
  { name: 'Crown of Crimson Blossoms Around the Heart Tree', sense: 'canopy-sight' },
];

/** Authored procedural Forestcrawl entry hook templates (d6, 0-based).
 * Placeholders: {forestName}, {descA}, {descB}, {spiritVirtue}, {faction}. */
export const FOREST_HOOK_TEMPLATES: readonly string[] = [
  'Woodcutters at the eaves swear {forestName} has turned {descA} and {descB} overnight, swallowing three trappers.',
  'Rumors along the border claim {faction} has been blazing secret trails deep inside {forestName}.',
  'An old herb-gatherer pays gold coins for proof of what troubles the Heart Tree at the core of {forestName}.',
  'Travelers speak of a {spiritVirtue} presence watching from the boughs of {forestName}, turning interlopers in circles.',
  'A surveyor vanished mapping the {descA}, {descB} paths of {forestName}; their brass compass was last seen near the eaves.',
  'Smoke and strange bells have drifted from {forestName} since {faction} broke an old border pact.',
];

/** Trail marker indices (0-based into FOREST_TRAIL_MARKERS) that impose obscure 2-in-6 Getting Lost checks. */
export const FOREST_OBSCURE_MARKER_IDXS: readonly number[] = [5, 6, 10, 12, 16];

/** Neutral woodland topographic surface names (32 entries, 0-based; zero monster/hazard spoilers and zero " Glade" suffixes). */
export const FOREST_SURFACE_NAMES: readonly string[] = [
  'Mossy Hollow',
  'Split-Bark Oak',
  'Fern Sink',
  'Mist-Bound Stones',
  'Fallen Cedar Ford',
  'Bramble Ridge',
  'Sunken Cairn',
  'Hollow Yew',
  'Lichen Crag',
  'Dappled Dell',
  'Root-Woven Arch',
  'Amber Pine Copse',
  'Reed-Choked Run',
  'Pale Birch Stand',
  'Windswept Knoll',
  'Tangled Alder Bend',
  'Cold Spring Gully',
  'Lightning Stump',
  'Whispering Beech',
  'Dry Creek Crossing',
  'Old Kiln Mound',
  'Wild Briar Gate',
  'Grey Boulder Drift',
  'Cattail Fen',
  'Twin Ash Fork',
  'Rotten Log Bridge',
  'Silver Fern Dell',
  'Stony Brook Bend',
  'Low Mist Hollow',
  'Gnarled Root Shelf',
  'Pine-Needle Rise',
  'Sunlit Eaves Gap',
];
