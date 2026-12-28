// Cairn 2e mundane treasure catalog (pure static data, R6-guarded, 0 CJK).
// Non-magical antiquities and bulky wealth grounded in PG p.31 ("Treasure is almost always bulky").

export interface MundaneTreasureEntry {
  readonly id: string;
  readonly name: string;
  readonly slots: 1 | 2;
  readonly bulky: boolean;
  readonly valueGp: number;
  readonly summary: string;
}

export const MUNDANE_TREASURES: readonly MundaneTreasureEntry[] = [
  // Bulky treasures (14 entries, 2 slots each, 65..160 gp)
  {
    id: 'treasure-coin-strongbox',
    name: 'Ancient Coin Strongbox',
    slots: 2,
    bulky: true,
    valueGp: 160,
    summary: 'An iron-banded cedar coffer packed with hammered silver and gold trade slugs.',
  },
  {
    id: 'treasure-ingot-crate',
    name: 'Stamped Silver Ingot Crate',
    slots: 2,
    bulky: true,
    valueGp: 150,
    summary: 'A narrow pine crate holding assay-stamped silver bars wrapped in oiled burlap.',
  },
  {
    id: 'treasure-reliquary-cask',
    name: 'Gilded Reliquary Cask',
    slots: 2,
    bulky: true,
    valueGp: 140,
    summary: 'A heavy hammered-gold funerary cask inlaid with dark river-garnet cabochons.',
  },
  {
    id: 'treasure-copper-orrery',
    name: 'Dismantled Copper Orrery',
    slots: 2,
    bulky: true,
    valueGp: 130,
    summary: 'A brass-and-copper celestial wheel frame packed in a waxed leather drum.',
  },
  {
    id: 'treasure-ambergris-jar',
    name: 'Sealed Ambergris Jar',
    slots: 2,
    bulky: true,
    valueGp: 120,
    summary: 'A heavy stoneware amphora stoppered with pitch, brimming with fragrant grey ambergris.',
  },
  {
    id: 'treasure-electrum-platter',
    name: 'Hammered Electrum Platter',
    slots: 2,
    bulky: true,
    valueGp: 115,
    summary: 'A broad ceremonial banquet tray chased with old forest-border heraldry.',
  },
  {
    id: 'treasure-jade-tablet',
    name: 'Carved Jade Tablet',
    slots: 2,
    bulky: true,
    valueGp: 110,
    summary: 'A thick slab of pale river jade incised with obsolete land-grant tallies.',
  },
  {
    id: 'treasure-ivory-chest',
    name: 'Inlaid Ivory Game-Chest',
    slots: 2,
    bulky: true,
    valueGp: 105,
    summary: 'A walnut board-chest inlaid with horn and ivory tiles, housing carved bone pieces.',
  },
  {
    id: 'treasure-liturgical-ewer',
    name: 'Silver Liturgical Ewer',
    slots: 2,
    bulky: true,
    valueGp: 95,
    summary: 'A tall fluted basin-and-ewer set wrought from heavy old-mint silver.',
  },
  {
    id: 'treasure-silver-candelabrum',
    name: 'Tarnished Silver Candelabrum',
    slots: 2,
    bulky: true,
    valueGp: 90,
    summary: 'A seven-branched hall stand cast in solid silver, blackened by damp soot.',
  },
  {
    id: 'treasure-tapestry-bolt',
    name: 'Merchant Tapestry Bolt',
    slots: 2,
    bulky: true,
    valueGp: 85,
    summary: 'A rolled length of madder-dyed wool and gold-thread brocade in an oilcloth tube.',
  },
  {
    id: 'treasure-bronze-warhorn',
    name: 'Bronze War-Horn',
    slots: 2,
    bulky: true,
    valueGp: 75,
    summary: 'A curved cast-bronze hunting horn ringed with silver ferrules and boar-tusk bands.',
  },
  {
    id: 'treasure-alabaster-urn',
    name: 'Carved Alabaster Urn',
    slots: 2,
    bulky: true,
    valueGp: 70,
    summary: 'A translucent stone funerary vessel banded in soldered pewter and gilt wire.',
  },
  {
    id: 'treasure-porcelain-amphora',
    name: 'Glazed Porcelain Amphora',
    slots: 2,
    bulky: true,
    valueGp: 65,
    summary: 'A cobalt-glazed trade jar cradled in wicker strapping, prized by town factors.',
  },

  // Compact curios (4 entries, 1 slot each, 35..65 gp)
  {
    id: 'treasure-gemstone-pouch',
    name: 'Uncut Gemstone Pouch',
    slots: 1,
    bulky: false,
    valueGp: 65,
    summary: 'A stitched calfskin pouch of rough beryls, spinels, and river-polished garnets.',
  },
  {
    id: 'treasure-gold-torc',
    name: 'Twisted Gold Torc',
    slots: 1,
    bulky: false,
    valueGp: 55,
    summary: 'A braided gold neck-ring with hammered stag-head terminals.',
  },
  {
    id: 'treasure-amber-cameo',
    name: 'Baltic Amber Cameo Box',
    slots: 1,
    bulky: false,
    valueGp: 45,
    summary: 'A tin-lined rosewood box holding three carved honey-amber portrait plaques.',
  },
  {
    id: 'treasure-coral-sealcase',
    name: 'Carved Coral Seal-Case',
    slots: 1,
    bulky: false,
    valueGp: 35,
    summary: 'A red-coral cylinder fitted with brass caps and a merchant-guild wax stamp.',
  },
];
