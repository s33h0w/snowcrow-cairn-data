// Cairn 2e static Marketplace catalog (pure static data, R6-guarded, 0 CJK).
// Source: players-guide/marketplace.md @ 6cec052c (CC BY-SA 4.0).
// Covers Armor, Weapons, Transport, Upkeep & Recovery, and Gear (Hirelings recruitment excluded).
import type { Die } from '../../../server/engine/types';
import type { ItemSize } from '../types';

export type MarketplaceCategory = 'armor' | 'weapon' | 'transport' | 'upkeep' | 'gear';

export interface MarketplaceEntry {
  /** Stable kebab-case id (e.g. 'mkt-long-sword', 'mkt-oil-can', 'mkt-medical-healing'). */
  id: string;
  name: string;
  /** Lowercase English synonyms and aliases for exact lookup. */
  aliases?: readonly string[];
  category: MarketplaceCategory;
  price: number;
  /** True for non-inventory services (Room & Board, Medical Healing, Carriage Seat, Ship's Passage, Stable & Feed). */
  isService?: boolean;
  size?: ItemSize;
  armor?: number;
  weaponDie?: Die;
  count?: number;
  /** Extra backpack slot capacity granted while carried (Cart +4, Horse +4, Mule +6, Wagon +8). */
  slotBonus?: number;
  tags?: readonly string[];
}

