import type {
    BotwStableRegionName,
    BotwTowerRegionName,
    BotwVillageRegionName,
} from "./BotwRegions";

export type BotwLocationRegionName =
    | BotwVillageRegionName
    | BotwStableRegionName
    | BotwTowerRegionName;

/** BotW-specific location images resolved through the Zelda Wiki MediaWiki API. */
const BOTW_LOCATION_IMAGES = {
    ritoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/2/26/BotW_Rito_Village.png",
    gerudoTown: "https://cdn.wikimg.net/en/zeldawiki/images/0/03/BotW_Gerudo_Town.png",
    karaKaraBazaar: "https://cdn.wikimg.net/en/zeldawiki/images/c/cb/BotW_Kara_Kara_Bazaar.png",
    korokForest: "https://cdn.wikimg.net/en/zeldawiki/images/a/a2/BotW_Korok_Forest.png",
    goronCity: "https://cdn.wikimg.net/en/zeldawiki/images/5/5c/BotW_Goron_City.png",
    kakarikoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/b/b2/BotW_Kakariko_Village.png",
    lurelinVillage: "https://cdn.wikimg.net/en/zeldawiki/images/f/f3/BotW_Lurelin_Village.png",
    tarreyTown: "https://cdn.wikimg.net/en/zeldawiki/images/9/99/BotW_Tarrey_Town.png",
    zorasDomain: "https://cdn.wikimg.net/en/zeldawiki/images/f/f5/BotW_Zora%27s_Domain.png",
    hatenoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/1/10/BotW_Hateno_Village.png",
    foothillStable: "https://cdn.wikimg.net/en/zeldawiki/images/5/58/BotW_Foothill_Stable.png",
    duelingPeaksStable: "https://cdn.wikimg.net/en/zeldawiki/images/a/a5/BotW_Dueling_Peaks_Stable.png",
    highlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/b/be/BotW_Highland_Stable.png",
    lakesideStable: "https://cdn.wikimg.net/en/zeldawiki/images/a/a3/BotW_Lakeside_Stable.png",
    woodlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/f/f0/BotW_Woodland_Stable.png",
    gerudoCanyonStable: "https://cdn.wikimg.net/en/zeldawiki/images/f/f2/BotW_Gerudo_Canyon_Stable.png",
    outskirtStable: "https://cdn.wikimg.net/en/zeldawiki/images/b/bc/BotW_Outskirt_Stable.png",
    serenneStable: "https://cdn.wikimg.net/en/zeldawiki/images/f/f0/BotW_Serenne_Stable.png",
    wetlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/1/11/BotW_Wetland_Stable.png",
    ritoStable: "https://cdn.wikimg.net/en/zeldawiki/images/8/87/BotW_Rito_Stable.png",
    riversideStable: "https://cdn.wikimg.net/en/zeldawiki/images/6/65/BotW_Riverside_Stable.png",
    tabanthaBridgeStable: "https://cdn.wikimg.net/en/zeldawiki/images/1/15/BotW_Tabantha_Bridge_Stable.png",
    snowfieldStable: "https://cdn.wikimg.net/en/zeldawiki/images/5/5a/BotW_Snowfield_Stable.png",
    eastAkkalaStable: "https://cdn.wikimg.net/en/zeldawiki/images/f/fd/BotW_East_Akkala_Stable.png",
    southAkkalaStable: "https://cdn.wikimg.net/en/zeldawiki/images/9/95/BotW_South_Akkala_Stable.png",
    hebraTower: "https://cdn.wikimg.net/en/zeldawiki/images/a/ac/BotW_Hebra_Tower.png",
    tabanthaTower: "https://cdn.wikimg.net/en/zeldawiki/images/8/8e/BotW_Tabantha_Tower.png",
    gerudoTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/71/BotW_Gerudo_Tower.png",
    wastelandTower: "https://cdn.wikimg.net/en/zeldawiki/images/8/8c/BotW_Wasteland_Tower.png",
    woodlandTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/7e/BotW_Woodland_Tower.png",
    centralTower: "https://cdn.wikimg.net/en/zeldawiki/images/b/b0/BotW_Central_Tower.png",
    greatPlateauTower: "https://cdn.wikimg.net/en/zeldawiki/images/2/27/BotW_Great_Plateau_Tower.png",
    duelingPeaksTower: "https://cdn.wikimg.net/en/zeldawiki/images/b/b4/BotW_Dueling_Peaks_Tower.png",
    lakeTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/7e/BotW_Lake_Tower.png",
    eldinTower: "https://cdn.wikimg.net/en/zeldawiki/images/3/34/BotW_Eldin_Tower.png",
    akkalaTower: "https://cdn.wikimg.net/en/zeldawiki/images/f/ff/BotW_Akkala_Tower.png",
    lanayruTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/74/BotW_Lanayru_Tower.png",
    hatenoTower: "https://cdn.wikimg.net/en/zeldawiki/images/5/54/BotW_Hateno_Tower.png",
    faronTower: "https://cdn.wikimg.net/en/zeldawiki/images/3/3c/BotW_Faron_Tower.png",
    ridgelandTower: "https://cdn.wikimg.net/en/zeldawiki/images/d/d9/BotW_Ridgeland_Tower.png",
} as const satisfies Record<BotwLocationRegionName, string>;

/** Returns a BotW-specific Zelda Wiki image URL for a known location. */
export function getBotwLocationImage(location: BotwLocationRegionName): string {
    return BOTW_LOCATION_IMAGES[location];
}

/** Returns the display name for a known BotW location. */
export function getBotwLocationName(location: BotwLocationRegionName): string {
    if (location === "zorasDomain") return "Zora's Domain";

    const name = location.replace(/([a-z])([A-Z])/g, "$1 $2");
    return name[0]!.toUpperCase() + name.slice(1);
}
