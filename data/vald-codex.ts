// Cairn 2e Vald World Codex & Background Expertise static data (CC BY-SA 4.0, pure static data, R6-guarded).
// Source: players-guide/vald.md, wardens-guide/vald.md, wardens-guide/creating-backgrounds.md @ 6cec052c5fb7820d4b2b0d697046f837c68f7800.
// Pure English ASCII only (0 CJK across every byte). Consumed by Wave 2 Vald/Expertise guidance and reference projection.

export const BACKGROUND_EXPERTISE: Readonly<Record<string, string>> = {
  aurifex: 'Aurifex: alchemical reagents, metallurgical alloys, unstable concoctions, furnace craft, and detecting alchemical patterns or Gates.',
  'barber-surgeon': 'Barber-Surgeon: field triage, suturing, bone-setting, poultices, toxins, anatomy, and recognizing mundane maladies or poisons.',
  'beast-handler': 'Beast Handler: reading animal body language, calming or tracking beasts, handling livestock and mounts, and identifying spoor.',
  bonekeeper: 'Bonekeeper: funerary rites, barrows and tombs, identifying undead traits, skeletal forensics, and navigating ossuaries.',
  cutpurse: 'Cutpurse: picking mundane locks and latches with tools, sleight of hand, street argot, urban rooftops, and assessing fences or valuables.',
  fieldwarden: 'Fieldwarden: rural defense, perimeter patrols, traps and snares, weather signs, crop lore, and coordinating village watch.',
  fletchwind: 'Fletchwind: archery, bowyer and fletcher craft, wind reading, long-range scouting, and tracking through woodland.',
  foundling: 'Foundling: liminal thresholds, Fae customs and taboos, strange folk charms, and sensing unnatural glamor or woodland signs.',
  'fungal-forager': 'Fungal Forager: subterranean and damp-wood fungi, spores, luminescence, subterranean foraging, and underground moisture cues.',
  greenwise: 'Greenwise: woodland flora, toxic herbs, sap and resin lore, Heartseed and briar navigation, and safe botanical harvesting.',
  'half-witch': 'Half-Witch: folk curses, wards, Wood taboos, spirit bargains, herbal charms, and interpreting uncanny omens.',
  hexenbane: 'Hexenbane: hunting witches and corrupted spirits, recognizing profane seals, iron wards, and interrogating suspects.',
  jongleur: 'Jongleur: folk songs, gossip, local rumors, sleight performance, impersonation, and defusing tavern hostility.',
  kettlewright: 'Kettlewright: tinkering, metalwork, rigging pulleys and levers, patching armor or gear, and judging mechanical traps.',
  marchguard: 'Marchguard: borderlands vigilance, forced marches, military formations, defensive fortifications, and hostile frontier survival.',
  mountebank: 'Mountebank: fast talk, forged credentials, confidence games, reading gullibility, and improvising convincing disguises.',
  outrider: 'Outrider: caravan escort, horsemanship, trail reconnaissance, ambush spotting, and long-haul road logistics.',
  prowler: 'Prowler: woodcraft, silent stalking, camouflage, wilderness tracking, and navigating dense forests without losing bearings.',
  'rill-runner': 'Rill Runner: rivercraft, fords, tides, currents, boat handling, smuggling along waterways, and reading coastal hazards.',
  scrivener: 'Scrivener: ancient scripts, older forms of the common tongue, archival records, cartography, and deciphering carved inscriptions.',
};

export interface ValdCodexData {
  readonly settingName: string;
  readonly calendarYear: number;
  readonly principles: readonly string[];
  readonly faiths: readonly { readonly name: string; readonly summary: string }[];
  readonly factions: readonly { readonly name: string; readonly summary: string }[];
  readonly orderOfNineRanks: readonly string[];
  readonly realms: readonly { readonly name: string; readonly summary: string }[];
  readonly calendar: {
    readonly daysPerWeek: number;
    readonly weeksPerMonth: number;
    readonly monthsPerYear: number;
    readonly seasons: readonly string[];
    readonly daysOfWeek: readonly string[];
    readonly months: readonly string[];
    readonly leapWeekName: string;
  };
}

