import type {
    BotwCompleteGuide,
    BotwCompleteGuideFlags,
    BotwCompleteGuidePlace,
    BotwCompleteGuidePlaceGroup,
    BotwCompleteGuidePlaces,
    BotwCreatePorterSessionResponse,
} from "../../types/BotwCompleteGuide.js";
import {
    deepFindInRsc,
    findInRsc,
    isObject,
    parseRscMap,
    type RscDecoder,
    type RscInput,
    type RscMap,
} from "../rsc.js";
import { BOTW_SAVE_DATA_PLACES, getSaveDataBitIndex } from "../../utils/SaveDataPlaces.js";
import { categoryFieldNames, isBitSet, type BotwSaveDataPlaceKey, type SaveDataFlagFieldName } from "../../utils/SaveDataFlags.js";

const decodePorterSessionResponse: RscDecoder<BotwCreatePorterSessionResponse> = (value) => {
    if (!isObject(value)) return null;
    if (value.data !== "$undefined") return null;

    if (value.isSuccess === true) {
        return {
            isSuccess: true,
            data: "$undefined",
        };
    }

    if (value.isSuccess === false && typeof value.code === "string") {
        return {
            isSuccess: false,
            code: value.code,
            data: "$undefined",
        };
    }

    return null;
};

export function decodeBotwPorterSessionRsc(raw: string): BotwCreatePorterSessionResponse {
    const rsc = parseRscMap(raw);
    const result = findInRsc(rsc, decodePorterSessionResponse);
    if (!result) throw new Error("Failed to decode BotwCreatePorterSessionResponse");

    return result;
}

const flagNames = [
    "pictureMemory",
    "location",
    "hiddenKorok",
    "enemyLive",
    "enemyDefeated",
    "enemyDefeatedStrong",
    "challenge",
    "eventFlag",
    "searchableFlag",
    "voiceMemory",
] as const;

function resolveBinaryReference(rsc: RscMap, value: unknown): Uint8Array | null {
    if (value instanceof Uint8Array) return value;
    if (typeof value !== "string" || !/^\$[0-9a-f]+$/i.test(value)) return null;

    const record = rsc.get(value.slice(1));
    return record instanceof Uint8Array ? record : null;
}

function decodePlayerPosition(value: unknown): [number, number, number] | null {
    if (!isObject(value) || !Array.isArray(value.position) || value.position.length !== 3) return null;
    if (!value.position.every((coordinate) => typeof coordinate === "number")) return null;

    return value.position as [number, number, number];
}

function decodeCompleteGuideFlags(rsc: RscMap, value: unknown): BotwCompleteGuideFlags | null {
    if (!isObject(value) || typeof value.pouchItem !== "number") return null;

    const position = decodePlayerPosition(value.playerPos);
    if (!position) return null;

    const flags = {} as Pick<BotwCompleteGuideFlags, (typeof flagNames)[number]>;
    for (const name of flagNames) {
        const resolved = resolveBinaryReference(rsc, value[name]);
        if (!resolved) return null;
        flags[name] = resolved;
    }

    return {
        ...flags,
        pouchItem: value.pouchItem,
        playerPos: { position },
    };
}

/**
 * Decodes every place from the bundled BotW place list against the flag
 * bytes, grouped by subcategory (dungeon, tower, hiddenKorok, ...).
 */
function decodeCompleteGuidePlaces(flags: BotwCompleteGuideFlags): BotwCompleteGuidePlaces {
    const flagBytes = flags as unknown as Record<SaveDataFlagFieldName, Uint8Array>;
    const groups = {} as BotwCompleteGuidePlaces;

    for (const place of BOTW_SAVE_DATA_PLACES) {
        const fieldName = categoryFieldNames[place.saveDataFlag];
        const completed = fieldName !== null && isBitSet(flagBytes[fieldName], getSaveDataBitIndex(place));
        const decoded: BotwCompleteGuidePlace = { ...place, completed };

        const key = place.viewSubCategory as BotwSaveDataPlaceKey;
        const group = groups[key] as BotwCompleteGuidePlaceGroup | undefined;
        if (group) {
            group.completed += completed ? 1 : 0;
            group.total += 1;
            group.places.push(decoded);
        } else {
            groups[key] = {
                completed: completed ? 1 : 0,
                total: 1,
                places: [decoded],
            };
        }
    }

    return groups;
}

export function decodeBotwCompleteGuideRsc(raw: RscInput): BotwCompleteGuide {
    const rsc = parseRscMap(raw);
    const result = deepFindInRsc(rsc, (value) => {
        if (!isObject(value)) return null;

        const completeFlagType = decodeCompleteGuideFlags(rsc, value.completeFlagType);
        return completeFlagType ? { completeFlagType } : null;
    });

    if (!result) throw new Error("Failed to decode BotwCompleteGuide");
    return { ...result, places: decodeCompleteGuidePlaces(result.completeFlagType) };
}
