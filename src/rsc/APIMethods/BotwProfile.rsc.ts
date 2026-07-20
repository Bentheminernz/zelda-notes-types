import { isObject, decodeArray, parseRscMap, requireInRsc, type RscDecoder } from "../rsc.js";
import type { BotwProfile, BotwProfileStats, BotwProfileAchievement } from "../../types/BotwProfile.js";

const decodeBotwProfileStats: RscDecoder<BotwProfileStats> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.playtimeTotal !== "number") return null;
    if (typeof value.defeatTotal !== "number") return null;
    if (!isObject(value.defeatedEnemies)) return null;
    if (!isObject(value.sheikahItemsCount)) return null;
    return value as unknown as BotwProfileStats;
};

const decodeBotwProfileAchievement: RscDecoder<BotwProfileAchievement> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.achievementId !== "string") return null;
    if (typeof value.grade !== "string") return null;
    if (typeof value.isNew !== "boolean") return null;
    if (typeof value.acquiredAt !== "string") return null;
    return value as unknown as BotwProfileAchievement;
};

const decodeBotwProfileAchievements: RscDecoder<BotwProfileAchievement[]> = (value) => {
    if (!Array.isArray(value) || value.length === 0) return null;
    return decodeArray(value, decodeBotwProfileAchievement);
};

/** Return BotwProfile from raw RSC string */
export function decodeBotwProfileRsc(raw: string): BotwProfile {
    const rsc = parseRscMap(raw);
    return {
        playReport: requireInRsc(rsc, decodeBotwProfileStats, "BotwProfileStats"),
        achievements: requireInRsc(rsc, decodeBotwProfileAchievements, "BotwProfileAchievements"),
    };
}