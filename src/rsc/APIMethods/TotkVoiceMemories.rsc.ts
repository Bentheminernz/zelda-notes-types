import { deepFindInRsc, parseRscMap, RscDecoder } from "../rsc.js";
import type { TotkVoiceMemoryData } from "../../types/TotkVoiceMemories.js";

const decodeVoiceMemoryData: RscDecoder<TotkVoiceMemoryData> = (value) => {
    if (!value || typeof value !== "object") return null;
    
    const obj = value as Record<string, unknown>;
    
    if (!("achievedTexts" in obj) || !obj.achievedTexts || typeof obj.achievedTexts !== "object") {
        return null;
    }
    
    const achievedTexts = obj.achievedTexts as Record<string, unknown>;
    
    if (Object.keys(achievedTexts).length === 0) return null;
    
    for (const key in achievedTexts) {
        if (typeof achievedTexts[key] !== "string") return null;
    }
    
    return value as unknown as TotkVoiceMemoryData;
}

export function decodeTotkVoiceMemoriesRsc(raw: string): TotkVoiceMemoryData {
    const rsc = parseRscMap(raw);
    
    const result = deepFindInRsc(rsc, decodeVoiceMemoryData);
    
    if (!result) throw new Error("Failed to decode TotkVoiceMemoriesResponse");

    return result;
}