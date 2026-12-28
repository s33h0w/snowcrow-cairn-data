// Cairn 2e Character Creation Flesh static data (CC BY-SA 4.0, pure static data, R6-guarded).
// Source: players-guide/character-creation.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800.
// Covers: 8 d10 Character Trait tables (80 cells), d20 Bonds (20 rows, 18 keepsakes + #2 +20gp + passives),
// and d20 Omens (20 rows). Pure English ASCII only (0 CJK across every byte).
import type { CairnBondPassive, CairnTraitKey } from '../types-richness';
import type { ItemSize } from '../types';

export const TRAIT_KEYS: readonly CairnTraitKey[] = [
  'physique',
  'skin',
  'hair',
  'face',
  'speech',
  'clothing',
  'virtue',
  'vice',
] as const;

export const CHARACTER_TRAIT_TABLES: Readonly<Record<CairnTraitKey, readonly string[]>> = {
  physique: [
    'Athletic',
    'Brawny',
    'Flabby',
    'Lanky',
    'Rugged',
    'Scrawny',
    'Short',
    'Statuesque',
    'Stout',
    'Towering',
  ],
  skin: [
    'Birthmarked',
    'Marked',
    'Oily',
    'Rosy',
    'Scarred',
    'Soft',
    'Tanned',
    'Tattooed',
    'Weathered',
    'Webbed',
  ],
  hair: [
    'Bald',
    'Braided',
    'Curly',
    'Filthy',
    'Frizzy',
    'Long',
    'Luxurious',
    'Oily',
    'Wavy',
    'Wispy',
  ],
  face: [
    'Bony',
    'Broken',
    'Chiseled',
    'Elongated',
    'Pale',
    'Perfect',
    'Rakish',
    'Sharp',
    'Square',
    'Sunken',
  ],
  speech: [
    'Blunt',
    'Booming',
    'Cryptic',
    'Droning',
    'Formal',
    'Gravelly',
    'Precise',
    'Squeaky',
    'Stuttering',
    'Whispery',
  ],
  clothing: [
    'Antique',
    'Bloody',
    'Elegant',
    'Filthy',
    'Foreign',
    'Frayed',
    'Frumpy',
    'Livery',
    'Rancid',
    'Soiled',
  ],
  virtue: [
    'Ambitious',
    'Cautious',
    'Courageous',
    'Disciplined',
    'Gregarious',
    'Honorable',
    'Humble',
    'Merciful',
    'Serene',
    'Tolerant',
  ],
  vice: [
    'Aggressive',
    'Bitter',
    'Craven',
    'Deceitful',
    'Greedy',
    'Lazy',
    'Nervous',
    'Rude',
    'Vain',
    'Vengeful',
  ],
};

export interface BondKeepsakeSpec {
  id: string;
  name: string;
  size: ItemSize;
  count?: number;
  tags?: readonly string[];
}

export interface BondTableRow {
  roll: number;
  text: string;
  keepsake?: BondKeepsakeSpec;
  goldBonus?: number;
  passive?: CairnBondPassive;
}

/**
 * Cairn 2e Bonds (d20):
 * - 18 keepsakes with stable `gear-bond-*` ids (13 petty per upstream italic annotation; 5 normal 1-slot:
 *   #1 Single Gem, #6 Bark-Bound Journal, #10 Spirit Bottle, #15 Stone Heart, #18 Miniature Lute).
 * - #2 grants +20gp alongside its petty Strange Compass.
 * - #13 (solo panic immunity) and #20 (mirror-shattering bloodline curse) carry no physical keepsake.
 */
