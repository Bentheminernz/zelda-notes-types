export type RscMap = Map<string, unknown>;
export type RscDecoder<T> = (value: unknown) => T | null;

/** Checks if an object is a non-null object (not an array) */
export function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Checks if an object has a specific property */
export function parseRscMap(raw: string): RscMap {
    const result = new Map<string, unknown>();

    for (const line of raw.split("\n")) {
        const colonIndex = line.indexOf(":");
        if (colonIndex === -1) continue;

        const key = line.slice(0, colonIndex);
        const value = line.slice(colonIndex + 1);

        try {
            result.set(key, JSON.parse(value));
        } catch {
            // skip lines that aren't valid JSON (we don't want you!!!)
        }
    }

    return result;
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