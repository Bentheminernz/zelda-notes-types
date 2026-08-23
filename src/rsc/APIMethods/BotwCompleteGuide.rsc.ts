import type {
    BotwCompleteGuide,
    BotwCompleteGuideFlags,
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

export function decodeBotwCompleteGuideRsc(raw: RscInput): BotwCompleteGuide {
    const rsc = parseRscMap(raw);
    const result = deepFindInRsc(rsc, (value) => {
        if (!isObject(value)) return null;

        const completeFlagType = decodeCompleteGuideFlags(rsc, value.completeFlagType);
        return completeFlagType ? { completeFlagType } : null;
    });

    if (!result) throw new Error("Failed to decode BotwCompleteGuide");
    return result;
}
