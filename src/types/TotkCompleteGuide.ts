import type { TotkPlayerLayer } from "./ContinuousConnection.js";
import type { TotkSaveDataPlaceKey } from "../utils/SaveDataFlags.js";
import type { TotkSaveDataPlace } from "../utils/SaveDataPlaces.js";

export interface TotkCompleteGuide {
    completeFlagType: TotkCompleteGuideFlags;
    places: TotkCompleteGuidePlaces;
}

export type TotkCompleteGuidePlaces = Record<TotkSaveDataPlaceKey, TotkCompleteGuidePlaceGroup>;

export interface TotkCompleteGuidePlaceGroup {
    completed: number;
    total: number;
    places: TotkCompleteGuidePlace[];
}

export interface TotkCompleteGuidePlace extends TotkSaveDataPlace {
    completed: boolean;
}

export interface TotkCompleteGuideFlags {
    location: Uint8Array;
    hiddenKorok: Uint8Array;
    korokCarry: Uint8Array;
    enemyLive: Uint8Array;
    enemyDefeated: Uint8Array;
    enemyDefeatedStrong: Uint8Array;
    cavemaster: Uint8Array;
    signboard: Uint8Array;
    treasureBox: Uint8Array;
    blueprint: Uint8Array;
    challenge: Uint8Array;
    pouchItem: number;
    eventFlag: Uint8Array;
    searchableFlag: Uint8Array;
    playerPos: TotkCompleteGuidePlayerPosition;
    voiceMemory: Uint8Array;
}

export interface TotkCompleteGuidePlayerPosition {
    position: [number, number, number];
    layer?: TotkPlayerLayer;
}
