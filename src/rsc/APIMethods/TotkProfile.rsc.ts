import { isObject, decodeArray, parseRscMap, requireInRsc, type RscDecoder, deepFindInRsc } from "../rsc.js";
import type { TotkProfile, TotkProfileStats, TotkProfileAchievement, TotkUserSettings, TotkProfileAchievementDetail, TotkProfileAchievementProgress, TotkProfileAchievementDetailResponse } from "../../types/TotkProfile.js";

const decodeTotkProfileStats: RscDecoder<TotkProfileStats> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.playtimeTotal !== "number") return null;
    if (typeof value.defeatTotal !== "number") return null;
    if (!isObject(value.defeatedEnemies)) return null;
    if (!isObject(value.specialPowerCount)) return null;
    return value as unknown as TotkProfileStats;
};

const decodeTotkProfileAchievement: RscDecoder<TotkProfileAchievement> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.achievementId !== "string") return null;
    if (typeof value.grade !== "string") return null;
    if (typeof value.isNew !== "boolean") return null;
    if (typeof value.acquiredAt !== "string") return null;
    return value as unknown as TotkProfileAchievement;
};

const decodeTotkProfileAchievements: RscDecoder<TotkProfileAchievement[]> = (value) => {
    if (!Array.isArray(value) || value.length === 0) return null;
    return decodeArray(value, decodeTotkProfileAchievement);
};

const decodeTotkUserSettings: RscDecoder<TotkUserSettings> = (value) => {
    if (!isObject(value)) return null;
    if (!isObject(value.common)) return null;
    if (!isObject(value.playReport)) return null;
    if (!isObject(value.voiceMemory)) return null;
    if (!isObject(value.completeGuide)) return null;
    return value as unknown as TotkUserSettings;
};

const decodeTotkAchievementDetail: RscDecoder<TotkProfileAchievementDetail> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.achievementId !== "string") return null;
    if (typeof value.condition !== "string") return null;
    if (typeof value.gradeList !== "object" || value.gradeList === null) return null;
    return value as unknown as TotkProfileAchievementDetail;
}

const decodeTotkAchievementProgress: RscDecoder<TotkProfileAchievementProgress> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.value !== "number") return null;
    if (typeof value.lastUpdatedAt !== "string") return null;
    return value as unknown as TotkProfileAchievementProgress;
}

/** Return TotkProfile from raw RSC string */
export function decodeTotkProfileRsc(raw: string): TotkProfile {
    const rsc = parseRscMap(raw);
    return {
        stats: requireInRsc(rsc, decodeTotkProfileStats, "TotkProfileStats"),
        achievements: requireInRsc(rsc, decodeTotkProfileAchievements, "TotkProfileAchievements"),
        userSettings: requireInRsc(rsc, decodeTotkUserSettings, "TotkUserSettings"),
    };
}

export function decodeTotkProfileAchievementDetailRsc(raw: string): TotkProfileAchievementDetailResponse {
    const rsc = parseRscMap(raw);

    // Deep find handles pulling the detail out from the nested React component tree props
    const achievement = deepFindInRsc(rsc, decodeTotkAchievementDetail);
    if (!achievement) {
        throw new Error("Could not find TotkProfileAchievementDetail in RSC payload");
    }

    // Deep find also handles finding the value block if it wanders inside layout arrays
    const userProgress = deepFindInRsc(rsc, decodeTotkAchievementProgress);
    if (!userProgress) {
        throw new Error("Could not find TotkProfileAchievementProgress in RSC payload");
    }

    return {
        achievement,
        userProgress,
    };
}