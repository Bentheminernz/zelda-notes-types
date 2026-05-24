/** / -> /totk/profile */
export interface TotkProfile {
    achievements: TotkProfileAchievement[];    
    stats: TotkProfileStats;
    userSettings: TotkUserSettings;
}

export enum TotkProfileAchievementGrade {
    Bronze = "bronze",
    Silver = "silver",
    Gold = "gold",
    Master = "master",
}

// TODO: Check that this is exhaustive
export enum TotkProfileAchievementId {
    AncientAbilityUser = "ancient_ability_user",
    AncientAdventurer = "ancient_adventurer",
    AdventureKing = "adventure_king",
    CompletionMaster = "completion_master",
    DepthTourist = "depth_tourist",
    DungeonTourist = "dungeon_tourist",
    FullStomach = "full_stomach",
    HardWorker = "hard_worker",
    KorokScout = "korok_scout",
    MaterialCollector = "material_collector",
    Millionaire = "millionaire",
    MonsterKiller = "monster_killer",
    Runner = "runner",
    SageAlly = "sage_ally",
    Traveler = "traveler",
    TreasureHunter = "treasure_hunter",
    WeaponCollector = "weapon_collector",
}

// TODO: Check that this is exhaustive
const ENEMY_IDS = [
    "Enemy_Zonau_BlockMaster", // Flux Construct
    "Enemy_Drake",             // Gleeok
    "Enemy_LikeLike",          // Like Like
    "Enemy_Giant",             // Hinox
    "Enemy_Zonau_Robot",       // Construct
    "Enemy_Assassin",          // Yiga
    "Animal",
    "Enemy_Golem",             // Talus
    "Enemy_Mogurudo",          // Frox
    "Enemy_Bokoblin",
    "Enemy_Bokoblin_Boss",
] as const;

const SPECIAL_POWERS = [
    "UltraHand",
    "AutoBuilder",
    "CeilingClipper", // Ascend
    "OneTouchBond",   // Fuse
    "ReverseRecorder", // Recall
] as const;

// TODO: Check that this is exhaustive
const SAGE_SKILLS = [
    "Rito",
    "Goron",
    "Zora",
    "Gerudo",
] as const;

export type EnemyId = typeof ENEMY_IDS[number];
export type SpecialPower = typeof SPECIAL_POWERS[number];
export type SageSkill = typeof SAGE_SKILLS[number];

export interface TotkProfileAchievement {
    achievementId: TotkProfileAchievementId;
    grade: TotkProfileAchievementGrade;
    isNew: boolean;
    acquiredAt: string;
}

export interface TotkProfileStats {
    playtimeTotal: number;
    challengeClearCount: number;
    deathTimes: number;
    deathTimesByReason: unknown; // TODO: figure out structure of this
    defeatedEnemies: Partial<Record<EnemyId, { total: number }>>;
    defeatTotal: number;
    usedWeapons: unknown; // TODO: figure out structure of this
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
    lastUpdatedAt: string;
}

interface TotkFeatureSettings {
    isActivated: boolean;
    showsZoomGuide?: boolean;
    showsTooltipFor?: Record<string, boolean>;
    spoiler?: Record<string, boolean>;
}

export interface TotkUserSettings {
    common: {
        showsTooltipFor: Record<string, boolean>;
    };
    virtualAmiibo: TotkFeatureSettings;
    album: TotkFeatureSettings;
    schemaStones: TotkFeatureSettings;
    dailyChallenge: Pick<TotkFeatureSettings, "isActivated">;
    playReport: TotkFeatureSettings;
    completeGuide: TotkFeatureSettings & {
        conciergeVoiceLanguage: string;
        isVoiceMemoryAutoPlayEnabled: boolean;
    };
    profile: TotkFeatureSettings;
    itemExchange: TotkFeatureSettings & {
        showsHintArea: boolean;
    };
    voiceMemory: TotkFeatureSettings & {
        voiceLanguage: string;
        isActiveSensorSoundEffect: boolean;
    };
}

/** / -> /totk/profile -> /totk/profile/achievement/{achievement} */
export interface TotkProfileAchievementDetailResponse {
    achievement: TotkProfileAchievementDetail;
    userProgress: TotkProfileAchievementProgress;
}

export interface TotkProfileAchievementDetail {
    achievementId: TotkProfileAchievementId;
    condition: TotkProfileAchievementCondition;
    gradeList: Record<TotkProfileAchievementGrade, number>;
}

// TODO: Check that this is exhaustive
export enum TotkProfileAchievementCondition {
    Playtime = "playtime_total",
}

export interface TotkProfileAchievementProgress {
    value: number;
    lastUpdatedAt: string;
    userAchievements: unknown // TODO: figure out structure of this, likely an array of achievements with timestamps
}