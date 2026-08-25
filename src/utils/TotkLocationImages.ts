import type {
    TotkAbandonedMineRegionName,
    TotkSkyArchipelagoRegionName,
    TotkStableRegionName,
    TotkTowerRegionName,
    TotkVillageRegionName,
} from "./TotkRegions";

export type TotkLocationRegionName =
    | TotkVillageRegionName
    | TotkStableRegionName
    | TotkTowerRegionName
    | TotkAbandonedMineRegionName
    | TotkSkyArchipelagoRegionName;

/** TotK-specific location images resolved through the Zelda Wiki MediaWiki API. */
const TOTK_LOCATION_IMAGES = {
    ritoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/6/68/TotK_Rito_Village.png",
    gerudoShelter: "https://cdn.wikimg.net/en/zeldawiki/images/4/44/TotK_Gerudo_Shelter.png",
    gerudoTown: "https://cdn.wikimg.net/en/zeldawiki/images/a/ad/TotK_Gerudo_Town.png",
    karaKaraBazaar: "https://cdn.wikimg.net/en/zeldawiki/images/8/86/TotK_Kara_Kara_Bazaar.png",
    korokForest: "https://cdn.wikimg.net/en/zeldawiki/images/0/00/TotK_Korok_Forest.png",
    goronCity: "https://cdn.wikimg.net/en/zeldawiki/images/3/38/TotK_Goron_City.png",
    yunoboCoHq: "https://cdn.wikimg.net/en/zeldawiki/images/5/55/TotK_YunoboCo_HQ.png",
    southernMine: "https://cdn.wikimg.net/en/zeldawiki/images/c/cf/TotK_Southern_Mine.png",
    bedrockBistro: "https://cdn.wikimg.net/en/zeldawiki/images/1/14/TotK_Bedrock_Bistro.png",
    lookoutLanding: "https://cdn.wikimg.net/en/zeldawiki/images/9/94/TotK_Lookout_Landing.png",
    kakarikoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/a/af/TotK_Kakariko_Village.png",
    lurelinVillage: "https://cdn.wikimg.net/en/zeldawiki/images/1/1d/TotK_Lurelin_Village.png",
    hudsonConstructionSite: "https://cdn.wikimg.net/en/zeldawiki/images/3/35/TotK_Hudson_Construction_Site.png",
    tarreyTown: "https://cdn.wikimg.net/en/zeldawiki/images/7/77/TotK_Tarrey_Town.png",
    zorasDomain: "https://cdn.wikimg.net/en/zeldawiki/images/a/a2/TotK_Zora%27s_Domain.png",
    hatenoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/f/f1/TotK_Hateno_Village.png",
    yigaClanHideout: "https://cdn.wikimg.net/en/zeldawiki/images/8/8d/TotK_Yiga_Clan_Hideout.png",
    flightRange: "https://cdn.wikimg.net/en/zeldawiki/images/3/31/TotK_Flight_Range.png",
    luckyCloverGazette: "https://cdn.wikimg.net/en/zeldawiki/images/b/b7/TotK_Lucky_Clover_Gazette.png",
    forgottenTemple: "https://cdn.wikimg.net/en/zeldawiki/images/3/33/TotK_Forgotten_Temple.png",
    duelingPeaksStable: "https://cdn.wikimg.net/en/zeldawiki/images/5/53/TotK_Dueling_Peaks_Stable.png",
    tabanthaBridgeStable: "https://cdn.wikimg.net/en/zeldawiki/images/a/a5/TotK_Tabantha_Bridge_Stable.png",
    woodlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/9/99/TotK_Woodland_Stable.png",
    southAkkalaStable: "https://cdn.wikimg.net/en/zeldawiki/images/b/bd/TotK_South_Akkala_Stable.png",
    foothillStable: "https://cdn.wikimg.net/en/zeldawiki/images/5/56/TotK_Foothill_Stable.png",
    snowfieldStable: "https://cdn.wikimg.net/en/zeldawiki/images/9/98/TotK_Snowfield_Stable.png",
    eastAkkalaStable: "https://cdn.wikimg.net/en/zeldawiki/images/f/ff/TotK_East_Akkala_Stable.png",
    wetlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/8/86/TotK_Wetland_Stable.png",
    outskirtStable: "https://cdn.wikimg.net/en/zeldawiki/images/4/47/TotK_Outskirt_Stable.png",
    riversideStable: "https://cdn.wikimg.net/en/zeldawiki/images/7/77/TotK_Riverside_Stable.png",
    newSerenneStable: "https://cdn.wikimg.net/en/zeldawiki/images/0/0c/TotK_New_Serenne_Stable.png",
    gerudoCanyonStable: "https://cdn.wikimg.net/en/zeldawiki/images/5/56/TotK_Gerudo_Canyon_Stable.png",
    highlandStable: "https://cdn.wikimg.net/en/zeldawiki/images/7/77/TotK_Highland_Stable.png",
    lakesideStable: "https://cdn.wikimg.net/en/zeldawiki/images/e/e1/TotK_Lakeside_Stable.png",
    hyruleFieldMiniStable: "https://cdn.wikimg.net/en/zeldawiki/images/3/35/TotK_Mini_Stable.png",
    lookoutLandingMiniStable: "https://cdn.wikimg.net/en/zeldawiki/images/3/35/TotK_Mini_Stable.png",
    lookoutLandingSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/0/00/TotK_Lookout_Landing_Skyview_Tower.png",
    lindorsBrowSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/7c/TotK_Lindor%27s_Brow_Skyview_Tower.png",
    pikidaStonegroveSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/4/4f/TotK_Pikida_Stonegrove_Skyview_Tower.png",
    eldinCanyonSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/2/28/TotK_Eldin_Canyon_Skyview_Tower.png",
    ulriMountainSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/b/b0/TotK_Ulri_Mountain_Skyview_Tower.png",
    sahasraSlopeSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/8/82/TotK_Sahasra_Slope_Skyview_Tower.png",
    uplandZoranaSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/6/66/TotK_Upland_Zorana_Skyview_Tower.png",
    hyruleFieldSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/2/2f/TotK_Hyrule_Field_Skyview_Tower.png",
    gerudoCanyonSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/9/95/TotK_Gerudo_Canyon_Skyview_Tower.png",
    gerudoHighlandsSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/f/f3/TotK_Gerudo_Highlands_Skyview_Tower.png",
    rabellaWetlandsSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/c/c9/TotK_Rabella_Wetlands_Skyview_Tower.png",
    thyphloRuinsSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/e/e6/TotK_Thyphlo_Ruins_Skyview_Tower.png",
    poplaFoothillsSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/b/b2/TotK_Popla_Foothills_Skyview_Tower.png",
    mountLanayruSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/7/76/TotK_Mount_Lanayru_Skyview_Tower.png",
    rosproPassSkyviewTower: "https://cdn.wikimg.net/en/zeldawiki/images/4/45/TotK_Rospro_Pass_Skyview_Tower.png",
    greatAbandonedCentralMine: "https://cdn.wikimg.net/en/zeldawiki/images/6/68/TotK_Great_Abandoned_Central_Mine.png",
    abandonedHebraMine: "https://cdn.wikimg.net/en/zeldawiki/images/2/28/TotK_Abandoned_Hebra_Mine.png",
    abandonedGerudoMine: "https://cdn.wikimg.net/en/zeldawiki/images/0/0c/TotK_Abandoned_Gerudo_Mine.png",
    abandonedKaraKaraMine: "https://cdn.wikimg.net/en/zeldawiki/images/5/5d/TotK_Abandoned_Kara_Kara_Mine.png",
    abandonedEldinMine: "https://cdn.wikimg.net/en/zeldawiki/images/7/75/TotK_Abandoned_Eldin_Mine.png",
    abandonedKakarikoMine: "https://cdn.wikimg.net/en/zeldawiki/images/9/93/TotK_Abandoned_Kakariko_Mine.png",
    abandonedLurelinMine: "https://cdn.wikimg.net/en/zeldawiki/images/0/00/TotK_Abandoned_Lurelin_Mine.png",
    abandonedTarreyMine: "https://cdn.wikimg.net/en/zeldawiki/images/d/d4/TotK_Abandoned_Tarrey_Mine.png",
    abandonedLanayruMine: "https://cdn.wikimg.net/en/zeldawiki/images/0/0b/TotK_Abandoned_Lanayru_Mine.png",
    abandonedHatenoMine: "https://cdn.wikimg.net/en/zeldawiki/images/2/2b/TotK_Abandoned_Hateno_Mine.png",
    tabanthaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/8/80/TotK_Tabantha_Sky_Archipelago.png",
    northTabanthaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/f/f2/TotK_North_Tabantha_Sky_Archipelago.png",
    northGerudoSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/4/47/TotK_North_Gerudo_Sky_Archipelago.png",
    westHebraSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/d/de/TotK_West_Hebra_Sky_Archipelago.png",
    southHebraSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/5/54/TotK_South_Hebra_Sky_Archipelago.png",
    westHyruleSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/c/c8/TotK_West_Hyrule_Sky_Archipelago.png",
    eastGerudoSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/d/d9/TotK_East_Gerudo_Sky_Archipelago.png",
    eastHebraSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/2/2b/TotK_East_Hebra_Sky_Archipelago.png",
    southHyruleSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/f/f9/TotK_South_Hyrule_Sky_Archipelago.png",
    faronSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/7/71/TotK_Faron_Sky_Archipelago.png",
    northHyruleSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/d/d9/TotK_North_Hyrule_Sky_Archipelago.png",
    centralHyruleSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/9/97/TotK_Central_Hyrule_Sky_Archipelago.png",
    westNecludaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/2/2b/TotK_West_Necluda_Sky_Archipelago.png",
    eldinSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/2/29/TotK_Eldin_Sky_Archipelago.png",
    southEldinSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/5/53/TotK_South_Eldin_Sky_Archipelago.png",
    northNecludaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/3/38/TotK_North_Necluda_Sky_Archipelago.png",
    lanayruSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/f/f1/TotK_Lanayru_Sky_Archipelago.png",
    necludaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/0/0f/TotK_Necluda_Sky_Archipelago.png",
    southNecludaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/d/dc/TotK_South_Necluda_Sky_Archipelago.png",
    sokkalaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/2/2a/TotK_Sokkala_Sky_Archipelago.png",
    northAkkalaSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/d/d7/TotK_North_Akkala_Sky_Archipelago.png",
    southLanayruSkyArchipelago: "https://cdn.wikimg.net/en/zeldawiki/images/4/4d/TotK_South_Lanayru_Sky_Archipelago.png",
} as const satisfies Record<TotkLocationRegionName, string>;

/** Returns a TotK-specific Zelda Wiki image URL for a known location. */
export function getTotkLocationImage(location: TotkLocationRegionName): string {
    return TOTK_LOCATION_IMAGES[location];
}

/** Returns the display name for a known TotK location. */
export function getTotkLocationName(location: TotkLocationRegionName): string {
    if (location === "zorasDomain") return "Zora's Domain";
    if (location === "yunoboCoHq") return "YunoboCo HQ";
    if (location === "lindorsBrowSkyviewTower") return "Lindor's Brow Skyview Tower";

    const name = location.replace(/([a-z])([A-Z])/g, "$1 $2");
    return name[0]!.toUpperCase() + name.slice(1);
}
