// Simplified Chinese static data for Cairn 2e Setting Seeds (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows a Chinese glossary maintained by the project.
// All code comments are strictly English (0 CJK in comments). Zero HARD_LIST / MB_NOUNS hits.
import type { CairnPoiKind, TerrainDifficulty } from '../../types';

export interface ZhCultureRow {
  roll: number;
  character: string;
  ambition: string;
}

export interface ZhResourceRow {
  roll: number;
  abundance: string;
  scarcity: string;
}

/** Culture d20 (Character + Ambition, 1-indexed, aligned with EN). */
export const ZH_CULTURE_ROWS: readonly ZhCultureRow[] = [
  { roll: 1, character: '利他', ambition: '丰饶' },
  { roll: 2, character: '艺术', ambition: '征服' },
  { roll: 3, character: '好奇', ambition: '掌控' },
  { roll: 4, character: '狡黠', ambition: '传教' },
  { roll: 5, character: '开明', ambition: '分裂' },
  { roll: 6, character: '坚韧', ambition: '霸权' },
  { roll: 7, character: '和睦', ambition: '开拓' },
  { roll: 8, character: '巧思', ambition: '效忠' },
  { roll: 9, character: '重商', ambition: '独立' },
  { roll: 10, character: '游牧', ambition: '求知' },
  { roll: 11, character: '避世', ambition: '顺应自然' },
  { roll: 12, character: '虔诚', ambition: '和平' },
  { roll: 13, character: '顽强', ambition: '权势' },
  { roll: 14, character: '尚学', ambition: '纯净' },
  { roll: 15, character: '坚忍', ambition: '名望' },
  { roll: 16, character: '困顿', ambition: '归乡' },
  { roll: 17, character: '守旧', ambition: '安稳' },
  { roll: 18, character: '好战', ambition: '安定' },
  { roll: 19, character: '富庶', ambition: '统一' },
  { roll: 20, character: '排外', ambition: '财富' },
];

/** Resources d20 (Abundance + Scarcity share the same list, 1-indexed, aligned with EN). */
export const ZH_RESOURCE_ROWS: readonly ZhResourceRow[] = [
  { roll: 1, abundance: '食物', scarcity: '食物' },
  { roll: 2, abundance: '燃料', scarcity: '燃料' },
  { roll: 3, abundance: '宝石', scarcity: '宝石' },
  { roll: 4, abundance: '药草', scarcity: '药草' },
  { roll: 5, abundance: '马匹', scarcity: '马匹' },
  { roll: 6, abundance: '知识', scarcity: '知识' },
  { roll: 7, abundance: '土地', scarcity: '土地' },
  { roll: 8, abundance: '牲畜', scarcity: '牲畜' },
  { roll: 9, abundance: '医药', scarcity: '医药' },
  { roll: 10, abundance: '矿石', scarcity: '矿石' },
  { roll: 11, abundance: '能工巧匠', scarcity: '能工巧匠' },
  { roll: 12, abundance: '香料', scarcity: '香料' },
  { roll: 13, abundance: '石料', scarcity: '石料' },
  { roll: 14, abundance: '织物', scarcity: '织物' },
  { roll: 15, abundance: '工具', scarcity: '工具' },
  { roll: 16, abundance: '贸易货物', scarcity: '贸易货物' },
  { roll: 17, abundance: '舟船', scarcity: '舟船' },
  { roll: 18, abundance: '水源', scarcity: '水源' },
  { roll: 19, abundance: '武器', scarcity: '武器' },
  { roll: 20, abundance: '木材', scarcity: '木材' },
];

/** Faction Types d20 (Type + Agent, 1-indexed, aligned with EN). */
export const ZH_FACTION_TYPES_AGENTS: readonly { roll: number; type: string; agent: string }[] = [
  { roll: 1, type: '工匠行帮', agent: '学者' },
  { roll: 2, type: '平民社团', agent: '刺客' },
  { roll: 3, type: '黑道团伙', agent: '铁匠' },
  { roll: 4, type: '邪教秘徒', agent: '农夫' },
  { roll: 5, type: '流亡者', agent: '将领' },
  { roll: 6, type: '探险家', agent: '掘墓人' },
  { roll: 7, type: '工场主', agent: '守卫' },
  { roll: 8, type: '商帮', agent: '医者' },
  { roll: 9, type: '军旅势力', agent: '狱卒' },
  { roll: 10, type: '贵族世家', agent: '苦力' },
  { roll: 11, type: '游牧部族', agent: '领主' },
  { roll: 12, type: '朝圣者', agent: '商人' },
  { roll: 13, type: '守护团', agent: '修士' },
  { roll: 14, type: '教派团体', agent: '秘术师' },
  { roll: 15, type: '起义党徒', agent: '外乡人' },
  { roll: 16, type: '执政官僚', agent: '货郎' },
  { roll: 17, type: '学派团体', agent: '政客' },
  { roll: 18, type: '拓荒者', agent: '密探' },
  { roll: 19, type: '情报网', agent: '窃贼' },
  { roll: 20, type: '氏族部落', agent: '打手' },
];

