import {
    isWithinBotwArea,
    type BotwPosition,
    type BotwRegionArea,
} from "./BotwRegions";

export type TotkMapLayer = "surface" | "sky" | "depths";

/** These boundaries are only an altitude heuristic; high surface mountains overlap sky altitudes. */
export const TOTK_SKY_MIN_Y = 500;
export const TOTK_DEPTHS_MAX_Y = -300;

export interface TotkCircularRegion {
    center: BotwPosition;
    radius: number;
    layer: TotkMapLayer;
}

/** Official regions have exact 3D volumes; marker-only locations fall back to a circular estimate. */
export interface TotkLocationRegion extends TotkCircularRegion {
    areas?: readonly BotwRegionArea[];
}

/** Returns an altitude-based layer estimate. Exact location matching uses game-defined 3D volumes instead. */
export function getTotkMapLayer(position: BotwPosition): TotkMapLayer {
    if (position[1] >= TOTK_SKY_MIN_Y) return "sky";
    if (position[1] <= TOTK_DEPTHS_MAX_Y) return "depths";
    return "surface";
}

/**
 * Surface town and settlement triggers extracted from TotK LocationArea actors
 * exposed by the ZeldaMods Object Map (https://objmap-totk.zeldamods.org/).
 * Emergency Shelter remains intentionally excluded.
 */
export const TOTK_VILLAGE_REGIONS = {
    ritoVillage: locationRegion([-3501, 215, -1835], 210, [
        sphere([-3620.765, 208.672, -1799.816], 80),
        sphere([-3482, 208.672, -1841.5], 50),
        sphere([-3429.5, 215.5, -1886.5], 40),
        sphere([-3382, 206, -1805], 35),
        sphere([-3408, 208.672, -1845], 40),
        sphere([-3522.5, 230, -1825], 40),
    ]),
    gerudoShelter: locationRegion([-3866, 116.655, 2942], 113.137, [
        box([-3866, 116.655, 2942], [80, 16, 80], 0.785398),
        box([-3858.96, 138.3, 2940.523], [17.5, 8.2, 5], 0.785398),
    ]),
    gerudoTown: locationRegion([-3844.5, 149.169, 2926.197], 134.537, [
        box([-3844.5, 149.169, 2926.197], [100, 50, 90], 0.785398),
    ]),
    karaKaraBazaar: sphereRegion([-3239.28, 72.855, 2569.85], 67.501),
    korokForest: sphereRegion([433.816, 118.455, -2208.076], 150),
    goronCity: locationRegion([1680, 450, -2445], 170, [
        cylinder([1680, 450, -2445], 100, 45),
        cylinder([1734.077, 469.109, -2547.36], 55.168, 55.168),
    ]),
    yunoboCoHq: sphereRegion([1618.5, 420, -2858.5], 85),
    southernMine: sphereRegion([1657.886, 378.497, -1973.852], 60),
    bedrockBistro: sphereRegion([1730.5, 327.5, -1539], 55),
    lookoutLanding: locationRegion([-254.12, 123.447, -101.602], 83.45, [
        box([-254.12, 123.447, -101.602], [55.012, 16.807, 62.732], 0),
    ]),
    kakarikoVillage: locationRegion([1852.767, 117.803, 987.262], 220, [
        sphere([1852.767, 117.803, 987.262], 110),
        cylinder([1925.783, 264.368, 1067.8], 32, 35.23),
        box([1865.47, 248.807, 1051.585], [53.755, 44.65, 45.289], 0.274758),
        cylinder([1710.002, 215.753, 930.023], 70, 101.232),
        box([1860.055, 244.304, 882.548], [56.571, 40.942, 98.761], -0.161432),
        cylinder([1762.119, 215.753, 930.023], 70, 101.232),
        cylinder([1762.119, 215.753, 924.293], 70, 101.232),
        cylinder([1769.535, 215.753, 896.8], 35, 82.267),
        cylinder([1769.535, 215.753, 883.361], 35, 101.232),
        box([1792.209, 214.726, 876.363], [30, 45, 60], 0.456777),
    ]),
    lurelinVillage: locationRegion([2990, -85, 3620], 400, [
        sphere([2868.801, -74.896, 3450.498], 175),
        sphere([3035.962, -99.205, 3656.41], 150),
        sphere([3037.204, -99.205, 3787.015], 150),
    ]),
    hudsonConstructionSite: locationRegion([3660, 34.054, -1695], 241, [
        cylinder([3685.655, 34.054, -1618.478], 160, 160),
        cylinder([3635.684, 34.054, -1769.108], 140, 140),
    ]),
    tarreyTown: sphereRegion([3964.299, 152.472, -1612.209], 85),
    zorasDomain: locationRegion([3319.414, 215.431, -503.831], 164, [
        cylinder([3319.414, 215.431, -503.831], 164, 90),
    ]),
    hatenoVillage: locationRegion([3470, 115, 2110], 320, [
        sphere([3379.61, 44.254, 2161.608], 140),
        sphere([3598.36, 172.516, 2137.678], 80),
        sphere([3337.337, 95.453, 2233.17], 120),
        sphere([3478.329, 99.508, 2143.116], 100),
        sphere([3385.911, 136.658, 1988.255], 105),
        sphere([3547.945, 166.363, 2010.239], 115),
    ]),
    yigaClanHideout: locationRegion([-3615, 433.206, 1347], 140, [
        box([-3571.081, 433.206, 1343.792], [75.335, 20, 60.97], -1.221364),
        box([-3662.441, 433.206, 1351.482], [34.418, 17.971, 39.394], -1.048046),
    ]),
    flightRange: sphereRegion([-3808.689, 222.17, -2302.08], 50),
    forgottenTemple: sphereRegion([-1423.208, -29.548, -2260.936], 80),
} as const satisfies Record<string, TotkLocationRegion>;

