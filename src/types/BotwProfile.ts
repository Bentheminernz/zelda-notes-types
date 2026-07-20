export interface BotwProfile {
    playReport: BotwProfileStats;
    achievements: BotwProfileAchievement[];
}

export enum BotwProfileAchievementGrade {
    Bronze = "Bronze",
    Silver = "Silver",
    Gold = "Gold",
    Master = "Master",
}

// TODO: Check that this is exhaustive
const ENEMY_IDS = [
    "Enemy_Chuchu", // Chuchu — confirmed
    "Animal", // confirmed
    "Enemy_Guardian_Mini", // Guardian Scout — confirmed
    "Enemy_Keese", // confirmed
    "Enemy_Octarock", // Octorok — confirmed
    "Enemy_Moriblin", // Moblin — confirmed
    "Enemy_Bokoblin", // confirmed
    "Enemy_Bokoblin_Boss", // Boss/Black/Silver Bokoblin
    "Enemy_Lizalfos",
    "Enemy_Lynel",
    "Enemy_Golem", // Talus
    "Enemy_Golem_Little",
    "Enemy_Sandworm", // Molduga
    "Enemy_Assassin", // Yiga Footsoldier / Blademaster
    "Enemy_Giant", // Hinox
    "Enemy_Wizzrobe",
    "Other",
] as const;


const SHEIKAH_ITEMS = [
    "StopTimer", // Stasis
    "MagneForce", // Magnesis
    "RemoteBomb", // Remote Bomb
    "IceMaker" // Cryonis
] as const;

const CHAMPIONS_BLESSINGS = [
    "FireSupport", // Daruk's Protection
    "ElectricSupport", // Urbosa's Fury
    "WaterSupport", // Mipha's Grace
    "WindSupport" // Revali's Gale
] as const;

// TODO: Check this is exhaustive
const WEAPON_TYPES = [
    "Weapon_Sword",
    "Weapon_Lsword",
    "Weapon_Spear",
    "Weapon_Bow",
    "Other"
] as const;

export type BotwEnemyId = typeof ENEMY_IDS[number];
export type SheikahItem = typeof SHEIKAH_ITEMS[number];
export type ChampionBlessing = typeof CHAMPIONS_BLESSINGS[number];
export type WeaponType = typeof WEAPON_TYPES[number];

export interface BotwProfileAchievement {
    achievementId: BotwProfileAchievementId;
    grade: BotwProfileAchievementGrade;
    isNew: boolean;
    acquiredAt: string;
}

export interface BotwProfileStats {
    playtimeTotal: number;
    rupeeTotal: number;
    treasureBoxOpenTotal: number;
    sheikahItemsCount: Partial<Record<SheikahItem, number>>;
    sheikahItemsTotal: number;
    fourChampionsBlessingsCount: Partial<Record<ChampionBlessing, number>>;
    fourChampionsBlessingsTotal: number;
    defeatedEnemies: Partial<Record<BotwEnemyId, { total: number }>>;
    defeatTotal: number;
    usedWeapons: Partial<
        Record<WeaponType, { total: number; detail: Record<string, number> }>
    >;
    deathTimes: number;
    deathTimesByReason: Record<string, number>;
    challengeClearCount: number;
    dungeonClearCount: number;
    locationVisitCount: number;
    hiddenKorokFindCount: number;
    materialGetTotal: number;
    weaponGetTotal: number;
    travelDistanceTotal: number;
    mealsEatenTotal: number;
    dailyChallengeTotal: number;
    itemTransportedTotal: number;
    virtualAmiiboUsedTotal: number;
    voiceMemoryAchievedCount: number;
    completeGuideAchievementRate: number;
    lastUpdatedAt: string;
}

// TODO: Check that this is exhaustive
export enum BotwProfileAchievementCondition {
    ChallengeClearTotal = "challenge_clear_total",
    CompleteGuideAchievementRate = "complete_guide_achievement_rate",
    DailyChallengeTotal = "daily_challenge_total",
    DeathTimes = "death_times",
    DefeatTotal = "defeat_total",
    DungeonClearCount = "dungeon_clear_count",
    FourChampionsBlessingsTotal = "four_champions_blessings_total",
    HiddenKorokFindCount = "hidden_korok_find_count",
    ItemTransportedTotal = "item_transported_total",
    LocationVisitCount = "location_visit_count",
    MaterialGetTotal = "material_get_total",
    MealsEatenTotal = "meals_eaten_total",
    Playtime = "playtime_total",
    RupeeTotal = "rupee_total",
    SheikahItemsTotal = "sheikah_items_total",
    TravelDistanceTotal = "travel_distance_total",
    TreasureBoxOpenTotal = "treasure_box_open_total",
    VirtualAmiiboUsedTotal = "virtual_amiibo_used_total",
    VoiceMemoryAchievedCount = "voice_memory_achieved_count",
    WeaponGetTotal = "weapon_get_total",
}

// TODO: Check that this is exhaustive
export enum BotwProfileAchievementId {
    AmiiboLover = "amiibo_lover",
    ChampionAlly = "four_champions_ally",
    CompletionMaster = "completion_master",
    DungeonTourist = "dungeon_tourist",
    FullStomach = "full_stomach",
    HardWorker = "hard_worker",
    KorokScout = "korok_scout",
    LuckyToday = "lucky_today",
    MaterialCollector = "material_collector",
    MemoryCollector = "memory_collector",
    Millionaire = "millionaire",
    MonsterKiller = "monster_killer",
    Runner = "runner",
    SheikahMaster = "sheikah_master",
    Transporter = "transporter",
    Traveler = "traveler",
    TreasureHunter = "treasure_hunter",
    WeaponCollector = "weapon_collector",
}