/** Faction Traits d20 (Trait 1 + Trait 2, 1-indexed, aligned with EN). */
export const ZH_FACTION_TRAITS: readonly { roll: number; trait1: string; trait2: string }[] = [
  { roll: 1, trait1: '谨慎', trait2: '随机应变' },
  { roll: 2, trait1: '人脉广布', trait2: '资不抵债' },
  { roll: 3, trait1: '奢靡颓废', trait2: '残暴无情' },
  { roll: 4, trait1: '纪律严明', trait2: '善于协作' },
  { roll: 5, trait1: '行事低调', trait2: '腐败透顶' },
  { roll: 6, trait1: '墨守教条', trait2: '怯懦畏缩' },
  { roll: 7, trait1: '深不可测', trait2: '冷酷残忍' },
  { roll: 8, trait1: '剽悍凶猛', trait2: '狡诈多谋' },
  { roll: 9, trait1: '清廉正直', trait2: '愤世嫉俗' },
  { roll: 10, trait1: '博学理性', trait2: '工于欺诈' },
  { roll: 11, trait1: '明断慎行', trait2: '慷慨大度' },
  { roll: 12, trait1: '目光敏锐', trait2: '庸碌无能' },
  { roll: 13, trait1: '忠贞团结', trait2: '擅弄权术' },
  { roll: 14, trait1: '一丝不苟', trait2: '反复无常' },
  { roll: 15, trait1: '深得民心', trait2: '备受压制' },
  { roll: 16, trait1: '务实干练', trait2: '冷血无情' },
  { roll: 17, trait1: '足智多谋', trait2: '唯利是图' },
  { roll: 18, trait1: '高度隐秘', trait2: '行动诡秘' },
  { roll: 19, trait1: '精明老练', trait2: '四面受敌' },
  { roll: 20, trait1: '百折不挠', trait2: '盲目排外' },
];

/** Faction Advantages d20 (# of Advantages + Advantage, 1-indexed, aligned with EN). */
export const ZH_FACTION_ADVANTAGES: readonly { roll: number; count: number; advantage: string }[] = [
  { roll: 1, count: 1, advantage: '强援盟约' },
  { roll: 2, count: 1, advantage: '隐匿身份' },
  { roll: 3, count: 1, advantage: '秘器装置' },
  { roll: 4, count: 1, advantage: '信仰凝聚' },
  { roll: 5, count: 1, advantage: '领袖感召' },
  { roll: 6, count: 1, advantage: '狂热信念' },
  { roll: 7, count: 1, advantage: '效忠誓约' },
  { roll: 8, count: 2, advantage: '武装实力' },
  { roll: 9, count: 2, advantage: '情报脉络' },
  { roll: 10, count: 2, advantage: '显赫血统' },
  { roll: 11, count: 2, advantage: '秘术法力' },
  { roll: 12, count: 2, advantage: '党羽众多' },
  { roll: 13, count: 3, advantage: '乡民拥戴' },
  { roll: 14, count: 3, advantage: '要害据点' },
  { roll: 15, count: 3, advantage: '赫赫声望' },
  { roll: 16, count: 3, advantage: '丰厚物资' },
  { roll: 17, count: 3, advantage: '铁腕手段' },
  { roll: 18, count: 4, advantage: '专精技艺' },
  { roll: 19, count: 4, advantage: '暗度陈仓' },
  { roll: 20, count: 4, advantage: '雄厚财力' },
];