export const TOTK_STABLE_REGIONS = {
    duelingPeaksStable: sphereRegion([1772.954, 93.539, 1948.395], 40),
    tabanthaBridgeStable: sphereRegion([-2948.018, 252.75, -566.453], 40),
    woodlandStable: sphereRegion([1089.235, 105.531, -1149.999], 40),
    southAkkalaStable: sphereRegion([3141.677, 247.589, -1681.689], 80),
    foothillStable: sphereRegion([2638.327, 231.324, -1144.679], 40),
    snowfieldStable: sphereRegion([-1665.446, 317.253, -2594.84], 40),
    eastAkkalaStable: sphereRegion([4226.553, 209.36, -2774.13], 40),
    wetlandStable: locationRegion([860, 105, 162], 70, [
        sphere([871.832, 109.254, 192.717], 40),
        sphere([846.648, 99.817, 130.265], 35),
    ]),
    outskirtStable: locationRegion([-1440, 98, 1263], 65, [
        sphere([-1463.216, 97.821, 1279.694], 37),
        sphere([-1417.512, 88.503, 1272.431], 49),
        sphere([-1449.102, 108.361, 1245.334], 35),
    ]),
    riversideStable: sphereRegion([342.385, 62.511, 1120.237], 60),
    newSerenneStable: locationRegion([-1362.113, 191.532, -723.073], 42.427, [
        box([-1362.113, 191.532, -723.073], [30, 30, 30], 0.725743),
    ]),
    gerudoCanyonStable: sphereRegion([-2800.712, 112.917, 2200.935], 35),
    highlandStable: sphereRegion([520.13, 130.89, 3473.016], 64),
    lakesideStable: sphereRegion([1522.445, 135.146, 3538.08], 60),
    hyruleFieldMiniStable: sphereRegion([-1693.161, 116.157, 1663.963], 10),
    // This map marker has no LocationArea; 10 matches the other mini stable's trigger radius.
    lookoutLandingMiniStable: estimatedCircleRegion([-248.7, 124.51, -52.31], 10),
} as const satisfies Record<string, TotkLocationRegion>;

export const TOTK_TOWER_REGIONS = {
    lookoutLandingSkyviewTower: towerRegion([-298.85, 123.941, -142.85]),
    lindorsBrowSkyviewTower: towerRegion([-1909.588, 395.706, -1245.305]),
    pikidaStonegroveSkyviewTower: towerRegion([-2311.495, 542, -3062.495]),
    eldinCanyonSkyviewTower: towerRegion([1641.805, 324.418, -1190.82]),
    ulriMountainSkyviewTower: towerRegion([3499, 286.859, -2026]),
    sahasraSlopeSkyviewTower: towerRegion([1341.109, 265.256, 1177.858]),
    uplandZoranaSkyviewTower: towerRegion([2866.062, 478.331, -581.192]),
    hyruleFieldSkyviewTower: towerRegion([-761.277, 163.416, 1019.228]),
    gerudoCanyonSkyviewTower: towerRegion([-2438.851, 405.619, 2182.764]),
    gerudoHighlandsSkyviewTower: towerRegion([-3960.877, 521.369, 1305.596]),
    rabellaWetlandsSkyviewTower: towerRegion([2420, 321, 2754.891]),
    thyphloRuinsSkyviewTower: towerRegion([343.675, 278.562, -3141.648]),
    poplaFoothillsSkyviewTower: towerRegion([604.839, 197.333, 2126.876]),
    mountLanayruSkyviewTower: towerRegion([3847.638, 637.808, 1314.911]),
    rosproPassSkyviewTower: towerRegion([-3679.585, 331.739, -2346.404]),
} as const satisfies Record<string, TotkLocationRegion>;