export const MARKETPLACE_ENTRIES: readonly MarketplaceEntry[] = [
  // Armor (6)
  { id: 'mkt-shield', name: 'Shield', aliases: ['wooden shield', 'buckler', 'round shield', 'iron shield', 'steel shield', 'oak shield', 'heavy shield'], category: 'armor', price: 10, size: 'normal', armor: 1 },
  { id: 'mkt-helmet', name: 'Helmet', aliases: ['helm', 'steel helmet', 'iron helmet', 'iron helm', 'steel helm'], category: 'armor', price: 10, size: 'normal', armor: 1 },
  { id: 'mkt-gambeson', name: 'Gambeson', aliases: ['padded leather', 'padded leather armor', 'padded armor', 'leather armor', 'leather jerkin', 'boiled leather'], category: 'armor', price: 15, size: 'normal', armor: 1 },
  { id: 'mkt-brigandine', name: 'Brigandine', aliases: ['brigandine armor', 'studded leather', 'scale armor'], category: 'armor', price: 20, size: 'bulky', armor: 1 },
  { id: 'mkt-chainmail', name: 'Chainmail', aliases: ['chain mail', 'chainmail armor', 'chain mail armor', 'mail armor', 'mail shirt', 'hauberk'], category: 'armor', price: 40, size: 'bulky', armor: 2 },
  { id: 'mkt-plate', name: 'Plate', aliases: ['plate armor', 'plate mail', 'full plate', 'full plate armor', 'full plate mail', 'heavy plate', 'steel plate', 'suit of plate', 'suit of plate armor', 'suit of full plate'], category: 'armor', price: 60, size: 'bulky', armor: 3 },

  // Weapons (6 table rows expanded to 15 named weapons)
  { id: 'mkt-dagger', name: 'Dagger', aliases: ['knife'], category: 'weapon', price: 5, size: 'normal', weaponDie: 'd6' },
  { id: 'mkt-cudgel', name: 'Cudgel', aliases: ['club'], category: 'weapon', price: 5, size: 'normal', weaponDie: 'd6' },
  { id: 'mkt-sickle', name: 'Sickle', category: 'weapon', price: 5, size: 'normal', weaponDie: 'd6' },
  { id: 'mkt-staff', name: 'Staff', aliases: ['quarterstaff'], category: 'weapon', price: 5, size: 'normal', weaponDie: 'd6' },
  { id: 'mkt-spear', name: 'Spear', category: 'weapon', price: 10, size: 'normal', weaponDie: 'd8' },
  { id: 'mkt-sword', name: 'Sword', aliases: ['short sword', 'shortsword', 'arming sword'], category: 'weapon', price: 10, size: 'normal', weaponDie: 'd8' },
  { id: 'mkt-mace', name: 'Mace', category: 'weapon', price: 10, size: 'normal', weaponDie: 'd8' },
  { id: 'mkt-axe', name: 'Axe', aliases: ['hand axe', 'battle axe', 'battleaxe'], category: 'weapon', price: 10, size: 'normal', weaponDie: 'd8' },
  { id: 'mkt-flail', name: 'Flail', category: 'weapon', price: 10, size: 'normal', weaponDie: 'd8' },
  { id: 'mkt-halberd', name: 'Halberd', category: 'weapon', price: 20, size: 'bulky', weaponDie: 'd10' },
  { id: 'mkt-war-hammer', name: 'War Hammer', aliases: ['warhammer'], category: 'weapon', price: 20, size: 'bulky', weaponDie: 'd10' },
  { id: 'mkt-long-sword', name: 'Long Sword', aliases: ['longsword', 'greatsword', 'two-handed sword'], category: 'weapon', price: 20, size: 'bulky', weaponDie: 'd10' },
  { id: 'mkt-sling', name: 'Sling', category: 'weapon', price: 5, size: 'normal', weaponDie: 'd6' },
  { id: 'mkt-bow', name: 'Bow', aliases: ['shortbow', 'longbow'], category: 'weapon', price: 20, size: 'bulky', weaponDie: 'd6' },
  { id: 'mkt-crossbow', name: 'Crossbow', category: 'weapon', price: 30, size: 'bulky', weaponDie: 'd8' },

  // Transport (6)
  { id: 'mkt-cart', name: 'Cart', aliases: ['handcart'], category: 'transport', price: 30, size: 'bulky', slotBonus: 4, tags: ['+4 slots'] },
  { id: 'mkt-wagon', name: 'Wagon', category: 'transport', price: 200, size: 'bulky', slotBonus: 8, tags: ['+8 slots', 'slow'] },
  { id: 'mkt-horse', name: 'Horse', aliases: ['riding horse'], category: 'transport', price: 75, size: 'petty', slotBonus: 4, tags: ['+4 slots'] },
  { id: 'mkt-mule', name: 'Mule', aliases: ['donkey'], category: 'transport', price: 30, size: 'petty', slotBonus: 6, tags: ['+6 slots', 'slow'] },
  { id: 'mkt-carriage-seat', name: 'Carriage Seat', aliases: ['carriage fare'], category: 'transport', price: 5, isService: true },
  { id: 'mkt-ships-passage', name: "Ship's Passage", aliases: ['ships passage', 'ship passage', 'boat passage'], category: 'transport', price: 10, isService: true },

  // Upkeep & Recovery (6)
  { id: 'mkt-room-and-board', name: 'Room & Board', aliases: ['room and board', 'lodging', 'inn room'], category: 'upkeep', price: 10, isService: true },
  { id: 'mkt-private-room-and-board', name: 'Private Room & Board', aliases: ['private room and board', 'private room'], category: 'upkeep', price: 35, isService: true },
  { id: 'mkt-stable-and-feed', name: 'Stable & Feed', aliases: ['stable and feed', 'stabling'], category: 'upkeep', price: 5, isService: true },
  {
    id: 'mkt-medical-healing',
    name: 'Medical Healing',
    aliases: [
      'medical care',
      'healer',
      'physician',
      'surgery',
      'healing',
      'treatment',
      'medical treatment',
      'healer treatment',
      'clinic treatment',
      'apothecary treatment',
      'restore strength',
      'herbal draught',
    ],
    category: 'upkeep',
    price: 50,
    isService: true,
  },
  { id: 'mkt-rations', name: 'Rations', aliases: ['ration', 'trail rations'], category: 'upkeep', price: 10, size: 'normal', count: 3 },
  { id: 'mkt-animal-feed', name: 'Animal Feed', aliases: ['fodder', 'livestock feed'], category: 'upkeep', price: 5, size: 'bulky', count: 3 },

  // Gear (47)
  { id: 'mkt-air-bladder', name: 'Air Bladder', aliases: ['diving bladder', 'breathing bladder'], category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-antitoxin', name: 'Antitoxin', category: 'gear', price: 20, size: 'normal', count: 1 },
  { id: 'mkt-bandages', name: 'Bandages', aliases: ['bandage'], category: 'gear', price: 30, size: 'normal', count: 3 },
  { id: 'mkt-bathing-goods', name: 'Bathing Goods', aliases: ['soap', 'perfume'], category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-book', name: 'Book', category: 'gear', price: 50, size: 'normal' },
  { id: 'mkt-caltrops', name: 'Caltrops', category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-card-deck', name: 'Card Deck', aliases: ['playing cards'], category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-chain', name: 'Chain (10ft)', aliases: ['chain', 'chains', 'chains (10ft)'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-chalk', name: 'Chalk', category: 'gear', price: 1, size: 'petty' },
  { id: 'mkt-chest', name: 'Chest', category: 'gear', price: 25, size: 'normal' },
  { id: 'mkt-chisel', name: 'Chisel', category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-common-agents', name: 'Common Agents', aliases: ['glue', 'grease'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-common-tools', name: 'Common Tools', aliases: ['hammer', 'mallet', 'spade', 'shovel', 'pick', 'pickaxe', 'pincers', 'tongs'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-crowbar', name: 'Crowbar', aliases: ['prybar', 'pry bar'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-compass', name: 'Compass', category: 'gear', price: 75, size: 'normal' },
  { id: 'mkt-complex-instruments', name: 'Complex Instruments', aliases: ['bagpipes', 'fiddle'], category: 'gear', price: 50, size: 'normal' },
  { id: 'mkt-containers', name: 'Containers', aliases: ['sack', 'waterskin', 'leather waterskin'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-cooking-gear', name: 'Cooking Gear', aliases: ['pots', 'utensils'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-costume-gear', name: 'Costume Gear', aliases: ['face paint', 'disguise'], category: 'gear', price: 15, size: 'normal' },
  { id: 'mkt-dowsing-rod', name: 'Dowsing Rod', category: 'gear', price: 15, size: 'normal' },
  { id: 'mkt-expeditionary-gear', name: 'Expeditionary Gear', aliases: ['climbing spikes', 'pulley', 'iron spikes', 'spikes', 'pitons'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-fire-oil', name: 'Fire Oil', category: 'gear', price: 10, size: 'normal', count: 1 },
  { id: 'mkt-fishing-rod', name: 'Fishing Rod', category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-games', name: 'Games', aliases: ['dice'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-gloves', name: 'Gloves', category: 'gear', price: 20, size: 'petty' },
  { id: 'mkt-grappling-hook', name: 'Grappling Hook', category: 'gear', price: 25, size: 'normal' },
  { id: 'mkt-lantern', name: 'Lantern', category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-mirror', name: 'Mirror', category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-net', name: 'Net', category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-oil-can', name: 'Oil Can', aliases: ['lamp oil', 'lantern oil', 'oil flask'], category: 'gear', price: 10, size: 'normal', count: 6 },
  { id: 'mkt-outdoor-comfort', name: 'Outdoor Comfort', aliases: ['blanket', 'hammock'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-parchment', name: 'Parchment', category: 'gear', price: 10, size: 'normal', count: 3 },
  { id: 'mkt-pole', name: 'Pole (10ft)', aliases: ['pole', '10ft pole'], category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-repellent', name: 'Repellent', aliases: ['wolfsbane', 'mugwort'], category: 'gear', price: 10, size: 'normal', count: 3 },
  { id: 'mkt-rope', name: 'Rope (25ft)', aliases: ['rope', '25ft rope', 'rope, 50ft', '50ft rope', 'rope (50ft)'], category: 'gear', price: 5, size: 'normal' },
  { id: 'mkt-sedative', name: 'Sedative', category: 'gear', price: 30, size: 'normal', count: 1 },
  { id: 'mkt-sewing-kit', name: 'Sewing Kit', category: 'gear', price: 20, size: 'normal' },
  { id: 'mkt-simple-instruments', name: 'Simple Instruments', aliases: ['pipes', 'lute'], category: 'gear', price: 10, size: 'normal' },
  { id: 'mkt-smoking-pipe', name: 'Smoking Pipe', aliases: ['pipe'], category: 'gear', price: 15, size: 'petty' },
  { id: 'mkt-specialized-tools', name: 'Specialized Tools', aliases: ['ink', 'quill and ink'], category: 'gear', price: 20, size: 'normal' },
  { id: 'mkt-spiked-boots', name: 'Spiked Boots', category: 'gear', price: 15, size: 'normal' },
  { id: 'mkt-spyglass', name: 'Spyglass', category: 'gear', price: 40, size: 'normal' },
  { id: 'mkt-tent', name: 'Tent', category: 'gear', price: 20, size: 'bulky' },
  { id: 'mkt-thieving-tools', name: 'Thieving Tools', aliases: ['lockpick', 'lockpicks', 'metal file'], category: 'gear', price: 25, size: 'normal' },
  { id: 'mkt-torch', name: 'Torch', aliases: ['torches'], category: 'gear', price: 5, size: 'normal', count: 3 },
  { id: 'mkt-trap', name: 'Trap', category: 'gear', price: 35, size: 'normal', tags: ['d6 STR damage'] },
  { id: 'mkt-whistle', name: 'Whistle', category: 'gear', price: 15, size: 'petty' },
  { id: 'mkt-wilderness-clothes', name: 'Wilderness Clothes', aliases: ['poncho', 'cloak'], category: 'gear', price: 15, size: 'petty' },
];
