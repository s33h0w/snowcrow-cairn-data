// Simplified Chinese Marketplace catalog overlay (pure static data, R6-guarded, 0 CJK in comments).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows data/zh/glossary.ts
// and ZH_RULEBOOK_PG['CN-p023-01'..'CN-p028-01'].
export interface ZhMarketplaceEntry {
  name: string;
  aliases?: readonly string[];
}

export const ZH_MARKETPLACE: Readonly<Record<string, ZhMarketplaceEntry>> = {
  // Armor (6)
  'mkt-shield': { name: '盾牌', aliases: ['木盾', '圆盾', '铁盾', '钢盾'] },
  'mkt-helmet': { name: '头盔', aliases: ['铁盔', '钢盔'] },
  'mkt-gambeson': { name: '软甲', aliases: ['软衬甲', '衬垫皮甲', '皮甲', '煮革甲', '轻甲'] },
  'mkt-brigandine': { name: '铆甲', aliases: ['镶钉皮甲', '鳞甲'] },
  'mkt-chainmail': { name: '锁子甲', aliases: ['链甲', '链甲衣', '锁甲'] },
  'mkt-plate': { name: '板甲', aliases: ['全身板甲', '全套板甲', '重甲', '重型板甲', '钢板甲', '铁板甲', '全身重甲', '全身甲'] },

  // Weapons (15)
  'mkt-dagger': { name: '匕首', aliases: ['小刀'] },
  'mkt-cudgel': { name: '棍棒', aliases: ['木棒'] },
  'mkt-sickle': { name: '镰刀' },
  'mkt-staff': { name: '木杖', aliases: ['长杖'] },
  'mkt-spear': { name: '长矛', aliases: ['矛'] },
  'mkt-sword': { name: '剑', aliases: ['短剑', '单手剑'] },
  'mkt-mace': { name: '钉头锤' },
  'mkt-axe': { name: '斧', aliases: ['手斧', '战斧'] },
  'mkt-flail': { name: '连枷' },
  'mkt-halberd': { name: '戟', aliases: ['长戟'] },
  'mkt-war-hammer': { name: '战锤' },
  'mkt-long-sword': { name: '长剑', aliases: ['双手剑', '巨剑'] },
  'mkt-sling': { name: '投石索' },
  'mkt-bow': { name: '弓', aliases: ['长弓', '短弓'] },
  'mkt-crossbow': { name: '弩', aliases: ['重弩'] },

  // Transport (6)
  'mkt-cart': { name: '手推车', aliases: ['板车'] },
  'mkt-wagon': { name: '四轮马车', aliases: ['马车', '大车'] },
  'mkt-horse': { name: '马', aliases: ['马匹', '坐骑'] },
  'mkt-mule': { name: '骡子', aliases: ['驴'] },
  'mkt-carriage-seat': { name: '马车座位' },
  'mkt-ships-passage': { name: '船票' },

  // Upkeep & Recovery (6)
  'mkt-room-and-board': { name: '食宿', aliases: ['旅舍食宿', '客栈食宿'] },
  'mkt-private-room-and-board': { name: '私人客房含膳食', aliases: ['单间食宿', '单间'] },
  'mkt-stable-and-feed': { name: '马厩与饲料', aliases: ['马厩与草料', '马厩'] },
  'mkt-medical-healing': { name: '医疗救治', aliases: ['医者救治', '医治', '看病', '诊治'] },
  'mkt-rations': { name: '口粮', aliases: ['干粮'] },
  'mkt-animal-feed': { name: '饲料', aliases: ['牲畜饲料', '草料'] },

  // Gear (47)
  'mkt-air-bladder': { name: '浮囊', aliases: ['气囊'] },
  'mkt-antitoxin': { name: '解毒剂' },
  'mkt-bandages': { name: '绷带' },
  'mkt-bathing-goods': { name: '沐浴用品', aliases: ['洗浴用品', '肥皂', '香水'] },
  'mkt-book': { name: '书籍', aliases: ['书', '书册'] },
  'mkt-caltrops': { name: '铁蒺藜' },
  'mkt-card-deck': { name: '牌组', aliases: ['纸牌'] },
  'mkt-chain': { name: '锁链（10 英尺）', aliases: ['锁链', '铁链', '铁链（10 英尺）', '铁链 10 尺', '锁链 10 尺'] },
  'mkt-chalk': { name: '粉笔' },
  'mkt-chest': { name: '箱子', aliases: ['木箱'] },
  'mkt-chisel': { name: '凿子' },
  'mkt-common-agents': { name: '常用辅料', aliases: ['胶水', '油脂'] },
  'mkt-common-tools': { name: '常用工具', aliases: ['锤子', '铲子'] },
  'mkt-compass': { name: '罗盘', aliases: ['指南针'] },
  'mkt-complex-instruments': { name: '复杂乐器', aliases: ['风笛', '提琴'] },
  'mkt-containers': { name: '容器', aliases: ['麻袋', '水囊'] },
  'mkt-cooking-gear': { name: '炊具', aliases: ['锅具'] },
  'mkt-costume-gear': { name: '戏服道具', aliases: ['乔装用品', '伪装用品'] },
  'mkt-dowsing-rod': { name: '占卜杖', aliases: ['探矿杖'] },
  'mkt-expeditionary-gear': { name: '探险装备', aliases: ['攀岩钉', '滑轮'] },
  'mkt-fire-oil': { name: '火油' },
  'mkt-fishing-rod': { name: '钓竿' },
  'mkt-games': { name: '博戏', aliases: ['游戏用具', '骰子'] },
  'mkt-gloves': { name: '手套' },
  'mkt-grappling-hook': { name: '抓钩' },
  'mkt-lantern': { name: '提灯' },
  'mkt-mirror': { name: '镜子' },
  'mkt-net': { name: '网', aliases: ['渔网'] },
  'mkt-oil-can': { name: '油壶', aliases: ['油罐', '灯油'] },
  'mkt-outdoor-comfort': { name: '野外休憩用具', aliases: ['户外用品', '毯子', '吊床'] },
  'mkt-parchment': { name: '羊皮纸' },
  'mkt-pole': { name: '长杆（10 英尺）', aliases: ['长杆', '木杆', '长杆 10 尺'] },
  'mkt-repellent': { name: '辟秽药粉', aliases: ['驱避剂', '驱虫剂', '狼毒草', '艾草'] },
  'mkt-rope': { name: '绳索（25 英尺）', aliases: ['绳索', '绳子', '麻绳', '绳索 25 尺'] },
  'mkt-sedative': { name: '镇静剂' },
  'mkt-sewing-kit': { name: '针线包' },
  'mkt-simple-instruments': { name: '简易乐器', aliases: ['简单乐器', '鲁特琴', '笛子'] },
  'mkt-smoking-pipe': { name: '烟斗' },
  'mkt-specialized-tools': { name: '专用工具', aliases: ['墨水'] },
  'mkt-spiked-boots': { name: '钉靴' },
  'mkt-spyglass': { name: '单筒望远镜', aliases: ['望远镜'] },
  'mkt-tent': { name: '帐篷' },
  'mkt-thieving-tools': { name: '盗贼工具', aliases: ['行窃工具', '撬锁工具', '撬锁器'] },
  'mkt-torch': { name: '火把' },
  'mkt-trap': { name: '陷阱', aliases: ['捕兽夹'] },
  'mkt-whistle': { name: '哨子' },
  'mkt-wilderness-clothes': { name: '荒野衣物', aliases: ['斗篷', '披风'] },
};
