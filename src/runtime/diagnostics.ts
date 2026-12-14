/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/object.ts/src/runtime/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:object,diagnostics,debug,repair
 * WHY: object.ts keeps its registries on `globalThis` under `Symbol.for`
 *      keys. When two copies of the package load, or a registry is created
 *      but never used, the state is invisible — this module exposes it.
 * INVARIANT: the registries are read through their `Symbol.for` keys, so the
 *            diagnostic reports the SHARED state even across package copies.
 */

import {
    registerDiagnostics,
    type FestDiagnostic,
    type FestIssue,
    type FestRepairResult,
} from "@fest-lib/core";

const REGISTRY_KEY = Symbol.for("object.ts@subscriptRegistry");
const REACTIVE_PROPERTIES_KEY = Symbol.for("object.ts@reactiveProperties");
const REACTIVE_METHODS_KEY = Symbol.for("object.ts@reactiveMethods");
const GLOBAL_EFFECTS_KEY = Symbol.for("object.ts@globalEffectListeners");
const WRAPPED_KEY = Symbol.for("object.ts@wrapped");

const bag = (key: symbol): any => (globalThis as any)[key];

const diagnostic: FestDiagnostic = {
    package: "@fest-lib/object",

    check(): FestIssue[] {
        const issues: FestIssue[] = [];

        const registry = bag(REGISTRY_KEY);
        if (registry == null) {
            issues.push({
                code: "object.registry-missing",
                severity: "info",
                message: "The subscript registry is not created yet — nothing has been observed.",
            });
            return issues;
        }

        // Global effect listeners are never cleaned up automatically: a leak
        // that keeps firing after the owning view is gone.
        const globalEffects: Map<any, any> | undefined = bag(GLOBAL_EFFECTS_KEY);
        if (globalEffects instanceof Map && globalEffects.size > 0) {
            issues.push({
                code: "object.global-effects-registered",
                severity: "info",
                message:
                    `${globalEffects.size} global effect listener(s) are registered. ` +
                    "They fire for every trigger in the app — drop them with effectGlobally's disposer " +
                    "when the owning view unmounts.",
                detail: { count: globalEffects.size },
            });
        }

        return issues;
    },

    repair(): FestRepairResult {
        // object.ts has no self-healing state: every issue it reports needs a
        // decision from the caller (a disposer it does not own).
        return { fixed: [], failed: [] };
    },

    inspect(): Record<string, unknown> {
        const registry = bag(REGISTRY_KEY);
        const props = bag(REACTIVE_PROPERTIES_KEY);
        const methods = bag(REACTIVE_METHODS_KEY);
        const effects = bag(GLOBAL_EFFECTS_KEY);
        const wrapped = bag(WRAPPED_KEY);
        return {
            subscriptRegistry: registry instanceof WeakMap ? "present" : "missing",
            reactiveProperties: props instanceof WeakMap ? "present" : "missing",
            reactiveMethods: methods instanceof WeakMap ? "present" : "missing",
            wrappedProxies: wrapped instanceof WeakMap ? "present" : "missing",
            globalEffectListeners: effects instanceof Map ? effects.size : 0,
        };
    },
};

/** Register object.ts diagnostics. Called once from the package entry. */
export const installObjectDiagnostics = (): (() => void) => registerDiagnostics(diagnostic);

export { diagnostic as objectDiagnostic };
