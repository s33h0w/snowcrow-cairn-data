// Simplified Chinese static data for the Cairn 2e Bestiary (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows a Chinese glossary maintained by the project.
// Keys match Monster.id (84/84, L2-enforced). Attack names map from EN keys via shared ZH_ATTACKS.
// Traits align index-for-index with EN monster.traits (L2-enforced); dice/numbers/ability tokens are preserved verbatim.
// Engine policy always reads EN source data; this table is display-only.
export interface ZhMonster {
  name: string;
  attacks: Readonly<Record<string, string>>;
  traits: readonly string[];
}

/** Shared attack name translations (EN attack name -> zh display name; data-internal reuse, R6-allowed). */
const ZH_ATTACKS: Readonly<Record<string, string>> = {
  'acid squirt': '酸液喷溅',
  beak: '喙啄',
  bite: '撕咬',
  'bone spear': '骨矛',
  bow: '弓',
  'ceremonial dagger': '仪式匕首',
  charge: '冲撞',
  claws: '利爪',
  club: '棍棒',
  dagger: '匕首',
  'devouring touch': '吞噬之触',
  'draining touch': '汲取之触',
  'dual sickles': '双镰',
  'elongated claws': '颀长利爪',
  'ethereal claws': '幽冥利爪',
  'fire breath': '火焰吐息',
  fists: '重拳',
  'flaming hooves': '烈焰蹄踏',
  'ghostly touch': '幽灵之触',
  gore: '獠牙冲撞',
  'great sword': '巨剑',
  horn: '独角',
  horns: '尖角',
  'icicle dagger': '冰凌匕首',
  'jagged nails': '参差利爪',
  'knotted arms': '虬结臂膀',
  leystaff: '灵脉杖',
  'life drain': '生命汲取',
  'lightning sword': '雷霆剑',
  'long claws': '长爪',
  'long sword': '长剑',
  mace: '钉头锤',
  'necrotic touch': '腐毒之触',
  roots: '根须',
  'rusty sword': '锈剑',
  'sharpened arms': '锋锐臂刃',
  'short bow': '短弓',
  'short sword': '短剑',
  sling: '投石索',
  'soul dagger': '摄魂匕首',
  spear: '长矛',
  spray: '激流冲击',
  sting: '螫刺',
  stinger: '尾刺',
  sword: '剑',
  'tail spike': '尾钉',
  talons: '钩爪',
  tendrils: '卷须',
  tentacles: '触手',
  'toothy bite': '利齿撕咬',
  trident: '三叉戟',
  'tuber-fingers': '块茎指节',
  'two-handed axe': '双手斧',
  vines: '藤蔓',
};

