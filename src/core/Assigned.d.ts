import { type observeValid, type subValid, type keyType } from "../wrap/Utils";
/** Derive a computed ref whose value is the first truthy predicate index. */
export declare const conditionalIndex: <Under = any>(condList?: any[]) => observeValid<Under>;
/** Switch reactively between two values based on a condition ref or value. */
export declare const conditionalRef: <T = any>(cond: any, ifTrue: any, ifFalse: any, behavior?: any) => observeValid<T>;
/** Alias kept for the shorter public API name. */
export declare const conditional: <T = any>(cond: any, ifTrue: any, ifFalse: any, behavior?: any) => observeValid<T>;
/** One-way projection from a source subscription into another observable object. */
export declare const remap: <T = any>(sub: subValid<T>, cb?: Function | null, dest?: any | null) => any;
/** Merge multiple subscriptions into one observable object, last write wins per property. */
export declare const unified: <Under = any>(...subs: subValid<Under>[]) => {
    [key: symbol]: any;
    [key: string]: any;
    value?: any;
};
/** View a `Set` as a reactive array that stays synchronized with set membership. */
export declare const observableBySet: <T = any>(set: Set<T>) => observeValid<T[]>;
/** View a `Map` as a reactive `[key, value][]` list for iteration-friendly consumers. */
export declare const observableByMap: <T = any>(map: Map<any, T>) => observeValid<[any, T][]>;
/** Bookkeeping for one active assignment bridge between two reactive endpoints. */
export interface PropStore {
    unsub?: any;
    bound?: any;
    cmpfx?: any;
    compute?: any;
    dispose?: any;
}
/** Registry of active property assignments keyed by target object and property name. */
export declare const assignMap: WeakMap<any, Map<any, PropStore>>;
/**
 * Bind one reactive endpoint to another, optionally with a compute function.
 *
 * AI-READ: `a` and `b` can be plain observables or tuple forms like
 * `[target, prop]`; this function normalizes both forms before wiring.
 */
export declare const assign: <T = any>(a: subValid<T>, b: subValid<T>, prop?: keyType | null) => any;
/** Create a duplex link by composing `assign(a, b)` and `assign(b, a)`. */
export declare const link: <T = any>(a: subValid<T>, b: subValid<T>, prop?: keyType | null) => () => any[];
/** Build a computed ref whose getter and optional setter are driven by a source subscription. */
export declare const computed: <T = any, OT = T>(src: subValid<T>, cb?: Function | null, behavior?: any, prop?: keyType | null) => observeValid<OT>;
/** Subscribe to a truthy ref/value and trigger the callback only after a delay window. */
export declare const delayedSubscribe: <Under = any>(ref: any, cb: Function, delay?: number) => observeValid<Under>;
//# sourceMappingURL=Assigned.d.ts.map