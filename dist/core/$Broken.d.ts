import { $triggerLock } from "../wrap/Symbol";
import { type keyType, type MapLike, type observeValid, type SetLike } from "../wrap/Utils";
export declare const safeGet: (obj: any, key: any) => any;
/** Wrap mutating array methods so they emit normalized add/set/delete events. */
export declare class ObserveArrayMethod {
    #private;
    constructor(name: any, self: any, handle: any);
    get(target: any, name: any, rec: any): any;
    apply(target: any, ctx: any, args: any): any;
}
/** Legacy array proxy handler retained for old call sites. */
export declare class ReactiveArray {
    [$triggerLock]?: boolean;
    constructor();
    has(target: any, name: any): boolean;
    get(target: any, name: any, rec: any): any;
    set(target: any, name: any, value: any): boolean;
    deleteProperty(target: any, name: any): boolean;
}
/** Legacy object proxy handler retained for old call sites. */
export declare class ReactiveObject {
    [$triggerLock]?: boolean;
    constructor();
    get(target: any, name: keyType, ctx: any): any;
    apply(target: any, ctx: any, args: any): unknown;
    ownKeys(target: any): (string | symbol)[];
    construct(target: any, args: any, newT: any): unknown;
    isExtensible(target: any): boolean;
    getOwnPropertyDescriptor(target: any, key: any): TypedPropertyDescriptor<any> | undefined;
    has(target: any, prop: keyType): boolean;
    set(target: any, name: keyType, value: any): any;
    deleteProperty(target: any, name: keyType): boolean;
}
/** Legacy map proxy handler retained for old call sites. */
export declare class ReactiveMap {
    constructor();
    get(target: any, name: keyType, ctx: any): any;
    set(target: any, name: keyType, value: any): boolean;
    has(target: any, prop: keyType): boolean;
    apply(target: any, ctx: any, args: any): unknown;
    construct(target: any, args: any, newT: any): unknown;
    ownKeys(target: any): (string | symbol)[];
    isExtensible(target: any): boolean;
    getOwnPropertyDescriptor(target: any, key: any): TypedPropertyDescriptor<any> | undefined;
    deleteProperty(target: any, name: keyType): boolean;
}
/** Legacy set proxy handler retained for old call sites. */
export declare class ReactiveSet {
    [$triggerLock]?: boolean;
    constructor();
    get(target: any, name: keyType, ctx: any): any;
    set(target: any, name: keyType, value: any): boolean;
    has(target: any, prop: keyType): boolean;
    apply(target: any, ctx: any, args: any): unknown;
    construct(target: any, args: any, newT: any): unknown;
    ownKeys(target: any): (string | symbol)[];
    isExtensible(target: any): boolean;
    getOwnPropertyDescriptor(target: any, key: any): TypedPropertyDescriptor<any> | undefined;
    deleteProperty(target: any, name: keyType): boolean;
}
/** Legacy array factory. Prefer `Specific.observeArray()` in newer code. */
export declare const observeArray: <T = any>(arr: T[]) => observeValid<T[]>;
/** Legacy object factory. Prefer `Specific.observeObject()` in newer code. */
export declare const observeObject: <T = any>(obj: T) => observeValid<T>;
/** Legacy map factory. Prefer `Specific.observeMap()` in newer code. */
export declare const observeMap: <K = any, V = any, T extends MapLike<K, V> = Map<K, V>>(map: T) => observeValid<T>;
/** Legacy set factory. Prefer `Specific.observeSet()` in newer code. */
export declare const observeSet: <K = any, V = any, T extends SetLike<K, V> = Set<K>>(set: T) => observeValid<T>;
//# sourceMappingURL=$Broken.d.ts.map