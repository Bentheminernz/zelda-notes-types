/** / -> /totk/amiibo */
export interface TotkAmiiboResponse {
    isSuccess: boolean;
    data: TotkAmiibo[];
}

export interface TotkAmiiboDetailResponse {
    isSuccess: boolean;
    data: TotkAmiibo;
}

export interface TotkAmiibo {
    id: string;
    totalUsageCount: number;
    usageCount: number;
    porterRegistered: boolean;
    isNew: boolean;
    isBonusChecked: boolean;
    createTime: string;
    sortId: number;
    releaseDate: Partial<Record<TotkAmiiboRegion, string | null>>;
    img: TotkAmiiboImg;
    detailImg: TotkAmiiboImg;
    packageImg: Partial<Record<TotkAmiiboRegion, TotkAmiiboImg>>;
}

export enum TotkAmiiboRegion {
    Japan = "JP",
    UnitedStates = "US",
    Europe = "EU",
    Korea = "KOR",
}

export interface TotkAmiiboImg {
    src: string;
    width: number;
    height: number;
    blurDataURL?: string;
    blurWidth?: number;
    blurHeight?: number;
}