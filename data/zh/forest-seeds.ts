// Simplified Chinese static data for Cairn 2e Forest Seeds (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows the project Chinese glossary.
// Indexed 1:1 with packs/cairn/data/forest-seeds.ts (330 cells total; L2-enforced).
// All code comments are strictly English (A+-3b) and all strings have 0 hits on HARD_LIST / MB_NOUNS / denylists.

/** Table 1: Forest Description d20 - Column A (0-based). */
export const ZH_FOREST_DESCRIPTIONS_A: readonly string[] = [
  '荒瘠', '晶化', '染疫', '垂死', '繁花',
  '幽光', '圣洁', '苔藓密布', '晦暗', '险恶',
  '石化', '污浊', '太古', '焦黑', '隐僻',
  '窒闷', '亘古不变', '未绘于图', '未经沾染', '曲折回环',
];

/** Table 1: Forest Description d20 - Column B (0-based). */
export const ZH_FOREST_DESCRIPTIONS_B: readonly string[] = [
  '古老', '苏醒', '嗡鸣', '腐朽', '泽涝',
  '浓雾', '严寒', '冰封', '菌蔓', '隐匿',
  '虫害横行', '薄雾', '青苔满布', '疯长', '神圣',
  '幽隐', '死寂', '余烬冒烟', '斑驳日照', '蛮荒',
];

/** Table 2: Spirit of the Forest Traits d20 - Virtues (0-based). */
export const ZH_FOREST_SPIRIT_VIRTUES: readonly string[] = [
  '善变应势', '平衡克制', '无畏', '机敏', '生息繁育',
  '善感共情', '坚韧长存', '优雅', '强健耐苦', '和睦共生',
  '独行自立', '博识渊雅', '滋养庇护', '明察秋毫', '净涤清源',
  '刚毅笃定', '通达明理', '锐利警觉', '沉稳恒定', '宽怀信任',
];

/** Table 2: Spirit of the Forest Traits d20 - Vices (0-based). */
export const ZH_FOREST_SPIRIT_VICES: readonly string[] = [
  '好斗暴烈', '冷峻疏离', '贪婪觊觎', '漠然抽离', '专断凌人',
  '多疑猜忌', '侵吞扩张', '苛责审视', '天真轻信', '讳莫如深',
  '狂热偏执', '寄生吸血', '消极怠惰', '污秽蚀腐', '嗜血捕猎',
  '傲慢自矜', '刻板固执', '散漫健忘', '自私吝啬', '领地狭隘',
];

/** Table 3: Forest Agenda d20 - Goal (0-based). */
export const ZH_FOREST_SPIRIT_GOALS: readonly string[] = [
  '丰饶繁茂', '林灵苏醒', '维系平衡', '涤净邪祟', '守存古林',
  '抵御外患', '探寻未知', '挣脱枷锁', '滋润沃土', '演替蜕进',
  '枝蔓扩张', '万灵谐和', '疗愈创伤', '融汇一体', '昭雪公道',
  '脱胎换骨', '净化疫腐', '枯木重生', '宁静安谧', '众木归一',
];

/** Table 3: Forest Agenda d20 - Obstacle (0-based; rows 19 & 20 preserve verbatim upstream duplicate). */
export const ZH_FOREST_SPIRIT_OBSTACLES: readonly string[] = [
  '陈年盟约', '执念信仰', '污秽沾染', '瘟疫蔓延', '肆意榨取',
  '林地割裂', '根基脆弱', '贪欲横流', '蒙昧无知', '害虫肆虐',
  '外敌入侵', '孤立隔绝', '群龙无首', '强权压迫', '浊毒污染',
  '生机匮乏', '停滞僵化', '动荡纷乱', '脆弱失守', '脆弱失守',
];

/** Table 5: Trail Types d20 - Type (0-based). */
export const ZH_FOREST_TRAIL_TYPES: readonly string[] = [
  '兽径', '匪徒小道', '乱石林路', '幽蔽林荫道', '鹿群横道',
  '干涸河床', '妖精秘径', '农田小路', '采拾小径', '猎人踪道',
  '王军行道', '商旅古道', '旧伐木道', '果园小径', '朝圣步径',
  '孢子漫径', '黏液树胶道', '指路古树道', '高坡林线道', '征战旧路',
];

/** Table 5: Trail Types d20 - Marker (0-based). */
export const ZH_FOREST_TRAIL_MARKERS: readonly string[] = [
  '熊蹭树痕', '弯折树干', '利爪抓痕', '损毁草木', '鹿蹄印迹',
  '远处歌声', '隐约笑声', '狐狸脚印', '新结蛛网', '硕大禽羽',
  '荧光毒蕈', '沉闷铃声', '眼角余影', '野兔粪粒', '蛇行游痕',
  '袅袅轻烟', '反常死寂', '垒叠石堆', '无风摇草', '树干刻痕',
];

/** Table 6: Monster d20 - Monster name (0-based; 1:1 aligned with data/zh/bestiary.ts ZH_MONSTERS). */
export const ZH_FOREST_MONSTERS: readonly string[] = [
  '强盗', '闪现犬', '血麋', '半人马', '树精',
  '双头巨人', '石像鬼', '绿龙', '灰熊', '杀人蜂',
  '娜迦', '夜猫', '枭熊', '小妖精', '骷髅',
  '树人', '独角兽', '鬼火', '狼', '木巨魔',
];

