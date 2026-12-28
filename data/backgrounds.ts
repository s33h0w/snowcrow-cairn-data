// Cairn 2e starting Background data (20 backgrounds).
// Source: wardens/players backgrounds/*.md @ 6cec052c (CC BY-SA 4.0).
// Mechanical facts (names, dice, uses, bulk) are transcribed faithfully; prose is re-expressed.
// Shape: id (kebab) / name (display) / names[10] (d10) / goldDice (3d6) / startingGear / tableA + tableB (d6 each).
// Consistency: verified against [BG] entries in data/rulebook.ts (names and dice tokens) in tests/engine/l2-rulebook/rulebook.ts.
import type { Die } from '../../../server/engine/types';
import type { CairnItem } from '../types';

/** One row of a background d6 table (value 1-6; re-expressed text, granted items, and optional in-place itemPatches). */
export interface BackgroundTableRow {
  value: number;
  text: string;
  items?: CairnItem[];
  /** In-place overrides on existing startingGear entries by id (e.g. Fletchwind Bow wood damage/bulk/armor/equipped state). */
  itemPatches?: Record<string, Partial<Omit<CairnItem, 'id'>>>;
  /** Extra starting gold pieces granted by this table result (6 rows across 20 backgrounds). */
  goldBonus?: number;
  /** Extra starting HP die rolled and added to base 1d6 HP (Fieldwarden TA#6, Kettlewright TA#5). */
  hpBonusDie?: Die;
}

export interface BackgroundTable {
  title: string;
  rows: BackgroundTableRow[];
}

export interface Background {
  id: string;
  name: string;
  /** d10 names (10 names in upstream order). */
  names: string[];
  /** Starting gold formula (3d6 for all 20 backgrounds). */
  goldDice: Die[];
  startingGear: CairnItem[];
  tableA: BackgroundTable;
  tableB: BackgroundTable;
}

const slug = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Starting gear item (id derived from name slug; stable and unique). */
function item(name: string, extra: Partial<CairnItem> = {}): CairnItem {
  return { id: `gear-${slug(name)}`, name, size: 'normal', ...extra };
}

const GOLD_3D6: Die[] = ['d6', 'd6', 'd6'];

