// Cairn 2e Declarative Tactical Gear Catalog (Item 340 Pillar B — pure static data, R6-compliant).
// Covers 100% of special & tactical items across all 20 Cairn 2e backgrounds under 6 deterministic primitives:
//   1. blast_or_incendiary
//   2. enemy_save_condition
//   3. disengage_or_ward
//   4. morale_shock
//   5. pc_buff_or_remedy
//   6. non_combat_utility_guard
import type { Die } from '../../../server/engine/types';
import type { CairnAttr, CairnEnemyCondition } from '../types';

export type TacticalGearPrimitive =
  | 'blast_or_incendiary'
  | 'enemy_save_condition'
  | 'disengage_or_ward'
  | 'morale_shock'
  | 'pc_buff_or_remedy'
  | 'non_combat_utility_guard';

export type NonCombatUtilityDomain = 'hazard_mitigation' | 'social_leverage' | 'scouting_or_camp' | 'mundane_tool';

export type TacticalGearSpec =
  | {
      primitive: 'blast_or_incendiary';
      die: Die;
      blast: boolean;
      fire: boolean;
      entangleOnHit?: boolean;
      moraleCheckOnHit?: boolean;
      outOfCombatWarmth?: boolean;
      tinderOnly?: boolean;
      ruleEn: string;
    }
  | {
      primitive: 'enemy_save_condition';
      saveAttr: CairnAttr;
      condition: CairnEnemyCondition | 'flee_room' | 'pacify_skip';
      aoe?: boolean;
      reusable?: boolean;
      oncePerEncounter?: boolean;
      requiresAsleepOrEntangled?: boolean;
      /** Groups immune to this condition (e.g. Construct/Undead vs sleep/nausea/flee/mortal music). */
      immuneGroups?: readonly string[];
      ruleEn: string;
    }
  | {
      primitive: 'disengage_or_ward';
      mode: 'smoke_escape' | 'beast_distract' | 'species_ward';
      reusable?: boolean;
      oncePerEncounter?: boolean;
      /** Matching monster groups or IDs for ward/distraction. */
      targetGroups?: readonly string[];
      targetMonsterIds?: readonly string[];
      immuneGroups?: readonly string[];
      ruleEn: string;
    }
  | {
      primitive: 'morale_shock';
      mode: 'flee_or_impair' | 'sonic_impair_all';
      ruleEn: string;
    }
  | {
      primitive: 'pc_buff_or_remedy';
      effect:
        | 'quicksilver'
        | 'temp_armor'
        | 'panic_immune'
        | 'wyrmbone_enhanced'
        | 'everbloom_band'
        | 'cure_poison'
        | 'remedy_deprived_or_affliction'
        | 'regrowth_salve'
        | 'restore_wil'
        | 'poison_strike'
        | 'gale_escape'
        | 'fire_ward'
        | 'reverse_teetotum';
      reusable?: boolean;
      oncePerRest?: boolean;
      ruleEn: string;
    }
  | {
      primitive: 'non_combat_utility_guard';
      domain: NonCombatUtilityDomain;
      reusable?: boolean;
      /** 'blocked_setup' (default): immediate (Blocked), 0 charge, 0 enemy hit; 'instant_ineffective': spends 1 charge with explicit no-combat-effect causal ruling. */
      combatMode?: 'blocked_setup' | 'instant_ineffective';
      ruleEn: string;
    };

const u = (
  domain: 'hazard_mitigation' | 'social_leverage' | 'scouting_or_camp' | 'mundane_tool',
  ruleEn: string,
  reusable = true,
  combatMode: 'blocked_setup' | 'instant_ineffective' = 'blocked_setup',
): Extract<TacticalGearSpec, { primitive: 'non_combat_utility_guard' }> => ({
  primitive: 'non_combat_utility_guard',
  domain,
  reusable,
  combatMode,
  ruleEn,
});

