/*
    ObjPath - representation of path to some object inside parent object
    used everywhere (in form editor, as var reference inside logic engine and so on)
 */

import type {Nullable} from "./types.ts";

export type ObjPath = Array<string | number>


// Sets value inside object by path
export function setByPath<T, V>(object: T, path: ObjPath, value: V): T {
    if (path.length === 0) {
        return object;
    }

    const [key, ...rest] = path;

    if (rest.length === 0) {
        if (Array.isArray(object)) {
            const copy = [...object];
            copy[Number(key)] = value;
            return copy as T;
        }

        return {
            ...(object as Record<string, unknown>),
            [key]: value,
        } as T;
    }

    if (Array.isArray(object)) {
        const copy = [...object];
        const index = Number(key);

        copy[index] = setByPath(copy[index], rest, value);

        return copy as T;
    }

    return {
        ...(object as Record<string, unknown>),
        [key]: setByPath((object as Record<string, unknown>)[String(key)], rest, value),
    } as T;
}

// Returns object by path from parent object
// If no value found returns null
export function findByPath<T>(object: object, path: ObjPath): Nullable<T> {
    return path.reduce((acc: object, key) => {
        if (acc == null) return acc;
        // @ts-expect-error no error. i swear
        return acc[key];
    }, object) as T | null;
}