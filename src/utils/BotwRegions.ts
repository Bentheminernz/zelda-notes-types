export type BotwPosition = readonly [x: number, y: number, z: number];

export interface BotwCircularRegion {
    center: BotwPosition;
    radius: number;
}

/**
 * Approximate village regions using Nintendo's Complete Guide marker coordinates.
 * Estimate radii cos i couldnt find exact numebrs
 */
export const BOTW_VILLAGE_REGIONS = {
    ritoVillage: {
        center: [-3619, 286.4523, -1807],
        radius: 300,
    },
    gerudoTown: {
        center: [-3835.8, 148.977, 2915],
        radius: 350,
    },
    korokForest: {
        center: [429, 258.7325, -2136.2],
        radius: 350,
    },
    goronCity: {
        center: [1685.5, 498.8625, -2466.5],
        radius: 350,
    },
    kakarikoVillage: {
        center: [1808.7, 218.5387, 984.5],
        radius: 300,
    },
    lurelinVillage: {
        center: [3012.4, 106.2482, 3482.2],
        radius: 300,
    },
    tarreyTown: {
        center: [3966.267, 233.8416, -1614.7],
        radius: 250,
    },
    zorasDomain: {
        center: [3271.6, 256.0441, -402.4],
        radius: 350,
    },
    hatenoVillage: {
        center: [3591.1, 300.6, 2126.5],
        radius: 400,
    },
} as const satisfies Record<string, BotwCircularRegion>;

export type BotwVillageRegionName = keyof typeof BOTW_VILLAGE_REGIONS;

/** Checks a position against a circular region on the horizontal X/Z plane. */
export function isWithinBotwRegion(position: BotwPosition, region: BotwCircularRegion): boolean {
    const deltaX = position[0] - region.center[0];
    const deltaZ = position[2] - region.center[2];
    return deltaX * deltaX + deltaZ * deltaZ <= region.radius * region.radius;
}

/** Returns the approximate village containing a position, or null when outside every village region. */
export function getBotwVillageRegion(position: BotwPosition): BotwVillageRegionName | null {
    for (const name of Object.keys(BOTW_VILLAGE_REGIONS) as BotwVillageRegionName[]) {
        if (isWithinBotwRegion(position, BOTW_VILLAGE_REGIONS[name])) return name;
    }

    return null;
}
