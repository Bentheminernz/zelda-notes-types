import { isObject, decodeArray, parseRscMap, requireInRsc, type RscDecoder } from "../rsc/rsc.js";
import type { TotkProfile, TotkProfileStats, TotkProfileAchievement, TotkUserSettings } from "../types/TotkProfile.js";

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

/** Return TotkProfile from raw RSC string */
export function decodeTotkProfileRsc(raw: string): TotkProfile {
    const rsc = parseRscMap(raw);
    return {
        stats: requireInRsc(rsc, decodeTotkProfileStats, "TotkProfileStats"),
        achievements: requireInRsc(rsc, decodeTotkProfileAchievements, "TotkProfileAchievements"),
        userSettings: requireInRsc(rsc, decodeTotkUserSettings, "TotkUserSettings"),
    };
}