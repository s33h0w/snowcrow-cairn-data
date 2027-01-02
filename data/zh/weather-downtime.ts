// Simplified Chinese static data for Cairn 2e Wilderness Weather, Watches, Supply & Downtime/Growth (R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0) with reference to Ascll-Ray/cairn-zh; changes were made;
// terminology follows data/zh/glossary.ts (Watches, Fatigue, Deprived, Rations, Save, HP, STR, WIL, Downtime, Milestones).
// Comments are strictly English-only; zero public-build denylist hits.
import type { CairnSeason, DowntimeActionId, DowntimeCostId, ValdSeason, WatchSlotId, WeatherSeverity } from '../weather-downtime';

export interface ZhWeatherDifficultySpec {
  readonly label: string;
  readonly effect: string;
  readonly examples: readonly string[];
}

export interface ZhDowntimeCostSpec {
  readonly label: string;
  readonly description: string;
}

export interface ZhDowntimeActionSpec {
  readonly label: string;
  readonly prerequisite: string;
  readonly summary: string;
  readonly canonicalExamples: readonly string[];
}

export interface ZhGrowthTriggerPattern {
  readonly label: string;
  readonly summary: string;
}

export const ZH_SEASON_LABELS: Readonly<Record<CairnSeason, string>> = {
  spring: '春',
  summer: '夏',
  fall: '秋',
  winter: '冬',
};

export const ZH_VALD_SEASON_LABELS: Readonly<Record<ValdSeason, string>> = {
  dead: '亡者季',
  dry: '旱季',
  wet: '雨季',
  harvest: '丰收季',
};

/** Simplified Chinese labels and effects for all 6 Weather Difficulty tiers (procedures.md). */
export const ZH_WEATHER_DIFFICULTY_SPECS: Readonly<Record<WeatherSeverity, ZhWeatherDifficultySpec>> = {
  nice: {
    label: '宜人',
    effect: '天气适宜出行。',
    examples: ['晴空万里', '阳光明媚'],
  },
  fair: {
    label: '尚可',
    effect: '天气适宜出行。',
    examples: ['阴云密布', '微风习习'],
  },
  unpleasant: {
    label: '欠佳',
    effect: '增加 1 点疲乏，或为旅程增加 1 个轮班。',
    examples: ['狂风阵阵', '骤雨', '酷热', '寒气'],
  },
  inclement: {
    label: '恶劣',
    effect: '增加 1 点疲乏，或增加 +1 轮班；地形难度提高一级。',
    examples: ['雷暴', '闪电', '大雨', '泥泞地面'],
  },
  extreme: {
    label: '极端',
    effect: '增加 1 点疲乏并增加 +1 轮班；地形难度提高一级。',
    examples: ['暴风雪', '刺骨寒风', '洪水', '泥石流'],
  },
  catastrophic: {
    label: '灾难',
    effect: '在此等天气条件下，多数队伍都无法行进。',
    examples: ['龙卷风', '海啸', '飓风', '火山喷发'],
  },
};

/** Simplified Chinese Regional Seasonal Weather d6 table (setting-seeds.md; 0-based, index-aligned with EN). */
export const ZH_REGIONAL_SEASONAL_WEATHER: Readonly<Record<CairnSeason, readonly string[]>> = {
  spring: ['温和晴朗', '舒适细雨', '凉爽微风', '温和多云', '寒冷多风', '寒冷多雨'],
  summer: ['炎热晴朗', '多云宜人', '温和多雨', '凉爽暴风雨', '炎热潮湿', '闷热潮湿'],
  fall: ['舒适微风', '微风和煦', '凉爽有雾', '寒冷多云', '凉爽多雨', '寒冷暴风雨'],
  winter: ['温和无云', '凉爽多风', '寒冷降雨', '严寒暴风雨', '严寒降雪', '严寒降冰雹'],
};

