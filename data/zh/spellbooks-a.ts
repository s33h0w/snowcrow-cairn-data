// Simplified Chinese static data for Cairn 2e d100 Spellbooks, Part A (rolls 1-50; pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0) with reference to Ascll-Ray/cairn-zh; changes were made;
// terminology follows data/zh/glossary.ts and aligns shared starter spellbook names with data/zh/gear.ts.
// Comments are strictly English-only; zero markdown markers in values.

export interface ZhSpellbookEntry {
  readonly roll: number;
  readonly id: string;
  readonly name: string;
  readonly effect: string;
  readonly quirk: string;
}

/** Cairn 2e Spellbooks d100 in Simplified Chinese, rolls 1-50. */
export const ZH_SPELLBOOKS_A: readonly ZhSpellbookEntry[] = [
  {
    roll: 1, id: 'spellbook-adhere', name: '黏附术',
    effect: '一件物品被极黏的黏液覆盖。',
    quirk: '相邻物品会以巨力黏在书上。',
  },
  {
    roll: 2, id: 'spellbook-anchor', name: '定锚术',
    effect: '一根坚固的金属线从你手臂中生出，固定在两侧 50 英尺内的两个点上。',
    quirk: '若将绳索穿过书脊上的铁环，它便会重如大象。',
  },
  {
    roll: 3, id: 'spellbook-animate-object', name: '活化物体',
    effect: '一件物品会尽力遵从你的命令。',
    quirk: '如黏土般可塑。孩童的笑声从书页间迸发。',
  },
  {
    roll: 4, id: 'spellbook-anthropomorphize', name: '赋形化人',
    effect: '一只动物获得人类智力或人类外貌，持续一天。',
    quirk: '依所受待遇发出呜咽、呼噜或低吼。',
  },
  {
    roll: 5, id: 'spellbook-arcane-eye', name: '奥法之眼',
    effect: '你能透过一颗魔法浮游眼球视物，它随你号令四处飞行。',
    quirk: '需喷些水才能睁开。',
  },
  {
    roll: 6, id: 'spellbook-astral-prison', name: '星界牢笼',
    effect: '一件物体被冻结在时空之中，封于坚不可摧的水晶外壳内。',
    quirk: '寂静、抽象，其中面孔在痛苦中无声尖叫。',
  },
  {
    roll: 7, id: 'spellbook-attract', name: '牵引术',
    effect: '两件物体若相距 10 英尺以内，便会强烈地相互磁吸。',
    quirk: '附近的罗盘徒劳旋转。',
  },
  {
    roll: 8, id: 'spellbook-auditory-illusion', name: '听觉幻象',
    effect: '你创造出虚幻的声音，仿佛来自你选定的方向。',
    quirk: '整日发出随机且偶尔不合时宜的声响。',
  },
  {
    roll: 9, id: 'spellbook-babble', name: '惑语术',
    effect: '一个生物必须大声且清晰地重复你所想的一切。除此之外它无法发声。',
    quirk: '当文本被朗读时，他人的话语变得难以理解。',
  },
  {
    roll: 10, id: 'spellbook-bait-flower', name: '诱饵魔花',
    effect: '一株植物破土而出，散发着腐肉的气味。',
    quirk: '引来苍蝇。',
  },
  {
    roll: 11, id: 'spellbook-beast-form', name: '化兽术',
    effect: '你与你的随身物品化为一头寻常野兽。',
    quirk: '覆着厚实毛皮，边缘缀满细齿。',
  },
  {
    roll: 12, id: 'spellbook-befuddle', name: '迷乱术',
    effect: '你选定的一名生物在法术持续时间内无法形成新的短期记忆。',
    quirk: '每次翻开，其内容都会变动。',
  },
  {
    roll: 13, id: 'spellbook-body-swap', name: '移魂换躯',
    effect: '你与你触碰的生物交换身体。若其中一具躯体死亡，另一具也会随之死去。',
    quirk: '封面上显示着上一个读过它的生物的形象。',
  },
  {
    roll: 14, id: 'spellbook-charm', name: '魅惑术',
    effect: '你能看见的一名生物将你视为朋友。',
    quirk: '触感温热，散发着玫瑰的芬芳。',
  },
  {
    roll: 15, id: 'spellbook-command', name: '命令术',
    effect: '目标服从一个三词以内的命令，且该命令不得对其造成伤害。',
    quirk: '随岁月流逝愈发稀薄，直至最终永远消失。',
  },
  {
    roll: 16, id: 'spellbook-comprehend', name: '通晓语言',
    effect: '你在短时间内通晓所有语言。',
    quirk: '渗出字母，沾染所触之物。',
  },
  {
    roll: 17, id: 'spellbook-cone-of-foam', name: '泡沫锥',
    effect: '浓密泡沫自你手中喷涌，覆盖目标。',
    quirk: '海绵般湿润，残留皂垢。',
  },
  {
    roll: 18, id: 'spellbook-control-plants', name: '操控植物',
    effect: '附近的草木听从你的号令，并能以缓慢速度移动。',
    quirk: '叶片沿书脊生长，隐约散发腐朽气息。',
  },
  {
    roll: 19, id: 'spellbook-control-weather', name: '操控天气',
    effect: '你可随意改变天气类型，但无法进一步控制它。',
    quirk: '对火焰与水流伤害具有极高抗性。',
  },
  {
    roll: 20, id: 'spellbook-cure-wounds', name: '疗伤术',
    effect: '触碰一个生物，每日为其恢复 1d4 点力量。',
    quirk: '气味如醋与百里香。用后泛红。',
  },
  {
    roll: 21, id: 'spellbook-deafen', name: '震聋术',
    effect: '附近所有生物陷入耳聋。',
    quirk: '附近的乐器偶尔自行发声，仿佛在抗议。',
  },
  {
    roll: 22, id: 'spellbook-detect-magic', name: '侦测魔法',
    effect: '你能看见或听见附近的魔法灵光。',
    quirk: '若附近有魔法被使用，书页会变得温热。',
  },
  {
    roll: 23, id: 'spellbook-disassemble', name: '拆解',
    effect: '你的任何身体部位都可随意拆卸与接回，不会造成疼痛或伤害。你仍能控制它们。',
    quirk: '能再生任何被撕毁或污损的书页。',
  },
  {
    roll: 24, id: 'spellbook-disguise', name: '易容术',
    effect: '你可随意改变一个角色的外貌，只要其仍保持人形。若试图模仿其他角色，会显得诡异不自然。',
    quirk: '其表面是一面完美的镜子。',
  },
  {
    roll: 25, id: 'spellbook-displace', name: '错位术',
    effect: '物体看似偏离实际位置至多 15 英尺。',
    quirk: '有时内里塞着些许线头、布片与树叶。',
  },
  {
    roll: 26, id: 'spellbook-earthquake', name: '地震术',
    effect: '大地开始剧烈震颤。建筑或受损，或坍塌。',
    quirk: '沙粒从角落簌簌落下，仿佛永无止歇。',
  },
  {
    roll: 27, id: 'spellbook-elasticity', name: '柔身术',
    effect: '你的身体可伸展至多 10 英尺。',
    quirk: '散发太妃糖的气味，且极为柔韧。',
  },
  {
    roll: 28, id: 'spellbook-elemental-wall', name: '元素之墙',
    effect: '一道冰墙或火墙自地面升起，长 50 英尺、高 10 英尺。',
    quirk: '用后，皮肤与较温热的物质会黏附其上。',
  },
  {
    roll: 29, id: 'spellbook-filch', name: '隔空取物',
    effect: '一件可见物品传送至你手中。',
    quirk: '盟友珍视的财物，偶尔会出现在它的书页之间。',
  },
  {
    roll: 30, id: 'spellbook-fish-lung', name: '鱼鳃呼吸',
    effect: '目标可在水下呼吸，直至再次浮出水面。',
    quirk: '散发着浓烈的海腥味。会吸引野兽。',
  },
  {
    roll: 31, id: 'spellbook-flare', name: '闪光术',
    effect: '一团明亮的能量球拖着光尾射向天空，向敌友暴露你的位置。',
    quirk: '在完全黑暗中微微发光。',
  },
  {
    roll: 32, id: 'spellbook-fog-cloud', name: '云雾术',
    effect: '浓雾从你周身弥漫开来。',
    quirk: '浸入水中时，此书终将把全部液体化为蒸汽。',
  },
  {
    roll: 33, id: 'spellbook-frenzy', name: '狂乱术',
    effect: '附近一个生物爆发出狂暴的暴力。',
    quirk: '粗糙如砂纸的封面，能毁掉任何触及的书。',
  },
  {
    roll: 34, id: 'spellbook-gate', name: '异界之门',
    effect: '一道通往随机位面的界门开启。',
    quirk: '中央被凿出一个大洞，尽头是虚空。落入其中的物品再也不会出现。',
  },
  {
    roll: 35, id: 'spellbook-gravity-shift', name: '重力反转',
    effect: '你可以改变重力的方向，但仅限自身。',
    quirk: '会自动附着在附近最大的物体上。',
  },
  {
    roll: 36, id: 'spellbook-greed', name: '贪婪术',
    effect: '一个生物会产生难以抑制的冲动，想要占有你指定的某件可见物品。',
    quirk: '封面会随持有者而变，隐约透露出其内心最深处的渴望。',
  },
  {
    roll: 37, id: 'spellbook-haste', name: '加速术',
    effect: '你的移动速度变为三倍。',
    quirk: '翻开时书页会疯狂翻动。可能造成纸割伤。',
  },
  {
    roll: 38, id: 'spellbook-hatred', name: '仇恨术',
    effect: '一个生物会对另一个生物或群体产生深切的憎恨，并渴望将其毁灭。',
    quirk: '长期接触此书会引发对他人的猜疑、偏执与不信任。',
  },
  {
    roll: 39, id: 'spellbook-hear-whispers', name: '聆听低语',
    effect: '你能清晰地听见微弱的声音。',
    quirk: '此后短时间内，读者的声音会被放大。',
  },
  {
    roll: 40, id: 'spellbook-hover', name: '悬浮术',
    effect: '一个物体悬浮在离地 2 英尺处，无摩擦。最多可承载一个类人生物。',
    quirk: '掉落时会自行漂浮。',
  },
  {
    roll: 41, id: 'spellbook-hypnotize', name: '催眠术',
    effect: '一个生物进入恍惚状态，会如实回答你提出的一个是否问题。',
    quirk: '封面上有引人注目的漩涡图案。',
  },
  {
    roll: 42, id: 'spellbook-icy-touch', name: '寒冰之触',
    effect: '一层厚冰在接触的表面上蔓延，半径可达 10 英尺。',
    quirk: '需要戴手套拿取。不可燃。',
  },
  {
    roll: 43, id: 'spellbook-identify-owner', name: '辨识旧主',
    effect: '你触摸的物体上方出现字母，拼出物体主人的名字（如果有的话）。',
    quirk: '书的内部列出了前主人的名字。',
  },
  {
    roll: 44, id: 'spellbook-illuminate', name: '光亮术',
    effect: '一个漂浮的光点随你指挥移动。',
    quirk: '在光线下，书页变成充满活力的彩虹棱镜。',
  },
  {
    roll: 45, id: 'spellbook-invisible-tether', name: '无形系索',
    effect: '彼此相距 10 英尺内的两个物体无法被分开超过 10 英尺。',
    quirk: '其书页既无胶粘，也无线缝，却始终聚拢不散。',
  },
  {
    roll: 46, id: 'spellbook-knock', name: '敲击开锁',
    effect: '附近一把常规或魔法锁会大声解锁。',
    quirk: '书本身上锁。新主人在下一餐后会“产出”钥匙。',
  },
  {
    roll: 47, id: 'spellbook-leap', name: '跳跃术',
    effect: '你向上跳跃至多 10 英尺高，仅一次。',
    quirk: '被抛出时，它只是不停向前飞去。',
  },
  {
    roll: 48, id: 'spellbook-liquid-air', name: '液化空气',
    effect: '你周围的空气变得可以游动。',
    quirk: '自行漂浮，触物即弹。',
  },
  {
    roll: 49, id: 'spellbook-magic-dampener', name: '抑魔结界',
    effect: '附近所有魔法效果的有效性减半。',
    quirk: '法术书 100 英尺内的奇物无法充能。',
  },
  {
    roll: 50, id: 'spellbook-manse', name: '幻境华宅',
    effect: '一座坚固且配备家具的小屋会显现数小时。你可以随意允许或禁止他人进入。',
    quirk: '若将书留在屋内，书与小屋都会永远消失。',
  },
];
