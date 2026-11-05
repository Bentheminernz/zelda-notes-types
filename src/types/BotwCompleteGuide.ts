import type { BotwSaveDataPlace } from "../utils/SaveDataPlaces.js";
import type { BotwSaveDataPlaceKey } from "../utils/SaveDataFlags.js";

export type BotwCreatePorterSessionResponse =
    | BotwCreatePorterSessionSuccessResponse
    | BotwCreatePorterSessionErrorResponse;

export interface BotwCreatePorterSessionSuccessResponse {
    isSuccess: true;
    data: "$undefined";
}

export interface BotwCreatePorterSessionErrorResponse {
    isSuccess: false;
    code: string;
    data: "$undefined";
}

export interface BotwCompleteGuide {
    completeFlagType: BotwCompleteGuideFlags;
    /**
     * Per-place completion decoded from `completeFlagType`, grouped by place
     * subcategory. Each place carries its own completion state, so this is
     * ready to render (labels, coordinates, done/not-done) without touching
     * the raw flag bytes.
     */
    places: BotwCompleteGuidePlaces;
}

export type BotwCompleteGuidePlaces = Record<BotwSaveDataPlaceKey, BotwCompleteGuidePlaceGroup>;

export interface BotwCompleteGuidePlaceGroup {
    completed: number;
    total: number;
    places: BotwCompleteGuidePlace[];
}

export interface BotwCompleteGuidePlace extends BotwSaveDataPlace {
    completed: boolean;
}

export interface BotwCompleteGuideFlags {
    pictureMemory: Uint8Array;
    location: Uint8Array;
    hiddenKorok: Uint8Array;
    enemyLive: Uint8Array;
    enemyDefeated: Uint8Array;
    enemyDefeatedStrong: Uint8Array;
    challenge: Uint8Array;
    pouchItem: number;
    eventFlag: Uint8Array;
    searchableFlag: Uint8Array;
    playerPos: BotwCompleteGuidePlayerPosition;
    voiceMemory: Uint8Array;
}

export interface BotwCompleteGuidePlayerPosition {
    position: [number, number, number];
}
