// Simplified Chinese static data for Cairn 2e Dungeon Seeds (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows a Chinese glossary maintained by the project.
// Indexed 1:1 with data/dungeon-seeds.ts (20 items each, L2-enforced); all zh terms are unique and aligned with data/zh/glossary.ts.
// Wood as a construction material is translated as lumber/timber in context rather than the Wood setting proper noun.

/** Purpose d20 - Original Use (0-based, index-aligned with EN). */
export const ZH_DUNGEON_ORIGINAL_USES: readonly string[] = [
  '先祖祭仪', '秘法藏书库', '星界贸易站', '造兽之所', '育兽场',
  '埋葬之地', '观星台', '隐秘实验场', '禁忌幽会之地', '神兵熔炉',
  '藏身处', '坚壁宝库', '梦境入侵之地', '隔绝避难所', '军事哨站',
  '天文台', '朝圣之地', '秘宝守护所', '秘密集会所', '财宝囤积处',
];

/** Purpose d20 - Built By (0-based, index-aligned with EN; compact phrase for dungeon name templates). */
export const ZH_DUNGEON_BUILT_BY: readonly string[] = [
  '堕落英雄', '狂热教团', '遗忘帝国', '亡故诗人', '尚武教团',
  '著名炼金师', '王朝', '秘密结社', '暴虐君主', '战士部落',
  '富有隐士', '困兽叛军', '异端炼金师', '异端僧侣', '无德术士',
  '逆命占星师', '帮派世家', '豪奢商人', '亡神朝圣者', '叛逆学者',
];

/** Construction d20 - Entrance (0-based, index-aligned with EN). */
export const ZH_DUNGEON_ENTRANCES: readonly string[] = [
  '巨兽的巢穴', '一场梦境', '一棵参天巨树', '一口古井', '一座巨坟',
  '瀑布之后', '立石之间', '一处洞穴', '迷宫中央', '崖壁之门',
  '中空的雕像', '幻象之墙', '矿道深处', '流沙之中', '天降光柱',
  '星光小径', '画中', '桥洞之下', '水下隧道', '迷雾之幕',
];

/** Construction d20 - Composition (0-based, index-aligned with EN). */
export const ZH_DUNGEON_COMPOSITIONS: readonly string[] = [
  '骸骨', '珊瑚', '水晶', '泥土', '缥缈织物',
  '血肉', '浮空平台', '菌丝', '玻璃', '寒冰',
  '活藤', '大理石', '金属', '黑曜石', '石化木',
  '流沙', '暗影物质', '岩石', '蛛网', '木材',
];

/** Ruination d20 - Condition (0-based, index-aligned with EN). */
export const ZH_DUNGEON_CONDITIONS: readonly string[] = [
  '尸骸遍地', '摇摇欲坠', '被诅咒', '被亵渎', '被吞噬',
  '被挪移', '分裂', '冰封', '鬼魂萦绕', '虫豸横行',
  '蔓生杂草', '拥挤不堪', '石化', '被洗劫', '毒雾弥漫',
  '焦黑一片', '迷雾笼罩', '被淹没', '无穷无尽', '扭曲变形',
];

/** Ruination d20 - Cause (0-based, index-aligned with EN). */
export const ZH_DUNGEON_CAUSES: readonly string[] = [
  '炼金事故', '远古诅咒', '灭世洪水', '内战', '相争的仪式',
  '巨兽吞噬', '瘟疫', '纵欲无度', '入侵', '长期废弃',
  '魔法失控', '魔法封印', '天灾', '自然侵蚀', '人为掩盖',
  '怪物横行', '气候骤变', '被传送到异界', '化为石像', '未安息的亡魂',
];

/** Lore d20 - Room Type (0-based, index-aligned with EN; unique Simplified Chinese room names). */
export const ZH_DUNGEON_ROOM_TYPES: readonly string[] = [
  '武库', '兵营', '浴室', '蓄水池', '厅堂',
  '墓室', '兽穴', '饭堂', '哨所', '医务室',
  '厨房', '茅厕', '藏书室', '神龛', '铁匠铺',
  '马厩', '库房', '书房', '宝库', '工坊',
];

/** Monster Stock d20 - Group (0-based, index-aligned with EN; matches data/zh/glossary.ts). */
export const ZH_DUNGEON_MONSTER_GROUPS: readonly string[] = [
  '飞禽', '野兽', '巨兽', '构装体', '恶魔',
  '异界生物', '妖精', '巨人', '地精类', '类人',
  '混种', '虚体', '虫类', '蜥蜴', '魔法生物',
  '神话生物', '植物', '变形者', '亡灵', '奇异',
];

