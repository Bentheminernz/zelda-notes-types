interface Timestamp {
    $typeName: string;
    seconds: string;
    nanos: number;
}

interface BoxItem {
    id: string;
    gameId: string;
    actorNames: string[];
    category: string;
    displayName: string;
    maxDurability: number;
    currentDurability: number;
    isShared: boolean;
    isConverted: boolean;
    willWithdraw: boolean;
    depositorName: string;
    depositedAt: string;
}

interface FollowEvent {
    id: string;
    eventName: 'follow';
    userName: string;
    nplnUserId: string;
    followerShortAlias: string;
    createdAt: string;
}

interface TakeOutEvent {
    id: string;
    eventName: 'takeOut';
    userName: string;
    nplnUserId: string;
    createdAt: string;
    items: BoxItem[];
}

type BoxEvent = FollowEvent | TakeOutEvent;

interface Box {
    id: string;
    shortAlias: string;
    passcode: string;
    shareStatus: 'locked' | 'unlocked';
    sharedType: 'all' | string;
    items: BoxItem[];
    rupeeMap: Record<string, number>;
    lastCheckedAt: string | undefined;
    passcodeUpdatedAt: string;
    shortAliasUpdatedAt: string;
    createTime: Timestamp;
    updateTime: Timestamp;
    events: BoxEvent[];
}

interface SharedBox {
    name: string;
    boxId: string;
    me: boolean;
    thumbnailUrl: string;
    shareStatus: 'locked' | 'unlocked';
}

interface TotkItemExchangeResponse {
    box: Box;
    sharedBoxes: SharedBox[];
    hasNewNotification: boolean;
}

export type {
    Box,
    BoxItem,
    BoxEvent,
    FollowEvent,
    TakeOutEvent,
    SharedBox,
    TotkItemExchangeResponse,
    Timestamp,
};