/** Simplified Chinese Unusual Weather d20 table (setting-seeds.md; 0-based, index-aligned with EN). */
export const ZH_UNUSUAL_WEATHER_TABLE: readonly string[] = [
  '每年随机出现一次浓雾，接触金属表面即将其化为黄金。',
  '白昼亦可见的极光。',
  '群鸟倒飞，却仍向前行进。',
  '昼夜失序。太阳倒退有时，继而一跃向前，夜幕骤降。',
  '远方传来钟鸣，而非雷声。西风裹挟着烟熏般的甜腻气息吹来。',
  '巨硕的血肉之眼自天穹俯视，瞳仁照亮夜空。',
  '余光中总有动静闪现，却始终空无一物。',
  '浓雾填饱肚腹（无需口粮）。翌日，呕吐不止。',
  '湖泊溪流须臾蒸干，化作暴雨乌云，浇透大地。',
  '周期性降下小型水生生物之雨（蝌蚪、青蛙、小鱼）。无人知晓它们从何而来。',
  '彩虹失去了大部分颜色，偶尔闪烁不定。雨滴以各种颜色落下。',
  '滚滚尘云带着肉桂的气味。它们飘过之后，咳嗽仍久久不止。',
  '影子随机消失。动物变得更加不愿靠近。',
  '空气比往常更浓稠，呼吸变得困难。',
  '云朵呈现出人脸的形状。它们似乎在笑。',
  '月亮显得更大，夜间发出轻柔的嗡鸣。',
  '雨水在夜间微微发光。可以收集起来，但光芒终会消散。',
  '星辰排列成繁复的图案，令导航变得困难。',
  '风中传来低语。有人说，那是在预示未来。',
  '落雪时，雪花温暖而干燥。',
];

/** Simplified Chinese Weather in Vald d6 table (vald.md; 0-based, index-aligned with EN). */
export const ZH_VALD_WEATHER_BY_SEASON: Readonly<Record<ValdSeason, readonly string[]>> = {
  dead: ['寒冷晴朗', '霜晨', '阴云密布', '小雪', '阵雪', '冻雨'],
  dry: ['炎热晴朗', '温暖晴朗', '温暖多风', '炎热潮湿', '偶有热浪', '干燥多风'],
  wet: ['小雨', '阴天', '微风', '大雨', '雷暴', '零星阵雨'],
  harvest: ['温和晴朗', '凉爽晴朗', '温暖晴朗', '温暖多风', '小雨', '暴雨'],
};

/** Simplified Chinese labels for the 3-Watch day cycle (procedures.md). */
export const ZH_DAY_WATCH_LABELS: Readonly<Record<WatchSlotId, string>> = {
  morning: '清晨',
  afternoon: '午后',
  night: '夜晚',
};

/** Simplified Chinese labels for transport/mount watch-speed specs. */
export const ZH_TRANSPORT_WATCH_NOTES: Readonly<Record<'horse' | 'mule' | 'cart' | 'wagon', { readonly name: string; readonly note: string }>> = {
  horse: { name: '马匹', note: '坐骑可在道路与小径上提升旅行速度，扎营时消耗 1 份口粮或饲料。' },
  mule: { name: '骡子', note: '稳健的驮兽（+6 栏位，慢速），扎营时需消耗饲料。' },
  cart: { name: '手推车', note: '人力或畜力拉车（+4 栏位），在崎岖荒野地形中行进受阻。' },
  wagon: { name: '马车', note: '重型运输载具（+8 栏位，慢速），仅适合道路或开阔地形。' },
};

/** Simplified Chinese Downtime Cost categories (procedures.md). */
export const ZH_DOWNTIME_COST_CATEGORIES: Readonly<Record<DowntimeCostId, ZhDowntimeCostSpec>> = {
  gold: { label: '金币', description: '直接从角色物品栏中支付金币。' },
  resources: { label: '资源', description: '非货币形式的代价，如物资或特定常见物品。' },
  reputation: { label: '名望', description: '以角色的名望、个性、风度或人脉作为赌注。' },
  loss: { label: '损失', description: '献出某种具体而独特之物，如一根手指、一个灵魂或一件奇物。' },
};

