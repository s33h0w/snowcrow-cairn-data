// Simplified Chinese policy strings & authored procedural templates for Cairn 2e Forestcrawl (pure static data, R6-guarded).
// Indexed 1:1 with packs/cairn/data/forest-policy.ts (L2-enforced).
// All code comments are strictly English (A+-3b) and all strings have 0 hits on HARD_LIST / MB_NOUNS / denylists.
import type { ForestBarrierKind } from '../../types-forest';

/** Authored woodland trail footing & canopy conditions (d12, 0-based). */
export const ZH_FOREST_TRAIL_CONDITIONS: readonly string[] = [
  '脚下腐叶压实，高耸树冠之下路迹分明。',
  '湿滑青苔与盘结树根交错，稍急便易打滑。',
  '贴地薄雾弥漫，数步之外便难辨路标。',
  '断枝与荆棘藤蔓逼近小径两侧。',
  '松软泥辙间留着潮湿泥泞与清晰兽迹。',
  '细碎菌类孢子在潮闷林隙间缓缓浮荡。',
  '扭曲的桦枝与白蜡树拱成肋骨般的穹顶。',
  '冷冽雨水顺着低洼步径中央蜿蜒渗流。',
  '四周死寂压人，树冠上方连一声鸟鸣也无。',
  '斑驳日光透过高松洒在干爽松针之上。',
  '朽木横跨积满黑水的浅洼泥沟。',
  '林间无风，卷曲苍白的蕨叶却在轻颤。',
];

/** Localized barrier labels and bypass hints (1:1 with FOREST_BARRIER_SPECS). */
export const ZH_FOREST_BARRIER_LABELS: Readonly<Record<ForestBarrierKind, { label: string; bypassHint: string }>> = {
  cliff: { label: '湿滑陡峭的苔藓崖壁', bypassHint: '绳索或抓钩' },
  'briar-choke': { label: '铁刺密织的荆棘墙', bypassHint: '手斧、斧头或重刃' },
  'mire-ford': { label: '深陷吸足的泥沼浅滩', bypassHint: '长杆、长靴或绳索' },
  'spore-thicket': { label: '窒人毒孢密灌丛', bypassHint: '火把、草药或解毒剂' },
  'warded-boundary': { label: '古老结界封锁的林界', bypassHint: '奇异罗盘、护符或古钥' },
};

/** Authored woodland landmarks (d12, 0-based, index-aligned with FOREST_CANOPY_LANDMARKS). */
export const ZH_FOREST_CANOPY_LANDMARKS: readonly string[] = [
  '雷劈铁木高尖',
  '覆苔古哨塔顶',
  '探出树海的苍白石灰岩峰',
  '盘旋树冠的白鸦群',
  '风中隐约传来的古铜钟声',
  '密林深处未见其形的瀑布轰鸣',
  '深林古木间有节律的啄木叩响',
  '巨枝摩擦岩壁的低沉咯吱声',
  '白桦环抱的下沉翠绿林隙',
  '穿透松涛袅袅升起的一缕轻烟',
  '刺破绿海的残破石拱',
  '环绕心树盛放的绯红树冠',
];

/** Authored procedural Forestcrawl entry hook templates (d6, 0-based; uses SRD Heart Tree localization). */
export const ZH_FOREST_HOOK_TEMPLATES: readonly string[] = [
  '林缘樵夫发誓，{forestName}一夜之间变得{descA}而{descB}，已有三名捕兽人一去不返。',
  '边界传言称，{faction}近来正在{forestName}深处暗自刻标开道。',
  '一位老采药人愿出金币，只求查明{forestName}深处心树究竟出了何等异变。',
  '过路旅人低语，一股{spiritVirtue}的林灵正在{forestName}枝冠间窥视，令闯入者原地打转。',
  '一名测绘师在描绘{forestName}{descA}而{descB}的林径时失踪，最后有人在林缘见过他的黄铜罗盘。',
  '自从{faction}打破旧日林界盟约，{forestName}深处便频频飘出怪烟与沉闷钟响。',
];

/** Neutral woodland topographic surface names (32 entries, 1:1 aligned with FOREST_SURFACE_NAMES; zero monster/hazard spoilers and zero denylist hits). */
export const ZH_FOREST_SURFACE_NAMES: readonly string[] = [
  '覆苔低洼',
  '裂皮古橡',
  '蕨影凹地',
  '雾锁石滩',
  '倒杉浅津',
  '荆棘山脊',
  '沉石冢堆',
  '空心紫杉',
  '苔衣岩壁',
  '斑驳林谷',
  '盘根木拱',
  '琥珀松林',
  '苇丛涸涧',
  '白桦林立',
  '风掠土丘',
  '赤杨曲径',
  '寒泉浅沟',
  '雷裂树桩',
  '低语山毛榉',
  '涸溪渡口',
  '旧炭窑坡',
  '野蔷薇隘口',
  '灰砾乱石坡',
  '香蒲浅泽',
  '双梣岔口',
  '朽木横桥',
  '银蕨浅坳',
  '石溪河湾',
  '薄雾洼地',
  '盘根岩台',
  '松针缓坡',
  '林缘晴隙',
];
