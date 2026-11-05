import type {
    MapSyncSaveDataFlagsMessage,
    SerializedByteArray,
} from "../types/ContinuousConnection.js";

export type SaveDataCategory =
    | "Location"
    | "HiddenKorok"
    | "KorokCarry"
    | "EnemyDefeated"
    | "EnemyDefeatedStrong"
    | "Signboard"
    | "Cavemaster"
    | "TreasureBox"
    | "Blueprint"
    | "Challenge"
    | "EventFlag"
    | "VoiceMemory"
    | "PictureMemory"
    | "NoSaveDataFlag";

export interface SaveDataFlagsMeta {
    saveDataCategory: SaveDataCategory;
    saveDataBitRange: [number, number];
}

export interface SaveDataPlaceMeta {
    viewCategory: string;
    saveDataFlagsMetas: SaveDataFlagsMeta[];
}

const totkSaveDataPlaceMetas = {
    shrine: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [15, 166] }],
    },
    skyviewTower: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [0, 14] }],
    },
    lightroot: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [167, 286] }],
    },
    caveEntrance: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [292, 488] }],
    },
    well: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [525, 582] }],
    },
    hole: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [489, 524] }],
    },
    stable: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [1436, 1449] },
            { saveDataCategory: "Location", saveDataBitRange: [1461, 1461] },
            { saveDataCategory: "Location", saveDataBitRange: [1469, 1469] },
        ],
    },
    village: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [1426, 1435] }],
    },
    structure: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [1423, 1423] },
            { saveDataCategory: "Location", saveDataBitRange: [1425, 1425] },
            { saveDataCategory: "Location", saveDataBitRange: [1450, 1460] },
            { saveDataCategory: "Location", saveDataBitRange: [1466, 1466] },
            { saveDataCategory: "Location", saveDataBitRange: [1468, 1468] },
            { saveDataCategory: "Location", saveDataBitRange: [1470, 1470] },
        ],
    },
    shop: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [1462, 1465] },
            { saveDataCategory: "Location", saveDataBitRange: [1467, 1467] },
            { saveDataCategory: "Location", saveDataBitRange: [1471, 1512] },
            { saveDataCategory: "Location", saveDataBitRange: [1560, 1579] },
        ],
    },
    gacha: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [1513, 1542] }],
    },
    dragonTears: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [1543, 1554] }],
    },
    stoneMonument: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [1580, 1581] },
            { saveDataCategory: "Location", saveDataBitRange: [1583, 1586] },
            { saveDataCategory: "Location", saveDataBitRange: [1589, 1590] },
            { saveDataCategory: "Location", saveDataBitRange: [1593, 1594] },
            { saveDataCategory: "Location", saveDataBitRange: [1596, 1597] },
        ],
    },
    blossomTree: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "NoSaveDataFlag", saveDataBitRange: [0, 7] }],
    },
    other: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [287, 291] },
            { saveDataCategory: "Location", saveDataBitRange: [583, 1422] },
            { saveDataCategory: "Location", saveDataBitRange: [1424, 1424] },
            { saveDataCategory: "Location", saveDataBitRange: [1555, 1559] },
        ],
    },
    hiddenKorok: {
        viewCategory: "Korok",
        saveDataFlagsMetas: [{ saveDataCategory: "HiddenKorok", saveDataBitRange: [0, 799] }],
    },
    korokCarry: {
        viewCategory: "Korok",
        saveDataFlagsMetas: [{ saveDataCategory: "KorokCarry", saveDataBitRange: [0, 99] }],
    },
    stoneTalus: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [87, 173] }],
    },
    hinox: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [18, 86] }],
    },
    molduga: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [14, 17] }],
    },
    blockGolem: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [174, 208] }],
    },
    gleeok: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [0, 13] }],
    },
    frox: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [209, 248] }],
    },
    lynel: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeatedStrong", saveDataBitRange: [1, 4] }],
    },
    gloomSpawn: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeatedStrong", saveDataBitRange: [0, 0] }],
    },
    villageBoss: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [249, 260] }],
    },
    signboard: {
        viewCategory: "Other",
        saveDataFlagsMetas: [{ saveDataCategory: "Signboard", saveDataBitRange: [0, 80] }],
    },
    mayoi: {
        viewCategory: "Other",
        saveDataFlagsMetas: [{ saveDataCategory: "Cavemaster", saveDataBitRange: [0, 146] }],
    },
    oldMap: {
        viewCategory: "Treasure",
        saveDataFlagsMetas: [{ saveDataCategory: "TreasureBox", saveDataBitRange: [0, 30] }],
    },
    schemaStone: {
        viewCategory: "Treasure",
        saveDataFlagsMetas: [
            { saveDataCategory: "Blueprint", saveDataBitRange: [0, 0] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [3, 4] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [6, 7] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [12, 12] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [20, 22] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [25, 25] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [34, 34] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [39, 39] },
        ],
    },
    schemaYiga: {
        viewCategory: "Treasure",
        saveDataFlagsMetas: [
            { saveDataCategory: "Blueprint", saveDataBitRange: [1, 2] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [5, 5] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [8, 11] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [13, 19] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [23, 24] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [26, 33] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [35, 38] },
            { saveDataCategory: "Blueprint", saveDataBitRange: [40, 45] },
        ],
    },
    sagesWill: {
        viewCategory: "Treasure",
        saveDataFlagsMetas: [{ saveDataCategory: "TreasureBox", saveDataBitRange: [31, 50] }],
    },
    mainChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [0, 22] }],
    },
    episodeChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [23, 82] }],
    },
    shrineChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [83, 113] }],
    },
    miniChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [114, 252] }],
    },
    voiceTotkRaul: {
        viewCategory: "VoiceMemory",
        saveDataFlagsMetas: [{ saveDataCategory: "VoiceMemory", saveDataBitRange: [150, 184] }],
    },
    voiceTotkZelda: {
        viewCategory: "VoiceMemory",
        saveDataFlagsMetas: [{ saveDataCategory: "VoiceMemory", saveDataBitRange: [0, 149] }],
    },
    voiceTotkKohga: {
        viewCategory: "VoiceMemory",
        saveDataFlagsMetas: [{ saveDataCategory: "VoiceMemory", saveDataBitRange: [185, 239] }],
    },
} as const satisfies Record<string, SaveDataPlaceMeta>;

