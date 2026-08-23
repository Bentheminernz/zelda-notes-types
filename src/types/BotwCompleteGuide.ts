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
