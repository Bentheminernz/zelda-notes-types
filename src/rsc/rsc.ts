export type RscMap = Map<string, unknown>;
export type RscDecoder<T> = (value: unknown) => T | null;
export type RscInput = string | ArrayBuffer | Uint8Array;

/** Checks if an object is a non-null object (not an array) */
export function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Parses JSON records from a text RSC payload. */
function parseTextRscMap(raw: string): RscMap {
    const result = new Map<string, unknown>();

    for (const line of raw.split("\n")) {
        let colonIndex = line.indexOf(":");
        while (colonIndex !== -1) {
            const key = line.slice(0, colonIndex);
            const value = line.slice(colonIndex + 1);

            try {
                result.set(key, JSON.parse(value));
                break;
            } catch {
                colonIndex = line.indexOf(":", colonIndex + 1);
            }
        }
    }

    return result;
}

/** Parses JSON and length-prefixed Uint8Array records from a binary React Flight payload. */
function parseBinaryRscMap(raw: ArrayBuffer | Uint8Array): RscMap {
    const bytes = raw instanceof Uint8Array ? raw : new Uint8Array(raw);
    const decoder = new TextDecoder();
    const result = new Map<string, unknown>();
    let offset = 0;

    while (offset < bytes.length) {
        const colonIndex = bytes.indexOf(58, offset);
        if (colonIndex === -1) break;

        const key = decoder.decode(bytes.subarray(offset, colonIndex));
        const valueOffset = colonIndex + 1;

        if (bytes[valueOffset] === 111) {
            const commaIndex = bytes.indexOf(44, valueOffset + 1);
            if (commaIndex === -1) throw new Error(`Malformed binary RSC record ${key}`);

            const lengthHex = decoder.decode(bytes.subarray(valueOffset + 1, commaIndex));
            if (!/^[0-9a-f]+$/i.test(lengthHex)) throw new Error(`Invalid binary RSC record length for ${key}`);

            const length = Number.parseInt(lengthHex, 16);
            const dataOffset = commaIndex + 1;
            const dataEnd = dataOffset + length;
            if (dataEnd > bytes.length) throw new Error(`Truncated binary RSC record ${key}`);

            result.set(key, bytes.slice(dataOffset, dataEnd));
            offset = dataEnd + (bytes[dataEnd] === 10 ? 1 : 0);
            continue;
        }

        const newlineIndex = bytes.indexOf(10, valueOffset);
        const valueEnd = newlineIndex === -1 ? bytes.length : newlineIndex;
        const value = decoder.decode(bytes.subarray(valueOffset, valueEnd));

        try {
            result.set(key, JSON.parse(value));
        } catch {
            // Ignore unsupported Flight record types while retaining records this package can decode.
        }

        offset = newlineIndex === -1 ? bytes.length : newlineIndex + 1;
    }

    return result;
}

/** Parses an RSC payload into its keyed React Flight records. */
export function parseRscMap(raw: RscInput): RscMap {
    return typeof raw === "string" ? parseTextRscMap(raw) : parseBinaryRscMap(raw);
}

/** Searches the RSC map for a value that can be decoded by the provided decoder, return first success */
export function findInRsc<T>(rsc: RscMap, decoder: RscDecoder<T>): T | null {
    for (const value of rsc.values()) {
        const result = decoder(value);
        if (result !== null) return result;
    }
    return null;
}

/** Like findInRsc, but throws if not found, for required values */
export function requireInRsc<T>(rsc: RscMap, decoder: RscDecoder<T>, name: string): T {
    const result = findInRsc(rsc, decoder);
    if (result === null) throw new Error(`Could not find ${name} in RSC payload`);
    return result;
}

/** Searches the RSC map for all values that can be decoded by the provided decoder, return all successes */
export function findAllInRsc<T>(rsc: RscMap, decoder: RscDecoder<T>): T[] {
    const results: T[] = [];
    for (const value of rsc.values()) {
        const result = decoder(value);
        if (result !== null) results.push(result);
    }
    return results;
}

/** Helper for decoding arrays of items with a provided item decoder */
export function decodeArray<T>(value: unknown, itemDecoder: RscDecoder<T>): T[] | null {
    if (!Array.isArray(value)) return null;
    const results: T[] = [];
    for (const item of value) {
        const decoded = itemDecoder(item);
        if (decoded === null) return null;
        results.push(decoded);
    }
    return results;
}

/** Recursively searches an unknown value down through nested arrays and objects until a decoder succeeds */
export function deepFind<T>(value: unknown, decoder: RscDecoder<T>): T | null {
    // 1. try to deocde the value directly (please be the oneeeee)
    const directResult = decoder(value);
    if (directResult !== null) return directResult;

    // 2. if not and its an array, look inside the array (some calls have them nested)
    if (Array.isArray(value)) {
        for (const item of value) {
            const result = deepFind(item, decoder);
            if (result !== null) return result;
        }
    }

    // 3. if not and its an object, look inside the object
    if (isObject(value)) {
        for (const key in value) {
            if (Object.prototype.hasOwnProperty.call(value, key)) {
                const result = deepFind(value[key], decoder);
                if (result !== null) return result;
            }
        }
    }

    // 4. dang it
    return null;
}

/** Searches the entire depth of the RSC map for a value that matches the decoder */
export function deepFindInRsc<T>(rsc: RscMap, decoder: RscDecoder<T>): T | null {
    for (const value of rsc.values()) {
        const result = deepFind(value, decoder);
        if (result !== null) return result;
    }
    return null;
}