const botwSaveDataPlaceMetas = {
    pictureMemory: {
        viewCategory: "PictureMemory",
        saveDataFlagsMetas: [{ saveDataCategory: "PictureMemory", saveDataBitRange: [0, 12] }],
    },
    dungeon: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [24, 143] }],
    },
    tower: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [144, 158] }],
    },
    hatago: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [9, 23] }],
    },
    village: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [0, 8] }],
    },
    structure: {
        viewCategory: "Location",
        saveDataFlagsMetas: [
            { saveDataCategory: "Location", saveDataBitRange: [159, 166] },
            { saveDataCategory: "Location", saveDataBitRange: [204, 205] },
        ],
    },
    shop: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [167, 203] }],
    },
    other: {
        viewCategory: "Location",
        saveDataFlagsMetas: [{ saveDataCategory: "Location", saveDataBitRange: [206, 339] }],
    },
    hiddenKorok: {
        viewCategory: "Korok",
        saveDataFlagsMetas: [{ saveDataCategory: "HiddenKorok", saveDataBitRange: [0, 899] }],
    },
    stoneTalus: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [44, 83] }],
    },
    hinox: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [4, 43] }],
    },
    molduga: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeated", saveDataBitRange: [0, 3] }],
    },
    lynel: {
        viewCategory: "Enemy",
        saveDataFlagsMetas: [{ saveDataCategory: "EnemyDefeatedStrong", saveDataBitRange: [0, 3] }],
    },
    mainChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [0, 14] }],
    },
    shrineChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [15, 56] }],
    },
    miniChallenge: {
        viewCategory: "Challenge",
        saveDataFlagsMetas: [{ saveDataCategory: "Challenge", saveDataBitRange: [57, 133] }],
    },
    voiceBotwZelda: {
        viewCategory: "VoiceMemory",
        saveDataFlagsMetas: [{ saveDataCategory: "VoiceMemory", saveDataBitRange: [0, 124] }],
    },
} as const satisfies Record<string, SaveDataPlaceMeta>;

export type TotkSaveDataPlaceKey = keyof typeof totkSaveDataPlaceMetas;
export type BotwSaveDataPlaceKey = keyof typeof botwSaveDataPlaceMetas;

export const TotkSaveDataPlaces: Record<TotkSaveDataPlaceKey, SaveDataPlaceMeta> = totkSaveDataPlaceMetas;
export const BotwSaveDataPlaces: Record<BotwSaveDataPlaceKey, SaveDataPlaceMeta> = botwSaveDataPlaceMetas;

export type SaveDataPlaceKey = TotkSaveDataPlaceKey | BotwSaveDataPlaceKey;

