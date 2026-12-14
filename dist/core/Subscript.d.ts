import { type keyType } from "../wrap/Utils";
export type TriggerName = string | null;
export type TriggerFilterList = Iterable<string> | string | null | undefined;
export type AffectedOptions = {
    affectTypes?: TriggerFilterList;
    triggers?: TriggerFilterList;
    triggerImmediately?: boolean;
};
export type AffectedConfig = TriggerFilterList | AffectedOptions;
export type AffectedCallback = (value: any, name: keyType | null, oldValue?: any, trigger?: TriggerName, ...etc: any[]) => void;
export type EffectEvent = {
    source: any;
    target: any;
    value: any;
    prop: keyType | null;
    name: keyType | null;
    oldValue?: any;
    trigger?: TriggerName;
    args: any[];
};
export type EffectCallback = (event: EffectEvent) => void;
export type EffectOptions = AffectedOptions;
export type EffectConfig = TriggerFilterList | EffectOptions;
export type TriggerControl = {
    enable(types?: TriggerFilterList, cb?: () => any): any;
    disable(types?: TriggerFilterList, cb?: () => any): any;
    set(types: TriggerFilterList, enabled: boolean): void;
    with(types: TriggerFilterList, cb: () => any): any;
    without(types: TriggerFilterList, cb: () => any): any;
    isEnabled(trigger: TriggerName): boolean;
};
export declare const subscriptRegistry: any;
export declare const effectGlobally: (cb: EffectCallback, options?: EffectConfig) => (() => any) | undefined;
/** Ensure a target has a registry before reusing or returning a reactive handle. */
export declare const register: (what: any, handle: any) => any;
/** Wrap a raw target in a proxy backed by the provided handler, memoized per original object. */
export declare const wrapWith: (what: any, handle: any) => any;
export declare const normalizeTriggerName: (trigger?: TriggerName) => TriggerName;
export declare const normalizeTriggerFilter: (triggers?: TriggerFilterList) => Set<string>;
export declare const triggerFilterAllows: (triggers: TriggerFilterList | Set<string>, trigger: TriggerName) => boolean;
export declare const normalizeAffectedOptions: (options?: AffectedConfig) => {
    affectTypes: Set<string>;
    triggerImmediately: boolean;
};
export declare const normalizeEffectOptions: (options?: EffectConfig) => {
    affectTypes: Set<string>;
    triggerImmediately: boolean;
};
/** Central subscription registry with batched dispatch and Observable interoperability helpers. */
type Subscript = typeof Subscript;
declare const Subscript: any;
export { Subscript };
export default Subscript;
//# sourceMappingURL=Subscript.d.ts.map