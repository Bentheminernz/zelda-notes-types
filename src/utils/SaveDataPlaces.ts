import type { TotkPlayerLayer } from "../types/ContinuousConnection.js";
import { isBitSet, type SaveDataCategory } from "./SaveDataFlags.js";
import botwPlacesData from "./data/botw-save-data-places.json";
import totkPlacesData from "./data/totk-save-data-places.json";

export interface SaveDataPlace {
    readonly uid: number;
    readonly saveDataFlag: SaveDataCategory;
    readonly viewCategory: string;
    readonly viewSubCategory: string;
    readonly messageLabel: string;
    readonly coordinates: readonly [number, number, number];
    readonly id: number;
    readonly saveDataId?: number;
    readonly searchableFlagId?: number;
    readonly areaSize?: number;
    readonly verticalNavAreaSize?: number;
    readonly isAllPlacesInViewSubCategorySameName?: boolean;
}

export interface BotwSaveDataPlace extends SaveDataPlace {}

export interface TotkSaveDataPlace extends SaveDataPlace {
    readonly layer?: TotkPlayerLayer;
}

export const BOTW_SAVE_DATA_PLACES: readonly BotwSaveDataPlace[] =
    botwPlacesData as readonly BotwSaveDataPlace[];

export const TOTK_SAVE_DATA_PLACES: readonly TotkSaveDataPlace[] =
    totkPlacesData as readonly TotkSaveDataPlace[];

/** Returns the save-data bit index for a place (`saveDataId` overrides `id`). */
export function getSaveDataBitIndex(place: SaveDataPlace): number {
    return place.saveDataId ?? place.id;
}

/** Returns whether the place's completion bit is set in the decoded flags. */
export function isSaveDataPlaceCompleted(
    flags: Record<SaveDataCategory, Uint8Array | null>,
    place: SaveDataPlace,
): boolean {
    const categoryFlags = flags[place.saveDataFlag];
    if (categoryFlags === null) return false;
    return isBitSet(categoryFlags, getSaveDataBitIndex(place));
}

/** Builds a uid -> place lookup for the given place list. */
export function createSaveDataPlaceIndex<T extends SaveDataPlace>(
    places: readonly T[],
): ReadonlyMap<number, T> {
    return new Map(places.map((place) => [place.uid, place]));
}