/** Converts a serialized byte array (SSE `Record<index, byte>`) into a dense `Uint8Array`. */
export function decodeSerializedByteArray(flags: SerializedByteArray): Uint8Array {
    const entries = Object.entries(flags).map(([key, value]) => [Number(key), value] as const);
    if (entries.length === 0) return new Uint8Array(0);

    const length = Math.max(...entries.map(([index]) => index)) + 1;
    const bytes = new Uint8Array(length);
    for (const [index, value] of entries) bytes[index] = value;
    return bytes;
}

/**
 * Returns whether the bit at the given index is set.
 * Bit index 0 is the least significant bit of the first byte (matches the
 * app's bit layout, e.g. `flags[bit >> 3] & (1 << (bit & 7))`).
 */
export function isBitSet(flags: Uint8Array, bitIndex: number): boolean {
    return ((flags[bitIndex >> 3] ?? 0) & (1 << (7 & bitIndex))) !== 0;
}

/** Counts the number of set bits within the inclusive range [start, end]. */
export function countSetBits(flags: Uint8Array, start: number, end: number): number {
    if (start < 0) throw new Error("start must be greater than or equal to 0.");
    if (start > end) throw new Error("start must be less than end.");

    const startByte = start >> 3;
    const endByte = end >> 3;
    if (endByte >= flags.length) throw new Error("end must be less than flag.length.");

    const startMask = 0xff << (7 & start);
    const endMask = 0xff >> (7 - (7 & end));

    if (startByte === endByte) return popcount((flags[startByte] ?? 0) & startMask & endMask);

    let count = popcount((flags[startByte] ?? 0) & startMask) + popcount((flags[endByte] ?? 0) & endMask);
    for (let byte = startByte + 1; byte < endByte; byte++) count += popcount(flags[byte] ?? 0);
    return count;
}

/** Reads the inclusive bit range [start, end] as an array of booleans. */
export function readBitRange(flags: Uint8Array, start: number, end: number): boolean[] {
    const result: boolean[] = [];
    for (let bit = start; bit <= end; bit++) result.push(isBitSet(flags, bit));
    return result;
}

export type SaveDataFlagFieldName =
    | "location"
    | "hiddenKorok"
    | "korokCarry"
    | "enemyLive"
    | "enemyDefeated"
    | "enemyDefeatedStrong"
    | "signboard"
    | "cavemaster"
    | "treasureBox"
    | "blueprint"
    | "challenge"
    | "searchableFlag"
    | "eventFlag"
    | "voiceMemory"
    | "pictureMemory";

export const categoryFieldNames: Record<SaveDataCategory, SaveDataFlagFieldName | null> = {
    Location: "location",
    HiddenKorok: "hiddenKorok",
    KorokCarry: "korokCarry",
    EnemyDefeated: "enemyDefeated",
    EnemyDefeatedStrong: "enemyDefeatedStrong",
    Signboard: "signboard",
    Cavemaster: "cavemaster",
    TreasureBox: "treasureBox",
    Blueprint: "blueprint",
    Challenge: "challenge",
    EventFlag: "eventFlag",
    VoiceMemory: "voiceMemory",
    PictureMemory: "pictureMemory",
    NoSaveDataFlag: null,
};

/** Decodes all flag categories of an SSE save-data message into dense byte arrays. */
export function decodeSaveDataFlagsMessage(
    message: MapSyncSaveDataFlagsMessage,
): Record<SaveDataCategory, Uint8Array | null> {
    const flags = message as unknown as Record<SaveDataFlagFieldName, SerializedByteArray | undefined>;
    const result = {} as Record<SaveDataCategory, Uint8Array | null>;

    for (const category of Object.keys(categoryFieldNames) as SaveDataCategory[]) {
        const fieldName = categoryFieldNames[category];
        const value = fieldName === null ? undefined : flags[fieldName];
        result[category] = value === undefined ? null : decodeSerializedByteArray(value);
    }

    return result;
}

const BINARY_ENTRY_PREFIX = /^([0-9a-f]+):o([0-9a-f]+),/;

/**
 * Decodes the `completeFlagType` save-data flags embedded in an RSC page
 * response (e.g. `/totk/complete-guide`). Unlike the sparse SSE message, each
 * category is a dense binary blob: `o<hex-length>,<raw bytes>`.
 *
 * The payload must be decoded as latin1 so binary bytes survive string
 * conversion. Returns a map of flag field name (e.g. "location",
 * "hiddenKorok", "voiceMemory") to dense `Uint8Array`, with the same
 * LSB-first bit layout as `isBitSet`.
 */
