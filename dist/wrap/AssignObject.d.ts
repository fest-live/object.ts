import { type keyType, type observeValid } from "./Utils";
/** Proxy handler that redirects `set` operations to the Fest assignment helper. */
export declare class AssignObjectHandler {
    constructor();
    deleteProperty(target: any, name: keyType): boolean;
    construct(target: any, args: any, newT: any): unknown;
    apply(target: any, ctx: any, args: any): unknown;
    has(target: any, prop: keyType): boolean;
    set(target: any, name: keyType, value: any): boolean;
    get(target: any, name: keyType, ctx: any): any;
}
/** Wrap an object in an assignment-aware proxy once, preserving the original-object lookup table. */
export declare const makeObjectAssignable: <Under = any>(obj: Under) => observeValid<Under>;
//# sourceMappingURL=AssignObject.d.ts.map