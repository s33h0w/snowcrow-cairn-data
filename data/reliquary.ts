// Faithful Cairn 2e Reliquary table (all 46 Relics with structured Recharge metadata; pure static data, R6-guarded).
// Source: wardens-guide/reliquary.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800 (CC BY-SA 4.0).
// Strictly zero CJK across every byte. Exact breakdown: 17 rechargeable + 19 consumable + 10 passive = 46 Relics.
import type { Die } from '../../../server/engine/types';
import type { ItemSize } from '../types';

export type RelicKind = 'rechargeable' | 'consumable' | 'passive';
export type RelicRechargeCategory =
  | 'time_of_day'
  | 'weather_nature'
  | 'downtime_ritual'
  | 'combat_sacrifice'
  | 'location_immersion';

export interface RelicEntry {
  readonly id: string;
  readonly name: string;
  readonly kind: RelicKind;
  /** Initial charges (>= 1 for rechargeable, 0 for consumable/passive). */
  readonly charges: number;
  /** Finite uses (>= 1 for consumable, null for rechargeable/passive). */
  readonly uses: number | null;
  readonly size: ItemSize;
  readonly weaponDie?: Die | 'd6+d6';
  readonly armor?: number;
  readonly blast?: boolean;
  readonly detachment?: boolean;
  readonly effect: string;
  readonly rechargeText: string | null;
  readonly rechargeCategory: RelicRechargeCategory | null;
}