export const TOTK_ABANDONED_MINE_REGIONS = {
    greatAbandonedCentralMine: locationRegion([-770, -510, 1890], 160, [
        box([-811.155, -583.063, 1922.583], [60.765, 124.82, 90.129], -0.785398),
        cylinder([-729.122, -444.216, 1859.212], 80, 30),
    ], "depths"),
    abandonedHebraMine: sphereRegion([-3473.313, -468.548, -1852.229], 137.92, "depths"),
    abandonedGerudoMine: sphereRegion([-3805.02, -524.426, 2876.482], 113.373, "depths"),
    abandonedKaraKaraMine: sphereRegion([-3213.222, -452.986, 2472.537], 64.34, "depths"),
    abandonedEldinMine: sphereRegion([1644.033, -788.04, -2406.065], 67.761, "depths"),
    abandonedKakarikoMine: sphereRegion([1834.819, -627.515, 1198.487], 106.132, "depths"),
    abandonedLurelinMine: sphereRegion([2902.169, -436.025, 3381.745], 88.2, "depths"),
    abandonedTarreyMine: sphereRegion([3968.37, -542.007, -1610.529], 72.491, "depths"),
    abandonedLanayruMine: sphereRegion([3281.13, -723.967, -563.565], 74.827, "depths"),
    abandonedHatenoMine: sphereRegion([3567.668, -601.87, 2238.528], 89.029, "depths"),
} as const satisfies Record<string, TotkLocationRegion>;

export const TOTK_SKY_ARCHIPELAGO_REGIONS = {
    tabanthaSkyArchipelago: boxRegion([-3676.139, 1339.59, -664.48], [500, 400, 500], 0, "sky"),
    northGerudoSkyArchipelago: cylinderRegion([-3580.118, 1567, 526.512], 700, 700, "sky"),
    westHyruleSkyArchipelago: boxRegion([-2290.425, 850, 411.736], [150, 150, 150], 0, "sky"),
    eastGerudoSkyArchipelago: boxRegion([-1942.395, 912.254, 2107.477], [350, 300, 450], 0.037097, "sky"),
    eastHebraSkyArchipelago: boxRegion([-1783.448, 791.726, -3397.567], [550, 200, 300], 0.449392, "sky"),
    southHyruleSkyArchipelago: boxRegion([-992.385, 812.406, 1445.262], [600, 400, 450], 0.872665, "sky"),
    faronSkyArchipelago: boxRegion([-112.51, 625.387, 2550.025], [450, 300, 200], 0.199866, "sky"),
    northHyruleSkyArchipelago: boxRegion([316.477, 696.77, -2496.903], [300, 900, 750], -0.162229, "sky"),
    centralHyruleSkyArchipelago: boxRegion([246.048, 332.799, -69.875], [1600, 150, 450], 0, "sky"),
    westNecludaSkyArchipelago: boxRegion([1301.536, 554.686, 2071.013], [400, 250, 500], -1.308997, "sky"),
    eldinSkyArchipelago: locationRegion([1900, 767, -2800], 835, [
        box([1777, 767, -2550], [300, 100, 500], 0),
        box([2047, 767, -3069], [150, 100, 150], 0),
    ], "sky"),
    southEldinSkyArchipelago: boxRegion([1892.634, 945.072, -1153.352], [350, 300, 350], -1.00523, "sky"),
    northNecludaSkyArchipelago: cylinderRegion([1753.047, 812.27, 1165.104], 300, 300, "sky"),
    lanayruSkyArchipelago: boxRegion([3043.103, 859.863, -114.663], [240, 200, 600], 0, "sky"),
    necludaSkyArchipelago: locationRegion([2646.117, 1091.375, 2182], 1200, [
        box([2646.117, 1091.375, 2607.326], [400, 250, 625], -1.555719),
        box([2646.117, 1091.375, 1755.97], [450, 550, 625], -1.555719),
    ], "sky"),
    southNecludaSkyArchipelago: boxRegion([2559.246, 850, 3601.438], [150, 150, 150], 0, "sky"),
    sokkalaSkyArchipelago: boxRegion([3755.639, 1022.561, -1675.351], [300, 300, 400.003], 0.334117, "sky"),
    northAkkalaSkyArchipelago: boxRegion([3782.915, 699, -3316.414], [700, 250, 250], -0.284601, "sky"),
    southLanayruSkyArchipelago: boxRegion([4320.966, 1077.391, 982.414], [600, 950, 425], 0.520608, "sky"),
} as const satisfies Record<string, TotkLocationRegion>;

