import { decodeArray, isObject, parseRscMap, requireInRsc, RscDecoder } from "../rsc";
import { TotkAmiibo, TotkAmiiboDetailResponse, TotkAmiiboResponse } from "../../types/TotkAmiibo";

const decodeTotkAmiiboItem: RscDecoder<TotkAmiibo> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.id !== "string") return null;
    if (typeof value.porterRegistered !== "boolean") return null;
    if (typeof value.isNew !== "boolean") return null;
    if (typeof value.img !== "object" || value.img === null) return null;
    if (typeof value.detailImg !== "object" || value.detailImg === null) return null;
    return value as unknown as TotkAmiibo;
}

const decodeTotkAmiibos: RscDecoder<TotkAmiibo[]> = (value) => {
    if (!Array.isArray(value)) return null;
    return decodeArray(value, decodeTotkAmiiboItem);
}

const decodeTotkAmiiboResponse: RscDecoder<TotkAmiiboResponse> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.isSuccess !== "boolean") return null;
    if (!Array.isArray(value.data)) return null;
    const data = decodeTotkAmiibos(value.data);
    if (data === null) return null;
    return {
        isSuccess: value.isSuccess,
        data,
    } as unknown as TotkAmiiboResponse;
}

const decodeTotkAmiiboDetailResponse: RscDecoder<TotkAmiiboDetailResponse> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.isSuccess !== "boolean") return null;
    if (!isObject(value.data) || Array.isArray(value.data)) return null;
    if (typeof (value.data as Record<string, unknown>).id !== "string") return null;
    return value as unknown as TotkAmiiboDetailResponse;
}


/** Return all Totk Amiibos from RSC String */
export function decodeTotkAmiiboResponseRsc(raw: string): TotkAmiiboResponse {
    const rsc = parseRscMap(raw);
    return requireInRsc(rsc, decodeTotkAmiiboResponse, "TotkAmiiboResponse");
}

/** Return specific Totk Amiibo from RSC String */
export function decodeTotkAmiiboRsc(raw: string): TotkAmiiboDetailResponse {
    const rsc = parseRscMap(raw);
    return requireInRsc(rsc, decodeTotkAmiiboDetailResponse, "TotkAmiibo");
}