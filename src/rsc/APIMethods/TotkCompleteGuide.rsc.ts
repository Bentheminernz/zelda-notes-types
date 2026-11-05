import type {
    TotkCompleteGuide,
    TotkCompleteGuideFlags,
    TotkCompleteGuidePlace,
    TotkCompleteGuidePlaceGroup,
    TotkCompleteGuidePlaces,
    TotkCompleteGuidePlayerPosition,
} from "../../types/TotkCompleteGuide.js";
import {
    deepFindInRsc,
    isObject,
    parseRscMap,
    type RscDecoder,
    type RscInput,
    type RscMap,
} from "../rsc.js";
import { TOTK_SAVE_DATA_PLACES, getSaveDataBitIndex } from "../../utils/SaveDataPlaces.js";
import { categoryFieldNames, isBitSet, type SaveDataFlagFieldName, type TotkSaveDataPlaceKey } from "../../utils/SaveDataFlags.js";

const flagNames = [
    "location",
    "hiddenKorok",
    "korokCarry",
    "enemyLive",
    "enemyDefeated",
    "enemyDefeatedStrong",
    "cavemaster",
    "signboard",
    "treasureBox",
    "blueprint",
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

function decodePlayerPosition(value: unknown): TotkCompleteGuidePlayerPosition | null {
    if (!isObject(value) || !Array.isArray(value.position) || value.position.length !== 3) return null;
    if (!value.position.every((coordinate) => typeof coordinate === "number")) return null;

    const layer = value.layer;
    if (layer !== undefined && layer !== "Ground" && layer !== "Sky" && layer !== "Underground") return null;

    const position = { position: value.position as [number, number, number] };
    return layer === undefined ? position : { ...position, layer };
}

function decodeCompleteGuideFlags(rsc: RscMap, value: unknown): TotkCompleteGuideFlags | null {
    if (!isObject(value) || typeof value.pouchItem !== "number") return null;

    const playerPos = decodePlayerPosition(value.playerPos);
    if (!playerPos) return null;

    const flags = {} as Pick<TotkCompleteGuideFlags, (typeof flagNames)[number]>;
    for (const name of flagNames) {
        const resolved = resolveBinaryReference(rsc, value[name]);
        if (!resolved) return null;
        flags[name] = resolved;
    }

    return {
        ...flags,
        pouchItem: value.pouchItem,
        playerPos,
    };
}

/**
 * Decodes every place from the bundled TotK place list against the flag
 * bytes, grouped by subcategory (shrine, lightroot, hiddenKorok, ...).
 */
function decodeCompleteGuidePlaces(flags: TotkCompleteGuideFlags): TotkCompleteGuidePlaces {
    const flagBytes = flags as unknown as Record<SaveDataFlagFieldName, Uint8Array>;
    const groups = {} as TotkCompleteGuidePlaces;

    for (const place of TOTK_SAVE_DATA_PLACES) {
        const fieldName = categoryFieldNames[place.saveDataFlag];
        const completed = fieldName !== null && isBitSet(flagBytes[fieldName], getSaveDataBitIndex(place));
        const decoded: TotkCompleteGuidePlace = { ...place, completed };

        const key = place.viewSubCategory as TotkSaveDataPlaceKey;
        const group = groups[key] as TotkCompleteGuidePlaceGroup | undefined;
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

export function decodeTotkCompleteGuideRsc(raw: RscInput): TotkCompleteGuide {
    const rsc = parseRscMap(raw);
    const result = deepFindInRsc(rsc, (value) => {
        if (!isObject(value)) return null;

        const completeFlagType = decodeCompleteGuideFlags(rsc, value.completeFlagType);
        return completeFlagType ? { completeFlagType } : null;
    });

    if (!result) throw new Error("Failed to decode TotkCompleteGuide");
    return { ...result, places: decodeCompleteGuidePlaces(result.completeFlagType) };
}