/** Faction Agendas d20 (Agenda + Obstacle, 1-indexed, aligned with EN). */
export const ZH_FACTION_AGENDAS_OBSTACLES: readonly { roll: number; agenda: string; obstacle: string }[] = [
  { roll: 1, agenda: '超凡飞升', obstacle: '横亘着难以逾越的天险地障。' },
  { roll: 2, agenda: '搜集古物', obstacle: '必须先查明某条关键情报。' },
  { roll: 3, agenda: '培育稀缺资源', obstacle: '亟需某件特定器物或奇物。' },
  { roll: 4, agenda: '守护某物', obstacle: '必须先铲除一名强敌或大人物。' },
  { roll: 5, agenda: '摧毁某物', obstacle: '必须先取得某种罕见却必需的资源。' },
  { roll: 6, agenda: '支配他人', obstacle: '沉重债务迫使该派系铤而走险。' },
  { roll: 7, agenda: '中饱私囊', obstacle: '一则广为人知的谶言断定此举必败。' },
  { roll: 8, agenda: '建立殖民据点', obstacle: '必须先与宿敌斡旋结盟。' },
  { roll: 9, agenda: '建立新秩序', obstacle: '内部裂痕正威胁着派系分崩离析。' },
  { roll: 10, agenda: '探索未知疆域', obstacle: '另一股势力抱有完全相同的目标。' },
  { roll: 11, agenda: '缔结同盟', obstacle: '另一股势力正公开与之为敌。' },
  { roll: 12, agenda: '渗透他派', obstacle: '当地平民公然站在对立面。' },
  { roll: 13, agenda: '维持现状', obstacle: '需要筹措巨额资金方可成事。' },
  { roll: 14, agenda: '严守秘密', obstacle: '此举违背既定律条，代价极其惨重。' },
  { roll: 15, agenda: '净化疆土', obstacle: '受限于当地根深蒂固的风俗禁忌。' },
  { roll: 16, agenda: '揭露秘密', obstacle: '无论出于必要还是后果，都将导致大批死伤。' },
  { roll: 17, agenda: '血债血偿', obstacle: '必须在极其罕见且精准的时机出手。' },
  { roll: 18, agenda: '复兴旧势', obstacle: '全程必须在绝对隐秘中推进。' },
  { roll: 19, agenda: '另立新主', obstacle: '需要延揽一名极为罕见的专才。' },
  { roll: 20, agenda: '传播信仰', obstacle: '一旦成行必将引爆无可避免的战火。' },
];

/** Topography Easy / Tough / Perilous d20 tables (Terrain + Landmark, 1-indexed, aligned with EN). */
export const ZH_TOPOGRAPHY_TABLES: Readonly<Record<TerrainDifficulty, readonly { roll: number; terrain: string; landmark: string }[]>> = {
  easy: [
    { roll: 1, terrain: '峭壁', landmark: '残破日晷' },
    { roll: 2, terrain: '幽谷', landmark: '立石环阵' },
    { roll: 3, terrain: '农田', landmark: '圆形迷宫' },
    { roll: 4, terrain: '荒岭', landmark: '云阶石梯' },
    { roll: 5, terrain: '山麓', landmark: '废弃引水渠' },
    { roll: 6, terrain: '溪谷', landmark: '巨兽足迹' },
    { roll: 7, terrain: '草原', landmark: '倾倒巨柱' },
    { roll: 8, terrain: '沟壑', landmark: '虚假绿洲' },
    { roll: 9, terrain: '石楠原', landmark: '巨人王座' },
    { roll: 10, terrain: '低地', landmark: '熠熠叠瀑' },
    { roll: 11, terrain: '草甸', landmark: '鎏金古桥' },
    { roll: 12, terrain: '泽原', landmark: '巨岩人面' },
    { roll: 13, terrain: '莽原', landmark: '巨型水车' },
    { roll: 14, terrain: '牧场', landmark: '心树' },
    { roll: 15, terrain: '平川', landmark: '浑浊死湖' },
    { roll: 16, terrain: '高原', landmark: '石化林' },
    { roll: 17, terrain: '大草原', landmark: '冷焰深坑' },
    { roll: 18, terrain: '稀树原', landmark: '银面巨崖' },
    { roll: 19, terrain: '干草原', landmark: '塌陷天坑' },
    { roll: 20, terrain: '河谷', landmark: '巨神古门' },
  ],
  tough: [
    { roll: 1, terrain: '荒原', landmark: '藻幕飞瀑' },
    { roll: 2, terrain: '峡谷', landmark: '玄武岩柱群' },
    { roll: 3, terrain: '灌木原', landmark: '巨兽冢' },
    { roll: 4, terrain: '珊瑚礁', landmark: '峡谷飞桥' },
    { roll: 5, terrain: '沙漠', landmark: '火山渣锥' },
    { roll: 6, terrain: '沙丘', landmark: '烈焰地坑' },
    { roll: 7, terrain: '河口湾', landmark: '箭矢之林' },
    { roll: 8, terrain: '沼泽洼', landmark: '冰封瀑布' },
    { roll: 9, terrain: '森林', landmark: '巨菌密林' },
    { roll: 10, terrain: '荒坡原', landmark: '半埋方舟' },
    { roll: 11, terrain: '丘陵', landmark: '悬谷' },
    { roll: 12, terrain: '红树林', landmark: '倒置灯塔' },
    { roll: 13, terrain: '湿地泽', landmark: '巨鲸骸骨' },
    { roll: 14, terrain: '荒漠原', landmark: '巨型陨坑' },
    { roll: 15, terrain: '雨林', landmark: '硕大粪球丘' },
    { roll: 16, terrain: '矮灌原', landmark: '盐碱镜面原' },
    { roll: 17, terrain: '针叶林', landmark: '雾锁阶梯塔' },
    { roll: 18, terrain: '荆棘林', landmark: '石笋丛林' },
    { roll: 19, terrain: '冻原', landmark: '沉没巨像' },
    { roll: 20, terrain: '林地', landmark: '泰坦石案' },
  ],
  perilous: [
    { roll: 1, terrain: '高山草甸', landmark: '活火山' },
    { roll: 2, terrain: '泥沼', landmark: '氨气溶洞' },
    { roll: 3, terrain: '巨石坡', landmark: '白骨山' },
    { roll: 4, terrain: '洞窟群', landmark: '水晶森林' },
    { roll: 5, terrain: '悬崖', landmark: '永暗穹顶' },
    { roll: 6, terrain: '陨坑群', landmark: '巨型虫巢' },
    { roll: 7, terrain: '冰裂缝', landmark: '悬浮异物' },
    { roll: 8, terrain: '间歇泉', landmark: '停摆构装体' },
    { roll: 9, terrain: '冰川', landmark: '大地裂疤' },
    { roll: 10, terrain: '险峡', landmark: '巨型地气口' },
    { roll: 11, terrain: '洼穴地', landmark: '熔岩雕群' },
    { roll: 12, terrain: '冰原', landmark: '山巅石人' },
    { roll: 13, terrain: '密莽丛林', landmark: '陨星荒园' },
    { roll: 14, terrain: '熔岩原', landmark: '黑曜石尖针' },
    { roll: 15, terrain: '山脉', landmark: '倒流瀑布' },
    { roll: 16, terrain: '泥炭地', landmark: '硫磺之河' },
    { roll: 17, terrain: '陷沼', landmark: '塞壬吟石' },
    { roll: 18, terrain: '深壑', landmark: '擎天巨根' },
    { roll: 19, terrain: '沼泽', landmark: '巨兽肋骨阵' },
    { roll: 20, terrain: '废土', landmark: '泣泪巨泡' },
  ],
};