export const BONDS_TABLE: readonly BondTableRow[] = [
  {
    roll: 1,
    text: 'You inherited a Single Gem (500gp, cold and brittle) from a long-dead relative. It arrived with a warning: squander your newfound riches, and a debt long thought forgotten would be called in.',
    keepsake: {
      id: 'gear-bond-single-gem',
      name: 'Single Gem',
      size: 'normal',
      tags: ['bond-keepsake', 'worth-500gp', 'brittle'],
    },
  },
  {
    roll: 2,
    text: 'A distant cousin left you a small inheritance. Take 20gp and a Strange Compass (petty) that always points towards something deep in the Wood.',
    goldBonus: 20,
    keepsake: {
      id: 'gear-bond-strange-compass',
      name: 'Strange Compass',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 3,
    text: 'You carry a Portrait in a locket (petty) of a past love who disappeared into the Wood long ago. Somehow you know that they are still alive.',
    keepsake: {
      id: 'gear-bond-locket-portrait',
      name: 'Locket Portrait',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 4,
    text: 'You found a Tiny Crystal Prism (petty) buried in the dirt. When held up to the light, it shows visions of an unknown location deep within the Wood. Sometimes you feel a presence looking back at you.',
    keepsake: {
      id: 'gear-bond-crystal-prism',
      name: 'Tiny Crystal Prism',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 5,
    text: 'You once freed a Naiad from a choked stream. In return, it gave you some Silver Moss (petty). Swallow it near water, and the creature will come, once, to repay its debt.',
    keepsake: {
      id: 'gear-bond-silver-moss',
      name: 'Silver Moss',
      size: 'petty',
      count: 1,
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 6,
    text: "You inherited an old Journal, bound in bark. Each evening, its pages are filled with the events of the day, crassly written from the journal's perspective. The writing is crude but accurate.",
    keepsake: {
      id: 'gear-bond-bark-journal',
      name: 'Bark-Bound Journal',
      size: 'normal',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 7,
    text: 'You protect a long-dormant family secret. Take one half of an Ancient Key (petty). They say that if joined with its twin, it opens a Gate through any door.',
    keepsake: {
      id: 'gear-bond-ancient-key',
      name: 'Ancient Key Half',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 8,
    text: 'You received a Letter (petty) detailing incontrovertible proof that your true parentage is that of Fae nobility. The note also indicates a date and location where you are to meet the letter\'s author, deep in the Wood.',
    keepsake: {
      id: 'gear-bond-fae-letter',
      name: 'Fae Noble Letter',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 9,
    text: 'You owe a great debt to a member of the nobility and carry their Signet Ring (petty), which serves as proof of their protection as well as your obligation.',
    keepsake: {
      id: 'gear-bond-signet-ring',
      name: 'Noble Signet Ring',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 10,
    text: 'You consumed a Mischievous Spirit that wreaks havoc on your insides, demanding to be taken home, deep in the Wood. It occupies one slot but absorbs one Fatigue each day. It wants you alive (for now).',
    keepsake: {
      id: 'gear-bond-spirit-bottle',
      name: 'Spirit Bottle',
      size: 'normal',
      tags: ['bond-curse', 'indestructible'],
    },
    passive: 'spirit-absorbs-fatigue',
  },
  {
    roll: 11,
    text: 'A roaming storyteller once spun you tales of great treasure hidden deep in the Wood. You thought it naught but fancy, till they gave you A Rolled-Up Map (petty) marked with an X.',
    keepsake: {
      id: 'gear-bond-treasure-map',
      name: 'Rolled-Up Treasure Map',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 12,
    text: 'During your travels, you met a dying hunter who asked you to deliver a message to their loved ones. Take a Letter (petty), sealed with tree sap. It is addressed only to the Lord of Winter.',
    keepsake: {
      id: 'gear-bond-winter-letter',
      name: 'Sap-Sealed Letter',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 13,
    text: "You found a wounded beast in the forest but chose to ignore it. You see it everywhere now, but only when you're alone. It looks sad but not angry. You cannot become panicked when acting alone.",
    passive: 'solo-panic-immune',
  },
  {
    roll: 14,
    text: "You promised a childhood friend that you'd bring them back a rare gift, something unique in all the world. Take a Bracelet (petty) woven from twine and wildflowers.",
    keepsake: {
      id: 'gear-bond-wildflower-bracelet',
      name: 'Wildflower Bracelet',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 15,
    text: 'You crossed a creature of the Wood, and it cursed you with a Stone Heart. With each passing month, the stone grows heavier by one slot. Until your debt is lifted, you cannot truly die.',
    keepsake: {
      id: 'gear-bond-stone-heart',
      name: 'Stone Heart',
      size: 'normal',
      tags: ['bond-curse', 'indestructible'],
    },
    passive: 'stone-heart-undying',
  },
  {
    roll: 16,
    text: "You carved a Whistle (petty) from an Oak Lord's branch. Your act did not go unnoticed. You cannot seem to rid yourself of the whistle either.",
    keepsake: {
      id: 'gear-bond-oak-whistle',
      name: 'Oak Lord Whistle',
      size: 'petty',
      tags: ['bond-curse', 'indestructible'],
    },
    passive: 'indestructible-whistle',
  },
  {
    roll: 17,
    text: 'The Dawn Brigade did your family a service, giving you a dried Blood-Red Flower (petty) as proof. When the flower turns white, it means the favor is owed.',
    keepsake: {
      id: 'gear-bond-blood-flower',
      name: 'Blood-Red Flower',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 18,
    text: 'An entertainer once visited your home, filling it with story and song. He left one day without a word, leaving behind only A Miniature Lute. Something rattles inside.',
    keepsake: {
      id: 'gear-bond-miniature-lute',
      name: 'Miniature Lute',
      size: 'normal',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 19,
    text: 'A white crow appeared to you in a dream, holding a twig in its mouth. You awoke the next morning with the Twig (petty) in your hand. You believe it brings you luck. It smells faintly of sulfur.',
    keepsake: {
      id: 'gear-bond-sulfur-twig',
      name: 'Sulfur Twig',
      size: 'petty',
      tags: ['bond-keepsake'],
    },
  },
  {
    roll: 20,
    text: "One of your ancestors wronged a Moss Witch, who cursed their bloodline. Your visage causes mirrors to shatter. You've noticed that the shards can sometimes reveal illusions.",
    passive: 'shatters-mirrors',
  },
];

export interface OmenTableRow {
  roll: number;
  text: string;
}

export const OMENS_TABLE: readonly OmenTableRow[] = [
  { roll: 1, text: 'The once rich waters of a life-giving river have turned black and putrid, tainting the land and sickening those who drink from it. A village elder points to some recent desecration as the cause, but most do not heed their words.' },
  { roll: 2, text: 'It feels like winter has arrived too quickly this year, frost and snows making their appearance much earlier than expected. There is talk of a pattern to the frost found in windows, ponds, and cracks in the ground. It almost looks like a map.' },
  { roll: 3, text: 'A thick, unnatural fog has begun encroaching upon an ancient and holy grove. It is said to be the work of a great forest spirit, angered by nearby deforestation.' },
  { roll: 4, text: 'The night sky grows dimmer each evening, as if stars are disappearing one by one. Rumors of hellish creatures capturing farmers and pulling them into the Roots are spreading like wildfire. Village elders believe the two are connected.' },
  { roll: 5, text: 'The songbirds of the Wood have fallen eerily silent as of late. Hunters claim that a spectral figure has been spotted wandering the forest, gazing longingly at anyone it encounters.' },
  { roll: 6, text: 'Strange, tear-shaped stones have been found throughout the region, sparking a "gold rush" of sorts for jewelers and thieves alike. The locals believe they are the tears of the earth itself, weeping for a great tragedy yet to come.' },
  { roll: 7, text: 'Swarming pests gnaw away at the edges of dreams, and farmers speak of a loud buzzing sound emanating from deep within the Wood. They also say that the sound is getting closer.' },
  { roll: 8, text: 'There is a village known far and wide for its impressive "mother tree," said to shelter the town\'s secrets in its boughs. Recently it has begun bleeding red sap, worrying the elders.' },
  { roll: 9, text: 'The moon turns a deep crimson, bathing the night in an eerie, blood-red light. Some say it heralds a time of chaos and strife, as the boundaries between the Wood and the mortal realm grow thin.' },
  { roll: 10, text: 'Strange cracks have appeared in the night sky, revealing a swirling vortex of light and color. Some say that the divide between realms is at its weakest in centuries and fear what may emerge from the other side.' },
  { roll: 11, text: 'A night-blooming flower once thought extinct is sprouting up throughout the Wood. Its scent is intoxicating but also causes vivid nightmares.' },
  { roll: 12, text: 'Local livestock have grown increasingly agitated and unmanageable as of late. An old shepherd says it is due to an unsettling howl that emanates from the Wood each full moon.' },
  { roll: 13, text: 'Swarms of insects are fleeing from the Wood in droves, destroying any wooden structures they come across. The sound of their wings hum a familiar tune as they pass overhead, like a forgotten nursery rhyme.' },
  { roll: 14, text: 'Hunters talk of a curse that befalls any who kill a beast with a streak of white fur: soon after, they are found dead in their homes. Each day, there are fewer and fewer creatures to hunt.' },
  { roll: 15, text: 'Folks say that a faint laughter can be heard echoing out of wells all over the city, and that the echoes change to sobs at night.' },
  { roll: 16, text: 'The constellations have slowly started shifting in the night sky, forming unfamiliar patterns that have stargazers and sages perplexed. Even the animals seem disturbed.' },
  { roll: 17, text: 'An ancient tree at the heart of a sleepy village has suddenly withered and died, despite showing no signs of disease. After its trunk was cut, a bloody hand was found in its core.' },
  { roll: 18, text: 'Statues have been weeping blood for months on end, and the wombs of the village have lain barren since. A single child has been the only exception, hidden away by elders overcome with fear and dread.' },
  { roll: 19, text: 'The local fauna is behaving oddly, displaying heightened aggression or fleeing the area entirely. Hunters talk of a shadowy figure that roams the Wood, calling to the animals.' },
  { roll: 20, text: "Border towns have become riotous in recent weeks after multiple claims of a red-robed figure appearing in their children's dreams, uttering the same warning: A fire is coming, and it will consume everything." },
];