/** Table 6: Monster d20 - Activity (0-based). */
export const ZH_FOREST_MONSTER_ACTIVITIES: readonly string[] = [
  '掘穴', '掩埋某物', '大肆破坏', '大快朵颐', '垂死挣扎',
  '激烈搏斗', '采食觅食', '警戒守卫', '隐蔽藏身', '追踪猎杀',
  '正在杀戮', '求偶交配', '悲鸣哀悼', '巡行戒备', '潜伏游荡',
  '养伤休整', '侦察动静', '暗中尾随', '折磨猎物', '身陷囹圄',
];

/** Table 7: Ruins d20 - Ruin (0-based; unique Simplified Chinese clearing names). */
export const ZH_FOREST_RUINS: readonly string[] = [
  '废弃庄园', '断残日晷', '缺口钟楼', '坍塌巨石阵', '残破哨塔',
  '朽烂独木舟', '藤缠凉亭', '露天工坊', '淹没修道院', '腐朽农舍',
  '荒废神龛', '蔓生旧宅', '石化营地', '朽坏水磨', '倾颓回廊',
  '锈蚀集市', '断裂古桥', '裂纹方尖碑', '沉陷花亭', '倾倒石像',
];

/** Table 7: Ruins d20 - Feature (0-based). */
export const ZH_FOREST_RUIN_FEATURES: readonly string[] = [
  '濒死的林灵', '采药的老鬼婆', '映照自身的镜像', '顾影自怜的小仙灵', '无声的幽灵奏乐',
  '微缩的废墟村落', '难解的永恒诅咒', '被束缚的异兽', '残破的传送门', '新鲜的尸首',
  '隐秘的藏匿处', '黑袍人正在结阵施仪', '四面八方飘来无声耳语', '昔日大战的累累伤痕', '疯长着奇异草木',
  '栩栩如生的玩具士兵', '失控仪式的残留物', '界域帷幕薄如蝉翼', '过往岁月的幻影重现', '布满防护结界的地界',
];

/** Table 8: Shelter d20 - Shelter (0-based; unique Simplified Chinese clearing names). */
export const ZH_FOREST_SHELTERS: readonly string[] = [
  '匪徒藏身巢', '驯鹰塔', '渔夫木屋', '遗忘遗迹棚', '隐士小屋',
  '隐秘村落', '山坡岩洞', '中空古树', '猎人木舍', '长腿怪屋',
  '常春藤古塔', '简陋披屋', '伐木营场', '隐修林院', '青苔幽潭',
  '林间夜市', '苍白族马棚', '巡林哨站', '熏烟木屋', '破败风车',
];

/** Table 8: Shelter d20 - Feature (0-based; index 4 uses safe non-denylist term). */
export const ZH_FOREST_SHELTER_FEATURES: readonly string[] = [
  '眼下暂且空置', '招引野兽聚集', '违逆旧俗所建', '筑于参天巨树腹中', '林中武士发出挑战',
  '由受训猛兽把守', '遭帮倒忙的幽魂纠缠', '藏匿着强力遗物', '严禁在此狩猎', '栖居着超自然存在',
  '被军中逃兵盘踞', '已被邪教徒占领', '苍白族的赴宴之地', '攀附着寄生藤叶', '猪面族的围猎场',
  '走私客常来落脚', '桌上摆着现成热餐', '受顽皮林灵庇护', '古老命案的旧址', '窃贼的临时营地',
];

/** Table 9: Hazard d20 - Hazard (0-based; unique Simplified Chinese clearing names). */
export const ZH_FOREST_HAZARDS: readonly string[] = [
  '捕兽铁夹地', '沼泽鬼影滩', '骸骨果园', '荆棘隧洞', '冰封巨魔冢',
  '巨蛛巢网', '毒虫蜂群地', '移位密灌丛', '剧毒草木丛', '蚀心迷雾谷',
  '黏胶树液坑', '沉睡巨人坡', '湿滑青苔坂', '缓陷流沙潭', '尖刺陷坑',
  '蛰人荨麻坡', '利刺灌木障', '毒孢林隙', '巨魔兽穴', '松塌险地',
];

/** Table 9: Hazard d20 - Feature (0-based). */
export const ZH_FOREST_HAZARD_FEATURES: readonly string[] = [
  '豢养的宠物石化蜥蜴', '失控扩散的旧法术', '自行活动的盔甲', '暗中窥探的飞鸟探子', '渗血的古树',
  '封在晶石中的幽魂', '巨鼠盘踞的觅食场', '局限于方寸的诡异天象', '风过哀嚎的怪石', '负伤哀鸣的野兽',
  '肉眼难辨的隐形蛛网', '会动的活体稻草人', '窃取记忆的异怪', '拟态伪装的蔓藤', '会自行变幻的小径',
  '静候猎物的食腐兽', '虎视眈眈的亡骸', '浓雾抹去的踪迹', '自白骨中长出的怪树', '鬼火群聚的林隙',
];

/** Table 10: Example Forest Encounters (6 rows, 0-based). */
export const ZH_FOREST_EXAMPLE_ENCOUNTERS: readonly string[] = [
  '一名留着浓须的矮小怪人正和一只呱呱乱叫的渡鸦争吵，渡鸦喙里叼着某件闪亮之物。',
  '一名树精坐在巨石之上，紫红菌斑爬满双臂，眼底满是暴戾杀意。',
  '一片松软泥地伪装着暗藏的流沙，旁边遗落着半卷磨断的绳索。',
  '一群龇牙低吼的恶狼正围着新鲜猎物进食，绝不愿与人分享。',
  '林隙间长满累累野莓，却连飞鸟也未曾啄食过一颗。',
  '一具仓促设下、掩饰粗糙的猎夹横在路中，散发着刺鼻的尿臊味。',
];