export const VALD_WORLD_ANCHORS: ValdCodexData = {
  settingName: 'Vald',
  calendarYear: 7728,
  principles: [
    'Keep it small: adventures unfold in villages, frontier towns, forests, and the margins of the realm.',
    'Keep it local: distant rulers and the Cities are far-off, dim powers.',
    'Most people are recognizably human, though some carry a drop of Fae blood.',
    'Distance matters: villages lie within a day walk; camping is a last resort.',
    'Language matters: common speech frays across distance; older written forms survive in ruins.',
    'There is only one Wood, encompassing all forests; it is neither Good nor Evil and protects itself.',
    'The Wood is a porous dungeon with vertical paths and hazards.',
    'The Roots are an alien underground realm where time, logic, and matter obey strange laws.',
    'Magic is rare and perilous: Relics and Spellbooks are poorly understood and risk self-destruction.',
    'Relics originate in the Roots and cannot be crafted by mortals, only recovered.',
    'Monsters and strange creatures do not obey mortal rules.',
  ],
  faiths: [
    {
      name: 'Tideborn',
      summary: 'Worshippers of Rivulus, god of rivers and lakes, led by the Aqua Primaris; initiated by ritual drowning and allied with the House of Burgesses.',
    },
    {
      name: 'The White Raven',
      summary: 'Also called the Flock; wood-edge devotees bearing white bird tattoos who revere the Wood and the Woodwose and distrust organized clergy.',
    },
    {
      name: 'The Five-Pointed Star',
      summary: 'An ancient star-mapping faith with temples in major towns and a hardline splinter order called the Bleeding Star.',
    },
  ],
  factions: [
    {
      name: 'The House of Burgesses',
      summary: 'Land-owning lords and ladies of the Cities, ambitious and fractured by petty rivalries, openly cordial with the Tideborn.',
    },
    {
      name: 'The Order of Nine',
      summary: 'Wealthy consortium of merchants and scholars hunting Relics and paying handsomely for Gate lore; they despise Spellbooks and keep spies everywhere.',
    },
    {
      name: 'The Marchguard',
      summary: 'Oath-bound border wardens answering to no king or faith; Bloodhounds hunt deserters, and they maintain an uneasy truce with the Wood.',
    },
  ],
  orderOfNineRanks: ['Lector (Junior / High)', 'Keeper', 'Archivist (Grand Archivist)', 'Chamberlain', 'Inquisitor (The Three)'],
  realms: [
    {
      name: 'The Wood',
      summary: 'A single living forest spirit anchored by Heart Trees grown from Heartseeds and defended by the bone-and-plant Woodwose.',
    },
    {
      name: 'The Neighbors',
      summary: 'Tall, ice-pale Fae of the liminal threshold; sterile, bound to alien bargains, source of Spellbook spirits, and terrified of the Roots and Gates.',
    },
    {
      name: 'The Roots and Gates',
      summary: 'Vast sunless caverns beneath Vald entered through ancient Gates that require a key or alchemical pattern and can never be shut once opened.',
    },
  ],
  calendar: {
    daysPerWeek: 6,
    weeksPerMonth: 4,
    monthsPerYear: 12,
    seasons: ['Dead', 'Dry', 'Wet', 'Harvest'],
    daysOfWeek: ['Market Day', 'Garden Day', 'Song Day', 'Tithe Day', 'Bathing Day', 'Resting Day'],
    months: ['Mourning', 'Silence', 'Veil', 'Sunrise', 'Bright', 'Ashfall', 'Flood', 'Highwater', 'Rise', 'Quell', 'Bane', 'Sunset'],
    leapWeekName: 'Reclamation',
  },
};