export const ZH_MONSTERS: Readonly<Record<string, ZhMonster>> = {
  acolyte: {
    name: '侍僧',
    attacks: { 'ceremonial dagger': ZH_ATTACKS['ceremonial dagger'] },
    traits: [
      '效忠于特定神祇的圣职仆从。通常四人或以上结伴出行。',
      '随身携带圣徽（每天可施放一次防护）。',
    ],
  },
  aranea: {
    name: '蛛化人',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '皮肤墨绿、脑部发达的巨蛛。可随意化为人形。',
      '在蛛网密布的幽暗洞窟中进行魔法研究。随身携带《魅惑》与《号令》法术书。',
      '对蛛化人造成的火焰伤害为强化。',
    ],
  },
  bandit: {
    name: '强盗',
    attacks: { 'short sword': ZH_ATTACKS['short sword'], 'short bow': ZH_ATTACKS['short bow'] },
    traits: [
      '劫掠聚落、袭击船只或伏击旅人的法外之徒。四人以上即为分队。',
      '一支分队总有一名头目随行，身着锁子甲或同级护甲（2 护甲），佩长剑（d10）或弩（d8）。',
      '忠诚：进行士气检定时，以头目的 WIL（13）豁免。头目一死，余众即溃。',
    ],
  },
  banshee: {
    name: '报丧女妖',
    attacks: { 'ghostly touch': ZH_ATTACKS['ghostly touch'] },
    traits: [
      '死后久久不散的虚体怨灵，纠缠生者。',
      '不受寒冷、炎热或天候所伤。铁器对其造成的伤害为强化。',
      '哀嚎：闻者须意志豁免，失败则昏厥。',
    ],
  },
  basilisk: {
    name: '石化蜥蜴',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '在地底深处或脚下荆棘丛中筑巢的长蛇形蜥蜴。',
      '不与石化蜥蜴对视便难以与之战斗。（面向它的攻击为受损。）',
      '凝视：面向石化蜥蜴的目标会自下而上缓缓石化，三轮后彻底僵固。用石化蜥蜴的砂囊可熬制解药。它的倒影无害。',
    ],
  },
  'blink-dog': {
    name: '闪现犬',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '效命于强大主人的瞬移犬类。',
      '可随意遁出现实。针对它们的近战攻击为受损。',
    ],
  },
  'blood-elk': {
    name: '血麋',
    attacks: { horns: ZH_ATTACKS.horns },
    traits: [
      '由贪婪或自私之举引发的暴行所诞。',
      '为果腹而杀，却永无餍足。它们永远饥饿。',
      '致命伤害：以角挑开受害者的肚腹，扯出内脏。',
    ],
  },
  boggart: {
    name: '博格特',
    attacks: {},
    traits: [
      '粗野多毛的捣蛋鬼，视亮闪闪的小玩意重于钱币。',
      '博格特拥有描绘其本性的真名。得知真名者便能驾驭它们。',
      '魔法：博格特能赋予物件生命、散布迷惑、制造魔法伪装、使用念力与传送。',
    ],
  },
  'bone-construct': {
    name: '骸骨巨偶',
    attacks: { 'sharpened arms': ZH_ATTACKS['sharpened arms'] },
    traits: [
      '以骸骨与邪术造就的四臂巨构。',
      '无智守卫，随时攻击除其创造者之外的任何生灵。',
      '分队',
    ],
  },
  bugbear: {
    name: '熊地精',
    attacks: { club: ZH_ATTACKS.club },
    traits: [
      '体型庞大、形似地精的毛皮生物。',
      '偏好以潜行与诡计占得先机。',
      '常统率同类组成的队伍（多为哥布林）。',
    ],
  },
  'burrowing-horror': {
    name: '掘地恐魔',
    attacks: { bite: ZH_ATTACKS.bite, 'acid squirt': ZH_ATTACKS['acid squirt'] },
    traits: [
      '多足、黑眼闪亮的巨型虫类。以泥土、根茎与血肉为食。',
      '潜伏在表层之下伏击毫无防备的生灵。',
      '致命伤害：目标失去一个身体部位。掷 1d6。1：头部，2-4：腿，5-6：手臂。',
    ],
  },
  'cave-locust': {
    name: '洞穴蝗虫',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '栖居洞穴的巨型食草蟋蟀。对多数毒物免疫。',
      '天生的体色使它们与岩石浑然一体。受威胁时发出刺耳尖啸。',
    ],
  },
  centaur: {
    name: '半人马',
    attacks: { spear: ZH_ATTACKS.spear, 'short bow': ZH_ATTACKS['short bow'] },
    traits: [
      '下半身为马身马腿、上半身却似人形的生灵。',
      '极少独行，更愿与同类相伴。',
    ],
  },
  cobblehounds: {
    name: '卵石猎犬',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '通常用作大墓或神器守卫的静止构装体。',
      '不受凡俗劝诱手段影响，却独爱一根好骨头。',
    ],
  },
  'creeping-vines': {
    name: '蔓生藤蔓',
    attacks: { vines: ZH_ATTACKS.vines },
    traits: [
      '外表如同寻常的休眠藤蔓。袭击路过的生灵，以其尸身为肥。',
      '致命伤害：目标被拽上半空，数分钟内窒息而亡。',
    ],
  },
  'crypt-guardian': {
    name: '墓穴守卫',
    attacks: { 'ethereal claws': ZH_ATTACKS['ethereal claws'] },
    traits: [
      '身着鼓荡长袍的活动骷髅。眼窝泛着摄人的红光。守护墓穴与陵寝，不受惊扰便不会攻击。',
      '针对它们的非魔法攻击为受损。',
      '能将视野内的任何目标传送到附近的随机房间。',
    ],
  },
  dryad: {
    name: '树精',
    attacks: { 'knotted arms': ZH_ATTACKS['knotted arms'] },
    traits: [
      '羞怯而护林心切的树之精魂，化作绿肤美貌的人形。',
      '无法远离所栖之树。树若被毁，它们随之消亡。',
      '迷乱：目标陷入困惑，渐渐远离寄主之树。每轮意志豁免一次以挣脱。',
    ],
  },
  ettin: {
    name: '双头巨人',
    attacks: { club: ZH_ATTACKS.club },
    traits: [
      '巨人的双头近亲。偏爱洞窟与地下陋室。',
      '无法被突袭。',
    ],
  },
  'eye-of-terror': {
    name: '恐惧之眼',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '漂浮的球体，生着大嘴、巨眼与数只长在长柄顶端的小眼。',
      '它们绝顶聪明、极度贪婪，且彻底疯癫。',
      '可随意施展以下法术：魅惑、恐惧症、念力、睡眠、换位、视见。对它们施放的魔法须意志豁免，否则哑火消散。',
    ],
  },
  'frost-elf': {
    name: '霜精灵',
    attacks: { 'icicle dagger': ZH_ATTACKS['icicle dagger'] },
    traits: [
      '美丽、寡情而长寿。',
      '对多数魔法有抗性。',
      '可随意施展以下法术：睡眠、传送、侦测魔法。',
    ],
  },
  gargoyle: {
    name: '石像鬼',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '行动迟缓的魔法石像，形如带翼怪物，常被用作守卫或看门犬。',
      '夜间巡游，却畏惧白昼——阳光会将它们定在原地。',
      '免疫魅惑与魔法睡眠。',
    ],
  },
  'gelatinous-ooze': {
    name: '凝胶软泥怪',
    attacks: { 'devouring touch': ZH_ATTACKS['devouring touch'] },
    traits: [
      '大团无定形的透明胶质。在地城与地下洞窟中无脑觅食。',
      '致命伤害：目标被吞没，每轮承受 d6 点 STR 伤害，直至被消化殆尽。',
    ],
  },
  ghost: {
    name: '幽灵',
    attacks: { 'life drain': ZH_ATTACKS['life drain'] },
    traits: [
      '不得安息者的虚体亡魂，唯魔法与特定的涂油仪式能伤之。',
      '致命伤害：目标须意志豁免，失败则被附身，只能听凭幽灵摆布。',
    ],
  },
  ghoul: {
    name: '食尸鬼',
    attacks: { 'elongated claws': ZH_ATTACKS['elongated claws'] },
    traits: [
      '灰肤人形怪物，身着褴褛衣衫，只垂涎生者之肉。',
      '致命伤害：目标因腐坏之伤陷入匮乏，除非得到牧师或高明医者救治，否则 d4 天内丧命。若尸体未焚，日后亦会化作食尸鬼。',
    ],
  },
  'giant-scorpion': {
    name: '巨蝎',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '马匹大小的蛛形动物，常见于干旱地带或洞窟。',
      '致命伤害：尾刺之毒液化目标内脏，额外造成 d8 点 STR 伤害。该 STR 损失为永久。',
    ],
  },
  gnoll: {
    name: '豺狼人',
    attacks: { spear: ZH_ATTACKS.spear },
    traits: [
      '远古奥术实验催生的凶残鬣狗人。',
      '致命的战士，或结队（如分队）进攻，或独自出击。',
    ],
  },
  goblin: {
    name: '哥布林',
    attacks: { dagger: ZH_ATTACKS.dagger, sling: ZH_ATTACKS.sling },
    traits: [
      '矮小怪诞的类人生物，肤色呈绿、棕、灰等土色。',
      '回避战斗，只在占优时出手，惯用打了就跑的战术。',
      '有时骑着凶暴狼。',
    ],
  },
  'green-dragon': {
    name: '绿龙',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '栖居森林的巨蛇，头顶高耸绿鳞。囤积海量财宝。',
      '以智谋与狡诈操纵弱者为其效力。',
      '剧毒瘴气：附近之人须敏捷豁免以逃出其范围，否则失去 1d4 点 STR 并陷入匮乏。',
      '分队',
    ],
  },
  griffon: {
    name: '狮鹫',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '贪婪的混种，鹰首鹰翼，狮身。',
      '幼时捕获并妥善训练可作坐骑。',
      '以惊人速度飞行出击，俯冲攫取猎物。',
      '致命伤害：以利喙撕下受害者的血肉与骨骼。',
      '分队',
    ],
  },
  'grizzly-bear': {
    name: '灰熊',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '常见于山地、林地与草原的红棕熊。',
      '喜食鱼与肉，会袭击少数挡道的倒霉蛋。',
      '致命伤害：撕咬受害者，额外造成 d6 点 STR 伤害。受害者会迅速失血而亡。',
    ],
  },
  harpy: {
    name: '鹰身女妖',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '巨鹰之身、人形之首的丑陋怪物。',
      '因体型比例失调，行动与飞行都显笨拙。仰赖被魅惑的受害者为其效劳。',
      '歌声：附近之人须意志豁免，失败则被其歌声魅惑，追随并护卫鹰身女妖。',
    ],
  },
  hellhound: {
    name: '地狱犬',
    attacks: { bite: ZH_ATTACKS.bite, 'fire breath': ZH_ATTACKS['fire breath'] },
    traits: [
      '栖居火山附近的凶悍智犬。',
      '免疫火焰与高温伤害。一口下去热得足以熔铁。',
    ],
  },
  hobgoblin: {
    name: '大地精',
    attacks: { mace: ZH_ATTACKS.mace },
    traits: [
      '地精的高大壮硕近亲。蛰居地下要塞，直至被征召参战。',
      '有指挥官在场时，士气豁免自动成功。',
      '受训协同作战。若同伴与同一敌人交战，其造成的伤害为强化。',
    ],
  },
  'hooded-men': {
    name: '兜帽人',
    attacks: { leystaff: ZH_ATTACKS.leystaff },
    traits: [
      '密林守望者；一个从地脉、符文石之类汲取力量的教团。',
      '致命伤害：汲取受害者部分灵魂（1d4 点 WIL 伤害）。',
      '携带下列法术书中的两本：魅惑、催眠、推/拉、护盾。',
    ],
  },
  hydra: {
    name: '九头蛇',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '生有九个蛇首的大型爬行生物。一旦锁定猎物便极难摆脱。',
      '遭受致命伤害时，九头蛇失去一颗头。它仍继续战斗，直至头尽。',
      '分队',
    ],
  },
  'invisible-stalker': {
    name: '隐形潜猎者',
    attacks: { fists: ZH_ATTACKS.fists },
    traits: [
      '被强大法师塑入现实的智能存在。完全隐形且无声。',
      '其攻击直接造成 STR 伤害（需扣除护甲）。',
    ],
  },
  'killer-bees': {
    name: '杀人蜂',
    attacks: { sting: ZH_ATTACKS.sting },
    traits: [
      '筑地下蜂巢的超大蜜蜂。极度好斗，攻击一切靠近之物。',
      '酿制能治愈 1d6 点 STR 的奇蜜。3 次。',
      '蜜蜂造成 STR 伤害时，螫针会扎入目标，每轮造成 d4 伤害，直至拔出。',
      '分队',
    ],
  },
  kobold: {
    name: '狗头人',
    attacks: { bite: ZH_ATTACKS.bite, spear: ZH_ATTACKS.spear },
    traits: [
      '无毛、犬面鳞肤的类人生物。黑暗中视物无碍，却受阳光直射所伤。',
      '以陷阱与伏击克敌。常为更强大的生物效力。',
    ],
  },
  lamia: {
    name: '拉弥亚',
    attacks: { 'toothy bite': ZH_ATTACKS['toothy bite'] },
    traits: [
      '形似半人马的生灵，猎食他人生命力，以超常的魅力与智识诱惑受害者。上半身通常似人，下半身则随意为某种兽形混种。',
      '天生通晓魔法。可随意制造幻象、魅惑生灵并易容改扮。',
      '致命伤害：目标承受 d6 点 WIL 伤害，其灵魂被缓缓抽离，随后为拉弥亚所惑，在其面前唯命是从。',
    ],
  },
  lich: {
    name: '巫妖',
    attacks: { 'soul dagger': ZH_ATTACKS['soul dagger'] },
    traits: [
      '以性命为终极代价换取不朽的强大术士。如今其权欲无穷无尽。',
      '将自身缚于一件凡间器物以维系非生之躯，该器物通常由至少 d6 名亡灵仆从守护。',
      '携带下列法术书中的至多六本：活化物品、奥法之眼、致聋、拆解、元素之墙、狂乱、门扉、悬空、憎恨、物主辨识、敲击、安抚、起尸、唤灵、护盾、睡眠、烟形、念力、心灵感应、传送、视见、法师印记。',
    ],
  },
  manticore: {
    name: '蝎狮',
    attacks: { claws: ZH_ATTACKS.claws, 'tail spike': ZH_ATTACKS['tail spike'] },
    traits: [
      '心怀怨毒的怪物，人面狮身，生蝙蝠之翼与蝎尾。栖居山野、废弃城堡与被遗忘的地城。',
      '尾刺如飞镖般发射，数日后重新长出。收藏家愿为单根尾刺出价 150gp。',
      '致命伤害：目标陷入匮乏，直至睡上一个好觉。此前他们举止粗野、自私而残忍（若本性如此，则变本加厉）。',
    ],
  },
  mimic: {
    name: '拟形怪',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '心怀恶意的变形怪，化作地城中常见的无生命物件。',
      '伪装时纹丝不动，突袭靠近之人。',
      '拟形怪的唾液极为黏稠，难以清除。炼金师愿为最小一瓶出价高达 150gp。',
    ],
  },
  'mind-lasher': {
    name: '夺心鞭',
    attacks: { tentacles: ZH_ATTACKS.tentacles },
    traits: [
      '紫肤鱿首的类人生物。栖居地底深处或远航星海的船舰。以其他类人生物的大脑为食，汲取记忆与生命精华。才智极高，却邪恶到难以置信。',
      '心灵冲击：附近目标须意志豁免，失败则失去 1d4 点 WIL 并陷入麻痹。',
      '致命伤害：一条触手将受害者的大脑从颅骨中扯出。',
    ],
  },
  minotaur: {
    name: '牛头人',
    attacks: { 'two-handed axe': ZH_ATTACKS['two-handed axe'], charge: ZH_ATTACKS.charge },
    traits: [
      '牛首的大型类人生物（多为雄性）。栖居迷宫或地城。',
      '出色的追踪者，嗅觉敏锐，方向感极佳。',
    ],
  },
  mummy: {
    name: '木乃伊',
    attacks: { 'necrotic touch': ZH_ATTACKS['necrotic touch'] },
    traits: [
      '裹着殓布的亡灵人形。见于金字塔、遗迹、神庙与陵墓。',
      '致命伤害：目标染上木乃伊腐毒，须由专科医者治愈方能恢复 STR。目标同时陷入匮乏。',
    ],
  },
  naga: {
    name: '娜迦',
    attacks: { sword: ZH_ATTACKS.sword, bite: ZH_ATTACKS.bite },
    traits: [
      '下身、尾巴与脖颈皆为蛇形的类人生物。栖居炎热丛林与湮没于时光的神庙。',
      '以狡诈与催眠捕获生灵，役之为奴。',
      '凝视：面向娜迦的目标被催眠，屈从其意志。受惑者不会被驱使施暴。',
    ],
  },
  'night-cat': {
    name: '夜猫',
    attacks: { claws: ZH_ATTACKS.claws },
    traits: [
      '聪明的夜行有袋类，栖身森林与沼泽。成群狩猎。',
      '致命伤害：夜猫在目标仍活着时便开吃（d4 点 STR 伤害）。',
    ],
  },
  'night-hag': {
    name: '夜鬼婆',
    attacks: { talons: ZH_ATTACKS.talons },
    traits: [
      '栖居死林、沼泽与泥淖的丑陋老妪。',
      '携带下列法术书中的三本：奥法之眼、易容、雾云、物主辨识、烟形。',
    ],
  },
  nightmare: {
    name: '梦魇',
    attacks: { 'flaming hooves': ZH_ATTACKS['flaming hooves'] },
    traits: [
      '聪明的恶魔之马，目如燃炭，鼻孔冒烟，四蹄烈焰。',
      '因其周身浓烟，针对梦魇的近战攻击为受损。',
    ],
  },
  ogre: {
    name: '食人魔',
    attacks: { club: ZH_ATTACKS.club },
    traits: [
      '身形庞大、贪食无度的凶蛮之辈，心地不善，智力低下。',
      '极易被闪亮之物打动，巢穴里堆着一袋袋金银财宝。',
    ],
  },
  owlbear: {
    name: '枭熊',
    attacks: { beak: ZH_ATTACKS.beak, claws: ZH_ATTACKS.claws },
    traits: [
      '形似熊的食肉兽，生着猫头鹰的面孔。见于密林之中。据传是魔法事故的产物。',
      '致命伤害：一件护甲被撕碎摧毁。',
    ],
  },
  phoenix: {
    name: '不死鸟',
    attacks: { talons: ZH_ATTACKS.talons },
    traits: [
      '纯焰所化的聪慧鹰形精魂，见于荒僻沙漠与高山之巅。',
      '若被杀死，会爆作一团烈焰。1d3 天后自灰烬中重生。',
      '其羽毛因疗愈之效而备受追捧。',
    ],
  },
  pixie: {
    name: '小妖精',
    attacks: {},
    traits: [
      '生着昆虫翅膀的微型类人生物。天生隐形。',
      '可随意施展睡眠与伪装术。',
    ],
  },
  'purple-worm': {
    name: '紫虫',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '蛰居地底深处巨大洞穴的庞然巨虫，只有进食才上到地表。见于高海拔荒漠与炎热苔原。',
      '致命伤害：目标被吞食，因虫腹中的酸液承受 d8 点 STR 伤害。',
      '分队',
    ],
  },
  'red-cap': {
    name: '红帽妖',
    attacks: { 'dual sickles': ZH_ATTACKS['dual sickles'] },
    traits: [
      '自仙境中任其腐坏的血泊中诞生。因沐浴鲜血，其帽殷红如血。',
      '对生无可恋之人不屑一顾，因为杀之无趣。',
      '致命伤害：目标被开膛破肚，喷溅的鲜血补回红帽妖所受的 STR 损失。',
    ],
  },
  reptilian: {
    name: '蜥蜴人',
    attacks: { 'bone spear': ZH_ATTACKS['bone spear'] },
    traits: [
      '两栖类人生物，在沼泽与丛林附近聚族而居。',
      '以猎物之骨打造护甲与武器。它们什么都吃，包括类人生物。',
    ],
  },
  'root-goblin': {
    name: '根地精',
    attacks: { spear: ZH_ATTACKS.spear },
    traits: [
      '除非占优（如人数众多），否则回避战斗。',
      '拼死守护偷来的财物。',
      '根地精视法术书为珍宝，随时愿意交易。',
    ],
  },
  'root-witch': {
    name: '根须女巫',
    attacks: { 'tuber-fingers': ZH_ATTACKS['tuber-fingers'] },
    traits: [
      '挖洞好手，藏身近水的地下。把细小叶须伸到空中作饵。',
      '在地面上形貌略似人形，面孔如同腐烂的树桩。',
      '愿以稀有矿物交换任何种类的「新鲜尸体」。',
    ],
  },
  'rust-monster': {
    name: '锈蚀怪',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '形似犰狳，尾如棍棒，触角细长。以铁与锈蚀金属为食。',
      '其触角碰到的凡俗金属瞬间生锈。能从远处嗅到金属的气味。',
      '致命伤害：金属护甲锈成无用的累赘。',
    ],
  },
  'sea-hag': {
    name: '海鬼婆',
    attacks: { 'long claws': ZH_ATTACKS['long claws'] },
    traits: [
      '青肤的鬼魅老妪，栖居海藻林与温暖浅海。',
      '免疫法术书魔法。',
      '骇人凝视：目标被恐惧压倒（HP 降至 0）。每轮意志豁免以破除法术。',
    ],
  },
  shadow: {
    name: '暗影',
    attacks: { 'draining touch': ZH_ATTACKS['draining touch'] },
    traits: [
      '形如活影的虚体怪物。凡俗攻击、睡眠与心灵操控皆不能伤。',
      '致命伤害：目标失去 d4 点 STR。若 STR 降至 0，其亦化为暗影。',
      '无视护甲',
    ],
  },
  'shambling-mound': {
    name: '蹒跚蔓尸',
    attacks: { tendrils: ZH_ATTACKS.tendrils },
    traits: [
      '由黏滑植被构成的高大人形。栖居阴暗沼泽与潮湿地下。',
      '致命伤害：目标被整个吞下拖走。',
      '分队',
    ],
  },
  skeleton: {
    name: '骷髅',
    attacks: { 'rusty sword': ZH_ATTACKS['rusty sword'], bow: ZH_ATTACKS.bow },
    traits: [
      '常听命于主人或死灵法师，多以 3 具以上结群出现。',
      '被发现时穿着死亡那一刻的装束。',
      '骷髅被击倒后，若骸骨未被散开，便会重新成形。',
    ],
  },
  'sky-giant': {
    name: '天穹巨人',
    attacks: { mace: ZH_ATTACKS.mace },
    traits: [
      '白肤高耸的巨人，居于高山之巅的城堡。',
      '因周身狂风，针对它们的远程攻击为受损。',
      '分队',
    ],
  },
  sphinx: {
    name: '斯芬克斯',
    attacks: { claws: ZH_ATTACKS.claws, beak: ZH_ATTACKS.beak },
    traits: [
      '上半身与头为人、生鹰翼狮身的神话野兽。免疫一切魔法。',
      '向每个相遇之人出谜。答错通常意味着死亡。它们几乎知晓一切值得知晓之事。',
      '咆哮：闻者须意志豁免，失败则惊恐奔逃。',
    ],
  },
  'storm-giant': {
    name: '风暴巨人',
    attacks: { 'great sword': ZH_ATTACKS['great sword'] },
    traits: [
      '楼宇般庞大的类人生物，古铜肤色，浅色头发。居于最高的山峰与最嶙峋的海岸。',
      '雷电不能伤，可随心召唤风暴云。能御风而飞，以风为车。',
      '雷鸣掌：对单个目标造成 4 点 STR 伤害。身着金属护甲者承受双倍伤害。',
      '分队',
    ],
  },
  'swine-thing': {
    name: '猪形怪',
    attacks: { gore: ZH_ATTACKS.gore },
    traits: [
      '肥胖的类人生物，会化作巨大猪形怪物以饱餐人肉。',
      '偏好猎食靠近森林与湿地的偏远聚落。只能在夜间变形。',
      '魅惑：目标对猪形怪唯命是从，直至其被杀死。每轮意志豁免一次以挣脱。',
    ],
  },
  titan: {
    name: '泰坦',
    attacks: { 'lightning sword': ZH_ATTACKS['lightning sword'] },
    traits: [
      '神话中的巨人，容光绝美，体魄强健。性情仁厚，却易陷自大。',
      '出身其他位面，但有时在凡间建有据点。',
      '可随意悬浮、变形并塑形元素。',
      '分队',
    ],
  },
  treant: {
    name: '树人',
    attacks: { roots: ZH_ATTACKS.roots },
    traits: [
      '有知性的双足树木，树干上隐现人形面孔。见于密林最深处。',
      '语速缓慢沉重，嗓音低沉。与时光同寿，可活数千年。',
    ],
  },
  triton: {
    name: '特里同',
    attacks: { trident: ZH_ATTACKS.trident },
    traits: [
      '水生类人生物，银肤蓝绿发，覆鳞双腿末端生鳍。栖居近岸的温暖水域。',
      '栖身于以海岩与珊瑚雕成的华美城堡。驱使大群游鱼，既护身又果腹。',
    ],
  },
  troll: {
    name: '巨魔',
    attacks: { bite: ZH_ATTACKS.bite, claws: ZH_ATTACKS.claws },
    traits: [
      '生满疣粒的巨大人形，皮肉间杂树皮。栖居地下或密林深处，也盘踞昔日受害者的残破家园。食肉。',
      '遭受致命伤害时，巨魔纵使血肉横飞、断肢离体也仍继续战斗。唯 STR 降至 0 才算真正毙命。除非头颅浸于酸液、火焰或强力魔法之中，否则 1d4 天内完全再生。',
    ],
  },
  unicorn: {
    name: '独角兽',
    attacks: { horn: ZH_ATTACKS.horn },
    traits: [
      '额生独角的魔法之马。生性羞怯，却骄傲而倔强，被视作神圣存在。',
      '其鬃毛因强效疗愈之力而价值不菲。',
      '无视护甲',
    ],
  },
  vampire: {
    name: '吸血鬼',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '魅惑迷人的亡灵，啜饮凡人之血。夜间活动，白昼睡于棺中。可随意化作蝙蝠。',
      '再生：受伤的吸血鬼撕咬有血目标时恢复 6 HP。若被杀死，它化为一团气体退回棺中，于下个夜晚重新成形。唯阳光曝晒或毁其棺木方能将其彻底杀死。',
      '致命伤害：吸血鬼汲取目标的精魂，对 WIL 造成 d12 伤害。若目标 WIL 因此降至 0，便会死去并被化作吸血鬼的奴仆。',
    ],
  },
  viper: {
    name: '毒蛇',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '常见于洞窟、地坑等阴暗之处的毒蛇。其毒囊可制解毒剂。',
      '凭热感与气味追踪猎物。',
      '致命伤害：目标中毒，无解药则 1d12 小时内毙命。',
    ],
  },
  'warp-panther': {
    name: '次元豹',
    attacks: { tentacles: ZH_ATTACKS.tentacles, bite: ZH_ATTACKS.bite },
    traits: [
      '形似黑豹的狰狞掠食者，背生锋利如刃的长触手。',
      '对魔法攻击有抗性。施法者须意志豁免，法术才能如其所愿生效。',
      '可随意短距传送。憎恶闪现犬。',
    ],
  },
  'warrior-snail': {
    name: '披甲巨蜗',
    attacks: { tentacles: ZH_ATTACKS.tentacles },
    traits: [
      '生着沉重棍状触手的巨型披甲蜗牛。',
      '有些品种的螺壳色彩斑斓，能反射魔法攻击。',
    ],
  },
  'water-elemental': {
    name: '水元素',
    attacks: { spray: ZH_ATTACKS.spray },
    traits: [
      '湖泊、河流与海洋的稀有精魂。',
      '针对水元素的凡俗攻击为受损。',
      '致命伤害：目标被水流裹住，三轮内溺毙。',
    ],
  },
  werewolf: {
    name: '狼人',
    attacks: { claws: ZH_ATTACKS.claws, bite: ZH_ATTACKS.bite },
    traits: [
      '凶残的兽化人，可随意化作狼形。',
      '凡俗攻击对狼人为受损，但银制武器的攻击为强化。',
      '致命伤害：目标染上兽化症，将于下一个月圆之夜化为狼人。',
    ],
  },
  wight: {
    name: '尸妖',
    attacks: { 'long sword': ZH_ATTACKS['long sword'] },
    traits: [
      '可怖的堕落武士，为恶念而复生。常跨着同样可怖的梦魇坐骑，率低等亡灵出战。',
      '致命伤害：若豁免失败，任何 STR 损失皆为永久。',
    ],
  },
  'will-o-wisp': {
    name: '鬼火',
    attacks: {},
    traits: [
      '冷焰所化的夜行精魂，常见于茂密林地与沼泽泥淖。',
      '以引人迷途著称，或引向尸首，或引回故里。',
    ],
  },
  wolf: {
    name: '狼',
    attacks: { bite: ZH_ATTACKS.bite },
    traits: [
      '主要栖居森林或苔原的大型犬科动物。',
      '幼时捕获，悉心调教可驯。',
    ],
  },
  'wood-troll': {
    name: '木巨魔',
    attacks: { bite: ZH_ATTACKS.bite, club: ZH_ATTACKS.club },
    traits: [
      '大型类人生物，双臂细长，由树皮或根须构成。它们栖居森林，与周遭植被心意相通。',
      '若被杀死，它们会缓慢再生，除非尸体被移出森林或付之一炬。',
      '致命伤害：目标的伤口开始长出苔藓与细枝。',
    ],
  },
  wyvern: {
    name: '双足飞龙',
    attacks: { stinger: ZH_ATTACKS.stinger },
    traits: [
      '体型庞大、聪慧有翼的爬行动物。任何地形皆可栖身，偏爱干燥峭壁。',
      '回避其他生灵，更喜欢远远地悄然跟踪目标。',
      '致命伤害：受害者被尾刺钉住动弹不得。双足飞龙随后咬下其头颅。',
    ],
  },
  zombie: {
    name: '僵尸',
    attacks: { 'jagged nails': ZH_ATTACKS['jagged nails'] },
    traits: [
      '经死灵仪式或邪祟影响而复生的尸骸。免疫一切心灵影响。',
      '若不彻底毁去（如焚烧、完全肢解等），僵尸数分钟内便会再度爬起。',
      '致命伤害：目标受感染并陷入匮乏。若得不到专科医者的救治，将在 1d4 天内化为僵尸。',
    ],
  },
};

/** Monster Categories 20 group names (glossary terms matching EN GROUPS keys). */
export const ZH_MONSTER_GROUPS: Readonly<Record<string, string>> = {
  Avian: '飞禽',
  Beast: '野兽',
  Behemoth: '巨兽',
  Construct: '构装体',
  Demon: '恶魔',
  Extraplanar: '异界生物',
  Fey: '妖精',
  Giant: '巨人',
  Goblinoid: '地精类',
  Humanoid: '类人',
  Hybrid: '混种',
  Incorporeal: '虚体',
  Insectoid: '虫类',
  Lizard: '蜥蜴',
  Magical: '魔法生物',
  Mythical: '神话生物',
  Plant: '植物',
  'Shape Shifter': '变形者',
  Undead: '亡灵',
  Unusual: '奇异',
};
