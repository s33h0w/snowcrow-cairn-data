// Cairn 2e Bestiary data (pure static data, zero runtime dependencies).
// Source: wardens-guide/bestiary.md @ 6cec052c (CC BY-SA 4.0).
// Contains factual data only: 84 monster stat blocks + 20 Monster Categories groups (GROUPS).
// Runtime converters (monsterToEnemy/parseDice) live in runtime/bestiary.ts; encounter policy lives in data/encounter-policy.ts.
//
// L2 reconciliation (tests/engine/l2-rulebook/rulebook.ts):
//   - Stat line format: `N HP[, N Armor], N STR, N DEX, N WIL, <attack> (dN)[ or/and <attack> (dN)]`.
//   - 84 stat blocks = 83 grouped monsters + Sphinx (has a stat block, omitted from upstream d20 table).
//   - Roc appears in the Avian category without a core stat block -> ROC_NO_STAT_BLOCK allowlist.
//   - Hydra belongs to both Lizard and Mythical, matching upstream GROUPS.
//
// Outlier notes:
//   1. Multi-attack `or` (Bandit/Centaur/Goblin/Skeleton) and `,` (Burrowing Horror/Hellhound/Kobold/Manticore/
//      Minotaur/Naga/Owlbear/Sphinx/Warp Panther/Werewolf/Wood Troll/Troll) -> split into separate entries.
//   2. blast (8: Burrowing Horror/Creeping Vines/Hellhound/Hydra/Mind Lasher/Sphinx/Treant/Warp Panther) -> attack.blast.
//   3. ignores armor (2: Shadow/Unicorn) -> recorded in traits as 'ignores armor'.
//   4. Missing Armor on stat line -> defaults to 0.
//   5. Trailing `_detachment_` (10: Bone Construct/Green Dragon/Griffon/Hydra/Killer Bees/Purple Worm/
//      Shambling Mound/Sky Giant/Storm Giant/Titan) -> recorded in traits as 'detachment'.
//   6. No attacks (3: Boggart/Pixie/Will-o-Wisp) -> attacks = [].
//   7. Mechanical trait keywords (Loyal/Wail/Gaze/Critical Damage, etc.) are preserved verbatim in traits (P1).

/** Monster attack (dice token such as 'd6' or 'd8+d8', matching upstream markdown). */
export interface MonsterAttack {
  name: string;
  /** Dice expression token ('d6' / 'd8+d8' / 'd10+d10'); parsed into Die[] by monsterToEnemy. */
  dice: string;
  /** Area-effect blast tag (retained for future blast resolution). */
  blast?: boolean;
}

/** Bestiary monster stat block (84 entries; group is omitted for ungrouped Sphinx). */
export interface Monster {
  /** Stable kebab-case id referenced by GROUPS. */
  id: string;
  /** Display name matching upstream H2 headings and rulebook [WG] titles. */
  name: string;
  /** Monster Categories group name (omitted for Sphinx; Hydra records its first group, dual listing in GROUPS). */
  group?: string;
  hp: number;
  /** 0-3; defaults to 0 when omitted from the stat line. */
  armor: number;
  str: number;
  dex: number;
  wil: number;
  attacks: MonsterAttack[];
  /** Re-expressed trait bullets plus 'detachment' / 'ignores armor' tags. */
  traits: string[];
}