/** Full 20x2 Simplified Chinese POI tables aligned with SETTING_POI_TABLES. */
export const ZH_SETTING_POI_TABLES: Readonly<Record<Exclude<CairnPoiKind, 'heart'>, { types: readonly string[]; features: readonly string[] }>> = {
  settlement: {
    types: [
      '学院', '商队营地', '城塞', '城镇', '公社',
      '围院庄', '修女院', '田庄', '要塞堡', '驻军营',
      '村庄', '主堡', '修道院', '前哨站', '种植园',
      '监牢镇', '坚城', '市镇', '乡墅', '村镇',
    ],
    features: [
      '建于废墟之上', '筑于巨人骸骨之上', '求学重镇', '邻里亲密', '内部分裂',
      '传出诡异低鸣', '以名匠闻名', '以盛大节庆闻名', '驯兽环伺守卫', '暗藏危险古门',
      '人烟稠密', '固若金汤', '与林木共生', '素以好客闻名', '传说熔炉所在',
      '缓缓移位或旋转', '受悍将庇护', '由强大派系掌控', '传统深厚', '贸易枢纽',
    ],
  },
  waypoint: {
    types: [
      '档案馆', '收容院', '市集', '烽灯塔', '地堡',
      '小木屋', '露营地', '行会堂', '济贫所', '狩猎木屋',
      '旅店', '观星台', '蓄水库', '疗养院', '庇护所',
      '路边神龛', '神殿', '贸易站', '瞭望塔', '苦役营',
    ],
    features: [
      '流亡者的避风港', '建于圣地之上', '藏有强大奇物', '受前任住户诅咒', '屋舍破败倾颓',
      '住户多疑', '从未绘于任何地图', '暗中掩护非法勾当', '名家工匠驻留', '以繁复防务著称',
      '住户严守律法近乎刻板', '住户礼数繁琐生硬', '严禁外人入内', '外人不得携带武器', '地处私货暗道一环',
      '香客云集之地', '看守一件强力器物', '住户避世', '坐落于天然矿脉之上', '器物工艺超前',
    ],
  },
  curiosity: {
    types: [
      '古树', '断塔', '半埋巨石', '坍塌磨坊', '裂纹巨钟',
      '水晶尖塔', '滴水石拱', '回声原野', '巨岩拳像', '巨兽足迹',
      '浮空孤岛', '冰封墓园', '悬索危桥', '字迹磨灭路牌', '巨鲸骨骸',
      '奇形异湖', '石化树林', '紫雾间歇泉', '吟唱石阵', '沉没之城',
    ],
    features: [
      '废弃舟船', '上古废料堆', '深埋地脉', '地底藏书窖', '食肉怪植',
      '观星天镜', '邪教仪式场', '可食真菌', '半空浮石碎屑', '隐秘暗市',
      '幻象', '违背常理的乐声', '鼠虫横行', '重力失常', '孤立诡异天象',
      '唯独入夜显现', '终年迷雾', '永夜暗影笼罩', '古战场遗址', '地面松动易塌',
    ],
  },
  lair: {
    types: [
      '废弃塔楼', '古老监狱', '塌陷矿洞', '巨巢', '失事船骸',
      '倾颓堡垒', '干涸水渠', '巨树残桩', '遗忘墓园', '隐蔽地穴',
      '空心方尖碑', '荒芜花园', '太古立石', '简陋古桥', '朽烂磨坊',
      '废墟荒镇', '锈蚀巨偶', '尖刺岩洞', '沉没水窟', '杂乱矮林',
    ],
    features: [
      '废弃', '地处要道', '入口设饵', '幽微荧光闪烁', '哀嚎声不绝于耳',
      '立牌严禁入内', '派系藏身处', '另藏隐秘出口', '散布古怪机械', '白骨成堆',
      '曾有旧主盘踞', '涂满宗教刻画', '陷阱星罗棋布', '食腐者出没', '沿途竖有告示',
      '有物沉睡', '共生异体盘踞', '练兵营地', '淹没于水下', '秽物深坑',
    ],
  },
  dungeon: {
    types: [
      '坟场', '洞窟', '地窖', '墓室', '深穴',
      '古庄园', '旧堡', '巨厅', '实验室', '阴森宅邸',
      '矿井', '前哨遗迹', '古宫殿', '地牢', '废墟之城',
      '荒废要塞', '古庙', '陵墓', '古塔', '荒废工坊',
    ],
    features: [
      '已废弃', '深埋地下', '焚毁', '齿轮发条机关', '坍塌',
      '摇摇欲坠', '晶化', '悬浮半空', '水淹', '菌丝密布',
      '上下倒置', '与世隔绝', '镜面迷宫', '异界气息', '蔓草丛生',
      '石化', '偏远荒僻', '封印', '毒瘴弥漫', '空间扭曲',
    ],
  },
};

