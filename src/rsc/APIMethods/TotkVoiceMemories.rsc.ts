import { findInRsc, parseRscMap, RscDecoder } from "../rsc.js";
import type { VoiceMemoryData } from "../../types/TotkVoiceMemories.js";

const decodeVoiceMemoryData: RscDecoder<VoiceMemoryData> = (value) => {
    if (!value || typeof value !== "object") return null;
    
    const obj = value as Record<string, unknown>;
    
    for (const key in obj) {
        if (typeof obj[key] !== "string") return null;
    }
    
    return value as unknown as VoiceMemoryData;
}

export function decodeTotkVoiceMemoriesRsc(raw: string): VoiceMemoryData {
    const rsc = parseRscMap(raw);
    const result = findInRsc(rsc, decodeVoiceMemoryData);
    if (!result) throw new Error("Failed to decode TotkVoiceMemoriesResponse");

    return result;
}