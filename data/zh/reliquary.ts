// Simplified Chinese static data for Cairn 2e Reliquary (all 46 Relics; pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0) with reference to Ascll-Ray/cairn-zh; changes were made;
// terminology follows data/zh/glossary.ts (Petty, Bulky, Detachment, HP, STR, DEX, WIL, Save, Fatigue, Deprived, Enhanced).
// Comments are strictly English-only; zero markdown markers and zero public-build denylist hits.

export interface ZhRelicEntry {
  readonly id: string;
  readonly name: string;
  readonly effect: string;
  readonly rechargeText: string | null;
}

/** All 46 Cairn 2e Relics in Simplified Chinese, aligned 1:1 with data/reliquary.ts. */
export const ZH_RELIQUARY_ENTRIES: readonly ZhRelicEntry[] = [
  {
    id: 'relic-a-blade-called-hope', name: '希望之刃',
    effect: '一把细长的弯剑，散发着微光，仅在完全黑暗中可见。在强烈阳光下，其首次攻击为强化。',
    rechargeText: null,
  },
  {
    id: 'relic-assassins-goblets', name: '刺客对杯',
    effect: '一对易碎的酒杯。倒入其中一只的任何液体都会与另一只交换。',
    rechargeText: null,
  },
  {
    id: 'relic-babbleflask', name: '胡言魔瓶',
    effect: '只要饮用者的母语既未被说出也未被听到，就能自动理解一门外语并流利地回话。',
    rechargeText: null,
  },
  {
    id: 'relic-barbed-epaulets', name: '倒刺肩章',
    effect: '带刺的肩甲，任何触碰它的人都会中毒（力量豁免，否则失去意识）。',
    rechargeText: null,
  },
  {
    id: 'relic-betterwand', name: '寻珍魔杖',
    effect: '指向一系列物品中最好的那个时，振动强度会增加。',
    rechargeText: '在持有魔杖时，自愿接受一笔糟糕的交易或买卖。',
  },
  {
    id: 'relic-bloodmap', name: '血脉舆图',
    effect: '一张空白的皮革羊皮纸，会吸收洒在其表面的任何血液，然后卷成紧密的卷轴。展开后可见一张粗略的地图，揭示任何剩余血液的当前位置。图像几分钟后消失。',
    rechargeText: '将一品脱自己的生命精华倒在图上，以血换血。在你能够休整并吃下一份口粮之前，你处于匮乏状态。',
  },
  {
    id: 'relic-coin-of-the-father', name: '圣父古币',
    effect: '将这枚看似一文不值的扁平金属块抛向空中，它会化作 d100 枚金币。幻币于一小时后消散。',
    rechargeText: '随身携带此币三日，期间不花费也不赚取任何钱财。',
  },
  {
    id: 'relic-dryads-tear', name: '树精之泪',
    effect: '击碎此水晶，与你所能触及的一棵树融为一体。你能感知那棵树所属森林中的一切动静。',
    rechargeText: null,
  },
  {
    id: 'relic-empathy-rod', name: '共情权杖',
    effect: '当两个生物同时触碰这根木杖，他们的肉体与情绪状态将完全交融，直至松手。',
    rechargeText: '将此杖作为礼物赠予一位旧敌。此为单向交易。',
  },
  {
    id: 'relic-eyestone', name: '瞳光秘石',
    effect: '选定一件由活物创造的物品。你能感知到最近的一件同类。',
    rechargeText: '置于一桶雨水中过夜。',
  },
  {
    id: 'relic-falconstone', name: '猎隼灵石',
    effect: '透过附近一只猛禽的双眼与双耳感知世界。它感受到的一切你皆能感受，但你无法控制它。',
    rechargeText: '猎杀并吃掉一只寻常猎物，将肉与石头一同烹煮。',
  },
  {
    id: 'relic-footpads-friend', name: '夜贼之友',
    effect: '软皮履，能自行适应任何脚型。留下的足迹散乱迂回，令人难以追踪。',
    rechargeText: null,
  },
  {
    id: 'relic-gate-chalk', name: '界门粉笔',
    effect: '在任何平坦表面上画一扇门，即可开启一条通往根域的单向通道。祝你好运。',
    rechargeText: null,
  },
  {
    id: 'relic-golden-wheat-paste', name: '金麦膏剂',
    effect: '与水混合后，此物质能将任意两件物体化学粘合。',
    rechargeText: null,
  },
  {
    id: 'relic-gossip-box', name: '蜚语秘匣',
    effect: '转动曲柄，即可重放当前地点过去一天内发出的任何声音。每转一圈回溯一小时。',
    rechargeText: '在匣子面前成功散播一则谎言。',
  },
  {
    id: 'relic-harbingers-bell', name: '先兆丧钟',
    effect: '悬挂于胸口高度，危险临近时便会鸣响。',
    rechargeText: '熔化重铸。每次重铸投 d6。若为 1-2，则永久损毁。',
  },
  {
    id: 'relic-homunculus-nail', name: '造人铁钉',
    effect: '以尖端刺破手指，再锤入任意小型物体，即可造出一名忠心仆役 [3 耐久度，4 力量，13 敏捷，5 意志]，完全听命于你。若未被摧毁，它将比你活得更久。',
    rechargeText: null,
  },
  {
    id: 'relic-honest-earworm', name: '真言耳虫',
    effect: '一条散发恶臭、小指大小的虫子，会爬入熟睡者的耳道，以耳垢为食。受害者随后在 1d4 小时内丧失说谎的能力。',
    rechargeText: null,
  },
  {
    id: 'relic-jar-of-ants', name: '百蚁魔瓮',
    effect: '掰开即释放一窝火蚁 [6 耐久度，2 力量，10 敏捷，1 意志，啃咬 (d10)，分队]。每两天消耗一份口粮。',
    rechargeText: null,
  },
  {
    id: 'relic-last-breath', name: '临终孤息',
    effect: '一柄有缺口的劣质短剑。将其插入大地，会形成一座水晶穹顶，将持剑者围困其中。穹顶无法以凡俗手段穿透，一旦再次拔起短剑便会碎裂。',
    rechargeText: '以此剑发出致命一击，将濒死者的灵魂吸入剑刃。剑中藏有一缕狡黠的灵识，会与持剑者交谈，永无止境地索求更多灵魂，更多！',
  },
  {
    id: 'relic-lightsucker-candle', name: '噬光魔烛',
    effect: '点燃后，这支黑色脂蜡散发的不是光，而是黑暗，即便在最明亮的白昼亦然。',
    rechargeText: null,
  },
  {
    id: 'relic-lovers-covenant', name: '恋人盟约',
    effect: '一瓶泛红墨水，正面印着一颗破碎的心。写下任意长度的契约。任何签署者皆受其约束，违者以死论处。',
    rechargeText: null,
  },
  {
    id: 'relic-mace-of-the-kingslayer', name: '弑君者钉头锤',
    effect: '将武器高举，喊出一道命令或宣言。任何意志豁免失败者，即便违背自身判断也必须服从。',
    rechargeText: '对某个团体或派系的首领发出致命一击。',
  },
  {
    id: 'relic-moth-mirror', name: '影蛾魔镜',
    effect: '一面全身双面玻璃镜。踏入镜中，即可传送至你所知的另一面镜子。你从另一侧出来时，会化作一大群嗡嗡作响的飞蛾，令周围人惊恐凝视之际陷入麻痹（意志豁免以避免）。你可随意恢复原形。此镜仅能单向运作。',
    rechargeText: null,
  },
  {
    id: 'relic-muffle-dust', name: '消音秘尘',
    effect: '一小袋细尘，撒出后能令 40 英尺半径内万籁俱寂。',
    rechargeText: null,
  },
  {
    id: 'relic-nightstone', name: '永夜黑石',
    effect: '从水下洞穴与丛林落水洞中捞出的罕见月形石。整颗吞下，即可消除全部疲乏与匮乏，如同安睡一夜、饱餐一顿。石头终会排出体外。那滋味可不好受。',
    rechargeText: null,
  },
  {
    id: 'relic-obliteration-scroll', name: '湮灭卷轴',
    effect: '一页写满胡言乱语的文件。在页上任意处签名，即可将你存在的所有认知从这层现实中抹去。无人会知晓或记得你，任何提及你姓名或血统的记载都将消失。卷轴会在一阵微带硫磺气味的烟雾中消散。',
    rechargeText: null,
  },
  {
    id: 'relic-parliaments-promise', name: '枭群之诺',
    effect: '一顶猫头鹰头形的头盔。佩戴者可像猫头鹰一样扭转头部，并在黑暗中视物如昼。佩戴此盔时，佩戴者会失去说话能力，只能发出最简单的咕咕声。',
    rechargeText: null,
  },
  {
    id: 'relic-phoenix-ash', name: '不死鸟余烬',
    effect: '撒在尸体上可复活死者。他们归来时身体完好，却对前世毫无记忆。',
    rechargeText: null,
  },
  {
    id: 'relic-ring-of-the-snake', name: '灵蛇指环',
    effect: '一枚锻铁蛇形戒指。戴于指上，便会陷入极深的睡眠，旁人多半以为你已死去。若取下戒指，你将醒来，神清气爽；否则，效果会在一个月后消退。',
    rechargeText: '将戒指与一具尸体同埋。一个月后，掘出尸体取回戒指。',
  },
  {
    id: 'relic-roc-feather', name: '巨鹏羽翎',
    effect: '坠落时握持，即可从任意高度安全飘落至地面。',
    rechargeText: null,
  },
  {
    id: 'relic-skull-whistle', name: '颅骨哨笛',
    effect: '发出刺骨尖啸，闻者（包括吹奏者本人）须通过意志豁免，否则暂时丧失行动能力。',
    rechargeText: '喂给乐器一撮从活人头骨上拔下的头发。',
  },
  {
    id: 'relic-soul-clump', name: '凝魂泥团',
    effect: '一颗拳头大小、表面布满小凸起的硬球。在平坦表面上滚动时，会吸附所有小于其当前质量的物体，随着附着物增多，其质量也随之增长。唯有活物不受影响。',
    rechargeText: null,
  },
  {
    id: 'relic-spystone', name: '窥视秘石',
    effect: '一块光滑扁平的石头，触手微温。捏紧可录下 40 英尺半径内的声音。再次捏紧即可回放，次数不限。',
    rechargeText: '若要录制新声音，需将石头在水面上至少打三次水漂后收回。',
  },
  {
    id: 'relic-sticky-rope', name: '黏附魔索',
    effect: '一条 100 英尺长的绳索，可黏附于任何表面。',
    rechargeText: '割下 10 英尺绳索，该段随即枯萎消散。',
  },
  {
    id: 'relic-stone-eater', name: '噬岩蜈蚣',
    effect: '一只啮齿动物大小的蜈蚣，以石头为食并能将其消化，不到一小时即可挖出一条小隧道。可多次使用，但前提是你能抓住它（敏捷 18）。',
    rechargeText: null,
  },
  {
    id: 'relic-stonewax-gum', name: '石蜡嚼胶',
    effect: '咀嚼后吐出。胶体会硬化并延展，形成完美无缺、牢不可破的密封。',
    rechargeText: null,
  },
  {
    id: 'relic-sponge-army', name: '海绵兵团',
    effect: '十二个由雕刻海绵制成的微型士兵。遇水后，它们会膨胀至正常大小 [8 耐久度，6 力量，13 敏捷，5 意志，硬化海绵 (d6)，分队]，并听从所见之人的命令，直到被摧毁或完全干涸（约 10 分钟）。',
    rechargeText: null,
  },
  {
    id: 'relic-tupshead-crown', name: '羊首战冠',
    effect: '一顶由坚韧高山橡木精心雕琢而成的公羊头头盔。羊角可作为武器使用 (d6+d6)。',
    rechargeText: null,
  },
  {
    id: 'relic-veilsilk-grip', name: '帷丝手套',
    effect: '戴上这只手套的手可以穿透固体物体。',
    rechargeText: '剪掉一根手指。',
  },
  {
    id: 'relic-voice-of-the-mountain', name: '群山之音',
    effect: '一块粗糙的鹅卵石，蕴含着山灵的精髓。碾碎可召唤地震或类似的自然灾害。别指望能幸免于难。',
    rechargeText: null,
  },
  {
    id: 'relic-ward-stone', name: '辟邪界石',
    effect: '一块平坦、不起眼的河石，上面刻有褪色的符号。砸碎后会释放出银色粉末，覆盖 20 英尺半径，使任何吸入者平静下来。',
    rechargeText: null,
  },
  {
    id: 'relic-whispergale', name: '低语狂风',
    effect: '一种气球状的植物，能捕捉口头信息，并在一天步行距离内送达指定地点。',
    rechargeText: null,
  },
  {
    id: 'relic-whistle-rope', name: '呼哨灵索',
    effect: '15 英尺长的高弹性皮革。在空中挥舞可产生强大的亚声波效果，驱赶野生动物。在水下也能使用。',
    rechargeText: null,
  },
  {
    id: 'relic-wonder-bar', name: '定空铁棒',
    effect: '按下铁棒侧面的开关，它便会在原地冻结，即便悬于半空亦然。一旦冻结，除非按下开关，否则任何力量都无法将其移动。',
    rechargeText: '双手紧握铁棒，中途不得松手，持续整整一小时（须通过意志豁免）。每日仅可尝试一次。',
  },
  {
    id: 'relic-wraith-lantern', name: '幽魂提灯',
    effect: '将某人的名字写在灯罩玻璃上，名字便会消失。提灯会显现一条通往其当前位置的路径，仅持灯者可见（无论昼夜）。',
    rechargeText: '借助提灯找到目标后，将其杀死，把灵魂困于灯中。杀死目标时，提灯必须在附近。',
  },
];

/** Simplified Chinese labels for Relic kind and recharge categories. */
export const ZH_RELIC_CATEGORY_LABELS = {
  kind: {
    rechargeable: '可充能',
    consumable: '消耗品',
    passive: '常驻',
  },
  rechargeCategory: {
    time_of_day: '时辰与周期',
    weather_nature: '天候与自然',
    downtime_ritual: '休整仪式与交易',
    combat_sacrifice: '战斗与献祭',
    location_immersion: '地貌与器物浸置',
  },
} as const;
