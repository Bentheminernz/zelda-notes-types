import {
    isObject,
    decodeArray,
    parseRscMap,
    requireInRsc,
    deepFindInRsc,
    type RscDecoder,
} from "../rsc.js";
import type {
    TotkPlayReport,
    TotkUserAreaPlayReport,
    TotkGlobalAreaPlayReport,
    TotkUserAllAreaPlayReport,
    TotkGlobalAllAreaPlayReport,
    TotkPlayReportArea,
    TotkRangeValue,
    TotkDefeatedEnemies,
    TotkDeathTimesByReason,
    TotkUsedWeapons,
} from "../../types/TotkPlayReport.js";

const decodeRangeValue: RscDecoder<TotkRangeValue> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.min !== "number") return null;
    if (typeof value.value !== "number") return null;
    if (value.max !== undefined && value.max !== "$undefined" && typeof value.max !== "number") return null;
    return value as unknown as TotkRangeValue;
};

const decodeRangeValues: RscDecoder<TotkRangeValue[]> = (value) => {
    if (!Array.isArray(value) || value.length === 0) return null;
    return decodeArray(value, decodeRangeValue);
};

const decodeDefeatedEnemies: RscDecoder<TotkDefeatedEnemies> = (value) => {
    if (!isObject(value)) return null;
    for (const entry of Object.values(value)) {
        if (!isObject(entry)) return null;
        if (typeof (entry as any).total !== "number") return null;
    }
    return value as unknown as TotkDefeatedEnemies;
};

const decodeDeathTimesByReason: RscDecoder<TotkDeathTimesByReason> = (value) => {
    if (!isObject(value)) return null;
    for (const v of Object.values(value)) {
        if (typeof v !== "number") return null;
    }
    return value as unknown as TotkDeathTimesByReason;
};

const decodeWeaponCategory = (value: unknown) => {
    if (!isObject(value)) return null;
    if (typeof value.total !== "number") return null;
    if (!isObject(value.detail)) return null;
    return value as { total: number; detail: Record<string, number> };
};

const decodeUsedWeapons: RscDecoder<TotkUsedWeapons> = (value) => {
    if (!isObject(value)) return null;
    if (!decodeWeaponCategory(value.Weapon_Sword)) return null;
    if (!decodeWeaponCategory(value.Weapon_Lsword)) return null;
    if (!decodeWeaponCategory(value.Weapon_Spear)) return null;
    if (!decodeWeaponCategory(value.Other)) return null;
    return value as unknown as TotkUsedWeapons;
};

const decodePlayReportArea: RscDecoder<TotkPlayReportArea> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.layer !== "string") return null;
    if (typeof value.x !== "number") return null;
    if (typeof value.z !== "number") return null;
    return value as unknown as TotkPlayReportArea;
};

const decodeUserAreaPlayReport: RscDecoder<TotkUserAreaPlayReport> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.deathTimes !== "number") return null;
    if (!decodeDefeatedEnemies(value.defeatedEnemies)) return null;
    return value as unknown as TotkUserAreaPlayReport;
};

const decodeGlobalAreaPlayReport: RscDecoder<TotkGlobalAreaPlayReport> = (value) => {
    if (!isObject(value)) return null;
    if (!decodeRangeValues(value.deathTimes)) return null;
    if (!decodeDeathTimesByReason(value.deathTimesByReason)) return null;
    if (!decodeDefeatedEnemies(value.defeatedEnemies)) return null;
    if (value.usedWeapons !== undefined && value.usedWeapons !== "$undefined" && !decodeUsedWeapons(value.usedWeapons)) return null;
    return value as unknown as TotkGlobalAreaPlayReport;
};

const decodeUserAllAreaPlayReport: RscDecoder<TotkUserAllAreaPlayReport> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.playtimeTotal !== "number") return null;
    if (typeof value.challengeClearCount !== "number") return null;
    if (typeof value.deathTimes !== "number") return null;
    if (typeof value.defeatTotal !== "number") return null;
    if (typeof value.specialPowerTotal !== "number") return null;
    if (typeof value.rupeeTotal !== "number") return null;
    if (typeof value.locationVisitCount !== "number") return null;
    if (typeof value.dungeonClearCount !== "number") return null;
    if (typeof value.lastUpdatedAt !== "string") return null;
    return value as unknown as TotkUserAllAreaPlayReport;
};

const decodeGlobalAllAreaPlayReport: RscDecoder<TotkGlobalAllAreaPlayReport> = (value) => {
    if (!isObject(value)) return null;
    if (!decodeRangeValues(value.playtimeTotal)) return null;
    if (!decodeRangeValues(value.challengeClearCount)) return null;
    if (!decodeRangeValues(value.deathTimes)) return null;
    if (!decodeDeathTimesByReason(value.deathTimesByReason)) return null;
    if (!decodeDefeatedEnemies(value.defeatedEnemies)) return null;
    if (!decodeUsedWeapons(value.usedWeapons)) return null;
    if (!decodeRangeValues(value.rupeeTotal)) return null;
    if (!decodeRangeValues(value.dungeonClearCount)) return null;
    return value as unknown as TotkGlobalAllAreaPlayReport;
};

const decodeTotkPlayReport: RscDecoder<TotkPlayReport> = (value) => {
    if (!isObject(value)) return null;

    const initialArea = decodePlayReportArea(value.initialArea);
    if (!initialArea) return null;

    const initialUserAreaPlayReport = 
        value.initialUserAreaPlayReport === "$undefined" || value.initialUserAreaPlayReport === undefined
            ? undefined
            : decodeUserAreaPlayReport(value.initialUserAreaPlayReport);
    if (initialUserAreaPlayReport === null) return null;

    const initialGlobalAreaPlayReport = decodeGlobalAreaPlayReport(value.initialGlobalAreaPlayReport);
    if (!initialGlobalAreaPlayReport) return null;

    const userAllAreaPlayReport = decodeUserAllAreaPlayReport(value.userAllAreaPlayReport);
    if (!userAllAreaPlayReport) return null;

    const globalAllAreaPlayReport = decodeGlobalAllAreaPlayReport(value.globalAllAreaPlayReport);
    if (!globalAllAreaPlayReport) return null;

    const result: TotkPlayReport = {
        initialArea,
        initialGlobalAreaPlayReport,
        userAllAreaPlayReport,
        globalAllAreaPlayReport,
    };

    if (initialUserAreaPlayReport !== undefined) {
        result.initialUserAreaPlayReport = initialUserAreaPlayReport;
    }

    if (typeof value.avatarIconUri === "string") {
        result.avatarIconUri = value.avatarIconUri;
    }

    if (value.traversalUserCompleteFlags !== undefined) {
        result.traversalUserCompleteFlags = value.traversalUserCompleteFlags;
    }

    return result;
};

export function decodeTotkPlayReportRsc(raw: string): TotkPlayReport {
    const rsc = parseRscMap(raw);

    const result = deepFindInRsc(rsc, decodeTotkPlayReport);
    if (!result) {
        throw new Error("Could not find TotkPlayReport in RSC payload");
    }

    return result;
}