/** Monster Stock d20 - Activity (0-based, index-aligned with EN; verb phrase). */
export const ZH_DUNGEON_MONSTER_ACTIVITIES: readonly string[] = [
  '筑巢', '吞食', '垂死挣扎', '搏斗', '生长',
  '四处游荡', '藏匿', '杀戮', '护巢求偶', '哀悼',
  '巡逻', '祈祷', '守护着什么', '休养', '密谋',
  '沉睡', '潜行追踪', '折磨着什么', '训练', '被困',
];

/** Lore Stock d20 - Clue (0-based, index-aligned with EN; aligned with glossary). */
export const ZH_DUNGEON_LORE_CLUES: readonly string[] = [
  '腐朽的痕迹', '旧日陈设', '穿堂冷风', '诡异的回声', '足迹',
  '吃剩的残骸', '光照', '墙壁刻痕', '渗出的湿气', '远处声响',
  '散落的器物', '残留的渣滓', '窸窣的响动', '隐秘的记号', '挥之不去的气味',
  '干涸的污渍', '断续的敲击声', '异常的温差', '地面的震颤', '古老的文字',
];

/** Special Stock d20 - Object (0-based, index-aligned with EN). */
export const ZH_DUNGEON_SPECIAL_OBJECTS: readonly string[] = [
  '一摞古书', '一座桥', '精巧的机关', '神秘的生物', '一扇门',
  '诡异的火焰', '陈旧的家具', '一个深洞', '一汪液体', '一面镜子',
  '一幅壁画', '一泓池水', '摇曳的阴影', '弥漫的烟雾', '一座雕像',
  '一片奇异的表面', '一批宝藏', '低语的声音', '一个巨轮', '神秘的铭文',
];

/** Special Stock d20 - Feature (0-based, index-aligned with EN; short trait phrase). */
export const ZH_DUNGEON_SPECIAL_FEATURES: readonly string[] = [
  '会让人衰老', '会触发警报', '会自行活动', '会吸引活物', '会积蓄能量',
  '会自行关闭', '会坠落', '会发光', '会生长', '是幻象',
  '会悬浮', '会锁闭', '会自行开启', '会映照出什么', '会排斥接近者',
  '会揭示秘密', '会移位', '会吞没声音', '会传送', '会变形',
];

/** Trap Stock d20 - Effect (0-based, index-aligned with EN; effect phrase). */
export const ZH_DUNGEON_TRAP_EFFECTS: readonly string[] = [
  '使人衰老', '灼烧', '困住', '把人卷走', '使人迷失',
  '碾压', '诅咒', '切割', '震聋', '使人坠落',
  '使人溺水', '冻结', '黏住', '催眠', '刺穿',
  '使人感染', '把人抛起', '使人中毒', '电击', '射出暗器',
];

/** Trap Stock d20 - Trigger (0-based, index-aligned with EN; trigger phrase). */
export const ZH_DUNGEON_TRAP_TRIGGERS: readonly string[] = [
  '触动机关时', '打碎什么时', '穿过时', '惊扰什么时', '进入时',
  '熄灭火焰时', '凝神注视时', '与之互动时', '点燃火光时', '移动什么时',
  '开启时', '拉扯时', '推挤时', '阅读时', '开口说话时',
  '踩踏时', '取走什么时', '交谈时', '触碰时', '绊倒时',
];

/** Dungeon Denizens Traits d20 - Virtues (0-based, index-aligned with EN). */
export const ZH_DUNGEON_DENIZEN_VIRTUES: readonly string[] = [
  '怜悯', '果敢', '巧思', '擅推演', '诚实',
  '敏锐', '廉洁', '特立独行', '忠诚', '有条不紊',
  '礼貌', '务实', '坚韧', '博学', '自给自足',
  '稳重', '勤学', '圆滑', '坚定不移', '机敏风趣',
];

/** Dungeon Denizens Traits d20 - Vices (0-based, index-aligned with EN). */
export const ZH_DUNGEON_DENIZEN_VICES: readonly string[] = [
  '心不在焉', '冷漠疏离', '吹毛求疵', '愤世嫉俗', '贪婪',
  '冲动', '死板', '天真', '固执', '消极被动',
  '迂腐', '苛求完美', '尖酸刻薄', '自私', '多疑',
  '倔强', '肤浅', '心神涣散', '缺乏想象', '虚荣',
];

