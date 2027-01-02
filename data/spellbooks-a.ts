// Faithful Cairn 2e d100 Spellbooks table, Part A (rolls 1-50; pure static data, R6-guarded).
// Source: wardens-guide/spellbooks.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Strictly zero CJK across every byte. Combined with spellbooks-b.ts in spellbooks-full.ts.

export type SpellTarget = 'self' | 'creature' | 'object' | 'area' | 'environment' | 'pair';
export type SpellDuration = 'instant' | 'brief' | 'scene' | 'hours' | 'day' | 'sustained' | 'permanent';
export type SpellTag =
  | 'control'
  | 'divination'
  | 'environment'
  | 'hazard'
  | 'healing'
  | 'illusion'
  | 'movement'
  | 'social'
  | 'summon'
  | 'transformation'
  | 'utility'
  | 'ward';

export interface SpellbookEntry {
  readonly roll: number;
  readonly id: string;
  readonly name: string;
  readonly effect: string;
  readonly quirk: string;
  readonly target: SpellTarget;
  readonly duration: SpellDuration;
  readonly tags: readonly SpellTag[];
}

/** Cairn 2e Spellbooks d100, rolls 1-50. */
export const SPELLBOOKS_A: readonly SpellbookEntry[] = [
  {
    roll: 1, id: 'spellbook-adhere', name: 'Adhere',
    effect: 'An object is covered in extremely sticky slime.',
    quirk: 'Adjacent objects stick to the book with great force.',
    target: 'object', duration: 'scene', tags: ['utility', 'control'],
  },
  {
    roll: 2, id: 'spellbook-anchor', name: 'Anchor',
    effect: 'A strong wire sprouts from your arms, affixing itself to two points within 50ft on each side.',
    quirk: 'If a rope is pulled through the iron loop on its spine, it becomes as heavy as an elephant.',
    target: 'self', duration: 'scene', tags: ['movement', 'utility'],
  },
  {
    roll: 3, id: 'spellbook-animate-object', name: 'Animate Object',
    effect: 'An object obeys your commands as best it can.',
    quirk: 'Moldable like clay. Childish laughter sprouts from its pages.',
    target: 'object', duration: 'scene', tags: ['control', 'utility'],
  },
  {
    roll: 4, id: 'spellbook-anthropomorphize', name: 'Anthropomorphize',
    effect: 'An animal either gains human intelligence or human appearance for one day.',
    quirk: 'Whimpers, purrs and growls depending on its treatment.',
    target: 'creature', duration: 'day', tags: ['transformation', 'social'],
  },
  {
    roll: 5, id: 'spellbook-arcane-eye', name: 'Arcane Eye',
    effect: 'You can see through a magical floating eyeball that flies around at your command.',
    quirk: 'Needs a spritz of water to open.',
    target: 'self', duration: 'sustained', tags: ['divination'],
  },
  {
    roll: 6, id: 'spellbook-astral-prison', name: 'Astral Prison',
    effect: 'An object is frozen in time and space within an invulnerable crystal shell.',
    quirk: 'Silent, abstract, faces scream in anguish within.',
    target: 'object', duration: 'scene', tags: ['ward', 'control'],
  },
  {
    roll: 7, id: 'spellbook-attract', name: 'Attract',
    effect: 'Two objects are strongly magnetically attracted to each other if they come within 10 feet.',
    quirk: 'Nearby compasses spin uselessly.',
    target: 'pair', duration: 'scene', tags: ['control', 'utility'],
  },
  {
    roll: 8, id: 'spellbook-auditory-illusion', name: 'Auditory Illusion',
    effect: 'You create illusory sounds that seem to come from a direction of your choice.',
    quirk: 'Produces random and occasionally inopportune sounds throughout the day.',
    target: 'area', duration: 'scene', tags: ['illusion'],
  },
  {
    roll: 9, id: 'spellbook-babble', name: 'Babble',
    effect: 'A creature must loudly and clearly repeat everything you think. It is otherwise mute.',
    quirk: 'When the text is read aloud, the words of others become unintelligible.',
    target: 'creature', duration: 'scene', tags: ['control', 'social'],
  },
  {
    roll: 10, id: 'spellbook-bait-flower', name: 'Bait Flower',
    effect: 'A plant sprouts from the ground that emanates the smell of decaying flesh.',
    quirk: 'Attracts flies.',
    target: 'area', duration: 'scene', tags: ['environment', 'utility'],
  },
  {
    roll: 11, id: 'spellbook-beast-form', name: 'Beast Form',
    effect: 'You and your possessions transform into a mundane animal.',
    quirk: 'Covered in thick fur, its edges lined with small teeth.',
    target: 'self', duration: 'scene', tags: ['transformation'],
  },
  {
    roll: 12, id: 'spellbook-befuddle', name: 'Befuddle',
    effect: 'A creature of your choice is unable to form new short-term memories for the duration of the spell.',
    quirk: 'Its contents shift and change each time it is opened.',
    target: 'creature', duration: 'scene', tags: ['control', 'social'],
  },
  {
    roll: 13, id: 'spellbook-body-swap', name: 'Body Swap',
    effect: 'You switch bodies with a creature you touch. If one body dies, the other dies as well.',
    quirk: 'The front cover shows an image of the last creature to read it.',
    target: 'creature', duration: 'scene', tags: ['transformation', 'control'],
  },
  {
    roll: 14, id: 'spellbook-charm', name: 'Charm',
    effect: 'A creature you can see treats you as a friend.',
    quirk: 'Warm to the touch, and smells of roses.',
    target: 'creature', duration: 'scene', tags: ['social', 'control'],
  },
  {
    roll: 15, id: 'spellbook-command', name: 'Command',
    effect: 'A target obeys a single three-word command that does not cause it harm.',
    quirk: 'Grows thinner over time, until finally disappearing forever.',
    target: 'creature', duration: 'brief', tags: ['control', 'social'],
  },
  {
    roll: 16, id: 'spellbook-comprehend', name: 'Comprehend',
    effect: 'You become fluent in all languages for a short while.',
    quirk: 'Drips letters, staining whatever it touches.',
    target: 'self', duration: 'brief', tags: ['divination', 'social'],
  },
  {
    roll: 17, id: 'spellbook-cone-of-foam', name: 'Cone of Foam',
    effect: 'Dense foam sprays from your hand, coating the target.',
    quirk: 'Spongy and moist with a soapy residue.',
    target: 'area', duration: 'instant', tags: ['control', 'hazard'],
  },
  {
    roll: 18, id: 'spellbook-control-plants', name: 'Control Plants',
    effect: 'Nearby plants and trees obey you and gain the ability to move at a slow pace.',
    quirk: 'Leaves grow along the spine, and it smells faintly of decay.',
    target: 'area', duration: 'scene', tags: ['environment', 'control'],
  },
  {
    roll: 19, id: 'spellbook-control-weather', name: 'Control Weather',
    effect: 'You may alter the type of weather at will, but you do not otherwise control it.',
    quirk: 'Highly resistant to fire and water damage.',
    target: 'environment', duration: 'hours', tags: ['environment'],
  },
  {
    roll: 20, id: 'spellbook-cure-wounds', name: 'Cure Wounds',
    effect: 'Restore 1d4 STR per day to a creature you can touch.',
    quirk: 'Smells of vinegar and thyme. Turns red after use.',
    target: 'creature', duration: 'instant', tags: ['healing'],
  },
  {
    roll: 21, id: 'spellbook-deafen', name: 'Deafen',
    effect: 'All nearby creatures are deafened.',
    quirk: 'Nearby instruments occasionally sound off, as if in protest.',
    target: 'area', duration: 'scene', tags: ['control', 'hazard'],
  },
  {
    roll: 22, id: 'spellbook-detect-magic', name: 'Detect Magic',
    effect: 'You can see or hear nearby magical auras.',
    quirk: 'Becomes warm to the touch if magic is used nearby.',
    target: 'self', duration: 'scene', tags: ['divination'],
  },
  {
    roll: 23, id: 'spellbook-disassemble', name: 'Disassemble',
    effect: 'Any of your body parts may be detached and reattached at will, without causing pain or damage. You can still control them.',
    quirk: 'Regenerates any torn or defaced pages.',
    target: 'self', duration: 'scene', tags: ['transformation', 'utility'],
  },
  {
    roll: 24, id: 'spellbook-disguise', name: 'Disguise',
    effect: 'You may alter the appearance of one character at will as long as they remain humanoid. Attempts to duplicate other characters will seem uncanny.',
    quirk: 'The surface makes a perfect mirror.',
    target: 'creature', duration: 'scene', tags: ['illusion', 'social'],
  },
  {
    roll: 25, id: 'spellbook-displace', name: 'Displace',
    effect: 'An object appears to be up to 15ft from its actual position.',
    quirk: 'Bits of string, clothing, and leaves are sometimes stuffed inside.',
    target: 'object', duration: 'scene', tags: ['illusion'],
  },
  {
    roll: 26, id: 'spellbook-earthquake', name: 'Earthquake',
    effect: 'The ground begins shaking violently. Structures may be damaged or collapse.',
    quirk: 'Sand dribbles from the corners, seemingly without stop.',
    target: 'area', duration: 'brief', tags: ['environment', 'hazard'],
  },
  {
    roll: 27, id: 'spellbook-elasticity', name: 'Elasticity',
    effect: 'Your body can stretch up to 10ft.',
    quirk: 'Smells of taffy, and is very flexible.',
    target: 'self', duration: 'scene', tags: ['transformation', 'utility'],
  },
  {
    roll: 28, id: 'spellbook-elemental-wall', name: 'Elemental Wall',
    effect: 'A straight wall of ice or fire 50ft long and 10ft high rises from the ground.',
    quirk: 'Skin and warmer substances stick to it after use.',
    target: 'area', duration: 'scene', tags: ['environment', 'ward', 'hazard'],
  },
  {
    roll: 29, id: 'spellbook-filch', name: 'Filch',
    effect: 'A visible item teleports to your hands.',
    quirk: "An ally's prized possession may occasionally be found tucked between its covers.",
    target: 'object', duration: 'instant', tags: ['movement', 'utility'],
  },
  {
    roll: 30, id: 'spellbook-fish-lung', name: 'Fish Lung',
    effect: 'A target can breathe underwater until they surface again.',
    quirk: 'Smells strongly of the sea. Attracts wild animals.',
    target: 'creature', duration: 'sustained', tags: ['transformation', 'utility'],
  },
  {
    roll: 31, id: 'spellbook-flare', name: 'Flare',
    effect: 'A bright ball of energy fires a trail of light into the sky, revealing your location to friend or foe.',
    quirk: 'Faintly glows in complete darkness.',
    target: 'area', duration: 'instant', tags: ['utility', 'environment'],
  },
  {
    roll: 32, id: 'spellbook-fog-cloud', name: 'Fog Cloud',
    effect: 'A dense fog spreads out from you.',
    quirk: 'When submersed in water, the book eventually turns all the liquid to vapor.',
    target: 'area', duration: 'scene', tags: ['environment', 'control'],
  },
  {
    roll: 33, id: 'spellbook-frenzy', name: 'Frenzy',
    effect: 'A nearby creature erupts in a frenzy of violence.',
    quirk: 'Rough, sandpaper cover that destroys any book it touches.',
    target: 'creature', duration: 'scene', tags: ['control', 'hazard'],
  },
  {
    roll: 34, id: 'spellbook-gate', name: 'Gate',
    effect: 'A portal to a random plane opens.',
    quirk: 'A large hole is carved into the center, ending in a void. Items dropped within are never seen again.',
    target: 'area', duration: 'scene', tags: ['movement', 'hazard'],
  },
  {
    roll: 35, id: 'spellbook-gravity-shift', name: 'Gravity Shift',
    effect: 'You can change the direction of gravity, but only for yourself.',
    quirk: 'Attaches itself to the largest object nearby.',
    target: 'self', duration: 'scene', tags: ['movement'],
  },
  {
    roll: 36, id: 'spellbook-greed', name: 'Greed',
    effect: 'A creature develops the overwhelming urge to possess a visible item of your choice.',
    quirk: 'The cover changes depending on the owner, subtly hinting at their deepest desires.',
    target: 'creature', duration: 'scene', tags: ['control', 'social'],
  },
  {
    roll: 37, id: 'spellbook-haste', name: 'Haste',
    effect: 'Your movement speed is tripled.',
    quirk: 'Pages flip wildly while open. Can cause paper cuts.',
    target: 'self', duration: 'scene', tags: ['movement'],
  },
  {
    roll: 38, id: 'spellbook-hatred', name: 'Hatred',
    effect: 'A creature develops a deep hatred of another creature or group and wishes to destroy them.',
    quirk: 'Long term exposure to the book can cause suspicion, paranoia and distrust of others.',
    target: 'creature', duration: 'scene', tags: ['control', 'social'],
  },
  {
    roll: 39, id: 'spellbook-hear-whispers', name: 'Hear Whispers',
    effect: 'You can hear faint sounds clearly.',
    quirk: "The reader's voice is amplified for a short period of time afterwards.",
    target: 'self', duration: 'scene', tags: ['divination'],
  },
  {
    roll: 40, id: 'spellbook-hover', name: 'Hover',
    effect: 'An object hovers, frictionless, 2ft above the ground. It can hold up to one humanoid.',
    quirk: 'Floats if dropped.',
    target: 'object', duration: 'scene', tags: ['movement', 'utility'],
  },
  {
    roll: 41, id: 'spellbook-hypnotize', name: 'Hypnotize',
    effect: 'A creature enters a trance and will truthfully answer one yes or no question you ask it.',
    quirk: 'Eye-catching, swirling spirals don its covers.',
    target: 'creature', duration: 'brief', tags: ['control', 'social', 'divination'],
  },
  {
    roll: 42, id: 'spellbook-icy-touch', name: 'Icy Touch',
    effect: 'A thick ice layer spreads across a touched surface, up to 10ft in radius.',
    quirk: 'Gloves required. Nonflammable.',
    target: 'area', duration: 'scene', tags: ['environment', 'hazard'],
  },
  {
    roll: 43, id: 'spellbook-identify-owner', name: 'Identify Owner',
    effect: "Letters appear over the object you touch, spelling out the name of the object's owners, if there are any.",
    quirk: "The book's interior lists the name of its previous owner.",
    target: 'object', duration: 'instant', tags: ['divination'],
  },
  {
    roll: 44, id: 'spellbook-illuminate', name: 'Illuminate',
    effect: 'A floating light moves as you command.',
    quirk: 'When held in light, the pages become a prism of vibrant rainbows.',
    target: 'area', duration: 'scene', tags: ['utility'],
  },
  {
    roll: 45, id: 'spellbook-invisible-tether', name: 'Invisible Tether',
    effect: 'Two objects within 10ft of each other cannot be moved more than 10ft apart.',
    quirk: 'Its pages are not attached by glue or thread, yet stay together nonetheless.',
    target: 'pair', duration: 'scene', tags: ['control', 'utility'],
  },
  {
    roll: 46, id: 'spellbook-knock', name: 'Knock',
    effect: 'A nearby mundane or magical lock unlocks loudly.',
    quirk: 'Locked. A new owner "produces" the key after their next meal.',
    target: 'object', duration: 'instant', tags: ['utility'],
  },
  {
    roll: 47, id: 'spellbook-leap', name: 'Leap',
    effect: 'You jump up to 10ft high, once.',
    quirk: 'When thrown, it just keeps going.',
    target: 'self', duration: 'instant', tags: ['movement'],
  },
  {
    roll: 48, id: 'spellbook-liquid-air', name: 'Liquid Air',
    effect: 'The air around you becomes swimmable.',
    quirk: 'Floats of its own volition, bouncing off of whatever it touches.',
    target: 'area', duration: 'scene', tags: ['movement', 'environment'],
  },
  {
    roll: 49, id: 'spellbook-magic-dampener', name: 'Magic Dampener',
    effect: 'All nearby magical effects have their effectiveness halved.',
    quirk: 'Relics within 100ft of the spellbook cannot be recharged.',
    target: 'area', duration: 'scene', tags: ['ward'],
  },
  {
    roll: 50, id: 'spellbook-manse', name: 'Manse',
    effect: 'A sturdy, furnished cottage appears for hours. You can permit and forbid entry to it at will.',
    quirk: 'If left inside, both the book and the cottage vanish forever.',
    target: 'area', duration: 'hours', tags: ['summon', 'ward'],
  },
];
