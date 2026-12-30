// Simplified Chinese static data for the Cairn 2e Scars table (pure static data, R6-guarded).
// Adapted and translated from Cairn 2e (CC BY-SA 4.0); changes were made; terminology follows a Chinese glossary maintained by the project.
// Mirrors SCAR_TABLE in adjudicate/scars.ts (keys 1..12 = HP lost; 12/12 coverage enforced by L2 tests).
// Dice expressions, numerals, and ability tokens are preserved verbatim.
export interface ZhScar {
  name: string;
  detail: string;
}

export const ZH_SCARS: Readonly<Record<number, ZhScar>> = {
  1: { name: '永久伤痕', detail: '永久伤痕：掷 d6 决定部位；若 d6 高于你的最大 HP，取新值' },
  2: { name: '震荡重击', detail: '受震：若 d6 高于你的最大 HP，取新值' },
  3: { name: '痛击倒地', detail: '痛击倒地：休息前陷入匮乏；休息后 d6 加入你的最大 HP' },
  4: { name: '肢体骨折', detail: '肢体骨折：掷 d6 决定部位；愈合后，若 2d6 高于你的最大 HP，取新值' },
  5: { name: '染病', detail: '感染：痊愈后，若 2d6 高于你的最大 HP，取新值' },
  6: { name: '破颅易性', detail: '破颅易性：掷 d6 决定属性；若 3d6 高于你当前属性，取新值' },
  7: { name: '腿筋断裂', detail: '腿筋断裂：恢复后，若 3d6 高于你的最大 DEX，取新值' },
  8: { name: '失聪', detail: '失聪：进行意志豁免；成功则最大 WIL +1d4' },
  9: { name: '神思震移', detail: '神思震移：若 3d6 高于你的最大 WIL，取新值' },
  10: { name: '断肢重创', detail: '断肢重创：一条肢体残废；进行意志豁免，成功则最大 WIL +1d6' },
  11: { name: '濒死重创', detail: '濒死重创：陷入匮乏且无法行动，除非被治愈，否则 1 小时内死亡；恢复后，2d6 成为你新的最大 HP' },
  12: { name: '劫数难逃', detail: '劫数难逃：若你下次致命伤害豁免失败，你将惨死；若成功，且 3d6 高于你的最大 HP，则取新值' },
};

/** Entry 1 body parts (aligned with SCAR_BODY_PARTS_1: neck/hand/eye/chest/leg/ear). */
export const ZH_SCAR_BODY_PARTS: readonly string[] = ['颈部', '手部', '眼部', '胸部', '腿部', '耳部'];

/** Entry 4 broken limb parts (aligned with brokenLimbPart: 1-2 leg / 3-4 arm / 5 rib / 6 skull). */
export const ZH_BROKEN_LIMB_PARTS: readonly string[] = ['腿', '臂', '肋骨', '颅骨'];