// 84 stat blocks (upstream markdown alphabetical order).
export const MONSTERS: Monster[] = [
  {
    id: 'acolyte', name: 'Acolyte', group: 'Humanoid', hp: 4, armor: 1, str: 8, dex: 11, wil: 14,
    attacks: [{ name: 'ceremonial dagger', dice: 'd6' }],
    traits: [
      'Holy servants bound to a particular deity. Typically travel in groups of four or more.',
      'Carry a holy symbol (Ward once per day).',
    ],
  },
  {
    id: 'aranea', name: 'Aranea', group: 'Insectoid', hp: 6, armor: 0, str: 13, dex: 12, wil: 15,
    attacks: [{ name: 'bite', dice: 'd8' }],
    traits: [
      'Enormous spiders with greenish-black skin and large brains. Can shape shift into human form at will.',
      'Conduct their magical research in dark, web-filled caverns. Carry the Charm and Command spellbooks at all times.',
      'Fire damage against Aranea is enhanced.',
    ],
  },
  {
    id: 'bandit', name: 'Bandit', group: 'Humanoid', hp: 4, armor: 1, str: 12, dex: 12, wil: 9,
    attacks: [{ name: 'short sword', dice: 'd6' }, { name: 'short bow', dice: 'd6' }],
    traits: [
      'Outlaws who raid settlements, attack ships, or ambush travelers. Groups of four or more are a detachment.',
      'A detachment always travels with one leader wearing chain mail or similar (2 Armor) and a long sword (d10) or crossbow (d8).',
      'Loyal: When testing Morale, save using the leader’s WIL (13). If the leader dies, the others will flee.',
    ],
  },
  {
    id: 'banshee', name: 'Banshee', group: 'Mythical', hp: 8, armor: 0, str: 6, dex: 12, wil: 15,
    attacks: [{ name: 'ghostly touch', dice: 'd8' }],
    traits: [
      'Incorporeal spirits that linger long after death to haunt the living.',
      'Unharmed by cold, heat, or the elements. Iron weapon damage is enhanced.',
      'Wail: Anyone in earshot must make a WIL save or fall unconscious.',
    ],
  },
  {
    id: 'basilisk', name: 'Basilisk', group: 'Lizard', hp: 10, armor: 1, str: 12, dex: 13, wil: 13,
    attacks: [{ name: 'bite', dice: 'd10' }],
    traits: [
      'Long, serpentine lizards that nest deep below the earth or in brambles just underfoot.',
      'Fighting a Basilisk without meeting its gaze is difficult. (Attacks facing it are impaired.)',
      'Gaze: A target facing the Basilisk is slowly petrified from the bottom up and completely frozen after three rounds. An antidote can be brewed from the Basilisk’s gizzards. The creature’s reflection is harmless.',
    ],
  },
  {
    id: 'blink-dog', name: 'Blink Dog', group: 'Magical', hp: 5, armor: 0, str: 11, dex: 14, wil: 5,
    attacks: [{ name: 'bite', dice: 'd6' }],
    traits: [
      'Teleporting canines in service of a powerful master.',
      'Can phase out of reality at will. Melee attacks against them are impaired.',
    ],
  },
  {
    id: 'blood-elk', name: 'Blood Elk', group: 'Beast', hp: 4, armor: 0, str: 12, dex: 13, wil: 5,
    attacks: [{ name: 'horns', dice: 'd8' }],
    traits: [
      'Born from violence resulting from a greedy or selfish act.',
      'Kill their victims for sustenance, but gains no succor. They are always hungry.',
      'Critical Damage: Gores its victims by ripping out their entrails.',
    ],
  },
  {
    id: 'boggart', name: 'Boggart', group: 'Fey', hp: 3, armor: 0, str: 4, dex: 17, wil: 13,
    attacks: [],
    traits: [
      'Wild, hairy tricksters that prize shiny trinkets above coin.',
      'Boggarts have true names that describe their true nature. Knowing these names gives a person control over them.',
      'Magic: The Boggart can bring objects to life, sow confusion, create magical disguises, use telekinesis, and teleport.',
    ],
  },
  {
    id: 'bone-construct', name: 'Bone Construct', group: 'Construct', hp: 8, armor: 3, str: 15, dex: 5, wil: 3,
    attacks: [{ name: 'sharpened arms', dice: 'd8+d8' }],
    traits: [
      'Gigantic, four-armed constructs made of bone and sorcery.',
      'Mindless guardians that stand ready to attack any creature other than their creator.',
      'detachment',
    ],
  },
  {
    id: 'bugbear', name: 'Bugbear', group: 'Goblinoid', hp: 8, armor: 1, str: 14, dex: 12, wil: 11,
    attacks: [{ name: 'club', dice: 'd8' }],
    traits: [
      'Large, goblin-like creatures covered in fur.',
      'Prefer stealth and trickery to gain an advantage.',
      'Often command parties of like creatures (typically goblins).',
    ],
  },
  {
    id: 'burrowing-horror', name: 'Burrowing Horror', group: 'Insectoid', hp: 6, armor: 1, str: 16, dex: 11, wil: 4,
    attacks: [{ name: 'bite', dice: 'd10' }, { name: 'acid squirt', dice: 'd8', blast: true }],
    traits: [
      'Huge insectoids with multiple legs and shiny black eyes. Subsist from dirt, roots, and flesh.',
      'Burrow just beneath surfaces to ambush unsuspecting creatures.',
      'Critical Damage: Target loses a body part. Roll 1d6. 1: Head, 2-4: Leg, 5-6: Arm.',
    ],
  },
  {
    id: 'cave-locust', name: 'Cave Locust', group: 'Insectoid', hp: 2, armor: 0, str: 6, dex: 12, wil: 3,
    attacks: [{ name: 'bite', dice: 'd6' }],
    traits: [
      'Giant plant-eating crickets that dwell in caves. Immune to most types of poison.',
      'Their natural coloration allows them to blend in with the stone. They emit loud shrieks when threatened.',
    ],
  },
  {
    id: 'centaur', name: 'Centaur', group: 'Hybrid', hp: 6, armor: 1, str: 14, dex: 12, wil: 14,
    attacks: [{ name: 'spear', dice: 'd8' }, { name: 'short bow', dice: 'd6' }],
    traits: [
      'Creatures with the lower body and legs of a horse, but a humanoid upper body.',
      'Rarely found alone, preferring the company of their own.',
    ],
  },
  {
    id: 'cobblehounds', name: 'Cobblehounds', group: 'Construct', hp: 12, armor: 2, str: 14, dex: 1, wil: 8,
    attacks: [{ name: 'bite', dice: 'd10' }],
    traits: [
      'Immobile constructs typically used as guardians to great tombs or artifacts.',
      'Unaffected by mundane persuasion techniques, but love a good bone.',
    ],
  },
  {
    id: 'creeping-vines', name: 'Creeping Vines', group: 'Plant', hp: 8, armor: 0, str: 10, dex: 12, wil: 2,
    attacks: [{ name: 'vines', dice: 'd4', blast: true }],
    traits: [
      'Appear as an inert, typical vine. Attacks passing creatures to use their corpses as fertilizer.',
      'Critical Damage: Target is pulled into the air where they asphyxiate within a few minutes.',
    ],
  },
  {
    id: 'crypt-guardian', name: 'Crypt Guardian', group: 'Undead', hp: 12, armor: 0, str: 12, dex: 11, wil: 14,
    attacks: [{ name: 'ethereal claws', dice: 'd8+d8' }],
    traits: [
      'Animated skeletons clothed in billowing robes. Their eye sockets are hypnotically red. Defend crypts and tombs, but will not attack if left undisturbed.',
      'Non-magical attacks against them are impaired.',
      'Can teleport any target in eyesight to a random room nearby.',
    ],
  },
  {
    id: 'dryad', name: 'Dryad', group: 'Fey', hp: 4, armor: 0, str: 8, dex: 12, wil: 14,
    attacks: [{ name: 'knotted arms', dice: 'd6' }],
    traits: [
      'Shy, protective tree spirits that manifest as beautiful, green-skinned humanoids.',
      'Unable to travel far from the tree they are bound to. They perish if the tree is destroyed.',
      'Befuddle: Target becomes confused, gradually moving further and further away from the host tree. WIL save once per round to break free.',
    ],
  },
  {
    id: 'ettin', name: 'Ettin', group: 'Giant', hp: 10, armor: 0, str: 16, dex: 8, wil: 6,
    attacks: [{ name: 'club', dice: 'd10' }],
    traits: [
      'The two-headed kin of giants. Prefer caves and underground hovels.',
      'Cannot be surprised.',
    ],
  },
  {
    id: 'eye-of-terror', name: 'Eye of Terror', group: 'Extraplanar', hp: 15, armor: 0, str: 9, dex: 8, wil: 16,
    attacks: [{ name: 'bite', dice: 'd8' }],
    traits: [
      'Floating spheres with large mouths, enormous eyes, and several small eyes set atop long stalks.',
      'They are highly intelligent, intensely greedy, and completely insane.',
      'Can cast the following spells at will: Charm, Phobia, Telekinesis, Sleep, Shuffle, Vision. Magic used against them requires a WIL save or it fizzles out.',
    ],
  },
  {
    id: 'frost-elf', name: 'Frost Elf', group: 'Fey', hp: 14, armor: 1, str: 8, dex: 13, wil: 14,
    attacks: [{ name: 'icicle dagger', dice: 'd6' }],
    traits: [
      'Beautiful, amoral, and long-lived.',
      'Resistant to most forms of magic.',
      'Can cast the following spells at will: Sleep, Teleport, Detect Magic.',
    ],
  },
  {
    id: 'gargoyle', name: 'Gargoyle', group: 'Construct', hp: 8, armor: 3, str: 14, dex: 4, wil: 12,
    attacks: [{ name: 'claws', dice: 'd8+d8' }],
    traits: [
      'Magical, slow-moving statues of monstrous winged creatures, typically employed as guards or watchdogs.',
      'Prowl at nights but fear the day, when the sun’s light freezes them in place.',
      'Immune to charms and magical sleep.',
    ],
  },
  {
    id: 'gelatinous-ooze', name: 'Gelatinous Ooze', group: 'Unusual', hp: 8, armor: 1, str: 15, dex: 6, wil: 3,
    attacks: [{ name: 'devouring touch', dice: 'd8' }],
    traits: [
      'Large shapeless masses of transparent jelly. Mindlessly hunt for food in dungeons and underground caverns.',
      'Critical Damage: The target is engulfed, losing d6 STR damage per round until they are consumed.',
    ],
  },
  {
    id: 'ghost', name: 'Ghost', group: 'Undead', hp: 8, armor: 0, str: 14, dex: 12, wil: 15,
    attacks: [{ name: 'life drain', dice: 'd6' }],
    traits: [
      'Incorporeal spirits of the restless dead, vulnerable only to magic and specific anointed rites.',
      'Critical Damage: Target must save WIL or is possessed, acting only on behalf of the ghost’s whims.',
    ],
  },
  {
    id: 'ghoul', name: 'Ghoul', group: 'Undead', hp: 6, armor: 0, str: 14, dex: 8, wil: 3,
    attacks: [{ name: 'elongated claws', dice: 'd6+d6' }],
    traits: [
      'Grey-skinned man-things wearing shredded clothes that crave only the flesh of the living.',
      'Critical Damage: Target is deprived from their necrotic wound, dying in d4 days unless treated by a priest or skilled healer. If the body is not burned it later rises as a Ghoul as well.',
    ],
  },
  {
    id: 'giant-scorpion', name: 'Giant Scorpion', group: 'Insectoid', hp: 8, armor: 1, str: 11, dex: 12, wil: 4,
    attacks: [{ name: 'claws', dice: 'd10+d10' }],
    traits: [
      'Horse-sized arachnids commonly found in dry terrain or caverns.',
      'Critical Damage: The stinger’s poison liquefies the target’s insides for an additional d8 STR damage. The STR loss is permanent.',
    ],
  },
  {
    id: 'gnoll', name: 'Gnoll', group: 'Humanoid', hp: 6, armor: 1, str: 12, dex: 14, wil: 8,
    attacks: [{ name: 'spear', dice: 'd8' }],
    traits: [
      'Ferocious humanoid hyenas spawned from arcane experiments long ago.',
      'Deadly warriors, they attack as a pack (as detachment) or on their own.',
    ],
  },
  {
    id: 'goblin', name: 'Goblin', group: 'Goblinoid', hp: 4, armor: 0, str: 8, dex: 12, wil: 8,
    attacks: [{ name: 'dagger', dice: 'd6' }, { name: 'sling', dice: 'd6' }],
    traits: [
      'Small, grotesque humanoids with skin in earthly tones of green, brown, and grey.',
      'Avoid combat, only attacking when advantageous, using hit-and-run tactics.',
      'Sometimes are found using dire wolves as mounts.',
    ],
  },
  {
    id: 'green-dragon', name: 'Green Dragon', group: 'Behemoth', hp: 12, armor: 2, str: 14, dex: 15, wil: 18,
    attacks: [{ name: 'bite', dice: 'd12' }],
    traits: [
      'Forest-dwelling snakes topped with tall green scales. Collect great hoards of treasure.',
      'Use intelligence and cunning to manipulate the weak into their service.',
      'Chlorine Gas: Anyone nearby must make a DEX save to escape its reach or lose 1d4 STR and becomes deprived.',
      'detachment',
    ],
  },
  {
    id: 'griffon', name: 'Griffon', group: 'Mythical', hp: 7, armor: 0, str: 14, dex: 15, wil: 12,
    attacks: [{ name: 'claws', dice: 'd6+d6' }],
    traits: [
      'Ravenous hybrids, with the head and wings of an eagle and the lower body of a lion.',
      'Can be used as mounts if taken young and properly trained.',
      'Fly and attack at astonishing speeds, diving in to scoop up their prey.',
      'Critical Damage: Tears flesh and bone from its victim with its razor-sharp beak.',
      'detachment',
    ],
  },
  {
    id: 'grizzly-bear', name: 'Grizzly Bear', group: 'Beast', hp: 6, armor: 0, str: 15, dex: 13, wil: 5,
    attacks: [{ name: 'claws', dice: 'd8+d8' }],
    traits: [
      'Reddish-brown bears commonly found in mountains, woodlands, and prairies.',
      'Prefer to eat fish and meat, and will attack the rare unfortunate who crosses their path.',
      'Critical Damage: Bites the victim for an additional d6 STR damage. They bleed out very quickly.',
    ],
  },
  {
    id: 'harpy', name: 'Harpy', group: 'Mythical', hp: 8, armor: 0, str: 7, dex: 12, wil: 14,
    attacks: [{ name: 'claws', dice: 'd6+d6' }],
    traits: [
      'Hideous monstrosities with the body of a giant eagle and a humanoid head.',
      'Their movements and flight are clumsy due to their disproportionate size. Rely on charmed victims to do anything of note.',
      'Song: Anyone nearby must save WIL or be charmed by its voice, following the harpy and defending it from any threat.',
    ],
  },
  {
    id: 'hellhound', name: 'Hellhound', group: 'Demon', hp: 8, armor: 0, str: 12, dex: 15, wil: 9,
    attacks: [{ name: 'bite', dice: 'd8' }, { name: 'fire breath', dice: 'd6', blast: true }],
    traits: [
      'Monstrous, intelligent dogs that dwell near volcanoes.',
      'Immune to fire and heat damage. Hot enough to melt iron simply by biting it.',
    ],
  },
  {
    id: 'hobgoblin', name: 'Hobgoblin', group: 'Goblinoid', hp: 6, armor: 2, str: 14, dex: 8, wil: 11,
    attacks: [{ name: 'mace', dice: 'd8' }],
    traits: [
      'Large and burly relatives of goblins. Dwell in underground fortresses until called for war.',
      'Automatically succeed in Morale Saves if a commander is present.',
      'Trained to fight together. Damage dealt is enhanced if an ally is also engaged with the same enemy.',
    ],
  },
  {
    id: 'hooded-men', name: 'Hooded Men', group: 'Humanoid', hp: 12, armor: 0, str: 9, dex: 12, wil: 14,
    attacks: [{ name: 'leystaff', dice: 'd8' }],
    traits: [
      'The Watchers of the Wood; a cult that derive their power from leylines, rune stones, and the like.',
      'Critical Damage: Leech a part of the victim’s soul (1d4 WIL damage).',
      'Carries two of the following spellbooks: Charm, Hypnotize, Push/Pull, Shield.',
    ],
  },
  {
    id: 'hydra', name: 'Hydra', group: 'Lizard', hp: 12, armor: 2, str: 13, dex: 7, wil: 12,
    attacks: [{ name: 'bite', dice: 'd12', blast: true }],
    traits: [
      'Large reptilians with nine serpentine heads. Very difficult to throw off once their quarry is detected.',
      'On taking Critical Damage, the hydra loses one head. It then continues fighting until no heads remains.',
      'detachment',
    ],
  },
  {
    id: 'invisible-stalker', name: 'Invisible Stalker', group: 'Incorporeal', hp: 8, armor: 0, str: 12, dex: 12, wil: 15,
    attacks: [{ name: 'fists', dice: 'd4+d4' }],
    traits: [
      'Intelligent beings shaped into reality by a powerful wizard. Completely invisible and silent.',
      'Attacks deal direct STR damage (subtracting Armor).',
    ],
  },
  {
    id: 'killer-bees', name: 'Killer Bees', group: 'Beast', hp: 6, armor: 0, str: 6, dex: 14, wil: 8,
    attacks: [{ name: 'sting', dice: 'd6' }],
    traits: [
      'Oversized bees that build underground hives. Hyper-aggressive, attack anything that comes near.',
      'Produce special honey that heals 1d6 STR. 3 uses.',
      'When the bees cause STR damage, the stingers are lodged into the target, dealing d4 damage each round until removed.',
      'detachment',
    ],
  },
  {
    id: 'kobold', name: 'Kobold', group: 'Lizard', hp: 3, armor: 0, str: 8, dex: 13, wil: 4,
    attacks: [{ name: 'bite', dice: 'd6' }, { name: 'spear', dice: 'd8' }],
    traits: [
      'Hairless humanoids with canine-like features and scaly skin. Can see perfectly in the dark, but are harmed by direct sunlight.',
      'Use traps and ambush to defeat opponents. Often act in service of a more powerful creatures.',
    ],
  },
  {
    id: 'lamia', name: 'Lamia', group: 'Mythical', hp: 6, armor: 0, str: 11, dex: 12, wil: 16,
    attacks: [{ name: 'toothy bite', dice: 'd8' }],
    traits: [
      'Centaur-like creatures that prey on the life force of others, seducing their victims through heightened charm and intelligence. Their upper bodies are typically humanoid, the lower half any number of animal hybrids.',
      'Inherently magical. Can create illusions, charm creatures, and disguise themselves at will.',
      'Critical Damage: The target takes d6 WIL damage as their spirit is slowly sapped away. They then become enthralled to the Lamia, obeying its every command while in its presence.',
    ],
  },
  {
    id: 'lich', name: 'Lich', group: 'Undead', hp: 14, armor: 1, str: 8, dex: 8, wil: 18,
    attacks: [{ name: 'soul dagger', dice: 'd8' }],
    traits: [
      'Powerful sorcerers that paid the ultimate price for immortality: their own life. Now their thirst for power knows no bounds.',
      'Maintain unlife by binding themselves to an earthly artifact, which is typically protected by at least d6 other undead servants.',
      'Carry up to six of the following spellbooks: Animate Object, Arcane Eye, Deafen, Disassemble, Elemental Wall, Frenzy, Gate, Hover, Hatred, Identify Owner, Knock, Pacify, Raise Dead, Raise Spirit, Shield, Sleep, Smoke Form, Telekinesis, Telepathy, Teleport, Vision, Wizard Mark.',
    ],
  },
  {
    id: 'manticore', name: 'Manticore', group: 'Hybrid', hp: 6, armor: 0, str: 15, dex: 14, wil: 12,
    attacks: [{ name: 'claws', dice: 'd6+d6' }, { name: 'tail spike', dice: 'd8' }],
    traits: [
      'Spiteful monstrosities that wear a humanoid face, a lion’s body, wings of a bat, and a scorpion’s tail. Dwell in mountainous regions, abandoned castles, and forgotten dungeons.',
      'Tail spikes act like darts, regrowing after a few days. A single spike is worth 150gp to a collector.',
      'Critical Damage: Target is deprived until they get a good night’s sleep. Until then, they act boorish, selfish, and cruel (or more so, if that already is their nature).',
    ],
  },
  {
    id: 'mimic', name: 'Mimic', group: 'Unusual', hp: 9, armor: 2, str: 13, dex: 6, wil: 12,
    attacks: [{ name: 'bite', dice: 'd8' }],
    traits: [
      'Malicious shape shifters that take on the form of inanimate objects commonly found in dungeons.',
      'Remain motionless while in disguise, surprising anyone that comes near.',
      'The mimic’s saliva is extremely sticky and difficult to remove. Alchemists will pay up to 150gp for even the smallest vial.',
    ],
  },
  {
    id: 'mind-lasher', name: 'Mind Lasher', group: 'Extraplanar', hp: 12, armor: 0, str: 8, dex: 12, wil: 18,
    attacks: [{ name: 'tentacles', dice: 'd6', blast: true }],
    traits: [
      'Humanoid creatures with purple skin and squid-like heads. Dwell deep underground or in spacefaring vessels. Feed on the brains of other humanoids, absorbing their memories and life essence. Highly intelligent, but evil beyond belief.',
      'Mind Blast: Nearby targets must save WIL or lose 1d4 WIL and become paralyzed.',
      'Critical Damage: A tentacle rips the victim’s brain out of their skull.',
    ],
  },
  {
    id: 'minotaur', name: 'Minotaur', group: 'Hybrid', hp: 12, armor: 1, str: 16, dex: 12, wil: 8,
    attacks: [{ name: 'two-handed axe', dice: 'd10' }, { name: 'charge', dice: 'd12' }],
    traits: [
      'Large humanoids (typically male) with the head of a bull. Dwell in mazes or dungeons.',
      'Extraordinary trackers with an excellent sense of smell and navigation skills.',
    ],
  },
  {
    id: 'mummy', name: 'Mummy', group: 'Undead', hp: 6, armor: 0, str: 12, dex: 8, wil: 6,
    attacks: [{ name: 'necrotic touch', dice: 'd10' }],
    traits: [
      'Undead humanoids wrapped in funerary cloth. Found in pyramids, ruins, temples, and tombs.',
      'Critical Damage: Target is infected with mummy rot, and is unable to recover STR until they are cured by a specialist healer. The target is also deprived.',
    ],
  },
  {
    id: 'naga', name: 'Naga', group: 'Lizard', hp: 6, armor: 1, str: 14, dex: 12, wil: 14,
    attacks: [{ name: 'sword', dice: 'd6' }, { name: 'bite', dice: 'd10' }],
    traits: [
      'Humanoids with the lower body, tail, and neck of snakes. Dwell in hot jungles and temples lost to time.',
      'Use cunning and hypnosis to capture other creatures to be enslaved.',
      'Gaze: A target facing the Naga is hypnotized, falling under its will. Its victims cannot be compelled to violence.',
    ],
  },
  {
    id: 'night-cat', name: 'Night Cat', group: 'Beast', hp: 6, armor: 0, str: 9, dex: 14, wil: 5,
    attacks: [{ name: 'claws', dice: 'd6+d6' }],
    traits: [
      'Intelligent, nocturnal marsupials that make their homes in forests and swamps. Hunt in packs.',
      'Critical Damage: The Night Cat begins to eat the target (d4 STR damage) while they are still alive.',
    ],
  },
  {
    id: 'night-hag', name: 'Night Hag', group: 'Fey', hp: 8, armor: 0, str: 9, dex: 11, wil: 16,
    attacks: [{ name: 'talons', dice: 'd8+d8' }],
    traits: [
      'Hideous old women that dwell in dead forests, swamps, and bogs.',
      'Carry three of the following spellbooks: Arcane Eye, Disguise, Fog Cloud, Identify Owner, Smoke Form.',
    ],
  },
  {
    id: 'nightmare', name: 'Nightmare', group: 'Demon', hp: 8, armor: 0, str: 15, dex: 12, wil: 8,
    attacks: [{ name: 'flaming hooves', dice: 'd8+d8' }],
    traits: [
      'Intelligent, demonic horses with eyes like burning coals, smoldering nostrils, and flaming hooves.',
      'Melee attacks against the Nightmare are impaired due to the thick clouds of smoke it produces.',
    ],
  },
  {
    id: 'ogre', name: 'Ogre', group: 'Goblinoid', hp: 6, armor: 1, str: 16, dex: 8, wil: 6,
    attacks: [{ name: 'club', dice: 'd10' }],
    traits: [
      'Massive, gluttonous brutes of ill-spirit and low intelligence.',
      'Easily impressed by shiny materials, keeping sacks of gold and treasure in their lairs.',
    ],
  },
  {
    id: 'owlbear', name: 'Owlbear', group: 'Hybrid', hp: 9, armor: 0, str: 16, dex: 12, wil: 5,
    attacks: [{ name: 'beak', dice: 'd10' }, { name: 'claws', dice: 'd8+d8' }],
    traits: [
      'Bear-like carnivores with the face of an owl. Found in dense forests. Rumored spawn of a magical mishap.',
      'Critical Damage: A piece of armor is rent and destroyed.',
    ],
  },
  {
    id: 'phoenix', name: 'Phoenix', group: 'Avian', hp: 4, armor: 0, str: 15, dex: 13, wil: 12,
    attacks: [{ name: 'talons', dice: 'd10+d10' }],
    traits: [
      'Intelligent, hawk-like spirits of pure flame, found in isolated deserts and high mountains.',
      'If killed, they explode in a burst of flames. They are reborn 1d3 days later from the ashes.',
      'Their feathers are highly-sought after for their healing properties.',
    ],
  },
  {
    id: 'pixie', name: 'Pixie', group: 'Fey', hp: 3, armor: 0, str: 3, dex: 15, wil: 13,
    attacks: [],
    traits: [
      'Tiny humanoids with insectoid wings. Naturally invisible.',
      'Can cast Sleep and Masquerade at will.',
    ],
  },
  {
    id: 'purple-worm', name: 'Purple Worm', group: 'Behemoth', hp: 18, armor: 1, str: 18, dex: 8, wil: 6,
    attacks: [{ name: 'bite', dice: 'd12' }],
    traits: [
      'Gargantuan worms that lair in enormous burrows deep underground, only coming to the surface to eat. Found in high deserts and hot tundra.',
      'Critical Damage: The target is devoured, taking d8 STR damage from the acid in the worm’s stomach.',
      'detachment',
    ],
  },
  {
    id: 'red-cap', name: 'Red Cap', group: 'Fey', hp: 6, armor: 0, str: 6, dex: 12, wil: 8,
    attacks: [{ name: 'dual sickles', dice: 'd6+d6' }],
    traits: [
      'Born from blood left to rot in the land of Fairy. Their hats are a deep red from the blood they bathe in.',
      'Ignore those with little to live for, as there is no pleasure in their murder.',
      'Critical Damage: Target is eviscerated, the spray of their blood restoring STR loss suffered by the Red Cap.',
    ],
  },
  {
    id: 'reptilian', name: 'Reptilian', group: 'Lizard', hp: 5, armor: 1, str: 14, dex: 12, wil: 5,
    attacks: [{ name: 'bone spear', dice: 'd8' }],
    traits: [
      'Amphibian humanoids that live in large tribes near swamps and jungles.',
      'Craft their armor and weapons from the bones of their prey. They will eat anything, including humanoids.',
    ],
  },
  {
    id: 'root-goblin', name: 'Root Goblin', group: 'Goblinoid', hp: 4, armor: 0, str: 8, dex: 14, wil: 8,
    attacks: [{ name: 'spear', dice: 'd6' }],
    traits: [
      'Avoid combat unless they have the advantage (such as greater numbers).',
      'Guard their stolen goods to the death.',
      'Root Goblins prize spellbooks and are always willing to trade.',
    ],
  },
  {
    id: 'root-witch', name: 'Root Witch', group: 'Plant', hp: 8, armor: 0, str: 9, dex: 16, wil: 14,
    attacks: [{ name: 'tuber-fingers', dice: 'd6' }],
    traits: [
      'Excellent tunnelers that hide underground near water. Wiggle tiny fronds into the air as lures.',
      'Above-ground, appear vaguely humanoid with the face of a rotted tree stump.',
      'Will exchange rare minerals for a "fresh corpse" of any kind.',
    ],
  },
  {
    id: 'rust-monster', name: 'Rust Monster', group: 'Unusual', hp: 5, armor: 0, str: 16, dex: 13, wil: 5,
    attacks: [{ name: 'bite', dice: 'd6' }],
    traits: [
      'Armadillo-like creatures with club-like tails and long antennae. Feed on iron and rusted metal.',
      'Any mundane metals their antennae touch instantly become rust. Can smell metal from a long distance away.',
      'Critical Damage: Metal armor rusts into useless weight.',
    ],
  },
  {
    id: 'sea-hag', name: 'Sea Hag', group: 'Fey', hp: 6, armor: 0, str: 11, dex: 15, wil: 14,
    attacks: [{ name: 'long claws', dice: 'd6+d6' }],
    traits: [
      'Ghostly, green-skinned hags that dwell in seaweed forests and warm shallow waters.',
      'Immune to magic from spellbooks.',
      'Hideous Gaze: A target is overcome with fear (HP drops to 0). WIL save each round to break the spell.',
    ],
  },
  {
    id: 'shadow', name: 'Shadow', group: 'Incorporeal', hp: 14, armor: 0, str: 1, dex: 18, wil: 14,
    attacks: [{ name: 'draining touch', dice: 'd6' }],
    traits: [
      'Incorporeal monsters that look like animated shadows. Unharmed by mundane attacks, sleep or mind control.',
      'Critical Damage: Target loses d4 STR. If reduced to 0 STR, they become a shadow as well.',
      'ignores armor',
    ],
  },
  {
    id: 'shambling-mound', name: 'Shambling Mound', group: 'Plant', hp: 9, armor: 0, str: 15, dex: 6, wil: 8,
    attacks: [{ name: 'tendrils', dice: 'd8+d8' }],
    traits: [
      'Tall humanoids made of slimy vegetation. Dwell in dark swamps and damp undergrounds.',
      'Critical Damage: Target is swallowed whole and dragged away.',
      'detachment',
    ],
  },
  {
    id: 'skeleton', name: 'Skeleton', group: 'Undead', hp: 5, armor: 1, str: 8, dex: 13, wil: 0,
    attacks: [{ name: 'rusty sword', dice: 'd6' }, { name: 'bow', dice: 'd6' }],
    traits: [
      'Frequently found serving a master or necromancer, often in groups of 3 or more.',
      'Found wearing whatever was on them at the time of their death.',
      'If a skeleton is killed and its bones are not scattered, it reforms.',
    ],
  },
  {
    id: 'sky-giant', name: 'Sky Giant', group: 'Giant', hp: 12, armor: 1, str: 16, dex: 12, wil: 14,
    attacks: [{ name: 'mace', dice: 'd10' }],
    traits: [
      'Towering, white-skinned giants that live in castles high in the mountains.',
      'Missile attacks against them are impaired due to the powerful winds surrounding them.',
      'detachment',
    ],
  },
  {
    // Upstream Monster Categories omits Sphinx (stat block present, no d20 group); allowlisted in SPHINX_UNGROUPED.
    id: 'sphinx', name: 'Sphinx', hp: 18, armor: 0, str: 12, dex: 13, wil: 18,
    attacks: [{ name: 'claws', dice: 'd8+d8', blast: true }, { name: 'beak', dice: 'd10' }],
    traits: [
      'Mythical beasts with the upper body and head of a human, the wings of an eagle, and the body of a lion. Immune to magic of any kind.',
      'Poses riddles to anyone they meet. Failure to answer correctly is usually met with death. They know almost everything worth knowing.',
      'Roar: Anyone in earshot must save WIL or flee in fear.',
    ],
  },
  {
    id: 'storm-giant', name: 'Storm Giant', group: 'Giant', hp: 18, armor: 2, str: 18, dex: 16, wil: 18,
    attacks: [{ name: 'great sword', dice: 'd12' }],
    traits: [
      'Building-sized humanoids with bronze-hued skin and light-colored hair. Live on the highest mountain peaks and rockiest coastlines.',
      'Unharmed by lightning, can summon storm clouds at their will. Can fly with the wind as their chariot.',
      'Thunderclap: Deals 4 STR damage against a single target. Targets wearing metal armor take double damage.',
      'detachment',
    ],
  },
  {
    id: 'swine-thing', name: 'Swine Thing', group: 'Shape Shifter', hp: 9, armor: 0, str: 16, dex: 8, wil: 13,
    attacks: [{ name: 'gore', dice: 'd6+d6' }],
    traits: [
      'Obese humanoids that transform into massive porcine monstrosities to feast on human flesh.',
      'Prefer to hunt in isolated settlements close to forests and wetlands. Can only shapeshift at night.',
      'Charm: Target obeys the swine’s every command until it is killed. WIL save once per round to break free.',
    ],
  },
  {
    id: 'titan', name: 'Titan', group: 'Giant', hp: 18, armor: 3, str: 16, dex: 15, wil: 18,
    attacks: [{ name: 'lightning sword', dice: 'd12' }],
    traits: [
      'Mythical, humanoid giants of radiant beauty and powerfully athletic bodies. Beneficent of character, but prone to megalomania.',
      'Natives of other planes of existence, but sometimes have strongholds in the mortal world.',
      'Can levitate, shape shift, and sculpt elements at will.',
      'detachment',
    ],
  },
  {
    id: 'treant', name: 'Treant', group: 'Plant', hp: 10, armor: 3, str: 15, dex: 3, wil: 12,
    attacks: [{ name: 'roots', dice: 'd8+d8', blast: true }],
    traits: [
      'Sentient, bipedal trees with a vaguely humanoid face on their trunks. Found in the deepest part of the wood.',
      'Speak slowly and ponderously, with a deep voice. Timeless, living for thousands of years.',
    ],
  },
  {
    id: 'triton', name: 'Triton', group: 'Humanoid', hp: 6, armor: 0, str: 12, dex: 15, wil: 12,
    attacks: [{ name: 'trident', dice: 'd8' }],
    traits: [
      'Aquatic humanoids with silvery skin, blue-green hair, and scaled legs ending in fins. Dwell in warmer waters close to land.',
      'Lair in beautiful castles sculpted from sea rock and coral. Command vast schools of fish for both protection and food.',
    ],
  },
  {
    id: 'troll', name: 'Troll', group: 'Goblinoid', hp: 14, armor: 1, str: 14, dex: 12, wil: 4,
    attacks: [{ name: 'bite', dice: 'd10' }, { name: 'claws', dice: 'd8+d8' }],
    traits: [
      'Giant, warty humanoids of flesh and bark. Dwell underground or in deep forests, as well as the ruined homes of their former victims. Carnivorous.',
      'When taking Critical Damage, a Troll will continue fighting, despite loss of flesh and limb. Only when their STR is 0 are they truly killed. Unless their heads are bathed in acid, fire, or powerful magic, they will fully regenerate within 1d4 days.',
    ],
  },
  {
    id: 'unicorn', name: 'Unicorn', group: 'Mythical', hp: 6, armor: 0, str: 14, dex: 12, wil: 14,
    attacks: [{ name: 'horn', dice: 'd10' }],
    traits: [
      'Magical horses with a single long horn on their foreheads. Timid, but proud and willful, are seen as divine beings.',
      'Their hair is worth a small fortune due to its powerful healing properties.',
      'ignores armor',
    ],
  },
  {
    id: 'vampire', name: 'Vampire', group: 'Undead', hp: 12, armor: 1, str: 14, dex: 12, wil: 16,
    attacks: [{ name: 'bite', dice: 'd10' }],
    traits: [
      'Charming, undead creatures that drink the blood of mortals. Act at night and sleep in a coffin during the day. Can change into a bat at will.',
      'Regeneration: A damaged vampire regains 6 HP when it bites a target that has blood. If killed, it becomes a cloud of gas and retreats to its coffin, reforming at the next nightfall. Can only be killed if exposed to sunlight or if the coffin is destroyed.',
      'Critical Damage: The vampire drains the target’s essence, dealing d12 damage to WIL. If the target reaches 0 WIL this way, it dies and is raised as a thrall of the vampire.',
    ],
  },
  {
    id: 'viper', name: 'Viper', group: 'Beast', hp: 3, armor: 0, str: 5, dex: 12, wil: 3,
    attacks: [{ name: 'bite', dice: 'd6' }],
    traits: [
      'Poisonous snakes often found in caves, pits, and other dark places. An antitoxin can be made from their poison sacs.',
      'Use heat and smell to track their victims.',
      'Critical Damage: Target is poisoned, dying in 1d12 hours without a cure.',
    ],
  },
  {
    id: 'warp-panther', name: 'Warp Panther', group: 'Magical', hp: 8, armor: 0, str: 13, dex: 16, wil: 12,
    attacks: [{ name: 'tentacles', dice: 'd8+d8', blast: true }, { name: 'bite', dice: 'd10' }],
    traits: [
      'Grotesque panther-like predators with long razored tentacles growing out of their backs.',
      'Resistant to magical attacks. Caster must make a WIL save for the intended effect to succeed.',
      'Can teleport a short distance away at will. Hate Blink Dogs.',
    ],
  },
  {
    id: 'warrior-snail', name: 'Warrior Snail', group: 'Unusual', hp: 4, armor: 2, str: 14, dex: 6, wil: 3,
    attacks: [{ name: 'tentacles', dice: 'd8+d8' }],
    traits: [
      'Giant armored snails with heavy, club-like tentacles.',
      'Some species have colorful shells that can reflect magical attacks.',
    ],
  },
  {
    id: 'water-elemental', name: 'Water Elemental', group: 'Magical', hp: 14, armor: 0, str: 15, dex: 16, wil: 4,
    attacks: [{ name: 'spray', dice: 'd8' }],
    traits: [
      'Rare spirits of lakes, rivers, and seas.',
      'Mundane attacks against the Water Elemental are impaired.',
      'Critical Damage: Target is enveloped by the water and drowns in three rounds.',
    ],
  },
  {
    id: 'werewolf', name: 'Werewolf', group: 'Shape Shifter', hp: 8, armor: 0, str: 15, dex: 14, wil: 6,
    attacks: [{ name: 'claws', dice: 'd6+d6' }, { name: 'bite', dice: 'd8' }],
    traits: [
      'Ferocious lycanthropes that can transform into a wolf-shape at will.',
      'Mundane attacks are impaired against werewolves, but attacks with weapons made of silver are enhanced.',
      'Critical Damage: Target becomes infected with lycanthropy, transforming into a werewolf by the next full moon.',
    ],
  },
  {
    id: 'wight', name: 'Wight', group: 'Undead', hp: 12, armor: 3, str: 16, dex: 8, wil: 12,
    attacks: [{ name: 'long sword', dice: 'd10' }],
    traits: [
      'Grotesque, fallen warriors, raised from death for ill purpose. Often astride equally nightmarish steeds, leading lesser undead creatures into battle.',
      'Critical Damage: On a fail, any STR loss is permanent.',
    ],
  },
  {
    id: 'will-o-wisp', name: 'Will-o-Wisp', group: 'Fey', hp: 3, armor: 0, str: 6, dex: 17, wil: 12,
    attacks: [],
    traits: [
      'Nocturnal spirits of cool flame, commonly found in dense woodlands, marshes, and swamps.',
      'Known to lead travelers astray, to a corpse, or back home again.',
    ],
  },
  {
    id: 'wolf', name: 'Wolf', group: 'Beast', hp: 6, armor: 0, str: 12, dex: 14, wil: 8,
    attacks: [{ name: 'bite', dice: 'd8' }],
    traits: [
      'Large canines that dwell primarily in forest or tundra.',
      'Can be trained with effort if captured at a young age.',
    ],
  },
  {
    id: 'wood-troll', name: 'Wood Troll', group: 'Goblinoid', hp: 10, armor: 0, str: 15, dex: 12, wil: 7,
    attacks: [{ name: 'bite', dice: 'd8' }, { name: 'club', dice: 'd10' }],
    traits: [
      'Large humanoids with elongated arms made of bark or root. They live in forests, sharing a deep connection with the vegetation around them.',
      'If killed, they will slowly regenerate unless their corpse is taken out of the forest or burned with fire.',
      'Critical Damage: Moss and twigs begin growing out of target’s wounds.',
    ],
  },
  {
    id: 'wyvern', name: 'Wyvern', group: 'Avian', hp: 11, armor: 0, str: 15, dex: 14, wil: 13,
    attacks: [{ name: 'stinger', dice: 'd10' }],
    traits: [
      'Large, intelligent, winged reptiles. Dwell in any terrain, but favor dry cliffs.',
      'Shy away from other creatures, preferring to silently stalk their targets from afar.',
      'Critical Damage: The victim is impaled and held in place. The wyvern then bites their head off.',
    ],
  },
  {
    id: 'zombie', name: 'Zombie', group: 'Undead', hp: 2, armor: 0, str: 12, dex: 6, wil: 3,
    attacks: [{ name: 'jagged nails', dice: 'd6' }],
    traits: [
      'Re-animated corpse brought back through necromantic ritual or fell influence. Immune to all mind-influencing effects.',
      'If not utterly destroyed (by fire, complete dismemberment, etc.), the Zombie will rise again within a few minutes.',
      'Critical Damage: Target is infected and becomes deprived. Without the services of a specialist or healer, they will become a zombie in 1d4 days.',
    ],
  },
];

