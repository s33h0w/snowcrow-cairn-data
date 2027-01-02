// Simplified Chinese static data for Cairn 2e Creating Monsters 4x(d20x2) tables (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0) with reference to Ascll-Ray/cairn-zh; changes were made;
// terminology follows data/zh/glossary.ts (HP, STR, DEX, WIL, Save, Blast, Critical Damage, Petty, Bulky).
// Indexed 1:1 with data/monster-seeds.ts (4 x 20 pairs = 160 cells). Comments are strictly English-only.

export interface ZhMonsterSeedTablePair {
  readonly id: 'appearance' | 'traits' | 'attacks' | 'abilities';
  readonly colALabel: string;
  readonly colBLabel: string;
  readonly colA: readonly string[];
  readonly colB: readonly string[];
}

/** Monster Appearance d20 - Physique (0-based, index-aligned with EN). */
export const ZH_MONSTER_APPEARANCE_PHYSIQUE: readonly string[] = [
  '白化', '黑色', '水晶质', '瘦削', '无眼',
  '覆羽', '胶质', '发光', '硬化', '无头',
  '有角', '驼背', '虹彩', '多眼', '覆鳞',
  '分节', '骸骨', '黏滑', '半透明', '扭曲',
];

/** Monster Appearance d20 - Feature (0-based, index-aligned with EN; disambiguates Carapace/Shell and Claws/Talons). */
export const ZH_MONSTER_APPEARANCE_FEATURE: readonly string[] = [
  '触角', '鸟喙', '背甲', '利爪', '尖牙',
  '羽毛', '毛皮', '有鳃', '犄角', '斑纹',
  '鳞片', '硬壳', '吻部', '尾部', '钩爪',
  '触手', '长鼻', '獠牙', '声音', '翅膀',
];

/** Monster Traits d20 - Quirks (0-based, index-aligned with EN). */
export const ZH_MONSTER_TRAIT_QUIRKS: readonly string[] = [
  '可随意改变体型', '可随意改变颜色', '收集稀有花卉', '收集战利品', '不会老死',
  '绘制符号', '痴迷火焰', '囤积书籍', '钟爱特定颜色', '每日重生',
  '喜爱闪亮之物', '模仿声音', '直线移动', '讲述一切', '洁癖成狂',
  '所过之处草木生长', '倒悬而眠', '以韵语说话', '汗出稀有矿物', '无性繁殖',
];

/** Monster Traits d20 - Non-Violent Weakness (0-based, index-aligned with EN). */
export const ZH_MONSTER_TRAIT_WEAKNESSES: readonly string[] = [
  '酒精', '寒冷', '交谈', '奉承', '游戏',
  '礼物', '钢铁', '巨响', '镜子', '鲜艳色彩',
  '月光', '音乐', '备好的餐食', '谜题', '宗教圣像',
  '盐', '银', '阳光', '真名', '要害弱点',
];

/** Monster Attacks d20 - Type (0-based, index-aligned with EN). */
export const ZH_MONSTER_ATTACK_TYPES: readonly string[] = [
  '撕咬', '钝击', '灼烧', '冰冻', '毒气',
  '踢击', '拳击', '射击', '猛撞', '斩击',
  '切割', '重击', '喷溅', '挤压', '刺击',
  '蜇刺', '投掷', '触碰', '鞭笞', '电击',
];

/** Monster Attacks d20 - Critical Damage (0-based, index-aligned with EN). */
export const ZH_MONSTER_ATTACK_CRITICAL_DAMAGE: readonly string[] = [
  '窒息', '流血', '致盲', '折断', '碾压',
  '腐朽', '溶解', '缠缚', '爆炸', '擒抱',
  '使失能', '撕裂', '液化', '麻痹', '石化',
  '下毒', '穿刺', '斩断', '践踏', '削弱',
];

/** Monster Abilities d20 - Ability (0-based, index-aligned with EN). */
export const ZH_MONSTER_ABILITY_ACTIONS: readonly string[] = [
  '吸收', '增幅', '吸引', '束缚', '伪装',
  '召唤', '控制', '令失效', '复制', '生长',
  '操控', '反射', '再生', '抵抗', '逆转',
  '塑形', '缩小', '变形', '困缚', '震击',
];

/** Monster Abilities d20 - Target (0-based, index-aligned with EN; row 6 uses glossary HP term). */
export const ZH_MONSTER_ABILITY_TARGETS: readonly string[] = [
  '躯体', '梦境', '元素', '情绪', '能量',
  '耐久度', '听觉', '幻象', '光亮', '记忆',
  '金属', '植物', '精魂', '岩石', '环境',
  '时间', '视觉', '水', '天气', '弱化',
];

/** All four canonical d20x2 Strange Monster Generator tables in Simplified Chinese (4 x 20 pairs = 160 cells). */
export const ZH_MONSTER_SEED_TABLES: readonly ZhMonsterSeedTablePair[] = [
  { id: 'appearance', colALabel: '体格', colBLabel: '特征', colA: ZH_MONSTER_APPEARANCE_PHYSIQUE, colB: ZH_MONSTER_APPEARANCE_FEATURE },
  { id: 'traits', colALabel: '怪癖', colBLabel: '弱点', colA: ZH_MONSTER_TRAIT_QUIRKS, colB: ZH_MONSTER_TRAIT_WEAKNESSES },
  { id: 'attacks', colALabel: '类型', colBLabel: '致命伤害', colA: ZH_MONSTER_ATTACK_TYPES, colB: ZH_MONSTER_ATTACK_CRITICAL_DAMAGE },
  { id: 'abilities', colALabel: '能力', colBLabel: '目标', colA: ZH_MONSTER_ABILITY_ACTIONS, colB: ZH_MONSTER_ABILITY_TARGETS },
];

/** Simplified Chinese labels for monster stat benchmarks. */
export const ZH_MONSTER_STAT_LABELS = {
  hpTiers: {
    average: '普通生物',
    hardier: '强壮生物',
    serious: '严重威胁（10 点或更高）',
  },
  abilityTiers: {
    deficient: '缺陷',
    weak: '孱弱',
    average: '平庸',
    noteworthy: '出众',
    legendary: '传奇',
  },
  savingThrows: {
    'death-or-poison': '死亡或毒素',
    wands: '魔杖',
    'paralysis-or-petrification': '麻痹或石化',
    'breath-attacks': '吐息攻击',
    'spells-rods-or-staves': '法术、权杖或长杖',
  },
} as const;
