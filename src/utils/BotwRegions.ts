export type BotwPosition = readonly [x: number, y: number, z: number];

export interface BotwCircularRegion {
    center: BotwPosition;
    radius: number;
}

export interface BotwSphereArea extends BotwCircularRegion {
    shape: "sphere";
}

export interface BotwBoxArea {
    shape: "box";
    center: BotwPosition;
    halfExtents: BotwPosition;
    rotationY: number;
}

export interface BotwCylinderArea {
    shape: "cylinder";
    center: BotwPosition;
    radius: number;
    halfHeight: number;
}

export interface BotwCapsuleArea {
    shape: "capsule";
    center: BotwPosition;
    radius: number;
    halfHeight: number;
}

export type BotwRegionArea = BotwSphereArea | BotwBoxArea | BotwCylinderArea | BotwCapsuleArea;

/**
 * `center` and `radius` provide a convenient horizontal bounding circle.
 * Matching uses the game-derived 3D trigger volumes in `areas`.
 */
export interface BotwLocationRegion extends BotwCircularRegion {
    areas: readonly BotwRegionArea[];
}

/**
 * Location triggers extracted from the BotW map units exposed by the ZeldaMods
 * Object Map (https://objmap.zeldamods.org/). These are the Area actors linked
 * to each LocationTag rather than estimated settlement radii.
 */
export const BOTW_VILLAGE_REGIONS = {
    ritoVillage: sphereRegion([-3620.765, 288.672, -1799.816], 80),
    gerudoTown: locationRegion([-3844.5, 194.5, 2925], 134.537, [
        { shape: "box", center: [-3844.5, 194.5, 2925], halfExtents: [100, 50, 90], rotationY: 0.785398 },
    ]),
    karaKaraBazaar: sphereRegion([-3239.28, 140.356, 2569.85], 67.501),
    korokForest: sphereRegion([433.816, 268.455, -2208.076], 150),
    goronCity: locationRegion([1680, 495, -2445], 100, [
        { shape: "cylinder", center: [1680, 495, -2445], radius: 100, halfHeight: 45 },
    ]),
    kakarikoVillage: sphereRegion([1852.767, 227.803, 987.262], 110),
    lurelinVillage: sphereRegion([2868.801, 100.104, 3450.498], 175),
    tarreyTown: sphereRegion([3964.299, 235.622, -1612.209], 65),
    zorasDomain: sphereRegion([3321.546, 241.756, -502.415], 150),
    hatenoVillage: locationRegion([3515, 230, 2145], 320, [
        { shape: "sphere", center: [3683.176, 239.097, 2079.311], radius: 139.152 },
        { shape: "sphere", center: [3379.61, 225.453, 2176.045], radius: 130 },
        { shape: "sphere", center: [3337.337, 215.453, 2233.17], radius: 120 },
        { shape: "sphere", center: [3598.36, 252.516, 2137.678], radius: 80 },
        { shape: "sphere", center: [3478.329, 199.508, 2143.116], radius: 100 },
    ]),
} as const satisfies Record<string, BotwLocationRegion>;

export const BOTW_STABLE_REGIONS = {
    foothillStable: sphereRegion([2613.332, 253.358, -1143.513], 40),
    duelingPeaksStable: sphereRegion([1761.314, 115.573, 1926.244], 40),
    lakesideStable: sphereRegion([1552.023, 166.02, 3537.839], 40),
    highlandStable: sphereRegion([529.6, 152.925, 3450.883], 40),
    woodlandStable: sphereRegion([1065.67, 127.565, -1141.583], 40),
    gerudoCanyonStable: sphereRegion([-2803.812, 134.951, 2225.765], 40),
    outskirtStable: sphereRegion([-1449.493, 137.751, 1269.011], 40),
    serenneStable: sphereRegion([-1559.375, 212.325, -1799.053], 40),
    wetlandStable: sphereRegion([888.062, 131.289, 173.672], 40),
    ritoStable: sphereRegion([-3255.571, 224.466, -1757.625], 40),
    riversideStable: sphereRegion([339.232, 115.312, 1095.297], 40),
    tabanthaBridgeStable: sphereRegion([-2931.568, 274.784, -547.598], 40),
    snowfieldStable: sphereRegion([-1654.883, 339.288, -2572.156], 40),
    eastAkkalaStable: sphereRegion([4227.582, 231.441, -2749.128], 40),
    southAkkalaStable: sphereRegion([3149.832, 306.78, -1692.647], 40),
} as const satisfies Record<string, BotwLocationRegion>;

const TOWER_RADIUS = 25;
const TOWER_HALF_HEIGHT = 34.537;