export type TotkVillageRegionName = keyof typeof TOTK_VILLAGE_REGIONS;
export type TotkStableRegionName = keyof typeof TOTK_STABLE_REGIONS;
export type TotkTowerRegionName = keyof typeof TOTK_TOWER_REGIONS;
export type TotkAbandonedMineRegionName = keyof typeof TOTK_ABANDONED_MINE_REGIONS;
export type TotkSkyArchipelagoRegionName = keyof typeof TOTK_SKY_ARCHIPELAGO_REGIONS;

function locationRegion(
    center: BotwPosition,
    radius: number,
    areas: readonly BotwRegionArea[],
    layer: TotkMapLayer = "surface",
): TotkLocationRegion {
    return { center, radius, layer, areas };
}

function sphere(center: BotwPosition, radius: number): BotwRegionArea {
    return { shape: "sphere", center, radius };
}

function sphereRegion(
    center: BotwPosition,
    radius: number,
    layer: TotkMapLayer = "surface",
): TotkLocationRegion {
    return locationRegion(center, radius, [sphere(center, radius)], layer);
}

function box(center: BotwPosition, halfExtents: BotwPosition, rotationY: number): BotwRegionArea {
    return { shape: "box", center, halfExtents, rotationY };
}

function cylinder(center: BotwPosition, radius: number, halfHeight: number): BotwRegionArea {
    return { shape: "cylinder", center, radius, halfHeight };
}

function boxRegion(
    center: BotwPosition,
    halfExtents: BotwPosition,
    rotationY: number,
    layer: TotkMapLayer,
): TotkLocationRegion {
    return locationRegion(
        center,
        Math.hypot(halfExtents[0], halfExtents[2]),
        [box(center, halfExtents, rotationY)],
        layer,
    );
}

function cylinderRegion(
    center: BotwPosition,
    radius: number,
    halfHeight: number,
    layer: TotkMapLayer,
): TotkLocationRegion {
    return locationRegion(center, radius, [cylinder(center, radius, halfHeight)], layer);
}

function towerRegion(center: BotwPosition): TotkLocationRegion {
    return locationRegion(center, 35, [cylinder(center, 35, 50)]);
}

function estimatedCircleRegion(center: BotwPosition, radius: number): TotkLocationRegion {
    return { center, radius, layer: "surface" };
}

/** Checks a position against a TotK region, using official 3D volumes when available. */
export function isWithinTotkRegion(position: BotwPosition, region: TotkCircularRegion): boolean {
    if ("areas" in region && Array.isArray(region.areas)) {
        return (region.areas as readonly BotwRegionArea[]).some((area) => isWithinBotwArea(position, area));
    }

    if (getTotkMapLayer(position) !== region.layer) return false;
    const deltaX = position[0] - region.center[0];
    const deltaZ = position[2] - region.center[2];
    return deltaX * deltaX + deltaZ * deltaZ <= region.radius * region.radius;
}

/** Returns the town or settlement trigger containing a position, or null. */
export function getTotkVillageRegion(position: BotwPosition): TotkVillageRegionName | null {
    return getRegionName(position, TOTK_VILLAGE_REGIONS);
}

/** Returns the stable trigger containing a position, or null. */
export function getTotkStableRegion(position: BotwPosition): TotkStableRegionName | null {
    return getRegionName(position, TOTK_STABLE_REGIONS);
}

/** Returns the Skyview Tower trigger containing a position, or null. */
export function getTotkTowerRegion(position: BotwPosition): TotkTowerRegionName | null {
    return getRegionName(position, TOTK_TOWER_REGIONS);
}

/** Returns the abandoned mine trigger containing a Depths position, or null. */
export function getTotkAbandonedMineRegion(position: BotwPosition): TotkAbandonedMineRegionName | null {
    return getRegionName(position, TOTK_ABANDONED_MINE_REGIONS);
}

/** Returns the named sky archipelago trigger containing a position, or null. */
export function getTotkSkyArchipelagoRegion(position: BotwPosition): TotkSkyArchipelagoRegionName | null {
    return getRegionName(position, TOTK_SKY_ARCHIPELAGO_REGIONS);
}

function getRegionName<T extends Record<string, TotkLocationRegion>>(
    position: BotwPosition,
    regions: T,
): keyof T | null {
    for (const name of Object.keys(regions) as (keyof T)[]) {
        if (isWithinTotkRegion(position, regions[name]!)) return name;
    }

    return null;
}
