import mapStatesData from "./data/oot-map-states.json";
import locationsData from "./data/oot-locations.json";

export type OotAgeId = "Child" | "Adult";
export type OotLocationType = "Field" | "Dungeon";

/** Location IDs from OoT's map data, keyed as in oot-locations.json. */
export type OotLocationId =
    | "KokiriForest"
    | "KakarikoVillage"
    | "LonLonRanch"
    | "Market"
    | "GoronCity"
    | "ZoraDomain"
    | "GerudoFortress"
    | "LostWood"
    | "SacredForestMeadow"
    | "HyruleField"
    | "HyruleCastle"
    | "Graveyard"
    | "DeathMountainTrail"
    | "DeathMountainCrater"
    | "ZoraRiver"
    | "ZoraFountain"
    | "LakeHylia"
    | "GerudoValley"
    | "HountedWasteland"
    | "DesertColossus"
    | "GanonCastle"
    | "EnemyMuseum"
    | "InsideTheDekuTree"
    | "DodongoCavern"
    | "InsideJabuJabuBelly"
    | "ForestTemple"
    | "FireTemple"
    | "WaterTemple"
    | "ShadowTemple"
    | "SpiritTemple"
    | "BottomOfTheWell"
    | "IceCavern"
    | "GerudoTrainingGround"
    | "InsideGanonCastle";

export interface OotLocation {
    readonly index: number;
    readonly locationId: OotLocationId;
    readonly type: OotLocationType;
    readonly entranceFloor: string | null;
}

export interface OotMapState {
    readonly stageId: string;
    readonly zoneId: string;
    readonly stateId: string;
    readonly mainImageId: string;
    readonly backImageId: string | null;
    readonly alphaImageId: string | null;
    readonly gradImageId: string | null;
    readonly allImageId: string | null;
    readonly locationId: string;
    readonly locationSizeId: string;
    readonly ageId: OotAgeId | "";
    readonly stateFlagIndex: number | null;
}

export const OOT_MAP_STATES: readonly OotMapState[] =
    mapStatesData as readonly OotMapState[];

export const OOT_LOCATIONS: readonly OotLocation[] =
    locationsData as readonly OotLocation[];

const locationsById = new Map(OOT_LOCATIONS.map(location => [location.locationId, location]));

export function getOotLocation(stageId: string, zoneId: string): OotLocation | null {
    const state = OOT_MAP_STATES.find(state => state.stageId === stageId && state.zoneId === zoneId);
    return state ? locationsById.get(state.locationId as OotLocationId) ?? null : null;
}
