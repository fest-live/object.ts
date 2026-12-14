export type AnyFn = (...args: any[]) => any;
export type MethodKeys<T> = {
    [K in keyof T]-?: T[K] extends AnyFn ? K : never;
}[keyof T];
export type MethodsOf<T> = Pick<T, MethodKeys<T>>;
export type WeakKey = object | Function;
export type keyType = string | number | symbol;
export type ContainerMethods<X> = X extends (any[] | Array<any>) ? MethodsOf<Array<any>> : X extends Map<keyType, any> ? MethodsOf<Map<keyType, any>> : X extends Set<any> ? MethodsOf<Set<any>> : X extends WeakMap<WeakKey, any> ? MethodsOf<WeakMap<WeakKey, any>> : X extends WeakSet<WeakKey> ? MethodsOf<WeakSet<WeakKey>> : X extends Function ? MethodsOf<Function> : {};
export type observeSpecificKeys<T extends Record<keyType, any> = any> = T & {
    [K in keyof T]: T[K] extends AnySuitable<keyType, any> ? Ui<T[K], keyType, any> : T[K];
}[keyof T & keyType];
export type MapLike<K = any, V = any> = Map<K, V> | WeakMap<K extends WeakKey ? K : never, V> | Record<K extends keyType ? K : never, V>;
export type SetLike<V = any, _ = unknown> = Set<V> | WeakSet<V extends WeakKey ? V : never> | V[];
export type AnySuitable<K = any, V = any | unknown> = Function | Record<K extends keyType ? K : never, V> | MapLike<K, V> | SetLike<K, V extends unknown ? V : unknown>;
export type Ui<W extends AnySuitable<any, any>, K = any, V = any> = W | W[] | AnySuitable<K, V> | AnySuitable<K, V>[];
export type observeValid<T = any> = T & {
    value?: any;
    [key: symbol]: any;
    [key: string]: any;
};
export type TupleWithInheritedMethods<RV> = RV extends unknown ? ([RV, keyType | Function] & ContainerMethods<RV>) : never;
export type TupleVariadicWithInheritedMethods<RV> = RV extends unknown ? ([RV, keyType | Function, ...any[]] & ContainerMethods<RV>) : never;
export type subValid<T = any> = observeValid<T> | TupleWithInheritedMethods<observeValid<T>> | TupleVariadicWithInheritedMethods<observeValid<T>>;
export declare const $originalObjects$: WeakMap<globalThis.WeakKey, any>;
/** Clone an observable-like structure into plain serializable data. */
export declare const safe: (target: any) => any;
/** Return the raw target behind a proxy/wrapper when one exists. */
export declare const unwrap: (arr: any) => any;
/** Dereference WeakRef-like wrappers and recursively unwrap observable containers. */
export declare const deref: (target?: any, discountValue?: boolean | null) => any;
/** Promise-like guard used by subscription helpers that accept thenables. */
export declare const isThenable: (val: any) => val is PromiseLike<any>;
/** Run a callback once the target or its embedded promise has resolved. */
export declare const withPromise: (target: any, cb: any) => any;
/**
 * Append a callback to an object's disposal/call chain.
 *
 * AI-READ: `Symbol.dispose` is treated specially and kept in a side registry so
 * multiple callbacks can be composed without overwriting each other.
 */
export declare function addToCallChain(obj: any, methodKey: any, callback?: any | null): void;
type DuplicateContext = 'set' | 'push' | 'unshift' | 'splice';
interface DuplicateEvent<T> {
    value: T;
    via: DuplicateContext;
    index?: number;
}
interface SetArrayOptions<T> {
    onDuplicate?: (event: DuplicateEvent<T>) => void;
}
interface SetArrayMethods<T> {
    push(...items: T[]): number;
    pop(): T | undefined;
    shift(): T | undefined;
    unshift(...items: T[]): number;
    splice(start: number, deleteCount?: number, ...items: T[]): T[];
    includes(value: T): boolean;
    indexOf(value: T): number;
    toArray(): T[];
    toSet(): Set<T>;
    clear(): void;
    delete(value: T): boolean;
    [Symbol.iterator](): IterableIterator<T>;
}
export type SetArray<T> = SetArrayMethods<T> & {
    readonly length: number;
    [index: number]: T;
};
/**
 * Expose a `Set` through an array-like mutation API while preserving uniqueness.
 *
 * WHY: some UI/state code expects `push`/`splice` semantics, but the underlying
 * source of truth should still reject duplicates like a `Set`.
 */
export declare function wrapSetAsArray<T>(source?: Iterable<T>, options?: SetArrayOptions<T>): SetArray<T>;
export {};
//# sourceMappingURL=Utils.d.ts.map