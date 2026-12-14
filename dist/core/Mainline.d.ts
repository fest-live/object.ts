import { type keyType, type observeValid, type subValid } from "../wrap/Utils";
import { type AffectedCallback, type AffectedConfig, type EffectCallback, type EffectConfig } from "./Subscript";
/** Attach the Observable-compatible hook used by some external reactive ecosystems. */
export declare const useObservable: <Under = any>(unwrap: any) => observeValid<Under>;
type callable = AffectedCallback;
type subscript = (target: any, prop: keyType | null, cb: callable, options?: AffectedConfig) => any;
export declare const specializedSubscribe: WeakMap<any, subscript>;
/** Default subscription strategy for already-observable targets. */
export declare const subscribeDirectly: subscript;
/** Subscription adapter for DOM inputs, mapping `change` events onto reactive callbacks. */
export declare const subscribeInput: subscript;
/** Subscription adapter for `[target, prop]` tuples. */
export declare const subscribePaired: subscript;
/** Defer subscription until a thenable source resolves. */
export declare const subscribeThenable: subscript;
/** `function` (not `const`) so circular imports from Assigned/Primitives cannot hit TDZ during bundle init. */
export declare const affected: <Under = any>(obj: any, prop: keyType | callable | null, cb?: callable | AffectedConfig, options?: AffectedConfig) => Function | undefined;
/**
 * Subscribe to one or many reactive triggers and receive a structured event.
 *
 * Unlike `affected()`, `effect()` is callback-first and reports the source that
 * registered or emitted the event. It does not emit initial events by default.
 */
export declare function effect(cb: EffectCallback, targets?: any | EffectConfig, options?: EffectConfig): (() => any) | undefined;
/** Target-first alias for `effect()` when that reads better at the callsite. */
export declare function effected(targets: any, cb: EffectCallback, options?: EffectConfig): (() => any) | undefined;
/** Normalize collection inputs into observable array-like views when iteration matters. */
export declare const makeArrayObservable: (tg: any) => any;
/** Two-level WeakMap used to memoize subscriptions keyed by `[target, callback]` pairs. */
export declare class DoubleWeakMap {
    #private;
    hasL1(key1: any): boolean;
    set(pair: any, value: any): this;
    get(pair: any): any;
    has(pair: any): any;
    delete(pair: any): any;
    deleteTop(key1: any): boolean;
    getOrCreate(pair: any, factory: any): any;
    getOrInsert(pair: any, value: any): any;
    getOrInsertComputed(pair: any, compute: any): any;
}
/**
 * Subscribe to iteration-level changes for arrays, sets, maps, and ref-like
 * containers whose `value` should itself be treated as a collection.
 */
export declare function iterated<T = any>(tg: subValid<T>, cb: callable, options?: AffectedConfig): any;
/** Remove a previously registered subscription. */
export declare function unaffected<T = any>(tg: T, cb?: callable): any;
/** Mirror changes from a reactive source into a plain target, with optional reverse watching hook. */
export declare const bindBy: <Under = any>(target: any, reactive: subValid<Under>, watch?: any) => any;
/** Derive a plain target object from a source by combining `safe()` cloning with `bindBy()`. */
export declare const derivate: <Under = any, T = observeValid<Under>>(from: any, reactFn: (value: any) => any, watch?: any) => any;
export declare const bindByKey: <Under = any>(target: any, reactive: subValid<Under>, key?: () => string) => Function | undefined;
export {};
//# sourceMappingURL=Mainline.d.ts.map