/** Canonical declarative catalog keyed by normalized base gear ID (`gear-<slug>`). */
export const TACTICAL_GEAR_CATALOG: Readonly<Record<string, TacticalGearSpec>> = {
  // -- 1. blast_or_incendiary --
  'gear-blast-sphere': {
    primitive: 'blast_or_incendiary', die: 'd12', blast: true, fire: false,
    ruleEn: 'Detonates on impact for d12 blast damage against all live foes (1 use).',
  },
  'gear-fireseeds': {
    primitive: 'blast_or_incendiary', die: 'd8', blast: true, fire: true,
    ruleEn: 'Explodes for d8 fire blast damage against all live foes (4 uses).',
  },
  'gear-seed-bomb': {
    primitive: 'blast_or_incendiary', die: 'd6', blast: true, fire: false,
    ruleEn: 'Shatters on impact for d6 blast damage against all live foes (3 uses).',
  },
  'gear-fire-eggs': {
    primitive: 'blast_or_incendiary', die: 'd8', blast: true, fire: true,
    ruleEn: 'Explosive pellets dealing d8 fire blast damage to all live foes (6 uses).',
  },
  'gear-fireflask': {
    primitive: 'blast_or_incendiary', die: 'd8', blast: true, fire: true,
    ruleEn: 'Creates a wall of flame dealing d8 fire blast damage to all live foes (1 use).',
  },
  'gear-miner-s-grease': {
    primitive: 'blast_or_incendiary', die: 'd8', blast: true, fire: true,
    ruleEn: 'Highly explosive grease dealing d8 fire blast damage to all live foes (3 uses).',
  },
  'gear-black-tar': {
    primitive: 'blast_or_incendiary', die: 'd6', blast: false, fire: true, entangleOnHit: true,
    ruleEn: 'Sticky flammable tar dealing d6 fire damage and entangling the target (3 uses).',
  },
  'gear-spark-dust': {
    primitive: 'blast_or_incendiary', die: 'd4', blast: false, fire: true,
    ruleEn: 'Ignites rapidly for d4 fire damage in combat or lights fires out of combat (3 uses).',
  },
  'gear-fireworks': {
    primitive: 'blast_or_incendiary', die: 'd6', blast: true, fire: true, moraleCheckOnHit: true,
    ruleEn: 'Dazzling explosive display dealing d6 fire blast damage and forcing enemy WIL morale checks (2 uses).',
  },
  'gear-fermented-spirits': {
    primitive: 'blast_or_incendiary', die: 'd6', blast: false, fire: true, outOfCombatWarmth: true,
    ruleEn: 'Explosive d6 fire attack in combat, or warming draught relieving cold/deprivation out of combat (3 uses).',
  },
  'gear-pyrophoric-gel': {
    primitive: 'blast_or_incendiary', die: 'd6', blast: false, fire: true,
    ruleEn: 'Air-igniting sticky green flame dealing d6 fire damage that cannot be easily extinguished (1 use).',
  },
  'gear-amadou': {
    primitive: 'blast_or_incendiary', die: 'd4', blast: false, fire: true, tinderOnly: true,
    ruleEn: 'Vermilion tinder fungus: catches fire easily to ignite lights/hazards or scorch for d4 fire (3 uses).',
  },

  // -- 2. enemy_save_condition --
  'gear-soporific-darts': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'asleep',
    immuneGroups: ['Undead', 'Construct'],
    ruleEn: 'Target must pass a STR save or fall asleep (skips enemy retaliation; attacks against a sleeping foe are enhanced d12 and wake it; 6 uses).',
  },
  'gear-soporific-concoction': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'asleep',
    immuneGroups: ['Undead', 'Construct'],
    ruleEn: 'Target must pass a STR save or fall asleep (skips retaliation; next attack enhanced d12 and wakes it; 3 uses).',
  },
  'gear-drowse-balm': {
    primitive: 'enemy_save_condition', saveAttr: 'wil', condition: 'asleep',
    reusable: true, oncePerEncounter: true, immuneGroups: ['Undead', 'Construct'],
    ruleEn: 'Soporific steam: target must pass a WIL save or fall asleep (reusable, once per encounter).',
  },
  'gear-blinding-powder': {
    primitive: 'enemy_save_condition', saveAttr: 'dex', condition: 'blinded',
    ruleEn: 'Target must pass a DEX save or become blinded (skips attack this turn; subsequent attacks impaired d4; 1 use).',
  },
  'gear-stink-jar': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'nauseated', aoe: true,
    immuneGroups: ['Undead', 'Construct'],
    ruleEn: 'Foul cloud: all live foes must pass a STR save or become nauseated (skip retaliation this turn; attacks impaired d4; 1 use).',
  },
  'gear-miracle-oil': {
    primitive: 'enemy_save_condition', saveAttr: 'dex', condition: 'entangled',
    ruleEn: 'Slippery slick: target must pass a DEX save or lose footing (entangled; impaired d4 attacks, free retreat; 2 uses).',
  },
  'gear-hellcap': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'flee_room', aoe: true,
    immuneGroups: ['Undead', 'Construct'],
    ruleEn: 'Noxious fungal burst: all living foes must pass a STR save or flee the room via morale rout (1 use).',
  },
  'gear-large-net': {
    primitive: 'enemy_save_condition', saveAttr: 'dex', condition: 'entangled', reusable: true,
    ruleEn: 'Reusable capture net: target must pass a DEX save or become entangled (impaired d4 attacks, free retreat, STR save to break free).',
  },
  'gear-briarvine': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'entangled', reusable: true,
    ruleEn: 'Reusable thorny vine: target must pass a STR save or become entangled (impaired d4 attacks, free retreat).',
  },
  'gear-root-tether': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'entangled', reusable: true,
    ruleEn: 'Reusable root snare: binds a target to the soil on a failed STR save (entangled; impaired d4 attacks).',
  },
  'gear-tacky-stalk': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'entangled',
    ruleEn: 'Permanent adhesive reed: target must pass a STR save or become entangled (2 uses).',
  },
  'gear-snare-trap': {
    primitive: 'enemy_save_condition', saveAttr: 'dex', condition: 'entangled', reusable: true,
    ruleEn: 'Reusable snare trap: target must pass a DEX save or be caught entangled (impaired d4 attacks, free retreat).',
  },
  'gear-spring-loaded-trap': {
    primitive: 'enemy_save_condition', saveAttr: 'dex', condition: 'entangled', reusable: true,
    ruleEn: 'Reusable spring trap: target must pass a DEX save or be clamped entangled (impaired d4 attacks, free retreat).',
  },
  'gear-manacles': {
    primitive: 'enemy_save_condition', saveAttr: 'str', condition: 'entangled',
    reusable: true, requiresAsleepOrEntangled: true,
    ruleEn: 'Heavy iron manacles: automatically restrains an asleep foe or forces a STR save on an entangled foe.',
  },
  'gear-black-rose-fiddle': {
    primitive: 'enemy_save_condition', saveAttr: 'wil', condition: 'pacify_skip',
    reusable: true, oncePerEncounter: true, immuneGroups: ['Undead', 'Construct', 'Demon'],
    ruleEn: 'Mournful tune: mortal/humanoid/beast foes must pass a WIL save or stand immobile and shift hostile -> wary (reusable, once per encounter).',
  },
  'gear-reed-whistle': {
    primitive: 'enemy_save_condition', saveAttr: 'wil', condition: 'pacify_skip',
    reusable: true, oncePerEncounter: true, immuneGroups: ['Undead', 'Construct', 'Demon'],
    ruleEn: 'Anyone in earshot must pass a WIL save to commit violence this round (reusable, once per encounter).',
  },
  'gear-sweetwhistle': {
    primitive: 'enemy_save_condition', saveAttr: 'wil', condition: 'pacify_skip',
    immuneGroups: ['Undead', 'Construct', 'Demon'],
    ruleEn: 'Listeners must pass a WIL save or follow a distant familiar voice, skipping attack and shifting hostile -> wary (1 charge).',
  },

  // -- 3. disengage_or_ward --
  'gear-smoke-pellets': {
    primitive: 'disengage_or_ward', mode: 'smoke_escape',
    ruleEn: 'Deploys thick smoke cover: cancels enemy counterattack this turn and waives the retreat DEX save until your next non-retreat combat turn ends (3 uses).',
  },
  'gear-linden-white': {
    primitive: 'disengage_or_ward', mode: 'smoke_escape', reusable: true, oncePerEncounter: true,
    ruleEn: 'Agile mount maneuver: cancels enemy retaliation this turn and waives DEX save to flee (once per encounter).',
  },
  'gear-lure': {
    primitive: 'disengage_or_ward', mode: 'beast_distract', reusable: true,
    targetGroups: ['Beast', 'Insectoid', 'Bird', 'Lizard'],
    immuneGroups: ['Demon', 'Undead', 'Construct'],
    ruleEn: 'Reusable beast lure: distracts wild Beasts (shifts hostile -> wary or cancels attack for safe bypass); ineffective against Demons/Undead/Constructs.',
  },
  'gear-repellent': {
    primitive: 'disengage_or_ward', mode: 'beast_distract',
    targetGroups: ['Beast', 'Insectoid', 'Bird', 'Lizard', 'Plant'],
    immuneGroups: ['Demon', 'Undead', 'Construct'],
    ruleEn: 'Pungent repellent: drives back beasts, insects, and natural creatures (shifts hostile -> wary; 3 uses).',
  },
  'gear-carrion-cat': {
    primitive: 'disengage_or_ward', mode: 'beast_distract', reusable: true, oncePerEncounter: true,
    targetGroups: ['Beast', 'Insectoid', 'Bird'],
    immuneGroups: ['Demon', 'Undead', 'Construct'],
    ruleEn: 'Clever pet that intimidates and distracts smaller beasts/predators (reusable, once per encounter).',
  },
  'gear-clatter-keeper': {
    primitive: 'disengage_or_ward', mode: 'beast_distract', reusable: true, oncePerEncounter: true,
    targetGroups: ['Beast', 'Insectoid', 'Bird', 'Lizard'],
    immuneGroups: ['Demon', 'Undead', 'Construct'],
    ruleEn: 'Hand-cranked noisemaker that frightens wild creatures away or shifts them to wary (reusable, once per encounter).',
  },
  'gear-iron-rattle': {
    primitive: 'disengage_or_ward', mode: 'beast_distract', reusable: true, oncePerEncounter: true,
    targetGroups: ['Beast', 'Insectoid', 'Bird', 'Lizard'],
    immuneGroups: ['Demon', 'Undead', 'Construct'],
    ruleEn: 'Snake-like iron rattle that distracts or scares wild quarry (reusable, once per encounter).',
  },
  'gear-wolfsbane-wreath': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetMonsterIds: ['wolf', 'werewolf', 'blink-dog'],
    ruleEn: 'Wards canines and werewolves: impairs matching foe attacks (d4) and forces a WIL morale check (reusable).',
  },
  'gear-whiskerwort': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetMonsterIds: ['night-cat', 'warp-panther', 'manticore'],
    ruleEn: 'Calms and wards felines (Night Cat, Warp Panther): impairs attacks and forces morale/wary shift (reusable).',
  },
  'gear-pan-flute': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetGroups: ['Beast'],
    targetMonsterIds: ['kobold', 'cave-locust'],
    ruleEn: 'Melodic ward over rodents and small vermin: impairs attacks and forces immediate morale/calm check (reusable).',
  },
  'gear-blessed-tinctures': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetGroups: ['Undead', 'Incorporeal', 'Demon'],
    ruleEn: 'Sanctified tinctures against Undead, Spirits, and Demons: impairs attacks and forces a WIL morale/ward check (reusable).',
  },
  'gear-incense': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetGroups: ['Undead', 'Incorporeal', 'Insectoid'],
    ruleEn: 'Ritual incense that wards off Undead, Spirits, and swarms: impairs attacks and grants ward leverage (reusable).',
  },
  'gear-rabbit-s-foot': {
    primitive: 'disengage_or_ward', mode: 'species_ward', reusable: true,
    targetGroups: ['Fey', 'Incorporeal'],
    targetMonsterIds: ['night-hag', 'sea-hag', 'root-witch', 'lich'],
    ruleEn: 'Lucky charm warding witch magic and fey hexes: impairs matching foes and grants ward leverage (reusable).',
  },

  // -- 4. morale_shock --
  'gear-death-whistle': {
    primitive: 'morale_shock', mode: 'flee_or_impair',
    ruleEn: 'Bone-chilling shriek: all live foes must immediately pass a WIL morale check or flee; foes that pass fight impaired this round (1 charge).',
  },
  'gear-shrieking-trumpet': {
    primitive: 'morale_shock', mode: 'sonic_impair_all',
    ruleEn: 'Deafening fungal scream: all attacks in the encounter (both enemy and PC) become impaired (d4) (2 uses).',
  },

  // -- 5. pc_buff_or_remedy --
  'gear-quicksilver': {
    primitive: 'pc_buff_or_remedy', effect: 'quicksilver',
    ruleEn: 'For up to 6 turns (~1 hr) or current encounter (cleared on rest/wilderness watch/combat exit), waives Round-1 DEX initiative save and auto-passes WIL saves (4 uses).',
  },
  'gear-stonetree-sap': {
    primitive: 'pc_buff_or_remedy', effect: 'temp_armor',
    ruleEn: 'Hardens on gear/skin for +1 temporary Armor (total Armor strictly capped at 3; 3 uses).',
  },
  'gear-hardening-glue': {
    primitive: 'pc_buff_or_remedy', effect: 'temp_armor',
    ruleEn: 'Hardens flat gear to stone for +1 temporary Armor (total Armor capped at 3; 3 uses).',
  },
  'gear-sloth-tarp': {
    primitive: 'pc_buff_or_remedy', effect: 'temp_armor', reusable: true,
    ruleEn: 'Tough protective tarp providing +1 temporary Armor while sheltered inside (total Armor capped at 3; reusable).',
  },
  'gear-milkflower': {
    primitive: 'pc_buff_or_remedy', effect: 'panic_immune',
    ruleEn: 'Grants immunity to darkness and terror Panic checks and clears active Panic (3 uses).',
  },
  'gear-wyrmbone-whetstone': {
    primitive: 'pc_buff_or_remedy', effect: 'wyrmbone_enhanced', reusable: true,
    ruleEn: 'Sharpens your weapon so armed attacks are enhanced (d12) until you suffer any STR loss (reusable).',
  },
  'gear-everbloom-band': {
    primitive: 'pc_buff_or_remedy', effect: 'everbloom_band', reusable: true,
    ruleEn: 'Passive/active ward: dissolves on Critical Damage to auto-pass the Critical Damage STR save (STR loss still applies).',
  },
  'gear-bezoar-stone': {
    primitive: 'pc_buff_or_remedy', effect: 'cure_poison',
    ruleEn: 'Ingesting it immediately cures any poison/venom/rot infection and lifts poison deprivation (1 use).',
  },
  'gear-ivy-worm': {
    primitive: 'pc_buff_or_remedy', effect: 'cure_poison', reusable: true, oncePerRest: true,
    ruleEn: 'Absorbs toxins and rot infections cleanly before exiting naturally (reusable, once per rest).',
  },
  'gear-goat-powder': {
    primitive: 'pc_buff_or_remedy', effect: 'remedy_deprived_or_affliction', reusable: true, oncePerRest: true,
    ruleEn: 'Temporarily suppresses afflictions, infections, or deprivation (once per rest; not deleted on use).',
  },
  'gear-regrowth-salve': {
    primitive: 'pc_buff_or_remedy', effect: 'regrowth_salve',
    ruleEn: 'Regrows severed body parts, clearing downed and scar Deprived locks without directly healing STR (1 use).',
  },
  'gear-murderous-truffle': {
    primitive: 'pc_buff_or_remedy', effect: 'poison_strike',
    ruleEn: 'Lethal toxin: forces target enemy STR save or suffer d8 direct poison damage (1 use).',
  },
  'gear-gale-seed-extract': {
    primitive: 'pc_buff_or_remedy', effect: 'gale_escape',
    ruleEn: 'Adds +2 Fatigue for a blinding burst of speed: cancels enemy retaliation and grants automatic retreat (3 uses).',
  },
  'gear-quell-stone': {
    primitive: 'pc_buff_or_remedy', effect: 'fire_ward',
    ruleEn: 'Extinguishes nearby flames and wards fire attacks (fire breath/attacks against you are impaired d4; 2 uses).',
  },
  'gear-silk-moth-shawl': {
    primitive: 'pc_buff_or_remedy', effect: 'fire_ward', reusable: true,
    ruleEn: 'Fireproof shawl: douses flames and impairs incoming fire attacks for the encounter (reusable).',
  },
  'gear-reverse-teetotum': {
    primitive: 'pc_buff_or_remedy', effect: 'reverse_teetotum',
    ruleEn: 'Rewinds time 30 seconds in combat (requires a recent pre-exchange snapshot): restores HP/STR to that snapshot and cancels enemy retaliation this turn (1 use).',
  },

  // -- 6. non_combat_utility_guard (remaining background curios, exploration & social tools) --
  'gear-catring': u('hazard_mitigation', 'Climb walls and fall safely out of combat (2 charges).', false),
  'gear-gildfinger': u('hazard_mitigation', 'Mimics any mundane key to bypass locks/hazards out of combat (1 charge).', false),
  'gear-universal-solvent': u('hazard_mitigation', 'Dissolves obstacles, locks, or bindings out of combat (2 uses).', false),
  'gear-tinker-s-paste': u('hazard_mitigation', 'Seals leaks, vents, or fist-sized openings to avert hazards (3 uses).', false),
  'gear-rime-seed': u('hazard_mitigation', 'Freezes water hazards or flooded passages out of combat (1 use).', false),
  'gear-delphinium': u('hazard_mitigation', 'Breathe underwater for 1 hour to bypass flooded hazards (1 use).', false),
  'gear-sproutcup': u('hazard_mitigation', 'Shrink to mouse size for 1 hour to slip past narrow hazards (1 use).', false),
  'gear-diseased-crop': u('hazard_mitigation', 'Rapidly decays plant barriers and briar hazards out of combat (6 uses).', false),
  'gear-hex-stone': u('hazard_mitigation', 'Absorbs an active magical hazard or ward out of combat (1 use).', false),
  'gear-beauty-cream': u('social_leverage', 'Irresistibly charming for 12 hours — grants social parley leverage out of combat (2 uses).', false),
  'gear-pipeweed': u('social_leverage', 'Good-luck smoke that eases conversation and grants social leverage out of combat (6 uses).', false, 'instant_ineffective'),
  'gear-gold-powder': u('social_leverage', 'Alchemical gilt for bluffs, distractions, or social leverage out of combat (3 uses).', false, 'instant_ineffective'),
  'gear-glamour-feather': u('social_leverage', 'Disguises a creature as someone else for infiltration or parley (1 use).', false),
  'gear-vagrant-s-veil': u('social_leverage', 'Blend into crowds as a pauper out of combat (1 charge).', false),
  'gear-pocket-theatre': u('social_leverage', 'Folding puppet stage for quick distractions and social rapport out of combat.', true),
  'gear-mythos-mask': u('social_leverage', 'Plaster mask lending monstrous presence for parley or intimidation out of combat.', true),
  'gear-the-wild-tongue': u('social_leverage', 'Scrolls of beast languages aiding non-combat parley and lore checks.', true),
  'gear-fib-ink': u('social_leverage', 'Glows on truth, fades on lies during non-combat interrogation and parley.', true),
  'gear-glimpse-glass': u('scouting_or_camp', 'Monocle that sees through walls during exploration (3 uses; unusable mid-melee).', false),
  'gear-feather-quill': u('scouting_or_camp', 'Maps the most expedient route during wilderness/dungeon exploration (1 use).', false),
  'gear-river-twine': u('scouting_or_camp', 'Guarantees a fishing catch at camp or water crossings (5 uses).', false),
  'gear-breeze-knot': u('scouting_or_camp', 'Summons a strong breeze to clear mist/smoke or aid travel (3 charges).', false),
  'gear-hawthorn-seed': u('scouting_or_camp', 'Sprouts a safe shelter until moonrise for wilderness camping (1 use).', false),
  'gear-warming-stone': u('scouting_or_camp', 'Radiates comforting heat to ward off cold during camp/exploration.', true),
  'gear-tin-of-snuff': u('scouting_or_camp', 'Gold-sniffing snuff used during exploration to detect hidden coin/metal (6 uses).', false, 'instant_ineffective'),
  'gear-warble-whistle': u('scouting_or_camp', 'Imitates bird calls to signal or scout out of combat (3 charges).', false),
  'gear-poacher-s-woe': u('scouting_or_camp', 'Scented tracking arrows for trailing quarry across the wilds (3 uses).', false),
  'gear-greenwhistle': u('scouting_or_camp', 'Calms heavy vegetation for smooth forest passage out of combat.', true),
  'gear-sanguine-lens': u('scouting_or_camp', 'Reveals past-day memories from a drop of blood during investigation.', true),
  'gear-nightdust-powder': u('scouting_or_camp', 'Turns day to night around you for stealth or travel cover (2 uses).', false),
  'gear-rebirth-ash': u('scouting_or_camp', 'Reignites dead fires or revives a creature slain only moments ago (3 uses).', false),
  'gear-surgeon-s-soap': u('scouting_or_camp', 'Renders skin temporarily transparent for surgical inspection (4 uses).', false),
  'gear-graftgrub': u('scouting_or_camp', 'Surgical worm that fuses an inanimate object to a body part out of combat (1 use).', false),
  'gear-pain-band': u('scouting_or_camp', 'Transfers an injured ally’s wounds onto yourself out of combat.', true),
  'gear-alchemical-tattoo': u('scouting_or_camp', 'Summons a tiny tattooed familiar to scout out of combat.', true),
  'gear-crow-amulet': u('scouting_or_camp', 'Ask a corpse one question (+1 Fatigue) during exploration.', true),
  'gear-blood-pail': u('scouting_or_camp', 'Ritual pail to raise an undead servant outside immediate melee.', true),
  'gear-voidglass-shard': u('scouting_or_camp', 'Reveals invisible marks and magic out of combat (costs eye sight 1 hr).', true),
  'gear-quicksilver-chain': u('scouting_or_camp', 'Focus for the Order of Canaas wolf transformation outside melee.', true),
  'gear-rebreak-glass': u('scouting_or_camp', 'Loud shattering glass decoy that reforms after 24 hours.', true),
  // Remaining durable tools, kits, garments, books, instruments, trinkets (100% exhaustive coverage)
  'gear-protective-gloves': u('mundane_tool', 'Alchemical hand protection for handling volatile hazards out of combat.'),
  'gear-metal-ingot': u('mundane_tool', 'Heavy metal bar useful for wedging doors or trade.'),
  'gear-mimic-stone': u('scouting_or_camp', 'Records and replays a short phrase as an out-of-combat decoy.'),
  'gear-stained-medical-finery': u('social_leverage', 'Surgeon attire signaling medical authority in settlements.'),
  'gear-fingertip-hook-screwdriver': u('hazard_mitigation', 'Precision fingertip tools for opening mechanisms and traps.'),
  'gear-pneuma-pump': u('hazard_mitigation', 'Portable iron lungs for surgery or underwater/gas hazards.'),
  'gear-lodestone': u('hazard_mitigation', 'Strong magnetic stone for drawing metal pins, needles, or bearings.'),
  'gear-rope-25ft': u('hazard_mitigation', '25ft rope for climbing, binding, and crossing hazards.'),
  'gear-chains-10ft': u('hazard_mitigation', '10ft iron chains for securing doors, loads, or prisoners.'),
  'gear-plague-doctor-s-mask': u('hazard_mitigation', 'Herbal mask filtering foul fumes and spore hazards.'),
  'gear-sponge': u('hazard_mitigation', 'Endlessly damp sea sponge useful against acid/spores/fire residue.'),
  'gear-pulley': u('hazard_mitigation', 'Block-and-tackle pulley for hoisting heavy stones and traps.'),
  'gear-lockpicks': u('hazard_mitigation', 'Thief tools for bypassing locks and mechanical traps.'),
  'gear-black-outfit': u('scouting_or_camp', 'Dark stealth garb aiding quiet movement in shadows.'),
  'gear-fence-cutters': u('hazard_mitigation', 'Heavy shears for cutting wire, chains, and snare hazards.'),
  'gear-retractable-wires': u('hazard_mitigation', 'Fine wire reels for probing triggers and rigging snares.'),
  'gear-ladder-10ft': u('hazard_mitigation', '10ft ladder for spanning pits, walls, and cliff barriers.'),
  'gear-strong-silk-rope-30ft': u('hazard_mitigation', '30ft silk rope for silent climbing and hazard bypass.'),
  'gear-salt-pouch': u('hazard_mitigation', 'Salt for preserving rations, warding thresholds, or testing alchemy.'),
  'gear-heirloom-amulet': u('social_leverage', 'Personal heirloom keepsake anchoring lineage and settlement ties.'),
  'gear-smith-s-apron': u('mundane_tool', 'Heavy leather apron shielding against sparks at forge or camp.'),
  'gear-storybook': u('social_leverage', 'Illustrated tales useful for entertaining folk in settlements.'),
  'gear-monk-s-habit': u('social_leverage', 'Warm monastic robe signaling peaceful passage to travelers.'),
  'gear-dream-stone': u('scouting_or_camp', 'Blue stone recalling visions and dreams during camp rest.'),
  'gear-drowning-rod': u('hazard_mitigation', 'Expanding rod that doubles in length when submerged to bridge gaps.'),
  'gear-metal-pail': u('hazard_mitigation', 'Sturdy metal bucket for hauling water, oil, or samples.'),
  'gear-luxcompass': u('scouting_or_camp', 'Humming compass pointing toward sunlight and the surface.'),
  'gear-iron-pot': u('scouting_or_camp', 'Iron camp pot for brewing salves, meals, and herbal infusions.'),
  'gear-twine-bauble': u('scouting_or_camp', 'Woven woodland charm marking safe trails and forest lore.'),
  'gear-ghillie-suit': u('scouting_or_camp', 'Camouflage cloak blending into foliage and forest canopy.'),
  'gear-briar-thorn': u('scouting_or_camp', 'Traceless organic piercing thorn for subtle sabotage or lore.'),
  'gear-vestments-of-the-order': u('social_leverage', 'Order insignia granting recognition among settlements and clergy.'),
  'gear-pocket-leyfinder': u('scouting_or_camp', 'Points toward ley lines and active arcane emanations.'),
  'gear-costume': u('social_leverage', 'Theatrical disguise for infiltration and social performance.'),
  'gear-simple-instrument': u('social_leverage', 'Musical instrument for tavern rapport and calming crowds.'),
  'gear-book-on-astronomy': u('scouting_or_camp', 'Star charts aiding wilderness navigation and lore study.'),
  'gear-thesaurus': u('social_leverage', 'Lexicon aiding eloquent persuasion and rhyming vows.'),
  'gear-uncanny-hand-puppet': u('social_leverage', 'Eerie puppet for distractions, performances, and parley.'),
  'gear-rabbit-skull': u('social_leverage', 'Petty talisman warding off petty charms during social encounters.'),
  'gear-false-cuffs': u('hazard_mitigation', 'Rigged cuffs with a secret escape catch.'),
  'gear-ghost-violin': u('social_leverage', 'Haunting violin whose eerie duet captivates or unsettles audiences.'),
  'gear-tragic-tales': u('social_leverage', 'Rare banned volume worth 100gp to collectors and nobles.'),
  'gear-pincers': u('hazard_mitigation', 'Iron pincers for gripping hot metal and disarming mechanisms.'),
  'gear-roll-of-tin': u('hazard_mitigation', 'Malleable tin sheet for patching gear, ducts, or barriers.'),
  'gear-gloves': u('mundane_tool', 'Sturdy work gloves protecting hands during mechanical work.'),
  'gear-spyglass': u('scouting_or_camp', 'Brass spyglass for scouting distant terrain, landmarks, and threats.'),
  'gear-necklace': u('social_leverage', '20gp fine necklace usable as trade collateral or bribe.'),
  'gear-safehouse-key': u('social_leverage', 'Key to a hidden safehouse granting urban shelter and leverage.'),
  'gear-goosefelt-tarp': u('scouting_or_camp', 'Insulated two-person tarp for rough wilderness camping.'),
  'gear-sketchbook': u('scouting_or_camp', 'Detailed field sketchbook for mapping trails and noting clues.'),
  'gear-oilskin-coat': u('scouting_or_camp', 'Waterproof coat shielding against rain and mire.'),
  'gear-mapping-paper': u('scouting_or_camp', 'Cartography sheets for charting dungeon rooms and forest trails.'),
  'gear-impressive-pin': u('social_leverage', 'Official badge that opens bureaucratic doors during parley.'),
  'gear-oath-compass': u('scouting_or_camp', 'Points toward the nearest sworn Guard ally.'),
  'gear-pullstones': u('hazard_mitigation', 'Twin mutually attracting stones for testing slopes or rigging triggers.'),
  'gear-trick-playing-cards': u('social_leverage', 'Marked deck for tavern distractions and cons.'),
  'gear-fancy-hat': u('social_leverage', 'Flamboyant hat projecting high status in settlements.'),
  'gear-captain-s-uniform': u('social_leverage', 'Officer uniform lending authority during bluffs and parley.'),
  'gear-ceremonial-sword': u('social_leverage', '60gp ornamental blade prized by collectors and nobles.'),
  'gear-bouquet-of-flowers': u('social_leverage', 'Fresh flowers aiding courtly charm and goodwill.'),
  'gear-bundle-of-scarves': u('mundane_tool', 'Silk scarves useful for disguises, signaling, or makeshift ties.'),
  'gear-royal-crest': u('social_leverage', 'Noble signet granting privileged access during parley.'),
  'gear-cursed-sapphire': u('social_leverage', '200gp returning sapphire usable as high-stakes trade bait.'),
  'gear-blacked-out-ledger': u('social_leverage', 'Redacted debt ledger containing leverage over old contacts.'),
  'gear-tarp': u('scouting_or_camp', 'Weatherproof camp tarp for shelter and hazard cover.'),
  'gear-crawler-tooth': u('scouting_or_camp', 'Hums softly when a stalker or predator lurks nearby.'),
  'gear-heartseed': u('scouting_or_camp', 'Ancient forest seed carrying deep woodland significance.'),
  'gear-trail-shaker': u('scouting_or_camp', 'Reveals hidden forest trails and obscured markers during exploration.'),
  'gear-spike-and-cord': u('hazard_mitigation', 'Iron spike and cord for wedging doors, anchoring ropes, or disarming.'),
  'gear-water-shoes': u('hazard_mitigation', 'Traction footwear easing river fords and mire crossings.'),
  'gear-compass': u('scouting_or_camp', 'Magnetic compass keeping bearings steady across wilderness and forest.'),
  'gear-celestial-lute': u('scouting_or_camp', 'Star-charting lute revealing constellations regardless of cloud cover.'),
  'gear-stone-flute': u('hazard_mitigation', 'Flute whose resonance calms turbulent river crossings.'),
  'gear-journey-map': u('scouting_or_camp', 'Annotated regional map reducing confusion along unfamiliar routes.'),
  'gear-quill-ink': u('scouting_or_camp', 'Writing kit for taking notes, copying clues, and forging passes.'),
  'gear-blank-book': u('scouting_or_camp', 'Blank tome for field notes, rubbings, and arcane transcription.'),
  'gear-badge': u('social_leverage', 'Guild/clerk badge lending credibility with officials and townsfolk.'),
  'gear-the-silent-symphony': u('scouting_or_camp', 'Treatise on detecting invisibility magic and unseen presences.'),
  'gear-a-treatise-on-the-abyss': u('scouting_or_camp', 'Lore volume charting the Roots and nearby Gates.'),
  'gear-the-star-waltz': u('social_leverage', '100gp astronomical charts prized by navigators and scholars.'),
  'gear-the-cathedral-and-the-canopy': u('scouting_or_camp', 'Annotated storybook with marginalia on forest canopy navigation.'),
  'gear-garden-of-glass': u('scouting_or_camp', 'Heretical treatise on unsealing ancient Gates.'),
  'gear-cipher-stone': u('scouting_or_camp', 'Paired black stones decrypting coded messages out of combat.'),
  'gear-everquill': u('scouting_or_camp', 'Writes on any surface without dulling.'),
  'gear-whisper-vial': u('social_leverage', 'Stores a whispered message to replay when uncorked.'),
  'gear-echo-leaf': u('scouting_or_camp', 'Living parchment revealing the recent day of whoever unfurls it.'),
  'gear-bond-strange-compass': u('scouting_or_camp', 'Strange compass pointing toward hidden anomalies and bearings out of combat.'),
};