// Monster Categories (20 groups -> monster ids)
// Matches upstream Monster Categories d20 table (bestiary.md) in upstream order.
// 83 grouped monsters (excluding Roc); Hydra appears in both Lizard and Mythical; Roc lacks a stat block (see ROC_NO_STAT_BLOCK).
export const GROUPS: Record<string, string[]> = {
  Avian: ['phoenix', 'roc', 'wyvern'],
  Beast: ['blood-elk', 'grizzly-bear', 'killer-bees', 'night-cat', 'viper', 'wolf'],
  Behemoth: ['green-dragon', 'purple-worm'],
  Construct: ['bone-construct', 'cobblehounds', 'gargoyle'],
  Demon: ['hellhound', 'nightmare'],
  Extraplanar: ['eye-of-terror', 'mind-lasher'],
  Fey: ['boggart', 'dryad', 'frost-elf', 'pixie', 'red-cap', 'night-hag', 'sea-hag', 'will-o-wisp'],
  Giant: ['ettin', 'sky-giant', 'storm-giant', 'titan'],
  Goblinoid: ['bugbear', 'goblin', 'hobgoblin', 'ogre', 'root-goblin', 'troll', 'wood-troll'],
  Humanoid: ['acolyte', 'bandit', 'gnoll', 'hooded-men', 'triton'],
  Hybrid: ['centaur', 'manticore', 'minotaur', 'owlbear'],
  Incorporeal: ['invisible-stalker', 'shadow'],
  Insectoid: ['aranea', 'burrowing-horror', 'cave-locust', 'giant-scorpion'],
  Lizard: ['basilisk', 'hydra', 'kobold', 'naga', 'reptilian'],
  Magical: ['blink-dog', 'warp-panther', 'water-elemental'],
  Mythical: ['banshee', 'griffon', 'harpy', 'hydra', 'lamia', 'unicorn'],
  Plant: ['creeping-vines', 'root-witch', 'shambling-mound', 'treant'],
  'Shape Shifter': ['swine-thing', 'werewolf'],
  Undead: ['crypt-guardian', 'ghost', 'ghoul', 'lich', 'mummy', 'skeleton', 'vampire', 'wight', 'zombie'],
  Unusual: ['gelatinous-ooze', 'mimic', 'rust-monster', 'warrior-snail'],
};

// Allowlists (upstream rationale documented for L2 assertions and draw skips).

/** Monsters with a stat block omitted from the upstream Monster Categories d20 table (Sphinx). */
export const SPHINX_UNGROUPED = ['sphinx'];

/** Names listed in Monster Categories without a core stat block (Roc appears on the external "More Monsters" page). */
export const ROC_NO_STAT_BLOCK = ['roc'];