/** All 46 Cairn 2e Relics in canonical rulebook order (17 rechargeable, 19 consumable, 10 passive). */
export const RELIQUARY_ENTRIES: readonly RelicEntry[] = [
  {
    id: 'relic-a-blade-called-hope', name: 'A Blade Called Hope', kind: 'passive',
    charges: 0, uses: null, size: 'normal', weaponDie: 'd6',
    effect: 'A thin, curved sword that glows with faint light, visible only in total darkness. When bathed in heavy sunlight, its first attack is Enhanced.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-assassins-goblets', name: "Assassin's Goblets", kind: 'passive',
    charges: 0, uses: null, size: 'normal',
    effect: 'A pair of fragile wine flutes. Any liquid poured into one is swapped with the other.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-babbleflask', name: 'Babbleflask', kind: 'consumable',
    charges: 0, uses: 2, size: 'normal',
    effect: "A foreign language is automatically understood and can be spoken back with fluency, so long as the drinker's native tongue is neither spoken nor heard.",
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-barbed-epaulets', name: 'Barbed Epaulets', kind: 'passive',
    charges: 0, uses: null, size: 'normal', armor: 1,
    effect: 'Spiked shoulder pads that poison anyone that touches them (STR save or lose consciousness).',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-betterwand', name: 'Betterwand', kind: 'rechargeable',
    charges: 2, uses: null, size: 'normal',
    effect: 'Vibrates with increased intensity when pointed at the best of a series of objects.',
    rechargeText: 'Willingly accept a poor deal or trade while in possession of the wand.',
    rechargeCategory: 'downtime_ritual',
  },
  {
    id: 'relic-bloodmap', name: 'Bloodmap', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'A blank leather parchment that absorbs any blood spilled on its surface before rolling into a tight scroll. Unroll to see a rough map revealing the current location of any remaining blood. The image disappears after a few minutes.',
    rechargeText: 'Pour a pint of your own life essence onto the map, blood for blood. You are deprived until you can rest and eat a Ration.',
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-coin-of-the-father', name: 'Coin of the Father', kind: 'rechargeable',
    charges: 1, uses: null, size: 'petty',
    effect: 'Flip this worthless-looking hunk of flat metal in the air, and it will transform into d100 gold coins. The illusory coins disappear after one hour.',
    rechargeText: 'Carry the coin for three days without spending or earning any money.',
    rechargeCategory: 'time_of_day',
  },
  {
    id: 'relic-dryads-tear', name: "Dryad's Tear", kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'Shatter this crystal to merge with a tree you can touch. You can perceive the goings-on within whatever forest that tree belongs to.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-empathy-rod', name: 'Empathy Rod', kind: 'rechargeable',
    charges: 3, uses: null, size: 'normal',
    effect: 'When two creatures touch this wooden pole at the same time, their physical and emotional states become fully intertwined until they let go.',
    rechargeText: 'Give the rod to a former enemy as a gift. This is a one-way transaction.',
    rechargeCategory: 'downtime_ritual',
  },
  {
    id: 'relic-eyestone', name: 'Eyestone', kind: 'rechargeable',
    charges: 3, uses: null, size: 'normal',
    effect: 'Choose an object created by living creatures. You can sense the nearest example.',
    rechargeText: 'Place in a bucket of rainwater overnight.',
    rechargeCategory: 'weather_nature',
  },
  {
    id: 'relic-falconstone', name: 'Falconstone', kind: 'rechargeable',
    charges: 3, uses: null, size: 'normal',
    effect: 'Perceive the world through the eyes and ears of a nearby bird of prey. You feel whatever it feels but have no control over it.',
    rechargeText: 'Kill and eat a common quarry, cooking the meat alongside the stone.',
    rechargeCategory: 'downtime_ritual',
  },
  {
    id: 'relic-footpads-friend', name: "Footpad's Friend", kind: 'passive',
    charges: 0, uses: null, size: 'normal',
    effect: 'Soft leather shoes that adapt to fit any foot size. Leave behind footprints that scatter and turn in a confusing manner, making tracking nigh-impossible.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-gate-chalk', name: 'Gate Chalk', kind: 'consumable',
    charges: 0, uses: 1, size: 'petty',
    effect: 'Draw a doorway on any flat surface to open a one-way passage to the Roots. Good luck.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-golden-wheat-paste', name: 'Golden Wheat Paste', kind: 'consumable',
    charges: 0, uses: 2, size: 'normal',
    effect: 'When mixed with water, this substance chemically bonds any two objects.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-gossip-box', name: 'Gossip Box', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'Wind the crank to replay any sound made in the past day in your current location. Each crank goes back one hour.',
    rechargeText: 'Successfully spread one falsehood in the presence of the box.',
    rechargeCategory: 'downtime_ritual',
  },
  {
    id: 'relic-harbingers-bell', name: "Harbinger's Bell", kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'Hang at chest height to ring when danger is imminent.',
    rechargeText: 'Melt and reforge. Each time, roll a d6. On a 1-2, it breaks forever.',
    rechargeCategory: 'downtime_ritual',
  },
  {
    id: 'relic-homunculus-nail', name: 'Homunculus Nail', kind: 'consumable',
    charges: 0, uses: 1, size: 'petty',
    effect: 'Prick a finger with the pointy end and hammer into any small object to form a loyal servant [3 HP, 4 STR, 13 DEX, 5 WIL] completely devoted to you. If not destroyed, it will outlive you.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-honest-earworm', name: 'Honest Earworm', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'A foul-smelling, pinky-sized worm that feeds on earwax by crawling into the ear canal of a sleeping person. The victim then loses the ability to lie for 1d4 hours.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-jar-of-ants', name: 'Jar of Ants', kind: 'passive',
    charges: 0, uses: null, size: 'normal', detachment: true,
    effect: 'Break to release a colony of fire ants [6 HP, 2 STR, 10 DEX, 1 WIL, bite (d10), detachment]. Consumes a ration every two days.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-last-breath', name: 'Last Breath', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal', weaponDie: 'd6',
    effect: 'A chipped short sword of dubious quality. Drive into the earth to form a crystal dome that encircles and immobilizes the wielder. The dome is impenetrable by mundane means, and shatters once the sword is lifted again.',
    rechargeText: "Deliver a killing blow with the sword, absorbing the dying victim's soul into the blade. There is a cunning intelligence within that speaks to the wielder, forever asking for more souls, more!",
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-lightsucker-candle', name: 'Lightsucker Candle', kind: 'consumable',
    charges: 0, uses: 3, size: 'normal',
    effect: 'Once lit, this black tallow wax sheds darkness rather than light, even in the brightest of days.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-lovers-covenant', name: "Lover's Covenant", kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'A bottle of red-tinted ink, a broken heart emblazoned on the front. Write up a contract of any length. Any who sign are bound to obey by penalty of death.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-mace-of-the-kingslayer', name: 'Mace of the Kingslayer', kind: 'rechargeable',
    charges: 2, uses: null, size: 'normal', weaponDie: 'd8',
    effect: 'Hold the weapon aloft and shout an order or declaration. Any who fail a WIL save must obey, against their better judgment.',
    rechargeText: 'Deliver a fatal blow to the leader of a group or faction.',
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-moth-mirror', name: 'Moth Mirror', kind: 'passive',
    charges: 0, uses: null, size: 'bulky',
    effect: 'A full-length, double-sided glass mirror. Step into the mirror to be transported to another mirror you know. You come out of the other side as an enormous swarm of buzzing moths, striking those around you with paralysis (WIL save to avoid) as they gaze upon you in horror. You can revert to your normal form at will. The mirror only operates in one direction.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-muffle-dust', name: 'Muffle Dust', kind: 'consumable',
    charges: 0, uses: 2, size: 'normal',
    effect: 'A pouch of fine dust that muffles all sound in a 40ft radius when scattered.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-nightstone', name: 'Nightstone', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: "Rare moon-shaped stones dredged from underwater caves and jungle dolines. Swallow whole to relieve all Fatigue and deprivation as if you had a good night's sleep and a good meal. The stone will eventually pass through your system. It isn't fun.",
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-obliteration-scroll', name: 'Obliteration Scroll', kind: 'consumable',
    charges: 0, uses: 1, size: 'petty',
    effect: 'A single-page document filled with gibberish. Sign anywhere on the page to remove any knowledge of your existence from this plane of reality. No one will know or remember you, and any references to your name or lineage will vanish. The scroll disappears in a puff of smoke that smells faintly of sulfur.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-parliaments-promise', name: "Parliament's Promise", kind: 'passive',
    charges: 0, uses: null, size: 'normal', armor: 1,
    effect: "A helmet in the form of an owl's head. Its wearer can twist their head around like an owl and can see in darkness with perfect clarity. While wearing the helm, the wearer loses the ability to speak, uttering only the simplest of cooing noises.",
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-phoenix-ash', name: 'Phoenix Ash', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'Sprinkle over a corpse to resurrect the deceased. They return with full health but no memory of their past life.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-ring-of-the-snake', name: 'Ring of the Snake', kind: 'rechargeable',
    charges: 1, uses: null, size: 'petty',
    effect: 'A wrought-iron serpent ring. Place it on your finger and fall into a sleep so deep that most will think you are dead. If the ring is removed, you will awaken feeling refreshed. Otherwise, the effect will wear off after one month.',
    rechargeText: 'Bury the ring with a corpse. A month later, exhume the corpse and retrieve it.',
    rechargeCategory: 'location_immersion',
  },
  {
    id: 'relic-roc-feather', name: 'Roc Feather', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'Hold while falling to float safely to the ground from any height.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-skull-whistle', name: 'Skull Whistle', kind: 'rechargeable',
    charges: 3, uses: null, size: 'normal',
    effect: 'Produces a chilling scream that forces any who hear it (including the blower) to make a WIL save or become temporarily incapacitated.',
    rechargeText: 'Feed the instrument a clump of human hair pulled from a living skull.',
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-soul-clump', name: 'Soul Clump', kind: 'passive',
    charges: 0, uses: null, size: 'normal',
    effect: 'A hard, fist-sized ball covered in small bumps. When rolled on a flat surface, it collects any objects smaller than its current mass, which subsequently increases as more items are attached to its surface. Only living creatures are immune.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-spystone', name: 'Spystone', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'A smooth, flat stone that is slightly warm to the touch. Squeeze to record audio in a 40ft radius. Squeeze again to play it back, as many times as you like.',
    rechargeText: 'To record a new sound, skip the rock at least three times on a body of water and recover it.',
    rechargeCategory: 'location_immersion',
  },
  {
    id: 'relic-sticky-rope', name: 'Sticky Rope', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'A 100ft rope that can stick to any surface.',
    rechargeText: 'Cut off 10ft of rope, which then withers away.',
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-stone-eater', name: 'Stone Eater', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'A rodent-sized centipede that consumes and digests stone, capable of cutting a small tunnel in under an hour. It can be used more than once, but only if you can catch it (DEX 18).',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-stonewax-gum', name: 'Stonewax Gum', kind: 'consumable',
    charges: 0, uses: 3, size: 'petty',
    effect: 'Chew, then spit. The gum will harden and stretch, making a perfect, unbreakable seal.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-sponge-army', name: 'Sponge Army', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal', detachment: true,
    effect: 'A dozen miniature soldiers made of carved sea sponges. When splashed with water, they grow to full size [8 HP, 6 STR, 13 DEX, 5 WIL, hardened sponge (d6), detachment] and follow the orders of the person they see until they are destroyed or dry out completely (about 10 minutes).',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-tupshead-crown', name: 'Tupshead Crown', kind: 'passive',
    charges: 0, uses: null, size: 'bulky', armor: 1, weaponDie: 'd6+d6',
    effect: "A beautifully rendered ram's head helm wrought from tough alpine oak. The horns can be used as weapons (d6+d6).",
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-veilsilk-grip', name: 'Veilsilk Grip', kind: 'rechargeable',
    charges: 1, uses: null, size: 'petty',
    effect: 'A hand wearing this glove can phase through solid objects.',
    rechargeText: 'Snip off one of the fingers.',
    rechargeCategory: 'combat_sacrifice',
  },
  {
    id: 'relic-voice-of-the-mountain', name: 'Voice of the Mountain', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'A rough pebble imbued with the essence of a mountain spirit. Crush to call forth an earthquake or similar natural disaster. Do not expect to be spared.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-ward-stone', name: 'Ward Stone', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: 'A flat, unassuming river stone notched with faded symbols. Smash to release a silvery powder in a 20ft radius that pacifies anyone who breathes it.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-whispergale', name: 'Whispergale', kind: 'consumable',
    charges: 0, uses: 1, size: 'normal',
    effect: "A balloon-shaped plant that captures a spoken message and delivers it to a location within a day's walk.",
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-whistle-rope', name: 'Whistle-Rope', kind: 'passive',
    charges: 0, uses: null, size: 'normal',
    effect: '15ft of highly flexible leather. Swirl in the air to generate a powerful subsonic effect that drives away wildlife. Also works underwater.',
    rechargeText: null, rechargeCategory: null,
  },
  {
    id: 'relic-wonder-bar', name: 'Wonder Bar', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: 'Pressing the switch on the side of this iron bar freezes it in place, even in midair. Once frozen, it cannot be moved by any force until the switch is depressed.',
    rechargeText: 'Hold the bar with both hands without letting go for one continuous hour (WIL save to succeed). You can make only one attempt each day.',
    rechargeCategory: 'time_of_day',
  },
  {
    id: 'relic-wraith-lantern', name: 'Wraith Lantern', kind: 'rechargeable',
    charges: 1, uses: null, size: 'normal',
    effect: "Write someone's name onto its glass, and the name will disappear. The lantern reveals a path to their current location, visible only to the holder (day or night).",
    rechargeText: 'Kill the last person found with the help of the lantern, trapping their spirit inside. The lantern must be nearby when they are killed.',
    rechargeCategory: 'combat_sacrifice',
  },
];
