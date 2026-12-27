import type { OotLocationId } from "./OotLocations";

/** OoT-specific location images resolved through the Zelda Wiki MediaWiki API. */
const OOT_LOCATION_IMAGES = {
    KokiriForest: "https://cdn.wikimg.net/en/zeldawiki/images/d/db/OoTNS2_Kokiri_Forest.png",
    KakarikoVillage: "https://cdn.wikimg.net/en/zeldawiki/images/0/0f/OoTNS2_Kakariko_Village.png",
    LonLonRanch: "https://cdn.wikimg.net/en/zeldawiki/images/3/39/OoTNS2_Lon_Lon_Ranch.png",
    Market: "https://cdn.wikimg.net/en/zeldawiki/images/b/b4/OoTNS2_Market.png",
    GoronCity: "https://cdn.wikimg.net/en/zeldawiki/images/4/4f/OoTNS2_Goron_City.png",
    ZoraDomain: "https://cdn.wikimg.net/en/zeldawiki/images/7/76/OoTNS2_Zora_Domain.png",
    GerudoFortress: "https://cdn.wikimg.net/en/zeldawiki/images/0/0d/OoTNS2_Gerudo_Fortress.png",
    LostWood: "https://cdn.wikimg.net/en/zeldawiki/images/7/75/OoTNS2_Lost_Woods.png",
    SacredForestMeadow: "https://cdn.wikimg.net/en/zeldawiki/images/1/10/OoTNS2_Sacred_Grove.png",
    HyruleField: "https://cdn.wikimg.net/en/zeldawiki/images/0/05/OoTNS2_Hyrule_Field.png",
    HyruleCastle: "https://cdn.wikimg.net/en/zeldawiki/images/2/24/OoTNS2_Hyrule_Castle.png",
    Graveyard: "https://cdn.wikimg.net/en/zeldawiki/images/6/65/OoTNS2_Graveyard.png",
    DeathMountainTrail: "https://cdn.wikimg.net/en/zeldawiki/images/e/ee/OoTNS2_Death_Mountain_Trail.png",
    DeathMountainCrater: "https://cdn.wikimg.net/en/zeldawiki/images/0/03/OoTNS2_Death_Mountain_Crater.png",
    ZoraRiver: "https://cdn.wikimg.net/en/zeldawiki/images/5/56/OoTNS2_Zora_River.png",
    ZoraFountain: "https://cdn.wikimg.net/en/zeldawiki/images/f/f0/OoTNS2_Zora_Fountain.png",
    LakeHylia: "https://cdn.wikimg.net/en/zeldawiki/images/d/d0/OoTNS2_Lake_Hylia.png",
    GerudoValley: "https://cdn.wikimg.net/en/zeldawiki/images/f/ff/OoTNS2_Gerudo_Valley.png",
    HountedWasteland: "https://cdn.wikimg.net/en/zeldawiki/images/6/68/OoTNS2_Mirage_Desert.png",
    DesertColossus: "https://cdn.wikimg.net/en/zeldawiki/images/d/db/OoTNS2_Evil_Desert_Colossus.png",
    GanonCastle: "https://cdn.wikimg.net/en/zeldawiki/images/c/cc/OoTNS2_Ganondorf%27s_Castle.png",
    EnemyMuseum: "https://cdn.wikimg.net/en/zeldawiki/images/e/eb/OoTNS2_Hall_of_Fallen_Foes.png",
    InsideTheDekuTree: "https://cdn.wikimg.net/en/zeldawiki/images/0/00/OoTNS2_Inside_the_Deku_Tree.png",
    DodongoCavern: "https://cdn.wikimg.net/en/zeldawiki/images/a/aa/OoTNS2_Dodongo_Cavern.png",
    InsideJabuJabuBelly: "https://cdn.wikimg.net/en/zeldawiki/images/5/56/OoTNS2_Lord_Jabu-Jabu%27s_Belly.png",
    ForestTemple: "https://cdn.wikimg.net/en/zeldawiki/images/8/86/OoTNS2_Forest_Temple.png",
    FireTemple: "https://cdn.wikimg.net/en/zeldawiki/images/2/2c/OoTNS2_Fire_Temple.png",
    WaterTemple: "https://cdn.wikimg.net/en/zeldawiki/images/1/1a/OoTNS2_Water_Temple.png",
    ShadowTemple: "https://cdn.wikimg.net/en/zeldawiki/images/1/19/OoTNS2_Shadow_Temple.png",
    SpiritTemple: "https://cdn.wikimg.net/en/zeldawiki/images/a/a1/OoTNS2_Spirit_Temple.png",
    BottomOfTheWell: "https://cdn.wikimg.net/en/zeldawiki/images/b/bf/OoTNS2_Bottom_of_the_Well.png",
    IceCavern: "https://cdn.wikimg.net/en/zeldawiki/images/5/50/OoTNS2_Ice_Cavern.png",
    GerudoTrainingGround: "https://cdn.wikimg.net/en/zeldawiki/images/a/a9/OoTNS2_Gerudo_Proving_Grounds.png",
    InsideGanonCastle: "https://cdn.wikimg.net/en/zeldawiki/images/5/59/OoTNS2_Inside_Ganondorf%27s_Castle.png",
} as const satisfies Record<OotLocationId, string>;

/** Display names for known OoT locations, from their Zelda Wiki article titles. */
const OOT_LOCATION_NAMES = {
    KokiriForest: "Kokiri Forest",
    KakarikoVillage: "Kakariko Village",
    LonLonRanch: "Lon Lon Ranch",
    Market: "Market",
    GoronCity: "Goron City",
    ZoraDomain: "Zora Domain",
    GerudoFortress: "Gerudo Fortress",
    LostWood: "Lost Woods",
    SacredForestMeadow: "Sacred Grove",
    HyruleField: "Hyrule Field",
    HyruleCastle: "Hyrule Castle",
    Graveyard: "Graveyard",
    DeathMountainTrail: "Death Mountain Trail",
    DeathMountainCrater: "Death Mountain Crater",
    ZoraRiver: "Zora River",
    ZoraFountain: "Zora Fountain",
    LakeHylia: "Lake Hylia",
    GerudoValley: "Gerudo Valley",
    HountedWasteland: "Mirage Desert",
    DesertColossus: "Evil Desert Colossus",
    GanonCastle: "Ganon's Castle",
    EnemyMuseum: "Hall of Fallen Foes",
    InsideTheDekuTree: "Inside the Deku Tree",
    DodongoCavern: "Dodongo Cavern",
    InsideJabuJabuBelly: "Lord Jabu-Jabu's Belly",
    ForestTemple: "Forest Temple",
    FireTemple: "Fire Temple",
    WaterTemple: "Water Temple",
    ShadowTemple: "Shadow Temple",
    SpiritTemple: "Spirit Temple",
    BottomOfTheWell: "Bottom of the Well",
    IceCavern: "Ice Cavern",
    GerudoTrainingGround: "Gerudo Proving Grounds",
    InsideGanonCastle: "Inside Ganondorf's Castle",
} as const satisfies Record<OotLocationId, string>;

/** Returns a Zelda Wiki image URL for a known OoT location. */
export function getOotLocationImage(location: OotLocationId): string {
    return OOT_LOCATION_IMAGES[location];
}

/** Returns the display name for a known OoT location. */
export function getOotLocationName(location: OotLocationId): string {
    return OOT_LOCATION_NAMES[location];
}
