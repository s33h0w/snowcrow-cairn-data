// Simplified Chinese mundane treasure catalog overlay (pure static data, R6-guarded, 0 CJK in comments).
// Mirrors data/treasures.ts 1:1 with Wald-authentic mundane wealth names and summaries.

export interface ZhMundaneTreasureEntry {
  readonly name: string;
  readonly summary: string;
}

export const ZH_TREASURES: Readonly<Record<string, ZhMundaneTreasureEntry>> = {
  // Bulky treasures (14 entries)
  'treasure-coin-strongbox': {
    name: '古币铁箍钱箱',
    summary: '铁箍加固的雪松木箱，装满捶打成形的旧时金银贸易币锭。',
  },
  'treasure-ingot-crate': {
    name: '戳印银锭木箱',
    summary: '狭长松木箱中以油浸粗布裹着数块带验色印记的纯银锭。',
  },
  'treasure-reliquary-cask': {
    name: '鎏金礼仪藏匣',
    summary: '沉重的锤金葬仪方匣，镶嵌深色河石榴石圆珠。',
  },
  'treasure-copper-orrery': {
    name: '拆装黄铜天球仪',
    summary: '收于蜡皮圆筒内的黄铜与红铜天象仪环架，做工精巧。',
  },
  'treasure-ambergris-jar': {
    name: '封蜡龙涎香陶罐',
    summary: '沥青封口的厚胎陶罐，盛满芬芳的灰白色龙涎香块。',
  },
  'treasure-electrum-platter': {
    name: '锤纹琥珀金大盘',
    summary: '宽大的礼仪宴盘，盘缘錾刻着古老的林境边疆纹饰。',
  },
  'treasure-jade-tablet': {
    name: '铭文雕玉石版',
    summary: '厚重的淡青河玉板，刻满早已失传的封地账契铭文。',
  },
  'treasure-ivory-chest': {
    name: '嵌牙胡桃棋匣',
    summary: '镶嵌角质与象牙方格的胡桃木棋匣，内附全套雕骨棋子。',
  },
  'treasure-liturgical-ewer': {
    name: '银制礼仪执壶',
    summary: '以老铸厂纯银打制的棱纹高颈执壶与配套水盆。',
  },
  'treasure-silver-candelabrum': {
    name: '乌银七枝烛台',
    summary: '实心铸银的七枝厅堂大烛台，表面蒙着潮湿烟灰与暗沉乌斑。',
  },
  'treasure-tapestry-bolt': {
    name: '商队金线挂毯卷',
    summary: '装在油布长筒里的茜草染羊毛织锦，纬线夹织金丝。',
  },
  'treasure-bronze-warhorn': {
    name: '青铜猎战号角',
    summary: '弯曲铸铜号角，镶银环箍与野猪獠牙饰带。',
  },
  'treasure-alabaster-urn': {
    name: '雪花石膏雕瓮',
    summary: '半透明石膏葬瓮，以焊锡箍带与镀金丝线加固。',
  },
  'treasure-porcelain-amphora': {
    name: '青釉细颈陶瓶',
    summary: '柳条筐护套的钴蓝釉商贸双耳瓶，为镇上货商所重。',
  },

  // Compact curios (4 entries)
  'treasure-gemstone-pouch': {
    name: '原石宝石皮囊',
    summary: '细缝小牛皮囊，装满未琢绿柱石、尖晶石与河磨石榴石。',
  },
  'treasure-gold-torc': {
    name: '绞丝纯金颈环',
    summary: '金丝绞编而成的古朴颈环，两端锤出鹿首纹样。',
  },
  'treasure-amber-cameo': {
    name: '蜜蜡浮雕木盒',
    summary: '衬锡红木小盒，安放三枚精雕蜜色琥珀人像浮雕板。',
  },
  'treasure-coral-sealcase': {
    name: '红珊瑚印章筒',
    summary: '配黄铜端盖的红珊瑚雕筒，内藏商会蜡封印章。',
  },
};