export const BOTW_TOWER_REGIONS = {
    hebraTower: capsuleRegion([-2173, 489.537, -2034]),
    tabanthaTower: capsuleRegion([-3613.748, 405.392, -990.165]),
    gerudoTower: capsuleRegion([-3666, 430.656, 1828.6]),
    wastelandTower: capsuleRegion([-2306.836, 490.537, 2437.32]),
    woodlandTower: capsuleRegion([883.884, 310.571, -1605.71]),
    centralTower: capsuleRegion([-788.645, 157.998, 442.031]),
    greatPlateauTower: capsuleRegion([-560.035, 206.777, 1694.863]),
    duelingPeaksTower: capsuleRegion([1016.777, 144.362, 1714.082]),
    lakeTower: capsuleRegion([-31.816, 240.835, 2961.601]),
    eldinTower: capsuleRegion([2174.151, 469.084, -1556.781]),
    akkalaTower: capsuleRegion([3308, 554.137, -1500.1]),
    lanayruTower: capsuleRegion([2258, 271.272, -109]),
    hatenoTower: capsuleRegion([2735.5, 296.537, 2133.5]),
    faronTower: capsuleRegion([1331.203, 230.287, 3273.723]),
    ridgelandTower: capsuleRegion([-1755.3, 288.937, -774.3]),
} as const satisfies Record<string, BotwLocationRegion>;

export type BotwVillageRegionName = keyof typeof BOTW_VILLAGE_REGIONS;
export type BotwStableRegionName = keyof typeof BOTW_STABLE_REGIONS;
export type BotwTowerRegionName = keyof typeof BOTW_TOWER_REGIONS;

function locationRegion(
    center: BotwPosition,
    radius: number,
    areas: readonly BotwRegionArea[],
): BotwLocationRegion {
    return { center, radius, areas };
}

function sphereRegion(center: BotwPosition, radius: number): BotwLocationRegion {
    return locationRegion(center, radius, [{ shape: "sphere", center, radius }]);
}

function capsuleRegion(center: BotwPosition): BotwLocationRegion {
    return locationRegion(center, TOWER_RADIUS, [
        { shape: "capsule", center, radius: TOWER_RADIUS, halfHeight: TOWER_HALF_HEIGHT },
    ]);
}

/** Checks a position against one official 3D map trigger volume. */
export function isWithinBotwArea(position: BotwPosition, area: BotwRegionArea): boolean {
    const deltaX = position[0] - area.center[0];
    const deltaY = position[1] - area.center[1];
    const deltaZ = position[2] - area.center[2];

    if (area.shape === "sphere") {
        return deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ <= area.radius * area.radius;
    }

    if (area.shape === "box") {
        const cosine = Math.cos(area.rotationY);
        const sine = Math.sin(area.rotationY);
        const localX = cosine * deltaX - sine * deltaZ;
        const localZ = sine * deltaX + cosine * deltaZ;
        return Math.abs(localX) <= area.halfExtents[0]
            && Math.abs(deltaY) <= area.halfExtents[1]
            && Math.abs(localZ) <= area.halfExtents[2];
    }

    if (area.shape === "cylinder") {
        return deltaX * deltaX + deltaZ * deltaZ <= area.radius * area.radius
            && Math.abs(deltaY) <= area.halfHeight;
    }

    const nearestY = Math.max(-area.halfHeight, Math.min(deltaY, area.halfHeight));
    const distanceFromSegmentY = deltaY - nearestY;
    return deltaX * deltaX + distanceFromSegmentY * distanceFromSegmentY + deltaZ * deltaZ
        <= area.radius * area.radius;
}

/**
 * Checks official location volumes when available. Plain circular regions retain
 * the legacy horizontal X/Z behavior for existing consumers.
 */
export function isWithinBotwRegion(position: BotwPosition, region: BotwCircularRegion): boolean {
    if ("areas" in region && Array.isArray(region.areas)) {
        return (region.areas as readonly BotwRegionArea[]).some((area) => isWithinBotwArea(position, area));
    }

    const deltaX = position[0] - region.center[0];
    const deltaZ = position[2] - region.center[2];
    return deltaX * deltaX + deltaZ * deltaZ <= region.radius * region.radius;
}

/** Returns the official village trigger containing a position, or null. */
export function getBotwVillageRegion(position: BotwPosition): BotwVillageRegionName | null {
    return getRegionName(position, BOTW_VILLAGE_REGIONS);
}

/** Returns the official stable trigger containing a position, or null. */
export function getBotwStableRegion(position: BotwPosition): BotwStableRegionName | null {
    return getRegionName(position, BOTW_STABLE_REGIONS);
}

/** Returns the official tower trigger containing a position, or null. */
export function getBotwTowerRegion(position: BotwPosition): BotwTowerRegionName | null {
    return getRegionName(position, BOTW_TOWER_REGIONS);
}

function getRegionName<T extends Record<string, BotwLocationRegion>>(
    position: BotwPosition,
    regions: T,
): keyof T | null {
    for (const name of Object.keys(regions) as (keyof T)[]) {
        if (isWithinBotwRegion(position, regions[name]!)) return name;
    }

    return null;
}
