// Cairn dungeon pointcrawl policy constants & authored procedural templates (pure data, type-only imports; R6-guarded).
// Kept cleanly separate from packs/cairn/data/dungeon-seeds.ts (pure upstream CC BY-SA 4.0 transcription).
// Strictly zero CJK.
import type { DungeonPassageKind } from '../types';

/** Newly rolled dungeon room count range (WG p.42: 6-20 d6 rooms = 1 entrance + 5-19 unique chambers). */
export const DUNGEON_ROOM_COUNT: [number, number] = [6, 20];
/** Legacy seed normalization minimum (accepts 5-20 rooms for backward compat with legacy 5-6 room test seeds). */
export const DUNGEON_MIN_SEED_ROOMS = 5;
/** Upper bound delta for passage count: passages.length in [rooms-1, rooms+6]. */
export const DUNGEON_MAX_PASSAGES_DELTA = 6;
/** Bounded retry cap when a generated room name (roomTypeIdx) collides. */
export const DUNGEON_NAME_RETRIES = 20;

/** Passage kind die buckets (d6: 1-4 standard / 5 conditional / 6 hidden; pack frequency policy for WG Path Types). */
export const DUNGEON_PASSAGE_KIND_DIE: { roll: [number, number]; kind: DungeonPassageKind }[] = [
  { roll: [1, 4], kind: 'standard' },
  { roll: [5, 5], kind: 'conditional' },
  { roll: [6, 6], kind: 'hidden' },
];

/**
 * Spatial entry trap trigger indices (0-based into DUNGEON_TRAP_TRIGGERS / ZH_DUNGEON_TRAP_TRIGGERS):
 * 2=Crossing, 4=Entering, 15=Stepping, 19=Tripping.
 * Only these 4 spatial triggers roll 2-in-6 on unwitting `travel` arrival; the other 16 triggers
 * use engine-driven router semantic judgment (`armedTrapTrigger` -> `intent.triggersRoomTrap`).
 */
export const DUNGEON_TRAP_ENTRY_TRIGGER_INDICES: readonly number[] = [2, 4, 15, 19];

/**
 * Authored procedural dungeon entry hook templates (d6, 0-based).
 * Placeholders: {use}, {builder}, {condition}, {cause}, {faction}.
 */
export const DUNGEON_HOOK_TEMPLATES: readonly string[] = [
  'A frontier reeve offers gold coins for proof that the {condition} chambers of {use} no longer threaten the road.',
  'Rumors in the nearby hamlet claim {faction} has begun hauling sealed crates out of this old {use}.',
  'A dying traveler pressed a charcoal sketch of the entrance into your hand, swearing relics survived the {cause}.',
  'Local folk whisper that whatever {builder} left behind still stirs beneath the {condition} vaults.',
  'An Order of Nine factor quietly pays for any ledger, key, or carved seal recovered from {use}.',
  'Smoke and strange echoes have risen from the {condition} entrance since {faction} staked a claim below.',
];

/** Authored sensory motifs carried throughout a dungeon (d12 x 3; build derives directly from composition). */
export const DUNGEON_FEATURE_MOTIFS: Readonly<{
  light: readonly string[];
  smell: readonly string[];
  noise: readonly string[];
}> = {
  light: [
    'pitch-dark except where your torchlight catches wet facets',
    'faint pale bioluminescent lichen clinging to high cornices',
    'thin cold shafts of grey daylight leaking through hairline cracks',
    'guttering tallow stubs left in wall sconces by recent intruders',
    'soot-blackened alcoves that swallow lantern glow after a few paces',
    'dull metallic glints reflected from damp recessed reliefs',
    'patchy phosphorescent mold pulsing faintly in low corners',
    'smoke-hazed gloom clinging near the vaulted ceiling',
    'flickering reflections dancing across shallow puddles on the floor',
    'deep shadow pooled beneath low lintels and recessed arches',
    'pale chalk tally-marks catching the edge of your beam',
    'stagnant blackness broken only by sparks of flint or torch embers',
  ],
  smell: [
    'wet limestone, cold rust, and stagnant seepage',
    'sour tallow wax, woodsmoke, and old ash',
    'damp earth, crushed moss, and sweet rotting timber',
    'acrid sulfur and tarnished copper',
    'dry parchment dust, resin, and ancient incense',
    'briny mildew and mineral-heavy standing water',
    'sharp vinegar, spilled oil, and corroded iron',
    'musky animal bedding and wet wool',
    'cold stone-dust and dried herbs stuffed in wall cracks',
    'peat smoke, charred bone, and cold soot',
    'stale wine lees, salt crust, and damp mortar',
    'metallic tang of wet slate and stagnant air',
  ],
  noise: [
    'slow rhythmic water-drips echoing down unseen galleries',
    'faint scraping of grit shifting beneath settling masonry',
    'a low draft whistling through narrow mortar joints',
    'distant muted clinks like metal tools striking stone',
    'soft skittering that halts whenever your footsteps pause',
    'hollow booming resonance whenever a door or stone shifts',
    'thin trickles of seepage running along floor channels',
    'muffled creaks from old timber braces and rusted hinges',
    'uneven drafts sighing out of deeper chambers',
    'hushed murmurs broken off in the far dark',
    'dry rustling of dust and brittle debris sliding down steps',
    'heavy oppressive silence broken only by your own breathing',
  ],
};
