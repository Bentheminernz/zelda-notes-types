import { SageSkill, SpecialPower } from "./TotkProfile";

interface TotkRangeValue {
  min: number | "$undefined" | undefined;
  max: number | "$undefined" | undefined;
  value: number | "$undefined" | undefined;
}

interface TotkWeaponDetail {
  [weaponId: string]: number;
}

interface TotkWeaponCategory {
  total: number;
  detail: TotkWeaponDetail;
}

interface TotkUsedWeapons {
  Weapon_Sword: TotkWeaponCategory;
  Weapon_Lsword: TotkWeaponCategory;
  Weapon_Spear: TotkWeaponCategory;
  Other: TotkWeaponCategory;
}

interface TotkEnemyEntry {
  total: number;
}

interface TotkDefeatedEnemies {
  [enemyId: string]: TotkEnemyEntry;
}

interface TotkDeathTimesByReason {
  [reason: string]: number;
}

interface TotkUserAreaPlayReport {
  area: unknown;
  deathTimes: number;
  deathTimesByReason: TotkDeathTimesByReason | undefined;
  defeatedEnemies: TotkDefeatedEnemies;
  usedWeapons: TotkUsedWeapons | undefined;
  lastUpdatedAt: Date;
}

interface TotkGlobalAreaPlayReport {
  area: unknown;
  deathTimes: TotkRangeValue[];
  deathTimesByReason: TotkDeathTimesByReason;
  defeatedEnemies: TotkDefeatedEnemies;
  usedWeapons: TotkUsedWeapons;
  lastUpdatedAt?: Date;
}

interface TotkUserAllAreaPlayReport {
  playtimeTotal: number;
  challengeClearCount: number;
  deathTimes: number;
  deathTimesByReason: TotkDeathTimesByReason | undefined;
  defeatedEnemies: TotkDefeatedEnemies;
  defeatTotal: number;
  usedWeapons: TotkUsedWeapons | undefined;
  specialPowerCount: Partial<Record<SpecialPower, number>>;
  specialPowerTotal: number;
  sageSkillCount: Partial<Record<SageSkill, number>>;
  sageSkillTotal: number;
  rupeeTotal: number;
  locationVisitCount: number;
  fieldMaskOpenCount: number;
  dungeonClearCount: number;
  treasureBoxOpenTotal: number;
  korokCarryClearCount: number;
  hiddenKorokFindCount: number;
  signboardClearCount: number;
  materialGetTotal: number;
  weaponGetTotal: number;
  zonauEnergyUseTotal: number;
  travelDistanceTotal: number;
  mealsEatenTotal: number;
  dailyChallengeTotal: number;
  itemTransportedTotal: number;
  virtualAmiiboUsedTotal: number;
  schemaStonesDownloadedTotal: number;
  voiceMemoryAchievedCount: number;
  completeGuideAchievementRate: number;
  lastUpdatedAt: Date;
}

interface TotkGlobalSageSkillCount {
  Gerudo: number;
  Rito: number;
  Goron: number;
  Zonau: number;
  Zora: number;
}

interface TotkGlobalAllAreaPlayReport {
  playtimeTotal: TotkRangeValue[];
  challengeClearCount: TotkRangeValue[];
  deathTimes: TotkRangeValue[];
  deathTimesByReason: TotkDeathTimesByReason;
  defeatedEnemies: TotkDefeatedEnemies;
  usedWeapons: TotkUsedWeapons;
  sageSkillCount: TotkGlobalSageSkillCount;
  specialPowerCount: Partial<Record<SpecialPower, number>>;
  rupeeTotal: TotkRangeValue[];
  locationVisitCount: TotkRangeValue[];
  fieldMaskOpenCount: TotkRangeValue[];
  dungeonClearCount: TotkRangeValue[];
  treasureBoxOpenTotal: TotkRangeValue[];
  korokCarryClearCount: TotkRangeValue[];
  hiddenKorokFindCount: TotkRangeValue[];
  signboardClearCount: TotkRangeValue[];
  materialGetTotal: TotkRangeValue[];
  weaponGetTotal: TotkRangeValue[];
  zonauEnergyUseTotal: TotkRangeValue[];
  travelDistanceTotal: TotkRangeValue[];
  mealsEatenTotal: TotkRangeValue[];
}

type TotkLayerName = "Underground" | "Surface" | "Sky";

interface TotkPlayReportArea {
  layer: TotkLayerName;
  x: number;
  z: number;
}

interface TotkPlayReport {
  initialArea: TotkPlayReportArea;
  initialUserAreaPlayReport?: TotkUserAreaPlayReport;
  initialGlobalAreaPlayReport: TotkGlobalAreaPlayReport;
  userAllAreaPlayReport: TotkUserAllAreaPlayReport;
  globalAllAreaPlayReport: TotkGlobalAllAreaPlayReport;
  avatarIconUri?: string;
  traversalUserCompleteFlags?: unknown;
}

export type {
  TotkPlayReport,
  TotkPlayReportArea,
  TotkLayerName,
  TotkRangeValue,
  TotkWeaponDetail,
  TotkWeaponCategory,
  TotkUsedWeapons,
  TotkEnemyEntry,
  TotkDefeatedEnemies,
  TotkDeathTimesByReason,
  TotkUserAreaPlayReport,
  TotkGlobalAreaPlayReport,
  TotkUserAllAreaPlayReport,
  TotkGlobalSageSkillCount,
  TotkGlobalAllAreaPlayReport,
};