import { $triggerLock } from "../wrap/Symbol";
import type { keyType, MapLike, observeValid, SetLike } from "../wrap/Utils";
export declare function isReactiveProperty(target: object, key: PropertyKey): boolean;
export declare function defineReactiveProperty(target: object, key: PropertyKey, value?: any): boolean;
export declare function reactive<This extends object, Value>(accessor: ClassAccessorDecoratorTarget<This, Value>, context: ClassAccessorDecoratorContext<This, Value>): ClassAccessorDecoratorResult<This, Value>;
type ReactiveMethodAdapter<T extends object> = {
    snapshot(target: T): unknown;
    notify(target: T, key: PropertyKey, args: unknown[], before: unknown, after: unknown, result: unknown): void;
};
/**
 * Replaces a method with an instance-level wrapper that snapshots state
 * and lets a collection-specific adapter emit normalized events.
 */
export declare function defineReactiveMethod<T extends object>(target: T, key: PropertyKey, adapter: ReactiveMethodAdapter<T>): boolean;
export declare function reactiveMethod<T extends object>(adapter: ReactiveMethodAdapter<T>): <This extends T, Args extends unknown[], Result>(original: (this: This, ...args: Args) => Result, _context: ClassMethodDecoratorContext<This>) => (this: This, ...args: Args) => Result;
/** Follow `.value` chains when a wrapper stores the actual object one level deeper. */
export declare const fallThrough: (obj: any, key: any) => any;
/** Safe setter with re-entrancy protection to avoid recursive accessor loops. */
export declare const safeSet: <T = any>(obj: any, key: any, value: T) => boolean;
/** Safe getter with re-entrancy protection to avoid recursive accessor loops. */
export declare const safeGet: <T = any>(obj: any, key: any, rec?: any) => T | undefined | null;
/** Wrap mutating array methods so they emit normalized add/set/delete events. */
export declare class ObserveArrayMethod {
    #private;
    constructor(name: any, self: any, handle: any);
    get(target: any, name: any, rec: any): any;
    apply(target: any, ctx: any, args: any): any;
}
/** Proxy handler for observable arrays, including index writes and mutation methods. */
export declare class ObserveArrayHandler {
    [$triggerLock]?: boolean;
    constructor();
    has(target: any, name: any): boolean;
    get(target: any, name: any, rec: any): any;
    set(target: any, name: any, value: any): any;
    deleteProperty(target: any, name: any): boolean;
}
/** Proxy handler for observable objects and ref-like `{ value }` containers. */
export declare class ObserveObjectHandler<T = any> {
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
    defineProperty(target: any, name: keyType, descriptor: PropertyDescriptor): any;
    deleteProperty(target: any, name: keyType): boolean;
}
/** Proxy handler for observable maps, mapping native map operations to trigger events. */
export declare class ObserveMapHandler<K = any, V = any> {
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
/** Proxy handler for observable sets, emitting membership changes as reactive events. */
export declare class ObserveSetHandler<T = any> {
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
/** Lightweight internal check used before wrapping a target again. */
export declare const $isObservable: (target: any) => boolean;
export declare const makeReactiveProperties: (obj: any) => void;
/** Wrap an array with the array-specific observable proxy. */
export declare const observeArray: <T = any>(arr: T[]) => observeValid<T[]>;
/** Wrap an object with the object-specific observable proxy. */
export declare const observeObject: <T = any>(obj: T) => observeValid<T>;
/** Wrap a map with the map-specific observable proxy. */
export declare const observeMap: <K = any, V = any, T extends MapLike<K, V> = Map<K, V>>(map: T) => observeValid<T>;
/** Wrap a set with the set-specific observable proxy. */
export declare const observeSet: <K = any, V = any, T extends SetLike<K, V> = Set<K>>(set: T) => observeValid<T>;
export {};
//# sourceMappingURL=Specific.d.ts.map