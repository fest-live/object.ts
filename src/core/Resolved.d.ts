/**
 * FIND:promise-keyed
 * Reactive `resolved` operation: snapshot thenables via core combinators and emit `resolved`.
 */
import { type ResolvedMode } from "@fest-lib/core";
export type ResolvedOp = ((mode?: ResolvedMode) => Promise<any>) & {
    all(): Promise<any>;
    allSettled(): Promise<any>;
    allKeyed(): Promise<any>;
    allSettledKeyed(): Promise<any>;
    try(callbackOrValue: any, ...args: any[]): Promise<any>;
};
/** Snapshot a reactive target (or its raw source) with `all` / `allKeyed` / settled variants. */
export declare function resolved(target: any, mode?: ResolvedMode): Promise<any>;
/** Build `obj.resolved` / `$trigger.resolved` without making the proxy thenable. */
export declare function makeResolvedOp(target: any, emit?: boolean): ResolvedOp;
export declare function emitResolved(target: any, key: any, value: any, oldValue: any, op?: any): void;
/** Re-assign thenable fields through the live proxy so set + `resolved` share one path. */
export declare function bindExistingThenables(live: any, raw: any): any;
//# sourceMappingURL=Resolved.d.ts.map