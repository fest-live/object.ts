/**
 * Reactive primitive/ref helpers plus the main `observe()` entrypoint.
 *
 * This module creates typed refs (`numberRef`, `stringRef`, `booleanRef`),
 * property refs, delayed trigger behaviors, and the canonical dispatcher that
 * chooses the correct observable wrapper for arrays, objects, maps, and sets.
 */
import { type keyType } from "@fest-lib/core";
import { $value, $behavior, $promise, $realProp } from "../wrap/Symbol";
import { type MethodsOf, type observeValid } from "../wrap/Utils";
export interface refWrap<T = any> {
    [$promise]?: Promise<T> | null | undefined;
    [$behavior]?: any;
    [$realProp]?: keyType | null;
    realProp?: keyType | null;
    [Symbol.toStringTag]?(): string;
    [Symbol.toPrimitive]?(hint: any): any;
    [$value]?: T;
    set value(v: T | null | undefined);
    get value(): T | null | undefined;
}
export type refType<T = any> = (refWrap<T> | (T extends object ? T : any)) & MethodsOf<T> & (T extends symbol | object | Function ? T : any);
/** Numeric ref with coercion, primitive conversion hooks, and optional promise initialization. */
export declare const numberRef: (initial?: number | null | undefined | Promise<number>, behavior?: any) => refType<number>;
/** String ref with coercion, primitive conversion hooks, and optional promise initialization. */
export declare const stringRef: (initial?: string | null | undefined | Promise<string>, behavior?: any) => refType<string>;
/** Boolean ref with truthy/falsy coercion and optional promise initialization. */
export declare const booleanRef: (initial?: boolean | null | undefined | Promise<boolean>, behavior?: any) => refType<boolean>;
/** Generic ref wrapper for values that do not need one of the specialized primitive ref shapes. */
export declare const wrapRef: <T = any>(initial?: T | null | undefined | Promise<T>, behavior?: any) => observeValid<refType<T>>;
/**
 * Create a reactive reference to one property/slot of an observable source.
 *
 * WHY: this keeps duplex synchronization between the source slot and the
 * returned ref-like object while still behaving like a regular `value` ref.
 *
 * Supported sources:
 * - object / array: `src[srcProp]`
 * - Map / WeakMap: `src.get(srcProp)` / `src.set(srcProp, v)`
 * - Set / WeakSet: boolean membership of `srcProp` (`has` / `add` / `delete`)
 *
 * Also accepts `[map|set, key]` pair form (same shape as `affected()`).
 *
 * Set slot: present → the member key; absent → `null` (not a comparison bool).
 */
export declare const propRef: <T = any>(src: observeValid<T>, srcProp?: keyType | null, initial?: any, behavior?: any) => any;
/** Pick the most suitable ref implementation for the provided value type. */
export declare const $ref: <T = any>(typed: T | null | undefined | Promise<T>, behavior?: any) => (T extends object | Function | symbol ? observeValid<T> | refType<T> : refType<T>);
/** Public ref helper that can either wrap a value or target one specific property. */
export declare const ref: <T = any>(typed: T | null | undefined | Promise<T>, prop?: keyType | null, behavior?: any) => (T extends object | Function | symbol ? observeValid<T> | refType<T> : refType<T>) & (T extends symbol | object | Function ? T : any);
/** Backward-compatible alias for `ref()` when the source is a promise-like value. */
export declare const promised: (promise: any, behavior?: any) => any;
/** Schedule a callback only if the ref/value is currently truthy. */
export declare const triggerWithDelay: (ref: any, cb: Function, delay?: number) => ReturnType<typeof setTimeout> | undefined;
/** Create a deferred trigger behavior that aborts cleanly when the subscription is disposed. */
export declare const delayedBehavior: (delay?: number) => (cb: Function, [val]: [any], [sig]: [any]) => void;
/** Same as `delayedBehavior`, but invoke immediately when the delay gate is not needed. */
export declare const delayedOrInstantBehavior: (delay?: number) => (cb: Function, [val]: [any], [sig]: [any]) => void;
/** `function` (not `const`) so circular Mainline ↔ Primitives/Assigned init cannot TDZ in bundled output. */
export declare function observe<T = any>(target: T, stateName?: string): observeValid<T>;
/** Detect whether a value is already wrapped in the `object.ts` observable protocol. */
export declare const isObservable: (target: any) => boolean;
/** Re-enter the observable pipeline only when the target already carries observable metadata. */
export declare const recoverReactive: (target: any) => any;
//# sourceMappingURL=Primitives.d.ts.map