export function decodeDenseSaveDataFlags(payload: string): Record<string, Uint8Array> {
    const completeFlagTypeIndex = payload.indexOf('"completeFlagType"');
    if (completeFlagTypeIndex === -1) {
        throw new Error("Payload does not contain a completeFlagType object.");
    }

    const objectStart = payload.indexOf("{", completeFlagTypeIndex);
    let depth = 0;
    let objectEnd = -1;
    for (let i = objectStart; i < payload.length; i++) {
        const char = payload[i];
        if (char === "{") depth++;
        else if (char === "}") {
            depth--;
            if (depth === 0) {
                objectEnd = i;
                break;
            }
        }
    }
    if (objectEnd === -1) throw new Error("Could not find the end of the completeFlagType object.");

    const refs: Array<[fieldName: string, entryId: string]> = [];
    for (const match of payload.slice(objectStart, objectEnd + 1).matchAll(/"([A-Za-z0-9_]+)":"\$([0-9a-f]+)"/g)) {
        refs.push([match[1]!, match[2]!]);
    }

    const binaryEntries = new Map<string, Uint8Array>();
    let pos = 0;
    while (pos < payload.length) {
        const match = BINARY_ENTRY_PREFIX.exec(payload.slice(pos, pos + 64));
        if (!match) {
            const newline = payload.indexOf("\n", pos);
            if (newline === -1) break;
            pos = newline + 1;
            continue;
        }

        const length = parseInt(match[2]!, 16);
        const start = pos + match[0].length;
        const bytes = new Uint8Array(length);
        for (let i = 0; i < length; i++) bytes[i] = payload.charCodeAt(start + i) & 0xff;
        binaryEntries.set(match[1]!, bytes);
        pos = start + length;
    }

    const result: Record<string, Uint8Array> = {};
    for (const [fieldName, entryId] of refs) {
        const bytes = binaryEntries.get(entryId);
        if (bytes !== undefined) result[fieldName] = bytes;
    }
    return result;
}

/**
 * Decodes the `completeFlagType` flags of an RSC page response into the same
 * category-keyed shape as `decodeSaveDataFlagsMessage`, so it can be used
 * interchangeably with `calculatePlaceProgress` and `isSaveDataPlaceCompleted`.
 *
 * Unlike the SSE message, the RSC response also carries `voiceMemory` (both
 * games) and `pictureMemory` (BotW only), which are mapped to their categories
 * here. `enemyLive`, `searchableFlag`, and `eventFlag` are available via
 * `decodeDenseSaveDataFlags` but have no `SaveDataCategory` and are omitted.
 */
export function decodeDenseSaveDataFlagsByGame(
    payload: string,
    gameId: "0" | "1",
): Record<SaveDataCategory, Uint8Array | null> {
    const dense = decodeDenseSaveDataFlags(payload);

    const fieldNames: Record<SaveDataCategory, string | null> = {
        Location: "location",
        HiddenKorok: "hiddenKorok",
        KorokCarry: gameId === "1" ? "korokCarry" : null,
        EnemyDefeated: "enemyDefeated",
        EnemyDefeatedStrong: "enemyDefeatedStrong",
        Signboard: gameId === "1" ? "signboard" : null,
        Cavemaster: gameId === "1" ? "cavemaster" : null,
        TreasureBox: gameId === "1" ? "treasureBox" : null,
        Blueprint: gameId === "1" ? "blueprint" : null,
        Challenge: "challenge",
        EventFlag: "eventFlag",
        VoiceMemory: "voiceMemory",
        PictureMemory: gameId === "0" ? "pictureMemory" : null,
        NoSaveDataFlag: null,
    };

    const result = {} as Record<SaveDataCategory, Uint8Array | null>;
    for (const category of Object.keys(fieldNames) as SaveDataCategory[]) {
        const fieldName = fieldNames[category];
        result[category] = fieldName === null ? null : (dense[fieldName] ?? null);
    }
    return result;
}

/** Returns the number of completed flags and the total flag count for a place meta. */
export function calculatePlaceProgress(
    flags: Record<SaveDataCategory, Uint8Array | null>,
    place: SaveDataPlaceMeta,
): { completed: number; total: number } {
    let completed = 0;
    let total = 0;

    for (const meta of place.saveDataFlagsMetas) {
        const categoryFlags = flags[meta.saveDataCategory];
        if (categoryFlags === null) continue;

        completed += countSetBits(categoryFlags, meta.saveDataBitRange[0], meta.saveDataBitRange[1]);
        total += meta.saveDataBitRange[1] - meta.saveDataBitRange[0] + 1;
    }

    return { completed, total };
}

function popcount(value: number): number {
    value -= (value >> 1) & 0x55;
    value = (value & 0x33) + ((value >> 2) & 0x33);
    return (value + (value >> 4)) & 0x0f;
}