export const BACKGROUNDS: Background[] = [
  {
    id: 'aurifex',
    name: 'Aurifex',
    names: ['Hestia', 'Basil', 'Rune', 'Prism', 'Ember', 'Quintess', 'Aludel', 'Mordant', 'Salaman', 'Jazia'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Lantern'),
      item('Oil Can', { count: 6 }),
      item('Needle-knife', { weaponDie: 'd6', equipped: true }),
      item('Protective Gloves', { size: 'petty' }),
    ],
    tableA: {
      title: 'What went horribly wrong?',
      rows: [
        { value: 1, text: 'An explosion took your sense of smell — almost: you can sniff out gold like a pig finds truffles. Take a Tin of Snuff (6 uses); use it daily or become deprived.', items: [item('Tin of Snuff', { count: 6 })] },
        { value: 2, text: 'You dematerialized a beloved pet, which now follows you invisible. Share its senses (add a Fatigue each time); it follows basic commands.' },
        { value: 3, text: 'A long-acting truth serum has yet to wear off; you cannot repeat lies you have heard.' },
        { value: 4, text: 'Your fake gold was uncovered and you fled. Take a heavy Metal Ingot and Gold Powder (3 uses).', items: [item('Metal Ingot', { size: 'bulky' }), item('Gold Powder', { count: 3 })] },
        { value: 5, text: 'A rival stole your blueprint before it was proven. Take a prototype Blunderbuss (d12, blast, bulky, one round to reload) and a taste for revenge.', items: [item('Blunderbuss', { size: 'bulky', weaponDie: 'd12', tags: ['blast', 'reload'] })] },
        { value: 6, text: 'Ridiculed for turning gold into lead. Take a bottle of Universal Solvent (2 uses) that dissolves anything it touches.', items: [item('Universal Solvent', { count: 2 })] },
      ],
    },
    tableB: {
      title: 'What alchemical marvel is the product of your latest ingenuity?',
      rows: [
        { value: 1, text: 'Pyrophoric Gel — a sticky green fluid that ignites on contact with air and burns for 8 hours; cannot be extinguished (1 use).', items: [item('Pyrophoric Gel', { count: 1 })] },
        { value: 2, text: 'Blast Sphere — a head-sized iron ball that detonates on impact (d12, blast, bulky, 1 use).', items: [item('Blast Sphere', { size: 'bulky', weaponDie: 'd12', count: 1, tags: ['blast'] })] },
        { value: 3, text: 'Aqua Vita — purifies any liquid into water; drinking it cures 1d6 STR (1 use).', items: [item('Aqua Vita', { count: 1 })] },
        { value: 4, text: 'Mimic Stone — records a short phrase to be played back later.', items: [item('Mimic Stone')] },
        { value: 5, text: 'Spark Dust — ignites easily and quickly, for fires or incendiaries (3 uses).', items: [item('Spark Dust', { count: 3 })] },
        { value: 6, text: 'Homunculus — a miniature clay replica that obeys you and complains. Damage to it is also done to you. 3 HP, 4 STR, 13 DEX, 5 WIL.' },
      ],
    },
  },
  {
    id: 'barber-surgeon',
    name: 'Barber-Surgeon',
    names: ['Wilmot', 'Patch', 'Lancet', 'Sawbones', 'Theo', 'Cutwell', 'Humor', 'Landsford', 'Goodeye', 'Johanna'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Bonesaw', { weaponDie: 'd6', equipped: true }),
      item('Bandages', { count: 3 }),
      item('Leech', { count: 3 }),
      item('Stained Medical Finery', { size: 'petty' }),
    ],
    tableA: {
      title: 'How have you “improved” yourself?',
      rows: [
        { value: 1, text: 'A replacement eye magnifies, acts as a telescope, and gives minimal night vision. You cannot wear metal on your head; strong magnets make you deprived.' },
        { value: 2, text: 'One metal foot (kick, d6) treats some Tough terrain as Easy. Carry an Oil Can (6 uses); without daily oiling you are deprived and noisy.', items: [item('Oil Can', { count: 6 })] },
        { value: 3, text: 'A finger swapped for gold and iron. Take a Hook and a Screwdriver that attach to the fingertip.', items: [item('Fingertip Hook & Screwdriver', { size: 'petty' })] },
        { value: 4, text: 'Surgically enhanced ears triple your hearing, focusing on distant sounds. An ear flap guards against loud noises (WIL save or paralysis).' },
        { value: 5, text: 'Your chest is lined with alchemical sigils, toughening the skin (1 Armor); other metal armor nullifies it.' },
        { value: 6, text: 'One fully metal arm comes off at the shoulder: a weapon (d8, bulky when detached) that can move within sight.' },
      ],
    },
    tableB: {
      title: 'What rare tool is essential to your work?',
      rows: [
        { value: 1, text: 'Regrowth Salve — regrows a body part over a day (1 use).', items: [item('Regrowth Salve', { count: 1 })] },
        { value: 2, text: 'Graftgrub — a worm that fuses inanimate objects with body parts (1 use).', items: [item('Graftgrub', { count: 1 })] },
        { value: 3, text: 'Woundwax — heals fire or chemical wounds (full STR) but nothing else (2 uses).', items: [item('Woundwax', { count: 2 })] },
        { value: 4, text: 'Quicksilver — go first in combat and auto-pass WIL saves for an hour. Addictive: STR save or deprived after 24 hours without it (4 uses).', items: [item('Quicksilver', { count: 4 })] },
        { value: 5, text: 'Pneuma Pump — portable iron lungs (bulky) for life-saving surgery or underwater breathing.', items: [item('Pneuma Pump', { size: 'bulky' })] },
        { value: 6, text: 'Lodestone — draws dangerous elements from the body; a powerful magnetic force.', items: [item('Lodestone')] },
      ],
    },
  },
  {
    id: 'beast-handler',
    name: 'Beast Handler',
    names: ['Amara', 'Wulf', 'Mireille', 'Soren', 'Freki', 'Aster', 'Gerrik', 'Boreas', 'Veda', 'Matheus'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Leather Whip', { weaponDie: 'd6', equipped: true }),
      item('Soporific Darts', { count: 6 }),
      item('Lure'),
      item('Rope (25ft)'),
    ],
    tableA: {
      title: 'What creature is your specialty?',
      rows: [
        { value: 1, text: 'Arachnids — take a Quick-Flame Rod and an Oil Can (6 uses) to destroy large spider nests.', items: [item('Quick-Flame Rod'), item('Oil Can', { count: 6 })] },
        { value: 2, text: 'Felines — a sack of Whiskerwort whose odor calms and controls even the largest cats.', items: [item('Whiskerwort')] },
        { value: 3, text: 'Canines — a wreath of Wolfsbane and a Large Net, effective against werewolves too.', items: [item('Wolfsbane Wreath'), item('Large Net')] },
        { value: 4, text: 'Birds — a Warble-Whistle (3 charges) that imitates any bird call. Recharge: feed a baby bird as its mother would, then blow.', items: [item('Warble-Whistle', { count: 3 })] },
        { value: 5, text: 'Rodents — a Pan Flute that only rodents hear; they follow while you play, even to their deaths.', items: [item('Pan Flute')] },
        { value: 6, text: 'Serpents — a Warming Stone of irresistible heat and a vial of Antitoxin (2 uses).', items: [item('Warming Stone'), item('Antitoxin', { count: 2 })] },
      ],
    },
    tableB: {
      title: 'What have you learned from the creatures of the wild?',
      rows: [
        { value: 1, text: 'There is far more to the world than meets the eye. With quiet concentration, borrow the senses of a nearby creature of your specialty.' },
        { value: 2, text: 'Beast behavior is a language: observing your specialty grants insight into weather and impending disaster.' },
        { value: 3, text: 'The pulse of the hunt is a powerful impulse — you sense nearby predators, even those outside your specialty.' },
        { value: 4, text: 'The land is a language: your chance of getting lost in terrain of your specialty is reduced by one step.' },
        { value: 5, text: 'Nature’s symphony alerts you — creatures of your specialty warn of approaching danger.' },
        { value: 6, text: 'Survival is adaptability: once per day, take on a simple feature of a specialty creature (webbed fingers, night vision); add a Fatigue each time.' },
      ],
    },
  },
  {
    id: 'bonekeeper',
    name: 'Bonekeeper',
    names: ['Rook', 'Ebon', 'Moro', 'Yew', 'Pall', 'Leth', 'Bea', 'Barnaby', 'Vesper', 'Leder'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Lantern'),
      item('Oil Can', { count: 6 }),
      item('Stake', { weaponDie: 'd6', equipped: true }),
      item('Chains (10ft)'),
    ],
    tableA: {
      title: 'What did you take from the dead?',
      rows: [
        { value: 1, text: 'A crow-shaped amulet: ask the dead a question (add a Fatigue each time); they do not always speak truthfully.', items: [item('Crow Amulet')] },
        { value: 2, text: 'A mortal wound from a freed revenant, healed into disfigurement. You need neither air nor sustenance, but still feel pain and death; the dead see you as one of their own.' },
        { value: 3, text: 'A Blood Pail (bulky): empty it to raise a servant of 6 HP, 1 Armor, 13 STR, 11 DEX, 4 WIL, shard fists (d8+d8). One at a time; if destroyed, lose 1d4 STR permanently.', items: [item('Blood Pail', { size: 'bulky' })] },
        { value: 4, text: 'A burial wagon (+6 slots, slow) and a stubborn old donkey (+4 slots, only +2 if pulling the wagon).', items: [item('Burial Wagon & Donkey', { size: 'petty', slotBonus: 8, tags: ['+8 slots', 'slow', 'mount'] })] },
        { value: 5, text: 'The Detect Magic Spellbook, stolen from an ancient library. Detect Magic: see or hear nearby magical auras; it warms when magic is used nearby.', items: [item('Spellbook (Detect Magic)')] },
        { value: 6, text: 'A plague doctor’s mask, taken after its owner died of the disease that wiped out everyone you knew.', items: [item("Plague Doctor's Mask")] },
      ],
    },
    tableB: {
      title: 'What tool was invaluable in your work?',
      rows: [
        { value: 1, text: 'Manacles — old but effective even against the very strong; you don’t have the key.', items: [item('Manacles')] },
        { value: 2, text: 'Sponge — supposedly from a rare sea creature; it never seems to dry out.', items: [item('Sponge')] },
        { value: 3, text: 'Pulley — great for moving gravestones, rocks, or bodies.', items: [item('Pulley')] },
        { value: 4, text: 'Incense — for rituals or keeping flies at bay; cools the blood.', items: [item('Incense')] },
        { value: 5, text: 'Crowbar — d6 damage; sometimes you just need to get the thing open.', items: [item('Crowbar', { weaponDie: 'd6' })] },
        { value: 6, text: 'Repellent — a faded label leaves unclear what it repels; perhaps everything (3 uses).', items: [item('Repellent', { count: 3 })] },
      ],
    },
  },
  {
    id: 'cutpurse',
    name: 'Cutpurse',
    names: ['Arlo', 'Lyra', 'Eamon', 'Salina', 'Elara', 'Freya', 'Bull', 'Sparrow', 'Ivy', 'Silas'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Twin Daggers', { size: 'bulky', weaponDie: 'd6', tags: ['paired'], equipped: true }),
      item('Padded Leather', { armor: 1, equipped: true }),
      item('Lockpicks'),
      item('Black Outfit', { size: 'petty' }),
    ],
    tableA: {
      title: 'What was your last big job?',
      rows: [
        { value: 1, text: 'A noble’s summer home, full of fine wine (+20gp). Take Fence Cutters.', items: [item('Fence Cutters')], goldBonus: 20 },
        { value: 2, text: 'A bank — you were caught. You bear a brand visible only by firelight; anyone who sees it can ask you for a beer. Take Retractable Wires.', items: [item('Retractable Wires')] },
        { value: 3, text: 'A guild warehouse. Take a Ladder (bulky, 10ft) and Blinding Powder (1 use).', items: [item('Ladder (10ft)', { size: 'bulky' }), item('Blinding Powder', { count: 1 })] },
        { value: 4, text: 'A moneylender — someone beat you to it but left a Scroll of Arcane Eye (petty). Arcane Eye: see through a floating magical eyeball at your command.', items: [item('Scroll of Arcane Eye', { size: 'petty' })] },
        { value: 5, text: 'Constable’s quarters — you escaped but left friends behind. Take Strong Silk Rope (30ft) and a queasy feeling.', items: [item('Strong Silk Rope (30ft)')] },
        { value: 6, text: 'A university — seen but not pursued. Take Smoke Pellets (3 uses).', items: [item('Smoke Pellets', { count: 3 })] },
      ],
    },
    tableB: {
      title: 'What helps you steal?',
      rows: [
        { value: 1, text: 'Catring — 2 charges: climb walls and fall safely. Recharge: place it on a stray cat’s tail.', items: [item('Catring', { count: 2 })] },
        { value: 2, text: 'Gildfinger — 1 charge: mimics any mundane key. Recharge: bundle it with 100gp overnight.', items: [item('Gildfinger', { count: 1 })] },
        { value: 3, text: 'Glimpse Glass — 3 uses: a monocle that sees through walls; it shatters after the last use.', items: [item('Glimpse Glass', { count: 3 })] },
        { value: 4, text: 'Sweetwhistle — 1 charge: listeners follow a distant familiar voice. Recharge: lose a dear memory.', items: [item('Sweetwhistle', { count: 1 })] },
        { value: 5, text: 'Vagrant’s Veil — 1 charge: blend into crowds as a pauper (petty). Recharge: donate the day’s winnings to the poor.', items: [item("Vagrant's Veil", { size: 'petty', count: 1 })] },
        { value: 6, text: 'Reverse Teetotum — 1 use: when spun, time skips back 30 seconds; everyone remembers.', items: [item('Reverse Teetotum', { count: 1 })] },
      ],
    },
  },
  {
    id: 'fieldwarden',
    name: 'Fieldwarden',
    names: ['Seed', 'Thresh', 'Dibber', 'Sow', 'Stalk', 'Harrow', 'Cobb', 'Flax', 'Briar', 'Rye'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Brigandine', { size: 'bulky', armor: 1, equipped: true }),
      item('Sling', { weaponDie: 'd6', equipped: true }),
      item('Hand Axe', { weaponDie: 'd6', equipped: true }),
      item('Repellent', { count: 3 }),
    ],
    tableA: {
      title: 'What got the better of you?',
      rows: [
        { value: 1, text: 'A voracious swarm of pests swallowed crops and animals. Take Gale Seed Extract (3 uses): sprint at four times your speed, then add two Fatigue.', items: [item('Gale Seed Extract', { count: 3 })] },
        { value: 2, text: 'A crop spirit angered by poor tithing. Take a pouch of Fireseeds (d8, blast, 4 uses).', items: [item('Fireseeds', { weaponDie: 'd8', count: 4, tags: ['blast'] })] },
        { value: 3, text: 'An antlered, toothy demon nearly ended you. Take a blood-stained Bone Knife (d6); on Critical Damage its next attack becomes enhanced.', items: [item('Bone Knife', { weaponDie: 'd6' })] },
        { value: 4, text: 'The Withering, a stem rot from the Roots. Take a Diseased Crop (6 uses) that quickly decays any plant it touches.', items: [item('Diseased Crop', { count: 6 })] },
        { value: 5, text: 'Wolves — or so you thought. You are a Werewolf (8 HP, 15 STR, 14 DEX, claws d6+d6, bite d8). You may turn once per day (WIL save to revert); survivors of your attacks risk infection.' },
        { value: 6, text: 'Crop thieves, and you were outnumbered. Start with +d4 HP and a Cusped Falchion (d8).', items: [item('Cusped Falchion', { weaponDie: 'd8' })], hpBonusDie: 'd4' },
      ],
    },
    tableB: {
      title: 'What tool saved your life?',
      rows: [
        { value: 1, text: 'Bloodvine Whip — d8 damage; on Critical Damage it drains blood, granting the next attack blast.', items: [item('Bloodvine Whip', { weaponDie: 'd8' })] },
        { value: 2, text: 'Clatter Keeper — a hand-cranked noisemaker that frightens away most creatures.', items: [item('Clatter Keeper')] },
        { value: 3, text: 'Sun Stick — warmth and light for an hour (1 use). Recharge: leave in heavy sunlight a full day.', items: [item('Sun Stick', { count: 1 })] },
        { value: 4, text: 'Root Tether — thrown, it binds a wolf-sized creature to the soil for a short time.', items: [item('Root Tether')] },
        { value: 5, text: 'Greenwhistle — a small flute that calms plants, easing passage through heavy vegetation.', items: [item('Greenwhistle')] },
        { value: 6, text: 'Everbloom Band — a circlet of never-wilting flowers; on Critical Damage it dissolves but you act as if your save succeeded (STR loss still occurs).', items: [item('Everbloom Band')] },
      ],
    },
  },
  {
    id: 'fletchwind',
    name: 'Fletchwind',
    names: ['Flint', 'Feather', 'Crier', 'Thunder', 'Falcon', 'Pluck', 'Needle', 'Warsong', 'Hawk', 'Cai'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      // "Bow (see table)": wood damage/bulky/armor/equipped overridden by tableB (Bow Wood) via itemPatches.
      item('Bow'),
      item('Serrated Knife', { weaponDie: 'd6', equipped: true }),
      item('Boiled Leather', { armor: 1, equipped: true }),
      item('Heartroot Salve', { count: 1 }),
    ],
    tableA: {
      title: 'How did you earn your bow?',
      rows: [
        { value: 1, text: 'War — if you are first to attack, your bow gains blast for the first round.' },
        { value: 2, text: 'Falconry — you keep a falcon (3 HP, 5 STR, 16 DEX, 4 WIL, claws d6+d6, bite d8); it only eats live game.' },
        { value: 3, text: 'Hunting — when taking the Supply action, your Rations yield increases by one step.' },
        { value: 4, text: 'Tournaments — your bow attacks are enhanced against immobile targets.' },
        { value: 5, text: 'Training — if first to attack, melee attacks against you are impaired until you take STR damage.' },
        { value: 6, text: 'Scouting — when taking the Travel action, your chance of getting lost decreases by one step.' },
      ],
    },
    tableB: {
      title: 'What kind of wood is your bow made from?',
      rows: [
        { value: 1, text: 'Western Yew (d6, bulky) — usable as a blunt weapon (d6); noisy.', itemPatches: { 'gear-bow': { size: 'bulky', weaponDie: 'd6', equipped: true } } },
        { value: 2, text: 'Sessile Oak (d8, bulky) — slams into targets; on Critical Damage something is torn off.', itemPatches: { 'gear-bow': { size: 'bulky', weaponDie: 'd8', equipped: true } } },
        { value: 3, text: 'Stone Pine (d6, bulky) — produces one use of Sticky Sap per day; highly explosive.', itemPatches: { 'gear-bow': { size: 'bulky', weaponDie: 'd6', equipped: true } } },
        { value: 4, text: 'White Ash (d6, bulky) — can replace a shield in melee (+1 Armor).', itemPatches: { 'gear-bow': { size: 'bulky', weaponDie: 'd6', armor: 1, equipped: true } } },
        { value: 5, text: 'Striped Bamboo (d6) — collapsible, one slot (still needs both hands).', itemPatches: { 'gear-bow': { size: 'normal', weaponDie: 'd6', equipped: true } } },
        { value: 6, text: 'Wych Elm (d6, bulky) — protects the bearer from poisons and toxins while held.', itemPatches: { 'gear-bow': { size: 'bulky', weaponDie: 'd6', equipped: true } } },
      ],
    },
  },
  {
    id: 'foundling',
    name: 'Foundling',
    names: ['Faunus', 'Snowdrop', 'Wisp', 'Silverdew', 'Brim', 'Solstice', 'Steeleye', 'Artea', 'Gossamer', 'Hazel'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Salt Pouch'),
      item('Heirloom Amulet', { size: 'petty' }),
      item('Sling', { weaponDie: 'd6', equipped: true }),
      item('Dagger', { weaponDie: 'd6', equipped: true }),
    ],
    tableA: {
      title: 'Who took you in?',
      rows: [
        { value: 1, text: 'An old hunter. Take a Weathered Longbow (d8, bulky) and a Leather Jerkin (1 Armor).', items: [item('Weathered Longbow', { size: 'bulky', weaponDie: 'd8' }), item('Leather Jerkin', { armor: 1, equipped: true })] },
        { value: 2, text: 'A wizened apothecary who kept a clinical distance. Take a Healing Unguent (restores d4 STR, 1 use).', items: [item('Healing Unguent', { count: 1 })] },
        { value: 3, text: 'A druid who taught you the language of trees. Take a Gnarled Staff (d8) and a promise to return.', items: [item('Gnarled Staff', { weaponDie: 'd8' })] },
        { value: 4, text: 'A gruff blacksmith from a river town. Take a Smith’s Apron (petty) and Oft-mended Chain Mail (2 Armor, bulky).', items: [item('Smith’s Apron', { size: 'petty' }), item('Oft-mended Chain Mail', { size: 'bulky', armor: 2, equipped: true })] },
        { value: 5, text: 'A troupe of entertainers who vanished one morning. Take a Storybook, a Dagger (d6), and burning questions.', items: [item('Storybook'), item('Dagger', { weaponDie: 'd6' })] },
        { value: 6, text: 'Monks of a secluded forest monastery. Take a Monk’s Habit (warm, petty) and a Spellbook of Control Plants.', items: [item('Monk’s Habit', { size: 'petty' }), item('Spellbook (Control Plants)')] },
      ],
    },
    tableB: {
      title: 'What keeps bad tidings at bay?',
      rows: [
        { value: 1, text: 'Pipeweed — your good luck charm; conversation flows after a smoke (6 uses).', items: [item('Pipeweed', { count: 6 })] },
        { value: 2, text: 'Stink Jar — shattering it releases a foul odor; all nearby must STR save or vomit (1 use).', items: [item('Stink Jar', { count: 1 })] },
        { value: 3, text: 'Ivy Worm — swallowed whole, it absorbs toxins and rot before exiting naturally.', items: [item('Ivy Worm')] },
        { value: 4, text: 'Dream Stone — a smooth blue stone that recalls dreams; overuse causes dream-addiction.', items: [item('Dream Stone')] },
        { value: 5, text: 'Drowning Rod — doubles in size each time it is submerged; it never shrinks.', items: [item('Drowning Rod')] },
        { value: 6, text: 'Rabbit’s Foot — worn when they found you; said to protect from witch magic (petty).', items: [item('Rabbit’s Foot', { size: 'petty' })] },
      ],
    },
  },
  {
    id: 'fungal-forager',
    name: 'Fungal Forager',
    names: ['Unther', 'Woozy', 'Hilda', 'Current', 'Leif', 'Ratan', 'Mourella', 'Lal', 'Per', 'Madrigal'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Sharpened Trowel', { weaponDie: 'd6', equipped: true }),
      item('Candle Helmet', { armor: 1, count: 6, equipped: true }),
      item('Rope (25ft)'),
      item('Metal Pail'),
    ],
    tableA: {
      title: 'What strange fungus did you discover?',
      rows: [
        { value: 1, text: 'Shrieking Trumpet — in light it screams so loudly all nearby attacks (including yours) are impaired (2 uses).', items: [item('Shrieking Trumpet', { count: 2 })] },
        { value: 2, text: 'Torch Fungus — when crushed it sheds a cold blue light (2 uses).', items: [item('Torch Fungus', { count: 2 })] },
        { value: 3, text: 'Murderous Truffle — pungent, highly toxic, rare (worth 50gp to assassins); illegal most places (1 use).', items: [item('Murderous Truffle', { count: 1 })] },
        { value: 4, text: 'Hellcap — its aroma causes nausea and clears a room; bottled (1 use).', items: [item('Hellcap', { count: 1 })] },
        { value: 5, text: 'Sproutcup — ingest to shrink to the size of a mouse, returning to normal within the hour (1 use).', items: [item('Sproutcup', { count: 1 })] },
        { value: 6, text: 'Rootflower — a white fungus from deep corpses; restores d6 WIL and brings dreams of the dead (1 use).', items: [item('Rootflower', { count: 1 })] },
      ],
    },
    tableB: {
      title: 'What keeps you sane, even in utter darkness?',
      rows: [
        { value: 1, text: 'Glowsnail — casts a soft light; feeds on one ration every two days.', items: [item('Glowsnail')] },
        { value: 2, text: 'Silk Moth Shawl — a weatherproof blanket that can douse a fire unharmed.', items: [item('Silk Moth Shawl')] },
        { value: 3, text: 'Milkflower — chewing it makes you immune to panic for an hour (3 uses).', items: [item('Milkflower', { count: 3 })] },
        { value: 4, text: 'Luxcompass — hums louder as it nears the Sun, until unbearably loud.', items: [item('Luxcompass')] },
        { value: 5, text: 'Sloth-Tarp — tough, weatherproof fabric; inside it, +1 Armor.', items: [item('Sloth-Tarp')] },
        { value: 6, text: 'Miner’s Grease — for dislodging a gem, tool, or limb; highly explosive (3 uses).', items: [item('Miner’s Grease', { count: 3 })] },
      ],
    },
  },
  {
    id: 'greenwise',
    name: 'Greenwise',
    names: ['Gunther', 'Moss', 'Fern', 'Lichen', 'Root', 'Willow', 'Sage', 'Yarrow', 'Rowan', 'Ash'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Iron Pot'),
      item('Root Knife', { weaponDie: 'd6', equipped: true }),
      item('Healing Salve', { count: 1 }),
      item('Twine Bauble', { size: 'petty' }),
    ],
    tableA: {
      title: 'How has the Wood failed you?',
      rows: [
        { value: 1, text: 'A forest spirit cursed you for stealing. Take a Bezoar Stone; ingesting it cures any poison (1 use, unless retrieved).', items: [item('Bezoar Stone', { count: 1 })] },
        { value: 2, text: 'A friend disappeared into the forest; you see their face in any tea you brew. Take a Soporific Concoction (3 uses).', items: [item('Soporific Concoction', { count: 3 })] },
        { value: 3, text: 'Poisoned, you lost taste and smell but now withstand noxious fumes. Always carry Antitoxin (2 uses).', items: [item('Antitoxin', { count: 2 })] },
        { value: 4, text: 'Your experiments turned your skin green — you gain nourishment as a plant: no Rations needed, but a day without sun and water leaves you deprived.' },
        { value: 5, text: 'Your prize corpseflower killed a judge. You fled with the Prize Money (100gp) and a warrant.', goldBonus: 100 },
        { value: 6, text: 'A restorative tincture with unintended side-effects. Take a Healing Potion that fully restores STR; only you know its cost.', items: [item('Healing Potion', { count: 1 })] },
      ],
    },
    tableB: {
      title: 'What keeps you safe while in the Wood?',
      rows: [
        { value: 1, text: 'Amadou — a vermilion fungus that catches fire easily (3 uses).', items: [item('Amadou', { count: 3 })] },
        { value: 2, text: 'Delphinium — breathe water for up to an hour (1 use, can be divided).', items: [item('Delphinium', { count: 1 })] },
        { value: 3, text: 'Tacky Stalk — a woody reed that hardens into permanent adhesive when chewed (2 uses).', items: [item('Tacky Stalk', { count: 2 })] },
        { value: 4, text: 'Wisp Lantern — a dim light fed by nearby pain and fear.', items: [item('Wisp Lantern')] },
        { value: 5, text: 'Seed Bomb — a sack of seeds that explode on impact (d6, blast, 3 uses).', items: [item('Seed Bomb', { weaponDie: 'd6', count: 3, tags: ['blast'] })] },
        { value: 6, text: 'Briarvine — entangles any creature up to horse size (STR to break free); reusable.', items: [item('Briarvine')] },
      ],
    },
  },
  {
    id: 'half-witch',
    name: 'Half Witch',
    names: ['Solena', 'Veles', 'Bryn', 'Sabine', 'Razvan', 'Rowena', 'Galen', 'Nyx', 'Vex', 'Iwan'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Spellbook (Thicket)'),
      item('Iron Dagger', { weaponDie: 'd6', equipped: true }),
      item('Herbs Pouch', { count: 3 }),
      item('Ghillie Suit'),
    ],
    tableA: {
      title: 'What did you bring back from the Unseelie Court?',
      rows: [
        { value: 1, text: 'A Black Rose Fiddle (bulky) whose music causes sadness and immobility in mortals; you don’t know how to play.', items: [item('Black Rose Fiddle', { size: 'bulky' })] },
        { value: 2, text: 'Paper legs — you are extremely light and can fall stories without harm; avoid tearing or wetting them.' },
        { value: 3, text: 'A Living Nightmare within you that manifests in danger, with your Attributes and HP and claws (d8+d8); it vanishes on Critical Damage (take 1d4 WIL).' },
        { value: 4, text: 'A Raven Familiar (8 HP, 3 STR, 11 DEX, 13 WIL, beak d6) that speaks intelligently and is devoted to you.' },
        { value: 5, text: 'A Briar Thorn that pierces any organic material, leaving no trace when removed.', items: [item('Briar Thorn')] },
        { value: 6, text: 'A Fae creature’s True Name — summon its owner for one great service, or sell it dearly.' },
      ],
    },
    tableB: {
      title: 'What concoction do you carry?',
      rows: [
        { value: 1, text: 'Rebirth Ash — sprinkle to reignite a dead fire or revive a creature dead only moments (3 uses).', items: [item('Rebirth Ash', { count: 3 })] },
        { value: 2, text: 'Glamour Feather — make a creature appear as someone else (1 use).', items: [item('Glamour Feather', { count: 1 })] },
        { value: 3, text: 'Hawthorn Seed — planted, it sprouts a luxurious shelter that collapses at moonrise (1 use).', items: [item('Hawthorn Seed', { count: 1 })] },
        { value: 4, text: 'Stonetree Sap — hardens on any surface (+1 Armor) (3 uses).', items: [item('Stonetree Sap', { count: 3 })] },
        { value: 5, text: 'Nightdust Powder — tossed in the air, day turns to night (2 uses).', items: [item('Nightdust Powder', { count: 2 })] },
        { value: 6, text: 'Hex Stone — absorbs an active magical effect; if destroyed, the magic is released (1 use).', items: [item('Hex Stone', { count: 1 })] },
      ],
    },
  },
  {
    id: 'hexenbane',
    name: 'Hexenbane',
    names: ['Percival', 'Felix', 'Isolde', 'Wolfram', 'Aldric', 'Eira', 'Oswin', 'Ivor', 'Brunhilda', 'Beatrix'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Vestments of the Order', { size: 'petty' }),
      item('Blessed Tinctures'),
      item('Silver Knife', { weaponDie: 'd6', equipped: true }),
      item('Crossbow', { size: 'bulky', weaponDie: 'd8', equipped: true }),
    ],
    tableA: {
      title: 'To which order do you belong?',
      rows: [
        { value: 1, text: 'Order of the Crossroads — take a Pocket Leyfinder that points to ley lines and arcane power; losing it means death.', items: [item('Pocket Leyfinder')] },
        { value: 2, text: 'Order of the Bleeding Star — take a Star-Iron Mace (d8) that shines in darkness and heats near witchcraft.', items: [item('Star-Iron Mace', { weaponDie: 'd8' })] },
        { value: 3, text: 'Order of the Glass Sigil — take a short sword (d8) and chainmail (2 Armor, bulky); contacts aid you in most towns.', items: [item('Short Sword', { weaponDie: 'd8' }), item('Chainmail', { size: 'bulky', armor: 2, equipped: true })] },
        { value: 4, text: 'Order of the Blank Eye — take a Voidglass Shard to see invisible marks and magic; lose an eye’s use for an hour after (deprived).', items: [item('Voidglass Shard')] },
        { value: 5, text: 'Order of Canaas — once per day, change into a wolf. Take a Quicksilver Chain; without it you cannot shift back.', items: [item('Quicksilver Chain')] },
        { value: 6, text: 'Order of the Silent Veil — take a Quell Stone (2 uses) that extinguishes nearby flames when exposed to air.', items: [item('Quell Stone', { count: 2 })] },
      ],
    },
    tableB: {
      title: 'What was your vow?',
      rows: [
        { value: 1, text: 'Honesty — choose a weapon type; attacks of that type against you are impaired. Breaking the vow costs d4 WIL.' },
        { value: 2, text: 'Poverty — you carry the Disassemble Spellbook; only you can use it. Breaking the vow makes it explode (d12 STR damage).', items: [item('Spellbook (Disassemble)')] },
        { value: 3, text: 'Selflessness — immune to mind-altering magic. Breaking the vow costs d6 WIL.' },
        { value: 4, text: 'Mercy — choose a weapon type; your attacks with it are enhanced. Breaking the vow forbids it forever.' },
        { value: 5, text: 'Charity — once per day shrug off a Fatigue. Breaking the vow costs an inventory slot permanently.' },
        { value: 6, text: 'Valor — your first Critical Damage grants +d4 HP until combat ends. Breaking the vow means death.' },
      ],
    },
  },
  {
    id: 'jongleur',
    name: 'Jongleur',
    names: ['Jax', 'Selene', 'Baladria', 'Ada', 'Mort', 'Saylor', 'Tripp', 'Lantos', 'Echo', 'Jubilo'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Costume'),
      item('Simple Instrument'),
      item('Lucky Jerkin', { armor: 1, equipped: true }),
      item('Sling', { weaponDie: 'd6', equipped: true }),
    ],
    tableA: {
      title: 'What happened at your final performance?',
      rows: [
        { value: 1, text: 'An actor died and you were blamed. Take a light-weight Rapier (d6) and a false identity.', items: [item('Rapier', { weaponDie: 'd6' })] },
        { value: 2, text: 'The crowd loved your song about a noble’s failings — he did not. Take the Read Mind Spellbook and a warrant for your arrest.', items: [item('Spellbook (Read Mind)')] },
        { value: 3, text: 'Your debut reduced the audience to gibberish about bright creatures. Take a Book On Astronomy and many questions.', items: [item('Book On Astronomy')] },
        { value: 4, text: 'Cursed by a trickster god: you speak only in perfect rhyme. Take a Thesaurus (20gp); without it you are deprived.', items: [item('Thesaurus')] },
        { value: 5, text: 'An on-stage accident scarred you; the crowd cheered. Take Stage Mail (1 Armor), a memorable scar, and a fear of applause.', items: [item('Stage Mail', { armor: 1, equipped: true })] },
        { value: 6, text: 'Your puppetry and mimicry got you branded a witch. Take an Uncanny Hand-Puppet and a Rabbit Skull (petty) that wards off charms.', items: [item('Uncanny Hand-Puppet'), item('Rabbit Skull', { size: 'petty' })] },
      ],
    },
    tableB: {
      title: 'What trinket were you unable to leave behind?',
      rows: [
        { value: 1, text: 'False Cuffs — comfortable, realistic cuffs; only you know the trick to escape them.', items: [item('False Cuffs')] },
        { value: 2, text: 'Pocket Theatre — small puppets and a folding stage for quick distractions.', items: [item('Pocket Theatre')] },
        { value: 3, text: 'Ghost Violin — a dark-gray violin that plays a haunting tune, mirrored by an invisible twin.', items: [item('Ghost Violin')] },
        { value: 4, text: 'Tragic Tales — a banned book that turns harrowing by the end (worth 100gp).', items: [item('Tragic Tales')] },
        { value: 5, text: 'Mythos Mask — a plaster mask to take on a monster’s countenance; removing it adds a Fatigue.', items: [item('Mythos Mask')] },
        { value: 6, text: 'Rebreak Glass — a wine flute that reforms 24 hours after breaking; very loud.', items: [item('Rebreak Glass')] },
      ],
    },
  },
  {
    id: 'kettlewright',
    name: 'Kettlewright',
    names: ['Fergus', 'Eon', 'Bram', 'Idris', 'Hester', 'Darragh', 'Seren', 'Rónán', 'Berek', 'Lorenz'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Pincers'),
      item('Roll of Tin'),
      item('Gloves', { size: 'petty' }),
      item('Hammer', { weaponDie: 'd6', equipped: true }),
    ],
    tableA: {
      title: 'What is your trade?',
      rows: [
        { value: 1, text: 'You build contraptions for guilds, no questions asked. Take an extra 40gp and a wanted poster; you can open almost any door or vault.', goldBonus: 40 },
        { value: 2, text: 'You hawk home goods and tools. Take 20gp of gear; you are fluent in the Traveler’s Cant.' },
        { value: 3, text: 'A military smelter ruined by peace. Take a smelting hammer (d10, bulky) and a tin helm (+1 Armor); you can repair armor.', items: [item('Smelting Hammer', { size: 'bulky', weaponDie: 'd10' }), item('Tin Helm', { armor: 1, equipped: true })] },
        { value: 4, text: 'You sell to monasteries and nobles. Take a Spyglass, a Necklace (petty, 20gp), and a Scroll of Mirrorwalk (petty).', items: [item('Spyglass'), item('Necklace', { size: 'petty' }), item('Scroll of Mirrorwalk', { size: 'petty' })] },
        { value: 5, text: 'You guard money exchanges. Start with +d4 HP, a Long Sword (d10, bulky), and a Gambeson (+1 Armor).', items: [item('Long Sword', { size: 'bulky', weaponDie: 'd10' }), item('Gambeson', { armor: 1, equipped: true })], hpBonusDie: 'd4' },
        { value: 6, text: 'You scavenge battlefields. Take a young Donkey (+4 slots, slow), a Crossbow (d8, bulky), and a Saw (d6).', items: [item('Young Donkey', { size: 'petty', slotBonus: 4, tags: ['+4 slots', 'slow', 'mount'] }), item('Crossbow', { size: 'bulky', weaponDie: 'd8' }), item('Saw', { weaponDie: 'd6' })] },
      ],
    },
    tableB: {
      title: 'What never fails to get you out of trouble?',
      rows: [
        { value: 1, text: 'Fire Eggs — six pellets that explode at low heat (d8, blast) but burn out quickly.', items: [item('Fire Eggs', { weaponDie: 'd8', count: 6, tags: ['blast'] })] },
        { value: 2, text: 'Black Tar — sticky and highly flammable (3 uses).', items: [item('Black Tar', { count: 3 })] },
        { value: 3, text: 'Spiked Boots — crack heads (d8) as well as ice; travel slower but surer.', items: [item('Spiked Boots', { weaponDie: 'd8' })] },
        { value: 4, text: 'Tinker’s Paste — seals any fist-sized opening (3 uses).', items: [item('Tinker’s Paste', { count: 3 })] },
        { value: 5, text: 'Fireworks — a dazzling, dangerous display (2 uses remain).', items: [item('Fireworks', { count: 2 })] },
        { value: 6, text: 'Carrion Cat — a clever pet (bulky) that scares off smaller predators; needs one Ration a day, meat.', items: [item('Carrion Cat', { size: 'bulky' })] },
      ],
    },
  },
  {
    id: 'marchguard',
    name: 'Marchguard',
    names: ['Gann', 'Light', 'Saoirse', 'Frost', 'Thorn', 'Reed', 'Dirk', 'Ragnar', 'Brie', 'Aasim'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Lantern'),
      item('Oil Can', { count: 6 }),
      item('Long Sword', { size: 'bulky', weaponDie: 'd10', equipped: true }),
      item('Boiled Leather', { armor: 1, equipped: true }),
    ],
    tableA: {
      title: 'Why did you take the Oath?',
      rows: [
        { value: 1, text: 'A family tradition of serving. When taking the Supply action, your yield increases by one step.' },
        { value: 2, text: 'A convict avoiding punishment. Take Lockpicks and the Key (petty) to a safehouse.', items: [item('Lockpicks'), item('Safehouse Key', { size: 'petty' })] },
        { value: 3, text: 'Noble-born, escaping family trouble. Take a Goosefelt Tarp (fits two).', items: [item('Goosefelt Tarp')] },
        { value: 4, text: 'You took the Oath to avoid becoming a burden. Take extra Rations (3 uses) and Throwing Knives (d6).', items: [item('Rations', { count: 3 }), item('Throwing Knives', { weaponDie: 'd6' })] },
        { value: 5, text: 'A Marchguard saved your life and inspired you. Take a Snare Trap and a Sketchbook of detailed drawings.', items: [item('Snare Trap'), item('Sketchbook')] },
        { value: 6, text: 'You needed direction. Take an Oilskin Coat and Mapping Paper.', items: [item('Oilskin Coat'), item('Mapping Paper')] },
      ],
    },
    tableB: {
      title: 'What do you carry as proof of your Oath?',
      rows: [
        { value: 1, text: 'Impressive Pin — a metal badge that opens doors but leaves a trail (petty).', items: [item('Impressive Pin', { size: 'petty' })] },
        { value: 2, text: 'Oath Compass — points to the nearest Guard member, and warns when they are near.', items: [item('Oath Compass')] },
        { value: 3, text: 'Pullstones — two jet-black stones that always roll toward each other.', items: [item('Pullstones')] },
        { value: 4, text: 'Fireflask — thrown, it makes a 10ft wall of flames that burns out in minutes (1 use).', items: [item('Fireflask', { count: 1 })] },
        { value: 5, text: 'Pain Band — touch an injured creature to take its wounds; recharge in perfect health (lose 1 STR permanently) (petty).', items: [item('Pain Band', { size: 'petty' })] },
        { value: 6, text: 'Poacher’s Woe — strongly-scented arrows (3 uses) for tracking.', items: [item('Poacher’s Woe', { count: 3 })] },
      ],
    },
  },
  {
    id: 'mountebank',
    name: 'Mountebank',
    names: ['Ambrose', 'Lucius', 'Beauregard', 'Cornelius', 'Aria', 'Toph', 'Indigo', 'Delphine', 'Solene', 'Noa'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Cart', { size: 'bulky', slotBonus: 4, tags: ['+4 slots'] }),
      item('Trick Playing Cards'),
      item('Fancy Hat', { size: 'petty' }),
      item('Cane Sword', { weaponDie: 'd6', equipped: true }),
    ],
    tableA: {
      title: 'How was your fraud exposed?',
      rows: [
        { value: 1, text: 'Your “patients” kept recovering despite no training. Start with Bandages (3 uses) and a knack for healing.', items: [item('Bandages', { count: 3 })] },
        { value: 2, text: 'A seduced patron’s family sent a gang after you. Start with Beauty Cream (2 uses): irresistibly beautiful for 12 hours.', items: [item('Beauty Cream', { count: 2 })] },
        { value: 3, text: 'One of your fake prophesies came true — a dark omen still hangs over you, its meaning yet to unfold. You carry a concealable Knife (d6, petty).', items: [item('Concealable Knife', { size: 'petty', weaponDie: 'd6' })] },
        { value: 4, text: 'Your stunt destroyed a priceless artifact. Start with a Captain’s Uniform (petty), a Ceremonial Sword (60gp), and a Bouquet of Flowers.', items: [item('Captain’s Uniform', { size: 'petty' }), item('Ceremonial Sword'), item('Bouquet of Flowers')] },
        { value: 5, text: 'Cursed by a hedgewitch: magic acts unpredictably in your hands (WIL save or disaster).' },
        { value: 6, text: 'Your “séances” were a hidden Auditory Illusion spellbook. Start with the Spellbook and a bundle of scarves.', items: [item('Spellbook (Auditory Illusion)'), item('Bundle of Scarves')] },
      ],
    },
    tableB: {
      title: 'What keepsake could always identify you?',
      rows: [
        { value: 1, text: 'Royal Crest — grants access but alerts your family to your whereabouts (petty).', items: [item('Royal Crest', { size: 'petty' })] },
        { value: 2, text: 'Miracle Oil — a smelly, slippery concoction (2 uses).', items: [item('Miracle Oil', { count: 2 })] },
        { value: 3, text: 'Surgeon’s Soap — makes skin temporarily transparent (4 uses).', items: [item('Surgeon’s Soap', { count: 4 })] },
        { value: 4, text: 'Goat Powder — temporarily cures any affliction, but symptoms return within hours.', items: [item('Goat Powder')] },
        { value: 5, text: 'Cursed Sapphire — worth 200gp; it returns to your pocket shortly after you spend it.', items: [item('Cursed Sapphire')] },
        { value: 6, text: 'Alchemical Tattoo — a dog, cat, or bird that leaves your body on demand, passing its injuries back as STR loss (petty).', items: [item('Alchemical Tattoo', { size: 'petty' })] },
      ],
    },
  },
  {
    id: 'outrider',
    name: 'Outrider',
    names: ['Drake', 'Cyra', 'Keir', 'Darius', 'Valen', 'Rorik', 'Yara', 'Rui', 'Talon', 'Jory'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Long Sword', { size: 'bulky', weaponDie: 'd10', equipped: true }),
      item('Leather Jerkin', { armor: 1, equipped: true }),
      item('Crossbow', { size: 'bulky', weaponDie: 'd8', equipped: true }),
      item('Spyglass'),
    ],
    tableA: {
      title: 'What personal code or principle do you uphold?',
      rows: [
        { value: 1, text: 'No innocent blood — take a Steadymade Buckler (+1 Armor); while held, you cannot be moved with both feet planted.', items: [item('Steadymade Buckler', { armor: 1, equipped: true })] },
        { value: 2, text: 'Revere the tools of death — take a Wyrmbone Whetstone; a half-hour sharpening makes attacks enhanced until STR damage is dealt.', items: [item('Wyrmbone Whetstone')] },
        { value: 3, text: 'To the death, always — take a Death-Whistle (1 charge) that frightens all who hear it (WIL save or flee).', items: [item('Death-Whistle', { count: 1 })] },
        { value: 4, text: 'Revere the dead — take an extra 30gp; you always place two gold pieces on a slain foe’s eyelids.', goldBonus: 30 },
        { value: 5, text: 'Loyalty to the work — take a weathered Tally Stick that hardens (d8) once a vow is marked, snapping if broken.', items: [item('Tally Stick', { weaponDie: 'd8' })] },
        { value: 6, text: 'Always pay your debts — you carry a Blacked-Out Ledger packed with old obligations and unfinished ties.', items: [item('Blacked-Out Ledger')] },
      ],
    },
    tableB: {
      title: 'What breed is your horse?',
      rows: [
        { value: 1, text: 'Heavy Destrier — built for war; 8 HP, 1 Armor, hooves (d10+d10), +2 slots.', items: [item('Heavy Destrier', { size: 'petty', slotBonus: 2, tags: ['+2 slots', 'mount'] })] },
        { value: 2, text: 'Blacklegged Dandy — hardy; Tough or Perilous terrain one step easier; 6 HP, +4 slots.', items: [item('Blacklegged Dandy', { size: 'petty', slotBonus: 4, tags: ['+4 slots', 'mount'] })] },
        { value: 3, text: 'Rivertooth — impressively strong; 4 HP, +6 slots (+2 if carrying two people).', items: [item('Rivertooth', { size: 'petty', slotBonus: 6, tags: ['+6 slots', 'mount'] })] },
        { value: 4, text: 'Piebald Cob — intelligent, understands simple commands; 6 HP, +4 slots.', items: [item('Piebald Cob', { size: 'petty', slotBonus: 4, tags: ['+4 slots', 'mount'] })] },
        { value: 5, text: 'Linden White — agile maneuvers; no DEX save to flee; 4 HP, +3 slots.', items: [item('Linden White', { size: 'petty', slotBonus: 3, tags: ['+3 slots', 'mount'] })] },
        { value: 6, text: 'Stray Fogger — wild but very fast, even in Tough terrain; 4 HP, +2 slots.', items: [item('Stray Fogger', { size: 'petty', slotBonus: 2, tags: ['+2 slots', 'mount'] })] },
      ],
    },
  },
  {
    id: 'prowler',
    name: 'Prowler',
    names: ['Winda', 'Brielle', 'Theron', 'Chayse', 'Nuja', 'Dev', 'Raven', 'Arawan', 'Sable', 'Baruani'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Tarp'),
      item('Boiled Leather', { armor: 1, equipped: true }),
      item('Short Sword', { weaponDie: 'd6', equipped: true }),
      item('Spring-Loaded Trap'),
    ],
    tableA: {
      title: 'What did you last hunt?',
      rows: [
        { value: 1, text: 'A mock firefly. Take an Alchemical Limb (d8, petty when worn) to replace the one it tore off, and an Oil Can (6 uses); the limb needs daily oiling.', items: [item('Alchemical Limb', { size: 'petty', weaponDie: 'd8' }), item('Oil Can', { count: 6 })] },
        { value: 2, text: 'An ice nettle. Take a Rime Seed (1 use) that freezes any body of water.', items: [item('Rime Seed', { count: 1 })] },
        { value: 3, text: 'A silver marsh crawler that killed someone close. Take its Tooth (petty), which hums when something stalks you.', items: [item('Crawler Tooth', { size: 'petty' })] },
        { value: 4, text: 'A forest spirit. Take a Heartseed (plant it to grow a new forest) and Iron Bracers (+1 Armor, bulky).', items: [item('Heartseed'), item('Iron Bracers', { size: 'bulky', armor: 1, equipped: true })] },
        { value: 5, text: 'A hollow wolf, nursed back to health and loyal unto death; a great tunneler (5 HP, 11 STR, 13 DEX, 8 WIL, teeth d6).' },
        { value: 6, text: 'An azure warbler. Take a Paring Knife (d6), an extra 20gp, and a pang of regret.', items: [item('Paring Knife', { weaponDie: 'd6' })], goldBonus: 20 },
      ],
    },
    tableB: {
      title: 'What tool is always in your pack?',
      rows: [
        { value: 1, text: 'Fermented Spirits — keeps you warm, or as an explosive (3 uses).', items: [item('Fermented Spirits', { count: 3 })] },
        { value: 2, text: 'Trail Shaker — reveals nearby trails, even deeply hidden ones.', items: [item('Trail Shaker')] },
        { value: 3, text: 'Drowse Balm — boiled in water, its steam acts as a soporific.', items: [item('Drowse Balm')] },
        { value: 4, text: 'Spike and Cord — for difficult terrain or makeshift traps.', items: [item('Spike and Cord')] },
        { value: 5, text: 'Iron Rattle — distracts or scares quarry; sounds like a snake.', items: [item('Iron Rattle')] },
        { value: 6, text: 'Hardening Glue — makes any flat material hard as stone (20gp a bottle, 3 uses).', items: [item('Hardening Glue', { count: 3 })] },
      ],
    },
  },
  {
    id: 'rill-runner',
    name: 'Rill Runner',
    names: ['Gale', 'Piper', 'Brook', 'Adair', 'Stone', 'Dale', 'Wren', 'Cliff', 'Rain', 'Robin'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Water Shoes'),
      item('Brigandine', { size: 'bulky', armor: 1, equipped: true }),
      item('Compass'),
      item('Dagger', { weaponDie: 'd6', equipped: true }),
    ],
    tableA: {
      title: 'What songs are you best known for?',
      rows: [
        { value: 1, text: 'The Tinker’s Two-Step — take a Reed Whistle; anyone in earshot must WIL save to commit violence.', items: [item('Reed Whistle')] },
        { value: 2, text: 'The Sylph and Her Lover — take a Breeze Knot (3 charges) that summons a strong breeze. Recharge: tie it to a mast in a storm.', items: [item('Breeze Knot', { count: 3 })] },
        { value: 3, text: 'Harper’s Devotion — take a Celestial Lute that reveals constellations regardless of weather.', items: [item('Celestial Lute')] },
        { value: 4, text: 'The Reed Fisher — take a spool of River Twine (5 uses); each dip guarantees a catch, though not always pleasant.', items: [item('River Twine', { count: 5 })] },
        { value: 5, text: 'Song of the Silver Stream — take a Stone Flute that calms almost any river.', items: [item('Stone Flute')] },
        { value: 6, text: 'The Thrush and the Meadow — take a Feather Quill (1 use, petty); a map drawn with it reveals the most expedient route.', items: [item('Feather Quill', { size: 'petty', count: 1 })] },
      ],
    },
    tableB: {
      title: 'What pays your way across the land?',
      rows: [
        { value: 1, text: 'Performance — taverns yield room and board, and sometimes tips. Start with an extra 10gp.', goldBonus: 10 },
        { value: 2, text: 'Bodyguard — you protect the fearful. Start with a Rapier (d8).', items: [item('Rapier', { weaponDie: 'd8' })] },
        { value: 3, text: 'Wares — buy low, sell high. You keep a keen eye for bargains and carry a small stock of trade goods worth up to 20gp.' },
        { value: 4, text: 'Transport — you deliver “delicate” packages; you have a contact in any major town.' },
        { value: 5, text: 'Sailor’s Friend — you always bring a ship home; passage is always free.' },
        { value: 6, text: 'Guide — you shepherd travelers across water-soaked lands. Start with a map (petty) relevant to your next journey.', items: [item('Journey Map', { size: 'petty' })] },
      ],
    },
  },
  {
    id: 'scrivener',
    name: 'Scrivener',
    names: ['Lazlo', 'Stilo', 'Akshara', 'Pisa', 'Ji-Yun', 'Kalamos', 'Hugo', 'Shui', 'Kalam', 'Julius'],
    goldDice: GOLD_3D6,
    startingGear: [
      item('Rations', { count: 3 }),
      item('Torch', { count: 3 }),
      item('Quill & Ink'),
      item('Blank Book'),
      item('Awl', { weaponDie: 'd6', equipped: true }),
      item('Badge', { size: 'petty' }),
    ],
    tableA: {
      title: 'What work did you keep for yourself?',
      rows: [
        { value: 1, text: 'The Wild Tongue — a bundle of scrolls cataloging the hidden languages of beasts.', items: [item('The Wild Tongue')] },
        { value: 2, text: 'The Silent Symphony — a rare volume on the signs of invisibility magic.', items: [item('The Silent Symphony')] },
        { value: 3, text: 'A Treatise on the Abyss — a black book on the Roots and the location of a nearby Gate.', items: [item('A Treatise on the Abyss')] },
        { value: 4, text: 'The Star Waltz — astronomical charts, highly valued (100gp) by travelers.', items: [item('The Star Waltz')] },
        { value: 5, text: 'The Cathedral and the Canopy — a children’s storybook with notes on cloud-forest travel in the margins.', items: [item('The Cathedral and the Canopy')] },
        { value: 6, text: 'Garden of Glass — a heretical work on opening a Gate.', items: [item('Garden of Glass')] },
      ],
    },
    tableB: {
      title: 'How do you transcribe sensitive information?',
      rows: [
        { value: 1, text: 'Fib Ink — glows on true statements, fades on false ones.', items: [item('Fib Ink')] },
        { value: 2, text: 'Cipher Stone — a pair of black stones, each decrypting the other’s messages.', items: [item('Cipher Stone')] },
        { value: 3, text: 'Everquill — writes on any surface; you still need ink (petty).', items: [item('Everquill', { size: 'petty' })] },
        { value: 4, text: 'Whisper Vial — plays a whispered message back to whoever opens it next.', items: [item('Whisper Vial')] },
        { value: 5, text: 'Sanguine Lens — extracts a drop of blood, revealing memories of the past day.', items: [item('Sanguine Lens')] },
        { value: 6, text: 'Echo Leaf — a parchment that slowly reveals the unfurler’s day (petty).', items: [item('Echo Leaf', { size: 'petty' })] },
      ],
    },
  },
];