/** Dungeon Factions Agendas d20 - Goal (0-based, index-aligned with EN). */
export const ZH_DUNGEON_FACTION_GOALS: readonly string[] = [
  '飞升', '创造', '毁灭', '支配', '启迪',
  '探索', '扩张', '革新', '伸张正义', '求知',
  '解放', '和平', '权势', '存护', '守护',
  '救赎', '复仇', '求生', '蜕变', '敛财',
];

/** Dungeon Factions Agendas d20 - Obstacle (0-based, index-aligned with EN). */
export const ZH_DUNGEON_FACTION_OBSTACLES: readonly string[] = [
  '冲突', '腐化', '高昂代价', '凶险', '衰败',
  '失和', '内部分裂', '僵化教条', '行踪败露', '派系倾轧',
  '恐惧', '蒙昧无知', '庸碌无能', '不公', '孤立无援',
  '强敌阻挠', '沉重牺牲', '停滞不前', '陈规旧习', '自身软肋',
];

/** Authored Simplified Chinese dungeon entry hook templates (0-based, aligned with DUNGEON_HOOK_TEMPLATES). */
export const ZH_DUNGEON_HOOK_TEMPLATES: readonly string[] = [
  '附近乡长悬赏金币，只求确认这处{condition}的{use}不再危及官道。',
  '邻近村落传言称，{faction}近来屡次从这座旧日{use}向外搬运封箱。',
  '一名垂死旅人将入口炭图塞进你手里，发誓经历{cause}后仍有奇物留存其间。',
  '当地乡民低语：{builder}昔年遗留之物仍在{condition}的厅室深处蠢动。',
  '九人团的一名暗线愿出高价，收购任何出自这座{use}的账册、古钥或刻印。',
  '自从{faction}在地下划界据守后，{condition}的入口便频频飘出怪烟与回声。',
];

/** Authored Simplified Chinese sensory motifs throughout a dungeon (d12 x 3, aligned with DUNGEON_FEATURE_MOTIFS). */
export const ZH_DUNGEON_FEATURE_MOTIFS: Readonly<{
  light: readonly string[];
  smell: readonly string[];
  noise: readonly string[];
}> = {
  light: [
    '漆黑如墨，唯有火光掠过潮湿棱面时泛起冷光',
    '高处檐角附着黯淡苍白的荧光地衣',
    '几缕灰白天光从头顶细缝里冷冷渗下',
    '壁台残留着近来闯入者留下的半截牛油蜡烛',
    '熏黑壁龛仿佛会吞噬几步之外的提灯光晕',
    '潮湿浅浮雕在摇曳火光下闪出暗哑金属光泽',
    '低矮墙角成片磷光霉斑微微明灭',
    '烟雾般的薄霾滞留在穹顶阴影之下',
    '地面浅水洼映出晃动不安的火光倒影',
    '低矮门楣与凹陷拱廊下沉着浓重暗影',
    '苍白粉笔记号在光圈边缘若隐若现',
    '死寂黑暗唯有火石火星与火把余烬勉强撕开一角',
  ],
  smell: [
    '湿冷石灰岩、陈年铁锈与死水渗液的气味',
    '酸败牛油蜡、柴烟与陈旧炉灰气息',
    '潮土、碾碎苔藓与微甜朽木味',
    '刺鼻硫磺与生锈铜绿气味',
    '干涸羊皮卷尘土、树脂与旧日薰香',
    '咸涩霉味与富含矿质的积水腥气',
    '刺鼻酸液、泼洒灯油与锈蚀铁器味',
    '野兽卧草的膻气与湿羊毛味',
    '冷硬石粉与塞在石缝里的干枯草药味',
    '泥炭烟味、焦骨与冷灰气息',
    '发酸酒糟、盐霜与受潮灰浆味',
    '湿板岩的铁腥味与滞重闷浊的空气',
  ],
  noise: [
    '看不见的深处长廊传来缓慢而规律的滴水回声',
    '沉降砖石间不时响起细沙砂砾轻擦声',
    '一股冷风穿过狭窄灰缝发出低沉哨音',
    '远处传来沉闷敲击声，宛如铁器轻磕石壁',
    '细碎爬动声每逢你停步便骤然止息',
    '稍有石块移位便在拱顶激起空洞低鸣',
    '细流顺着地面排水暗槽潺潺流淌',
    '朽旧木撑与锈蚀铰链发出沉闷吱呀声',
    '深处厅堂断续吐出忽冷忽热的叹息气流',
    '幽暗远处隐约有人低语，转瞬又归于沉寂',
    '干尘与碎屑沿石阶簌簌滑落',
    '沉重压抑的死寂之中，唯余你自己的呼吸声',
  ],
};