/** Simplified Chinese Downtime Actions (procedures.md; Order of the Helm avoids forbidden knight term). */
export const ZH_DOWNTIME_ACTION_SPECS: Readonly<Record<DowntimeActionId, ZhDowntimeActionSpec>> = {
  research: {
    label: '研究',
    prerequisite: '须有源自游玩经历的明确问题，以及可接触的情报来源（或先花费一次休整行动寻找来源）。',
    summary: '调查失落秘闻、失物所在、疫病解药或要人下落。',
    canonicalExamples: [
      '探明东尼普尔失落神殿的所在。',
      '在财富城寻访懂得破解古代墓库之人。',
      '查明卷曲病的解药下落。',
    ],
  },
  training: {
    label: '训练',
    prerequisite: '须有源自游玩经历的明确精进目标，以及愿意施教的导师。',
    summary: '围绕某件物品或能力磨炼技艺，获得明确的叙事或机制成果。',
    canonicalExamples: [
      '双手格挡：空出一只手战斗时，角色的耐久度暂时增加 1d4。',
      '草药学：只要备齐材料，即可作为一次休整行动制作疗伤药膏（恢复 1d4 点力量，1 次使用）。',
      '鳟鱼大师：执行补给行动时，在寒冷淡水水源附近收集的口粮骰阶提升一档。',
    ],
  },
  strengthening_ties: {
    label: '巩固关系',
    prerequisite: '须指明目标 NPC 或派系，以及具体意图（建立信任、修复友谊、谋求加入或结成同盟）。',
    summary: '通过具体里程碑与代价推进或修复与个人或派系的关系。',
    canonicalExamples: [
      '暗中饲养并驯化从根域带回的初孵无眼吞噬者。',
      '为加入铁盔教团而完成见习任务与誓约里程碑。',
      '在某派系代理人于队伍照看下殒命后作出补偿以重获信任。',
    ],
  },
};

/** Simplified Chinese Growth Trigger framework criteria (growth.md). */
export const ZH_GROWTH_TRIGGER_CRITERIA: readonly string[] = [
  '围绕单一目标或行动方针，形成专注且一致的行为模式。',
  '承担明显风险且可能带来严重后果，尤其是在结果未知之时。',
  '与独特物品、生物或实体产生深度互动。',
];

/** Simplified Chinese labels for the 9 canonical Growth Trigger patterns (growth.md). */
export const ZH_GROWTH_TRIGGER_PATTERNS: Readonly<Record<string, ZhGrowthTriggerPattern>> = {
  unknown_interaction: { label: '与不理解之物互动', summary: '无视警告反复接触未知异物或存在，触发深远转化（如吞下心种）。' },
  magic_exposure: { label: '长期接触法术书或奇物', summary: '在压力下反复驾驭奥秘器物，最终重塑施法或掌控能力。' },
  patron_bond: { label: '与强大存在建立羁绊', summary: '向神明、精魂或异界存在立誓绑定，换取永久变化。' },
  overcoming_foe: { label: '克服宿疾或仇敌', summary: '以高风险之举击败或吞噬宿敌，改写意志或心智。' },
  injury_contamination: { label: '受伤或污染', summary: '接触异界菌类、毒素或药剂后产生永久生理适应。' },
  trial_and_error: { label: '在试错中学习', summary: '反复打磨独特战术，终将高风险动作化为可靠专长。' },
  against_type: { label: '逆天赋而成败', summary: '明知自身属性孱弱仍挺身而出并化险为夷，赢得持久亲和。' },
  faction_advancement: { label: '派系晋升', summary: '完成派系里程碑、随导师受训并立下不可违逆的誓约。' },
  bond_or_omen_resolution: { label: '化解羁绊或预兆', summary: '寻访大师并达成交易，解除开局羁绊诅咒或回应预兆。' },
};
