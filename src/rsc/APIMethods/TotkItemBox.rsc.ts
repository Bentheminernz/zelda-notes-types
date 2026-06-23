import { decodeArray, findInRsc, isObject, parseRscMap, RscDecoder } from "../rsc.js";
import type {
    BoxEvent,
    BoxItem,
    FollowEvent,
    SharedBox,
    TakeOutEvent,
    Timestamp,
    TotkItemExchangeResponse,
} from "../../types/TotkItemBox.js";

const decodeTimestamp: RscDecoder<Timestamp> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.$typeName !== 'string') return null;
    if (typeof value.seconds !== 'string') return null;
    if (typeof value.nanos !== 'number') return null;
    return value as unknown as Timestamp;
}

const decodeBoxItem: RscDecoder<BoxItem> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.id !== 'string') return null;
    if (typeof value.gameId !== 'string') return null;
    if (!Array.isArray(value.actorNames)) return null;
    if (typeof value.category !== 'string') return null;
    if (typeof value.displayName !== 'string') return null;
    if (typeof value.maxDurability !== 'number') return null;
    if (typeof value.currentDurability !== 'number') return null;
    if (typeof value.isShared !== 'boolean') return null;
    if (typeof value.isConverted !== 'boolean') return null;
    if (typeof value.willWithdraw !== 'boolean') return null;
    if (typeof value.depositorName !== 'string') return null;
    if (typeof value.depositedAt !== 'string') return null;
    return value as unknown as BoxItem;
}

const decodeFollowEvent: RscDecoder<FollowEvent> = (value) => {
    if (!isObject(value)) return null;
    if (value.eventName !== 'follow') return null;
    if (typeof value.id !== 'string') return null;
    if (typeof value.userName !== 'string') return null;
    if (typeof value.nplnUserId !== 'string') return null;
    if (typeof value.followerShortAlias !== 'string') return null;
    if (typeof value.createdAt !== 'string') return null;
    return value as unknown as FollowEvent;
}

const decodeTakeOutEvent: RscDecoder<TakeOutEvent> = (value) => {
    if (!isObject(value)) return null;
    if (value.eventName !== 'takeOut') return null;
    if (typeof value.id !== 'string') return null;
    if (typeof value.userName !== 'string') return null;
    if (typeof value.nplnUserId !== 'string') return null;
    if (typeof value.createdAt !== 'string') return null;
    if (!Array.isArray(value.items)) return null;
    const items = decodeArray(value.items, decodeBoxItem);
    if (items === null) return null;
    return { ...value, items } as unknown as TakeOutEvent;
}

const decodeBoxEvent: RscDecoder<BoxEvent> = (value) => {
    if (!isObject(value)) return null;
    if (value.eventName === 'follow') return decodeFollowEvent(value);
    if (value.eventName === 'takeOut') return decodeTakeOutEvent(value);
    return null;
}

const decodeSharedBox: RscDecoder<SharedBox> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.name !== 'string') return null;
    if (typeof value.boxId !== 'string') return null;
    if (typeof value.me !== 'boolean') return null;
    if (typeof value.shareStatus !== 'string') return null;
    return value as unknown as SharedBox;
}

const decodeItemExchangeWrapper: RscDecoder<TotkItemExchangeResponse> = (value) => {
    if (!isObject(value)) return null;
    if (value.isSuccess !== true) return null;

    const data = value.data;
    if (!isObject(data)) return null;
    if (typeof data.id !== 'string') return null;
    if (typeof data.shortAlias !== 'string') return null;
    if (typeof data.passcode !== 'string') return null;
    if (typeof data.shareStatus !== 'string') return null;
    if (typeof data.sharedType !== 'string') return null;
    if (!Array.isArray(data.items)) return null;
    if (!Array.isArray(data.events)) return null;

    const items = decodeArray(data.items, decodeBoxItem);
    if (items === null) return null;

    const events = decodeArray(data.events, decodeBoxEvent);
    if (events === null) return null;

    const createTime = decodeTimestamp(data.createTime);
    if (createTime === null) return null;

    const updateTime = decodeTimestamp(data.updateTime);
    if (updateTime === null) return null;

    return {
        box: {
            id: data.id as string,
            shortAlias: data.shortAlias as string,
            passcode: data.passcode as string,
            shareStatus: data.shareStatus as 'locked' | 'unlocked',
            sharedType: data.sharedType as string,
            items,
            events,
            rupeeMap: data.rupeeMap as Record<string, number>,
            lastCheckedAt: data.lastCheckedAt as string | undefined,
            passcodeUpdatedAt: data.passcodeUpdatedAt as string,
            shortAliasUpdatedAt: data.shortAliasUpdatedAt as string,
            createTime,
            updateTime,
        },
        sharedBoxes: [],
        hasNewNotification: false,
    };
}

const decodeSharedBoxesWrapper: RscDecoder<SharedBox[]> = (value) => {
    if (!isObject(value)) return null;
    if (!Array.isArray(value.boxMetas)) return null;
    return decodeArray(value.boxMetas, decodeSharedBox);
}

const decodeHasNewNotification: RscDecoder<boolean> = (value) => {
    if (!isObject(value)) return null;
    if (typeof value.hasNewNotification !== 'boolean') return null;
    return value.hasNewNotification;
}

export function decodeTotkItemBoxRsc(raw: string): TotkItemExchangeResponse {
    const rsc = parseRscMap(raw);

    const base = findInRsc(rsc, decodeItemExchangeWrapper);
    if (!base) throw new Error('Failed to decode ItemExchangeResponse');

    const sharedBoxes = findInRsc(rsc, decodeSharedBoxesWrapper) ?? [];
    const hasNewNotification = findInRsc(rsc, decodeHasNewNotification) ?? false;

    return {
        ...base,
        sharedBoxes,
        hasNewNotification,
    };
}