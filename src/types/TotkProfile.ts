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
    AmiiboLover = "amiibo_lover",
    AncientAbilityUser = "ancient_ability_user",
    AncientAdventurer = "ancient_adventurer",
    AdventureKing = "adventure_king",
    CompletionMaster = "completion_master",
    DepthTourist = "depth_tourist",
    DungeonTourist = "dungeon_tourist",
    FullStomach = "full_stomach",
    HardWorker = "hard_worker",
    KorokCarrier = "korok_carrier",
    KorokScout = "korok_scout",
    LuckyToday = "lucky_today",
    MaterialCollector = "material_collector",
    MemoryCollector = "memory_collector",
    Millionaire = "millionaire",
    MonsterKiller = "monster_killer",
    PopularEngineer = "popular_engineer",
    Runner = "runner",
    SageAlly = "sage_ally",
    SignboardMaster = "signboard_master",
    Traveler = "traveler",
    Transporter = "transporter",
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
    "Enemy_Golem_Little",
    "Enemy_Mogurudo",          // Frox
    "Enemy_Mogurudo_Baby",
    "Enemy_Bokoblin",
    "Enemy_Bokoblin_Boss",     // Boss Bokoblin
    "Enemy_Lizalfos",
    "Enemy_Moriblin",          // Moblin
    "Enemy_Horablin",
    "Enemy_Keese",
    "Enemy_Chuchu",
    "Enemy_Octarock",          // Octorok
    "Enemy_Toby",              // Soldier Construct?
    "Enemy_CaveMaster",
    "Enemy_Treant",
    "Enemy_Wizzrobe",
    "Enemy_Zombie",
    "Enemy_Zombie_Junior",
    "Enemy_Zombie_Boss_Junior",
    "Enemy_Sandworm",          // Molduga?
    "Enemy_Lynel",
    "Enemy_Zonau_Golem",
    "Enemy_PhantomGanon",
    "Other",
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
    "Zonau",
] as const;

export type TotkEnemyId = typeof ENEMY_IDS[number];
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
    defeatedEnemies: Partial<Record<TotkEnemyId, { total: number }>>;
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
    ChallengeClearTotal = "challenge_clear_total",
    CompleteGuideAchievementRate = "complete_guide_achievement_rate",
    DailyChallengeTotal = "daily_challenge_total",
    DeathTimes = "death_times",
    DefeatTotal = "defeat_total",
    DungeonClearCount = "dungeon_clear_count",
    FieldMaskOpenCount = "field_mask_open_count",
    HiddenKorokFindCount = "hidden_korok_find_count",
    ItemTransportedTotal = "item_transported_total",
    KorokCarryClearCount = "korok_carry_clear_count",
    LocationVisitCount = "location_visit_count",
    MaterialGetTotal = "material_get_total",
    MealsEatenTotal = "meals_eaten_total",
    Playtime = "playtime_total",
    RupeeTotal = "rupee_total",
    SageSkillTotal = "sage_skill_total",
    SchemaStonesDownloadedTotal = "schema_stones_downloaded_total",
    SignboardClearCount = "signboard_clear_count",
    SpecialPowerTotal = "special_power_total",
    TravelDistanceTotal = "travel_distance_total",
    TreasureBoxOpenTotal = "treasure_box_open_total",
    VirtualAmiiboUsedTotal = "virtual_amiibo_used_total",
    VoiceMemoryAchievedCount = "voice_memory_achieved_count",
    WeaponGetTotal = "weapon_get_total",
    ZonauEnergyUseTotal = "zonau_energy_use_total",
}

export interface TotkProfileAchievementProgress {
    value: number;
    lastUpdatedAt: string;
    userAchievements: unknown // TODO: figure out structure of this, likely an array of achievements with timestamps
}