/** Path Features d20 (Feature + Condition, 1-indexed, aligned with EN). */
export const ZH_PATH_FEATURES_FULL: readonly { roll: number; feature: string; condition: string }[] = [
  { roll: 1, feature: '荒弃田地', condition: '强盗伏击' },
  { roll: 2, feature: '血色土石', condition: '巨石阻道' },
  { roll: 3, feature: '埋藏护符', condition: '桥梁坍塌' },
  { roll: 4, feature: '牛群蹄印', condition: '难辨方向' },
  { roll: 5, feature: '巡逻不断', condition: '荆棘密布' },
  { roll: 6, feature: '枯死草木', condition: '政争封锁割裂' },
  { roll: 7, feature: '路径若隐若现', condition: '天气无常' },
  { roll: 8, feature: '病兽游荡', condition: '山洪频发' },
  { roll: 9, feature: '顺星象延伸', condition: '酷寒刺骨' },
  { roll: 10, feature: '香客络绎', condition: '重税关卡拦路' },
  { roll: 11, feature: '巨型车辙沟壑', condition: '迷宫峡谷' },
  { roll: 12, feature: '里程标', condition: '夜行掠食者' },
  { roll: 13, feature: '矿晶闪屑', condition: '偶发兽群奔踏' },
  { roll: 14, feature: '新近开辟', condition: '人马拥挤' },
  { roll: 15, feature: '杂草丛生', condition: '涉越急流险滩' },
  { roll: 16, feature: '锈蚀工具', condition: '毒果垂道' },
  { roll: 17, feature: '焦枯萎缩', condition: '烟雾弥漫' },
  { roll: 18, feature: '林木撕裂', condition: '陡峭攀爬' },
  { roll: 19, feature: '蜿蜒曲折', condition: '黄昏浓雾' },
  { roll: 20, feature: '遍布足迹', condition: '崎岖泥泞' },
];
