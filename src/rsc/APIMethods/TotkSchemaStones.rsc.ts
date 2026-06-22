import { decodeArray, deepFindInRsc, isObject, parseRscMap, RscDecoder} from "../rsc.js";
import type {
    TotkSchemaStone,
    TotkSchemaStonesResponse,
} from "../../types/TotkSchemaStones.js";

const decodeSchemaStone: RscDecoder<TotkSchemaStone> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.schemaStoneId !== "string") return null;
    if (typeof value.designerName !== "string") return null;
    if (typeof value.nplnUserId !== "string") return null;
    if (typeof value.isFavorite !== "boolean") return null;
    return value as unknown as TotkSchemaStone;
}

const decodeSchemaStonesResponse: RscDecoder<TotkSchemaStone[]> = (value) => {
    if (!Array.isArray(value)) return null;
    return decodeArray(value, decodeSchemaStone);
}

export function decodeTotkSchemaStonesRsc(raw: string): TotkSchemaStonesResponse {
    const rsc = parseRscMap(raw);
    const result = deepFindInRsc(rsc, decodeSchemaStonesResponse);
    if (!result) throw new Error("Failed to decode TotkSchemaStonesResponse");

    return {
        isSuccess: true,
        data: result,
    }
}