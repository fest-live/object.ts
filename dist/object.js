import { $avoidTrigger as ce, $getValue as Ye, $triggerLock as Pe, Promised as qe, afterYield as st, bindCtx as q, callByAllProp as ut, callByProp as Rt, defaultByType as Pt, hasSchedulerYield as ot, hasValue as W, isArrayInvalidKey as le, isKeyType as B, isNotEqual as A, isPrimitive as T, isPromise as k, makeTriggerLess as Se, objectAssign as de, objectAssignNotEqual as xt, potentiallyAsync as Ve, potentiallyAsyncMap as Ue, registerDiagnostics as Et, resolved as xe, tryParseByHint as C } from "@fest-lib/core";
var Le = /* @__PURE__ */ Symbol.for("object.ts@subscriptRegistry"), It = /* @__PURE__ */ Symbol.for("object.ts@reactiveProperties"), Mt = /* @__PURE__ */ Symbol.for("object.ts@reactiveMethods"), Je = /* @__PURE__ */ Symbol.for("object.ts@globalEffectListeners"), kt = /* @__PURE__ */ Symbol.for("object.ts@wrapped"), F = (e) => globalThis[e], _t = {
  package: "@fest-lib/object",
  check() {
    const e = [];
    if (F(Le) == null)
      return e.push({
        code: "object.registry-missing",
        severity: "info",
        message: "The subscript registry is not created yet — nothing has been observed."
      }), e;
    const t = F(Je);
    return t instanceof Map && t.size > 0 && e.push({
      code: "object.global-effects-registered",
      severity: "info",
      message: `${t.size} global effect listener(s) are registered. They fire for every trigger in the app — drop them with effectGlobally's disposer when the owning view unmounts.`,
      detail: { count: t.size }
    }), e;
  },
  repair() {
    return {
      fixed: [],
      failed: []
    };
  },
  inspect() {
    const e = F(Le), t = F(It), r = F(Mt), n = F(Je), i = F(kt);
    return {
      subscriptRegistry: e instanceof WeakMap ? "present" : "missing",
      reactiveProperties: t instanceof WeakMap ? "present" : "missing",
      reactiveMethods: r instanceof WeakMap ? "present" : "missing",
      wrappedProxies: i instanceof WeakMap ? "present" : "missing",
      globalEffectListeners: n instanceof Map ? n.size : 0
    };
  }
}, $t = () => Et(_t);
Symbol.observable ||= /* @__PURE__ */ Symbol.for("observable");
Symbol.subscribe ||= /* @__PURE__ */ Symbol.for("subscribe");
Symbol.unsubscribe ||= /* @__PURE__ */ Symbol.for("unsubscribe");
var d = /* @__PURE__ */ Symbol.for("@value"), w = /* @__PURE__ */ Symbol.for("@extract"), N = /* @__PURE__ */ Symbol.for("@origin"), se = /* @__PURE__ */ Symbol.for("@registry"), U = /* @__PURE__ */ Symbol.for("@behavior"), z = /* @__PURE__ */ Symbol.for("@promise"), ft = /* @__PURE__ */ Symbol.for("@resolved"), ge = /* @__PURE__ */ Symbol.for("@trigger-less"), h = /* @__PURE__ */ Symbol.for("@trigger-lock"), Wt = /* @__PURE__ */ Symbol.for("@trigger-control"), _ = /* @__PURE__ */ Symbol.for("@trigger"), ue = /* @__PURE__ */ Symbol.for("@subscribe"), ct = /* @__PURE__ */ Symbol.for("@isNotEqual"), he = /* @__PURE__ */ Symbol.for("@realProp"), Qe = /* @__PURE__ */ new WeakMap(), ae = (e) => {
  const t = typeof e == "object" || typeof e == "function" ? e?.[w] ?? e : e, r = (n) => ae(n);
  return Array.isArray(t) ? t?.map?.(r) || Array.from(t || [])?.map?.(r) || [] : t instanceof Map || t instanceof WeakMap ? new Map(Array.from(t?.entries?.() || [])?.map?.(([n, i]) => [n, ae(i)])) : t instanceof Set || t instanceof WeakSet ? new Set(Array.from(t?.values?.() || [])?.map?.(r)) : t != null && typeof t == "function" || typeof t == "object" ? Object.fromEntries(Array.from(Object.entries(t || {}) || [])?.filter?.(([n]) => n != w && n != N && n != se)?.map?.(([n, i]) => [n, ae(i)])) : t;
}, zt = (e) => e?.[w] ?? e?.["@target"] ?? e, D = (e, t = !1) => {
  const r = e;
  if (T(e) || typeof e == "symbol") return e;
  if (e != null && (e instanceof WeakRef || "deref" in e && typeof e?.deref == "function") && (e = e?.deref?.()), e != null && (typeof e == "object" || typeof e == "function")) {
    e = zt(e);
    const n = t && W(e) && e?.value;
    if (n != null && (typeof n == "object" || typeof n == "function") && (e = n), r != e) return D(e, t);
  }
  return e;
}, ye = (e) => e != null && typeof e.then == "function", Vt = (e, t) => T(e) || typeof e == "function" ? t?.(e) : ye(e) ? e.then(t) : typeof e?.resolved == "function" ? Promise.resolve(e.resolved()).then(t) : e?.promise && ye(e.promise) ? e.promise.then(t) : e?.[z] && ye(e[z]) ? e[z].then(t) : t?.(e), Xe = /* @__PURE__ */ new WeakMap(), Ct = new FinalizationRegistry((e) => {
  e?.forEach?.((t) => t?.());
});
function M(e, t, r) {
  if (!(!r || typeof r != "function" || typeof e != "object" && typeof e != "function"))
    if (t == Symbol.dispose) {
      const n = e?.[w] ?? e;
      Xe?.getOrInsertComputed?.(n, () => {
        const i = /* @__PURE__ */ new Set();
        return (typeof n == "object" || typeof n == "function") && (Ct.register(n, i), Xe.set(n, i), n[Symbol.dispose] ??= () => i.forEach((s) => {
          s?.();
        })), i;
      })?.add?.(r);
    } else e[t] = function(...n) {
      const i = e?.[t];
      typeof i == "function" && i.apply(this, n), r.apply(this, n);
    };
}
var te = (e) => {
  if (typeof e != "string" || e === "") return !1;
  const t = Number(e);
  return Number.isInteger(t) && t >= 0 && String(t) === e;
};
function _r(e = [], t = {}) {
  let r = /* @__PURE__ */ new Set();
  const n = (l, o, f) => {
    t.onDuplicate?.({
      value: l,
      via: o,
      index: f
    });
  };
  if (e instanceof Set) r = e;
  else for (const l of e) {
    if (r.has(l)) {
      n(l, "push");
      continue;
    }
    r.add(l);
  }
  const i = () => Array.from(r), s = (l) => {
    r.clear();
    for (const o of l) r.add(o);
  }, u = {
    push: (...l) => {
      let o = r.size;
      for (const f of l) {
        if (r.has(f)) {
          n(f, "push");
          continue;
        }
        r.add(f), o++;
      }
      return o;
    },
    pop: () => {
      const l = i();
      if (!l.length) return;
      const o = l[l.length - 1];
      return r.delete(o), o;
    },
    shift: () => {
      const l = r.values().next();
      if (l.done) return;
      const o = l.value;
      return r.delete(o), o;
    },
    unshift: (...l) => {
      if (!l.length) return r.size;
      const o = i(), f = [];
      for (const y of l) {
        if (o?.includes?.(y) || f?.includes?.(y)) {
          n(y, "unshift", 0);
          continue;
        }
        f.push(y);
      }
      if (!f.length) return o.length;
      const c = [...f, ...o];
      return s(c), c.length;
    },
    splice: (l, o, ...f) => {
      const c = i(), y = Math.min(Math.max(l, 0), c.length), p = o === void 0 ? c.length - y : Math.max(0, Math.min(o, c.length - y)), g = c.splice(y, p);
      let b = y;
      for (const O of f) {
        if (c?.includes?.(O)) {
          n(O, "splice", b);
          continue;
        }
        c.splice(b++, 0, O);
      }
      return s(c), g;
    },
    includes: (l) => r.has(l),
    indexOf: (l) => i().indexOf(l),
    clear: () => {
      r.clear();
    },
    delete: (l) => r.delete(l),
    toArray: () => i(),
    toSet: () => new Set(r),
    [Symbol.iterator]: () => r[Symbol.iterator]()
  };
  return new Proxy(u, {
    get: (l, o) => {
      if (o === "length") return r.size;
      if (te(o)) return i()[Number(o)];
      const f = u[o];
      return f;
    },
    set: (l, o, f) => {
      if (o === "length") {
        if (typeof f != "number" || !Number.isFinite(f) || f < 0) throw new RangeError("length must be a finite non-negative number");
        const c = Math.floor(f);
        if (c >= r.size) return !0;
        const y = i().slice(0, c);
        return s(y), !0;
      }
      if (te(o)) {
        const c = i(), y = Number(o);
        if (y > c.length) return !0;
        const p = f;
        if (y < c.length) {
          const g = c[y];
          if (Object.is(g, p)) return !0;
          if (c.some((b, O) => O !== y && Object.is(b, p)))
            return n(p, "set", y), !0;
          c[y] = p;
        } else {
          if (c?.includes?.(p))
            return n(p, "set", y), !0;
          c.push(p);
        }
        return s(c), !0;
      }
      return Reflect.set(u, o, f);
    },
    deleteProperty: (l, o) => {
      if (o === "length") return !1;
      if (te(o)) {
        const f = i(), c = Number(o);
        return c >= f.length || (f.splice(c, 1), s(f)), !0;
      }
      return Reflect.deleteProperty(u, o);
    },
    ownKeys: () => {
      const l = [];
      let o = 0;
      for (const f of r) l.push(String(o++));
      return l.push("length"), l;
    },
    getOwnPropertyDescriptor: (l, o) => {
      if (o === "length") return {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: r.size
      };
      if (te(o)) {
        const f = i(), c = Number(o);
        return c >= f.length ? void 0 : {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          value: f[c]
        };
      }
      return Reflect.getOwnPropertyDescriptor(u, o);
    },
    has: (l, o) => {
      if (o === "length") return !0;
      if (te(o)) {
        const f = Number(o);
        return f >= 0 && f < r.size;
      }
      return o in u;
    }
  });
}
var Dt = class {
  constructor() {
  }
  deleteProperty(e, t) {
    return Reflect.deleteProperty(e, t);
  }
  construct(e, t, r) {
    return Reflect.construct(e, t, r);
  }
  apply(e, t, r) {
    return Reflect.apply(e, t, r);
  }
  has(e, t) {
    return Reflect.has(e, t);
  }
  set(e, t, r) {
    return de(e, r, t), !0;
  }
  get(e, t, r) {
    return typeof t == "symbol" ? e?.[t] ?? e : Reflect.get(e, t, r);
  }
}, $r = (e) => {
  if (e?.[N] || Qe.has(e)) return e;
  const t = new Proxy(e, new Dt());
  return Qe.set(t, e), t;
}, at = /* @__PURE__ */ Symbol.for("object.ts@withUnsub");
globalThis[at] ??= /* @__PURE__ */ new WeakMap();
var Nt = globalThis[at], jt = (e, t, r) => Nt.getOrInsert(e, () => {
  const n = t?.deref?.();
  n?.affected?.(r);
  const i = e?.complete?.bind?.(e), s = () => {
    const u = i?.();
    return n?.unaffected?.(r), u;
  };
  return e.complete = s, {
    unaffected: s,
    [Symbol.dispose]: s,
    [Symbol.asyncDispose]: s
  };
}), yt = /* @__PURE__ */ Symbol.for("object.ts@subscriptRegistry");
globalThis[yt] ??= /* @__PURE__ */ new WeakMap();
var S = globalThis[yt] ??= /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ Symbol.for("object.ts@globalEffectListeners");
globalThis[dt] ??= /* @__PURE__ */ new Map();
var pe = globalThis[dt], Ze = (e, t = ["*"]) => {
  if (e == null || typeof e != "function") return;
  const r = gt(t);
  return pe.set(e, r.affectTypes), () => pe.delete(e);
}, ht = /* @__PURE__ */ Symbol.for("object.ts@wrapped");
globalThis[ht] ??= /* @__PURE__ */ new WeakMap();
var Kt = globalThis[ht], Bt = (e, t) => {
  const r = e?.[w] ?? e;
  let n = S.get(r);
  return n ? n.bindSource(r) : (n = new Ft(r), S.set(r, n)), t;
}, fe = (e, t) => (e = D(e?.[w] ?? e), typeof e == "symbol" || !(typeof e == "object" || typeof e == "function") || e == null ? e : Kt.getOrInsertComputed(e, () => new Proxy(e, Bt(e, t)))), re = /* @__PURE__ */ Symbol.for("@allProps"), pt = /* @__PURE__ */ new Set(["*", "all"]), Ce = /* @__PURE__ */ new Map([
  ["set", ["setter", "@set"]],
  ["add", ["@add"]],
  ["delete", ["@delete"]],
  ["invalidate", ["@invalidate"]],
  ["manual", ["@manual"]],
  ["custom", ["@custom"]],
  ["resolved", ["@resolved"]],
  ["setAll", ["@setAll"]],
  ["addAll", ["@addAll"]],
  ["deleteAll", ["@deleteAll", "@clear"]]
]), vt = /* @__PURE__ */ Symbol.for("object.ts@triggerCanonicalNames");
globalThis[vt] ??= new Map(Array.from(Ce.entries()).flatMap(([e, t]) => t.map((r) => [r, e])));
var Gt = globalThis[vt], oe = (e = "set") => {
  if (e == null) return e;
  const t = String(e || "set");
  return Gt.get(t) ?? t;
}, bt = (e) => {
  const t = e == null ? "all" : String(oe(e) ?? "all");
  return [t, ...Ce.get(t) ?? []];
}, et = (e = ["*"]) => new Set([...Q(e)].flatMap((t) => [t, ...Ce.get(t) ?? []])), Q = (e = ["*"]) => {
  const t = typeof e == "string" ? [e] : Array.from(e ?? ["*"]), r = new Set(t.map((n) => {
    const i = String(n || "*");
    return pt.has(i) ? i : String(oe(i) ?? i);
  }));
  return r.size ? r : /* @__PURE__ */ new Set(["*"]);
}, J = (e, t) => {
  const r = e instanceof Set ? e : Q(e);
  return [...pt].some((n) => r.has(n)) || bt(t).some((n) => r.has(n));
}, St = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), me = (e = ["*"]) => {
  if (St(e)) return {
    affectTypes: Q(e.affectTypes ?? e.triggers ?? ["*"]),
    triggerImmediately: e.triggerImmediately !== !1
  };
  const t = Q(e);
  return {
    affectTypes: t,
    triggerImmediately: J(t, "initial")
  };
}, gt = (e = ["*"]) => St(e) ? {
  affectTypes: Q(e.affectTypes ?? e.triggers ?? ["*"]),
  triggerImmediately: e.triggerImmediately === !0
} : {
  affectTypes: Q(e),
  triggerImmediately: !1
}, mt = /* @__PURE__ */ Symbol.for("object.ts@Subscript");
globalThis[mt] ??= class {
  compatible;
  #r;
  #e;
  #t = /* @__PURE__ */ new WeakSet();
  #o;
  #f;
  #l = /* @__PURE__ */ new Set();
  #n = /* @__PURE__ */ new Set();
  #c;
  #a = /* @__PURE__ */ new Map();
  #i = /* @__PURE__ */ new Map();
  #s = !1;
  constructor(t) {
    this.#r = t, this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new WeakSet(), this.#c = {
      enable: (i = ["*"], s) => s ? this.withTriggers(i, !0, s) : this.setTriggersEnabled(i, !0),
      disable: (i = ["*"], s) => s ? this.withTriggers(i, !1, s) : this.setTriggersEnabled(i, !1),
      set: (i, s) => this.setTriggersEnabled(i, s),
      with: (i, s) => this.withTriggers(i, !0, s),
      without: (i, s) => this.withTriggers(i, !1, s),
      isEnabled: (i) => this.isTriggerEnabled(i)
    }, this.#f = { next: (i) => {
      i && (Array.isArray(i) ? this.#u(...i) : this.#u(i));
    } };
    const r = new WeakRef(this), n = function(i) {
      const s = i?.next?.bind?.(i);
      return jt(i, r, s);
    };
    this.#o = typeof Observable < "u" ? new Observable(n) : null, this.compatible = () => this.#o;
  }
  bindSource(t) {
    return this.#r ??= t, this;
  }
  $safeExec(t, ...r) {
    if (!(!t || this.#t.has(t))) {
      this.#t.add(t);
      try {
        const n = t(...r);
        if (n && typeof n.then == "function") {
          n.catch(console.warn);
          return;
        }
        return n;
      } catch (n) {
        console.warn(n);
      } finally {
        this.#t.delete(t);
      }
    }
  }
  #u(t, r = null, n, i = "all", ...s) {
    i = oe(i) ?? i;
    const u = this.#e;
    if (u?.size)
      for (const [l, o] of u.entries()) (o.prop === t || o.prop === re || o.prop === null) && J(o.triggers, i) && this.$safeExec(l, r, t, n, i, ...s);
    if (pe.size) {
      const l = {
        source: this.#r,
        target: this.#r,
        value: r,
        prop: t,
        name: t,
        oldValue: n,
        trigger: i,
        args: s
      };
      for (const [o, f] of pe.entries()) J(f, i) && this.$safeExec(o, l);
    }
  }
  wrap(t) {
    return Array.isArray(t) ? fe(t, this) : t;
  }
  get triggerControl() {
    return this.#c;
  }
  isTriggerEnabled(t) {
    return !J(this.#n, "all") && !bt(t).some((r) => this.#n.has(r));
  }
  setTriggersEnabled(t = ["*"], r = !0) {
    const n = et(t);
    for (const i of n) r ? this.#n.delete(i) : this.#n.add(i);
  }
  withTriggers(t, r, n) {
    const i = [...et(t)], s = new Map(i.map((l) => [l, this.#n.has(l)])), u = () => {
      s.forEach((l, o) => {
        l ? this.#n.add(o) : this.#n.delete(o);
      });
    };
    this.setTriggersEnabled(i, r);
    try {
      const l = n?.();
      return l && typeof l.finally == "function" ? l.finally(u) : (u(), l);
    } catch (l) {
      throw u(), l;
    }
  }
  affected(t, r, n = ["*"]) {
    if (t == null || typeof t != "function") return;
    const i = me(n);
    return this.#e.set(t, {
      prop: r || re,
      triggers: i.affectTypes
    }), () => this.unaffected(t, r || re);
  }
  unaffected(t, r) {
    if (t != null && typeof t == "function") {
      const n = this.#e, i = n?.get(t);
      if (i && (i.prop == r || r == null || r == re))
        return n.delete(t), () => this.affected(t, r || re, i.triggers);
    }
    return this.#e.clear();
  }
  trigger(t, r, n, i = "set", ...s) {
    if (typeof t == "symbol" || (i === void 0 && (i = "set"), i = oe(i) ?? i, !this.isTriggerEnabled(i))) return;
    const u = `${i ?? "all"}`;
    let l = this.#i.get(t);
    if (l || (l = /* @__PURE__ */ new Map(), this.#i.set(t, l)), l.set(u, [
      t,
      r,
      n,
      i,
      s
    ]), this.#s) return;
    this.#s = !0, ((f) => ot() ? st(f) : queueMicrotask(f))?.(() => {
      this.#s = !1;
      const f = this.#i;
      this.#i = /* @__PURE__ */ new Map();
      for (const [c, y] of f)
        if (!(c != null && this.#l.has(c))) {
          c != null && this.#l.add(c);
          try {
            for (const [, p] of y) {
              const [g, b, O, I, v] = p;
              try {
                this.#u(g, b, O, I, ...v ?? []);
              } catch (R) {
                console.warn(R);
              }
            }
          } finally {
            c != null && this.#l.delete(c);
          }
        }
    });
  }
  get iterator() {
    return this.#f;
  }
};
var Ft = globalThis[mt], De = (e) => {
  const t = D(e);
  return t?.[w] ?? t;
};
function tt(e, t = "all") {
  const r = De(e);
  return k(r) ? xe(r, t) : k(r?.[z]) ? xe(r[z], t) : xe(r ?? e, t);
}
function wt(e, t = !1) {
  const r = ((n = "all") => {
    const i = tt(e, n);
    return t ? i.then((s) => {
      const u = De(e), l = u?.realProp ?? (u && "value" in u ? "value" : null);
      return S.get(u)?.trigger?.(l, s, void 0, "resolved"), s;
    }) : i;
  });
  return r.all = () => r("all"), r.allSettled = () => r("settled"), r.allKeyed = () => r("all"), r.allSettledKeyed = () => r("settled"), r.try = (n, ...i) => Promise.try(n, ...i).then((s) => tt(s ?? e, "all")), r;
}
function X(e, t, r, n, i = "resolved") {
  const s = De(e) ?? e;
  S.get(s)?.trigger?.(t, r, n, i);
}
function Ne(e, t) {
  if (e == null || t == null) return e;
  if (Array.isArray(t))
    return t.forEach((r, n) => {
      k(r) && (e[n] = r);
    }), e;
  if (t instanceof Map) {
    for (const [r, n] of t.entries()) k(n) && e.set(r, n);
    return e;
  }
  if (t instanceof Set) return e;
  for (const r of Reflect.ownKeys(t)) {
    if (r == w || r == z || r == ft || !Object.getOwnPropertyDescriptor(t, r)?.enumerable) continue;
    const n = t[r];
    k(n) && (e[r] = n);
  }
  return e;
}
var Ht = /* @__PURE__ */ Symbol.for("object.ts@__safeGetGuard"), Yt = /* @__PURE__ */ Symbol.for("object.ts@reactiveProperties"), _e = globalThis[Yt] ??= /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ Symbol.for("object.ts@reactiveMethods"), zr = globalThis[qt] ??= /* @__PURE__ */ new WeakMap();
function rt(e, t) {
  let r = _e.get(e);
  r || _e.set(e, r = /* @__PURE__ */ new Set()), r.add(t);
}
function At(e, t) {
  for (let r = e; r; r = Reflect.getPrototypeOf(r)) if (_e.get(r)?.has(t)) return !0;
  return !1;
}
function nt(e, t, r, n, i, s = "set") {
  const u = S.get(e) ?? S.get(t), l = $e(e, r);
  (a(e, ct) ?? A)(n, i) && u?.trigger?.(l, i, n, s), k(i) && X(e, l, i, n);
}
function Z(e, t, r) {
  const n = Reflect.getOwnPropertyDescriptor(e, t);
  if (!n || !n.configurable || "value" in n && n.writable === !1) return !1;
  if (At(e, t)) return !0;
  if ("value" in n) {
    const l = n.value, o = /* @__PURE__ */ new WeakMap();
    o.set(e, l);
    const f = Reflect.defineProperty(e, t, {
      enumerable: n.enumerable,
      configurable: !0,
      get() {
        return o.has(this) ? o.get(this) : l;
      },
      set(c) {
        const y = o.has(this) ? o.get(this) : l;
        o.set(this, c), nt(this, e, t, y, c);
      }
    });
    return f && rt(e, t), f;
  }
  if (!n.set) return !1;
  const i = /* @__PURE__ */ new WeakMap(), s = {
    ...n,
    configurable: !0,
    enumerable: n.enumerable,
    set: function(l) {
      const o = n.get ? n.get.call(this) : i.get(this);
      n.set.call(this, l);
      const f = n.get ? n.get.call(this) : l;
      n.get || i.set(this, f), nt(this, e, t, o, f);
    }
  };
  n.get && (s.get = function() {
    return n.get.call(this);
  }), r !== void 0 && typeof r < "u" && i.set(e, r);
  const u = Reflect.defineProperty(e, t, s);
  return u && rt(e, t), u;
}
var Ut = /* @__PURE__ */ new Set([
  Symbol.toStringTag,
  Symbol.iterator,
  Symbol.asyncIterator,
  Symbol.toPrimitive,
  "toString",
  "valueOf",
  "inspect",
  "constructor",
  "__proto__",
  "prototype",
  "then",
  "catch",
  "finally",
  "next"
]), ne = (e, t) => {
  if (!Ut.has(t)) return null;
  const r = a(e, t);
  return typeof r == "function" ? q(e, r) : r;
}, x = globalThis[Ht] ??= /* @__PURE__ */ new WeakMap();
function Lt(e, t) {
  let r = !0;
  try {
    x?.getOrInsert?.(e, /* @__PURE__ */ new Set())?.add?.(t), x?.get?.(e)?.has?.(t) && (r = !0), r = typeof Reflect.getOwnPropertyDescriptor(e, t)?.get == "function";
  } catch {
    r = !0;
  } finally {
    x?.get?.(e)?.delete?.(t);
  }
  return r;
}
var Y = (e, t) => {
  if (T(e)) return e;
  const r = a(e, t);
  if (r == null && t != "value") {
    const n = a(e, "value");
    return n != null && !T(n) ? Y(n, t) : r;
  } else if (t == "value" && r != null && !T(r) && typeof r != "function") return Y(r, t) ?? r ?? e;
  return r ?? e;
}, Jt = (e, t, r) => {
  if (e == null) return !1;
  let n = __safeSetGuard?.getOrInsert?.(e, /* @__PURE__ */ new Set());
  return n?.has?.(t) ? !1 : (n?.add?.(t), Reflect.set(e, t, r));
}, a = (e, t, r) => {
  let n;
  if (e == null) return e;
  let i = x?.getOrInsert?.(e, /* @__PURE__ */ new Set());
  if (i?.has?.(t)) return null;
  if (!Lt(e, t)) n ??= Reflect.get(e, t, r ?? e);
  else {
    i?.add?.(t);
    try {
      n = Reflect.get(e, t, r ?? e);
    } catch {
      n = void 0;
    } finally {
      i.delete(t), i?.size === 0 && x?.delete?.(e);
    }
  }
  return typeof n == "function" ? q(e, n) : n;
}, V = (e, t) => Object.prototype.hasOwnProperty.call(e, t), Ee = (e, t = !1) => !!e && typeof e == "object" && !Array.isArray(e) && (V(e, "key") || V(e, "name") || V(e, "oldValue") || V(e, "old") || V(e, "op") || V(e, "trigger") || t && V(e, "value")), G = (e, t, r) => V(e, t) ? e[t] : t == "oldValue" && V(e, "old") ? e.old : r(), we = (e, t = "manual") => oe(e.trigger ?? e.op ?? t), Qt = (e) => typeof e == "string" || typeof e == "number" || typeof e == "symbol", ve = (e) => {
  const t = a(e, he) ?? a(e, "realProp");
  return Qt(t) ? t : null;
}, $e = (e, t) => t == "value" ? ve(e) ?? t : t, Xt = (e, t) => {
  const r = ve(e);
  return r != null && t == r ? a(e, "value") ?? a(e, d) ?? a(e, t) : t == null ? void 0 : a(e, t);
}, Ae = (e, t, r) => {
  const n = (s, u, l) => (Ee(u) || (l ??= u), t(Ee(s) ? s : Ee(u, !0) ? {
    key: s,
    trigger: l,
    ...u
  } : {
    key: s,
    trigger: l ?? u
  })), i = e?.triggerControl;
  return i && Object.assign(n, i), n.custom = (s, u, l, o) => n({
    key: u,
    trigger: s,
    value: l,
    oldValue: o
  }), r != null && (n.resolved = wt(r, !0)), n;
}, Oe = (e, t, r) => {
  if (e == null || T(e)) return e;
  if (([
    "deref",
    "bind",
    "@target",
    N,
    w,
    se
  ].indexOf(t) < 0 ? a(e, t)?.bind?.(e) : null) != null) return null;
  if ([w, N].indexOf(t) >= 0) return a(e, t) ?? e;
  if (t == d) return a(e, t) ?? a(e, "value");
  if (t == se) return r;
  if (t == ft || t == "resolved" && !Object.prototype.hasOwnProperty.call(e, "resolved")) return wt(e);
  if (t == Wt) return r?.triggerControl;
  if (t == Symbol.observable) return r?.compatible;
  if (t == Symbol.subscribe) return (n, i, s) => m(i != null ? [e, i] : e, n, s);
  if (t == Symbol.iterator || t == Symbol.asyncIterator) return a(e, t);
  if (t == Symbol.dispose) return (n) => {
    a(e, Symbol.dispose)?.(n), ke(n != null ? [e, n] : e);
  };
  if (t == Symbol.asyncDispose) return (n) => {
    a(e, Symbol.asyncDispose)?.(n), ke(n != null ? [e, n] : e);
  };
  if (t == Symbol.unsubscribe) return (n) => ke(n != null ? [e, n] : e);
  if (typeof t == "symbol" && (t in e || a(e, t) != null)) return a(e, t);
}, Te = (e, t, r) => {
  if (t == "subscribe") return r?.compatible?.[t] ?? ((n) => {
    if (typeof n == "function") return m(e, n);
    if ("next" in n && n?.next != null) {
      const i = m(e, n?.next), s = n?.complete;
      return n.complete = (...u) => (i?.(), s?.(...u)), n.complete;
    }
  });
}, Zt = class {
  #r;
  #e;
  #t;
  constructor(e, t, r) {
    this.#r = e, this.#e = t, this.#t = r;
  }
  get(e, t, r) {
    const n = ne(e, t);
    return n ?? Reflect.get(e, t, r);
  }
  apply(e, t, r) {
    let n = [], i = [], s = [], u = [...this.#e], l = -1;
    const o = Reflect.apply(e, t || this.#e, r);
    if (this.#t?.[h])
      return Array.isArray(o) ? We(o) : o;
    switch (this.#r) {
      case "push":
        l = u?.length, n = r;
        break;
      case "unshift":
        l = 0, n = r;
        break;
      case "pop":
        l = u?.length - 1, u.length > 0 && (i = [u[l]]);
        break;
      case "shift":
        l = 0, u.length > 0 && (i = [u[l]]);
        break;
      case "splice":
        l = r[0];
        for (let c = 0; c < Math.max(u.length, this.#e.length); c++) {
          const y = u[c], p = this.#e[c];
          p === void 0 && c >= this.#e.length ? i.push(y) : y === void 0 && c >= u.length ? s.push([
            c,
            p,
            void 0,
            !1
          ]) : A(y, p) && s.push([
            c,
            p,
            y,
            !0
          ]);
        }
        break;
      case "sort":
      case "fill":
      case "reverse":
      case "copyWithin":
        l = 0;
        for (let c = 0; c < u.length; c++) A(u[c], this.#e[c]) && s.push([
          l + c,
          this.#e[c],
          u[c],
          !0
        ]);
        break;
      case "set":
        l = r[1], s.push([
          l,
          r[0],
          u?.[l],
          l in u
        ]);
    }
    const f = S.get(this.#e);
    return n?.length == 1 ? f?.trigger?.(l, n[0], null, "add") : n?.length > 1 && (f?.trigger?.(l, n, null, "addAll"), n.forEach((c, y) => f?.trigger?.(l + y, c, null, "add"))), s?.length == 1 ? f?.trigger?.(s[0]?.[0] ?? l, s[0]?.[1], s[0]?.[2], s[0]?.[3] === !1 ? "add" : "set") : s?.length > 1 && (f?.trigger?.(l, s, u, "setAll"), s.forEach((c, y) => f?.trigger?.(c?.[0] ?? l + y, c?.[1], c?.[2], c?.[3] === !1 ? "add" : "set"))), i?.length == 1 ? f?.trigger?.(l, null, i[0], "delete") : i?.length > 1 && (f?.trigger?.(l, null, i, "deleteAll"), i.forEach((c, y) => f?.trigger?.(l + y, null, c, "delete"))), o == e ? new Proxy(o, this.#t) : Array.isArray(o) ? We(o) : o;
  }
}, er = (e, t, r, n) => {
  const i = Number.isInteger(r) && Number.isInteger(n) && n < r ? t.slice(n, r) : [];
  if (!e[h] && r !== n) {
    const s = S.get(t);
    i.length === 1 ? s?.trigger?.(n, null, i[0], "delete") : i.length > 1 && (s?.trigger?.(n, null, i, "deleteAll"), i.forEach((l, o) => s?.trigger?.(n + o, null, l, "delete")));
    const u = Number.isInteger(r) && Number.isInteger(n) && n > r ? n - r : 0;
    if (u === 1) s?.trigger?.(r, void 0, null, "add");
    else if (u > 1) {
      const l = Array(u).fill(void 0);
      s?.trigger?.(r, l, null, "addAll"), l.forEach((o, f) => s?.trigger?.(r + f, void 0, null, "add"));
    }
  }
}, tr = class {
  [h];
  constructor() {
  }
  has(e, t) {
    return Reflect.has(e, t);
  }
  get(e, t, r) {
    const n = ne(e, t);
    if (n != null) return n;
    if ([
      w,
      N,
      "@target",
      "deref"
    ].indexOf(t) >= 0 && a(e, t) != null && a(e, t) != e) return typeof a(e, t) == "function" ? a(e, t)?.bind?.(e) : a(e, t);
    const i = S?.get?.(e), s = Oe(e, t, i);
    if (s != null) return s;
    const u = Te(e, t, i);
    if (u != null) return u;
    if (t == ge) return Se.call(this, this);
    if (t == _) return Ae(i, (o) => {
      const f = o.key ?? o.name ?? 0, c = G(o, "value", () => a(e, f)), y = G(o, "oldValue", () => {
      });
      return i?.trigger?.(f, c, y, we(o, "manual"));
    }, e);
    if (t == "@target" || t == w) return e;
    if (t == "x") return () => e?.x ?? e?.[0];
    if (t == "y") return () => e?.y ?? e?.[1];
    if (t == "z") return () => e?.z ?? e?.[2];
    if (t == "w") return () => e?.w ?? e?.[3];
    if (t == "r") return () => e?.r ?? e?.[0];
    if (t == "g") return () => e?.g ?? e?.[1];
    if (t == "b") return () => e?.b ?? e?.[2];
    if (t == "a") return () => e?.a ?? e?.[3];
    const l = a(e, t) ?? (t == "value" ? a(e, d) : null);
    return typeof l == "function" ? new Proxy(typeof l == "function" ? l?.bind?.(e) : l, new Zt(t, e, this)) : l;
  }
  set(e, t, r) {
    if (typeof t != "symbol" && Number.isInteger(parseInt(t)) && (t = parseInt(t) ?? t), t == h && r)
      return this[h] = !!r, !0;
    if (t == h && !r)
      return delete this[h], !0;
    const n = k(r);
    return Ve(r, (i) => {
      const s = a(e, t), u = [
        "x",
        "y",
        "z",
        "w"
      ], l = [
        "r",
        "g",
        "b",
        "a"
      ], o = u.indexOf(t), f = l.indexOf(t);
      let c = !1;
      return o >= 0 ? c = Reflect.set(e, o, i) : f >= 0 ? c = Reflect.set(e, f, i) : c = Reflect.set(e, t, i), t == "length" && A(s, i) && er(this, e, s, i), !this[h] && typeof t != "symbol" && (A(s, i) && S?.get?.(e)?.trigger?.(t, i, s, "set"), n && X(e, t, i, s)), c;
    });
  }
  deleteProperty(e, t) {
    if (typeof t != "symbol" && Number.isInteger(parseInt(t)) && (t = parseInt(t) ?? t), t == h)
      return delete this[h], !0;
    const r = a(e, t), n = Reflect.deleteProperty(e, t);
    return !this[h] && t != "length" && t != h && typeof t != "symbol" && r != null && S.get(e)?.trigger?.(t, t, r, "delete"), n;
  }
}, rr = class {
  [h];
  constructor() {
  }
  get(e, t, r) {
    if ([
      w,
      N,
      "@target",
      "deref",
      "then",
      "catch",
      "finally"
    ].indexOf(t) >= 0 && a(e, t) != null && a(e, t) != e) return typeof a(e, t) == "function" ? q(e, a(e, t)) : a(e, t);
    const n = S.get(e) ?? S.get(a(e, "value") ?? e), i = Oe(e, t, n);
    if (i != null) return i;
    a(e, t) == null && t != "value" && W(e) && a(e, "value") != null && (typeof a(e, "value") == "object" || typeof a(e, "value") == "function") && a(a(e, "value"), t) != null && (e = a(e, "value") ?? e);
    const s = Te(e, t, n);
    return s ?? (t == ge ? Se.call(this, this) : t == _ ? Ae(n, (u) => {
      const l = $e(e, u.key ?? u.name ?? ve(e) ?? "value"), o = G(u, "oldValue", () => l == "value" || l == ve(e) ? a(e, d) : void 0), f = G(u, "value", () => Xt(e, l));
      return n?.trigger?.(l, f, o, we(u, "manual"));
    }, e) : t == Symbol.toPrimitive ? (u) => {
      const l = Y(e, t);
      return a(l, t) ? a(l, t)?.(u) : T(l) ? C(l, u) : T(a(l, "value")) ? C(a(l, "value"), u) : C(a(l, "value") ?? l, u);
    } : t == Symbol.toStringTag ? () => {
      const u = Y(e, t);
      return a(u, t) ? a(u, t)?.() : T(u) ? String(u ?? "") || "" : T(a(u, "value")) ? String(a(u, "value") ?? "") || "" : String(a(u, "value") ?? u ?? "") || "";
    } : t == "toString" ? () => {
      const u = Y(e, t);
      return a(u, t) ? a(u, t)?.() : a(u, Symbol.toStringTag) ? a(u, Symbol.toStringTag)?.() : T(u) ? String(u ?? "") || "" : T(a(u, "value")) ? String(a(u, "value") ?? "") || "" : String(a(u, "value") ?? u ?? "") || "";
    } : t == "valueOf" ? () => {
      const u = Y(e, t);
      return a(u, t) ? a(u, t)?.() : a(u, Symbol.toPrimitive) ? a(u, Symbol.toPrimitive)?.() : T(u) ? u : T(a(u, "value")) ? a(u, "value") : a(u, "value") ?? u;
    } : typeof t == "symbol" && (t in e || a(e, t) != null) ? a(e, t) : Y(e, t));
  }
  apply(e, t, r) {
    return Reflect.apply(e?.[/* @__PURE__ */ Symbol.for("@@apply")]?.bind?.(e?.[/* @__PURE__ */ Symbol.for("@@apply")] ?? e) ?? e, t, r);
  }
  ownKeys(e) {
    return Reflect.ownKeys(e);
  }
  construct(e, t, r) {
    return Reflect.construct(e, t, r);
  }
  isExtensible(e) {
    return Reflect.isExtensible(e);
  }
  getOwnPropertyDescriptor(e, t) {
    let r;
    try {
      x?.getOrInsert?.(e, /* @__PURE__ */ new Set())?.add?.(t), x?.get?.(e)?.has?.(t) && (r = void 0), r = Reflect.getOwnPropertyDescriptor(e, t);
    } catch {
      r = void 0;
    } finally {
      x?.get?.(e)?.delete?.(t);
    }
    return r;
  }
  has(e, t) {
    return t in e;
  }
  set(e, t, r) {
    const n = ne(e, t);
    return n ?? Ve(r, (i) => {
      const s = ne(i, t);
      if (s != null) return s;
      if (t == h && r)
        return this[h] = !!r, !0;
      if (t == h && !r)
        return delete this[h], !0;
      const u = e;
      if (a(e, t) == null && t != "value" && W(e) && a(e, "value") != null && (typeof a(e, "value") == "object" || typeof a(e, "value") == "function") && a(a(e, "value"), t) != null && (e = a(e, "value") ?? e), typeof t == "symbol" && !(a(e, t) != null && t in e)) return;
      const l = $e(e, t), o = t == "value" ? a(e, d) ?? a(e, t) : a(e, t);
      e[t] = i;
      const f = a(e, t) ?? i;
      if (!this[h] && typeof t != "symbol" && !At(u, t)) {
        const c = S.get(e) ?? S.get(u);
        (a(e, ct) ?? A)?.(o, f) && c?.trigger?.(l, i, o), k(r) && X(u, l, i, o);
      }
      return !0;
    });
  }
  defineProperty(e, t, r) {
    const n = ne(e, t);
    if (n != null) return n;
    if (t == h && r.value)
      return this[h] = !!r.value, !0;
    if (t == h && !r.value)
      return delete this[h], !0;
    if (a(e, t) == null && t != "value" && W(e) && a(e, "value") != null && (typeof a(e, "value") == "object" || typeof a(e, "value") == "function") && a(a(e, "value"), t) != null && (e = a(e, "value") ?? e), r.get == null && r.set == null) return Reflect.defineProperty(e, t, r);
    const i = a(e, t), s = Reflect.defineProperty(e, t, {
      get: r.get,
      set: r.set,
      enumerable: r.enumerable ?? !0,
      configurable: r.configurable ?? !0
    });
    return Jt(e, t, i), s;
  }
  deleteProperty(e, t) {
    if (t == h)
      return delete this[h], !0;
    a(e, t) == null && t != "value" && W(e) && a(e, "value") != null && (typeof a(e, "value") == "object" || typeof a(e, "value") == "function") && a(a(e, "value"), t) != null && (e = a(e, "value") ?? e);
    const r = a(e, t), n = Reflect.deleteProperty(e, t);
    return !this[h] && t != h && typeof t != "symbol" && S.get(e)?.trigger?.(t, null, r, "delete"), n;
  }
}, nr = class {
  [h];
  constructor() {
  }
  get(e, t, r) {
    if ([
      w,
      N,
      "@target",
      "deref"
    ].indexOf(t) >= 0 && a(e, t) != null && a(e, t) != e) return typeof a(e, t) == "function" ? q(e, a(e, t)) : a(e, t);
    const n = S.get(e), i = Oe(e, t, n);
    if (i != null) return i;
    const s = Te(e, t, n);
    if (s != null) return s;
    e = a(e, w) ?? a(e, N) ?? e;
    const u = q(e, a(e, t));
    if (typeof t == "symbol" && (t in e || a(e, t) != null)) return u;
    if (t == ge) return Se.call(this, this);
    if (t == _) return Ae(n, (l) => {
      const o = l.key ?? l.name;
      if (o == null) return;
      const f = G(l, "value", () => e.get(o));
      if (f == null && !V(l, "value")) return;
      const c = G(l, "oldValue", () => {
      });
      return n?.trigger?.(o, f, c, we(l, "manual"));
    }, e);
    if (t == "clear") return () => {
      const l = Array.from(e?.entries?.() || []), o = u();
      return l.forEach(([f, c]) => {
        this[h] || S.get(e)?.trigger?.(f, null, c, "delete");
      }), o;
    };
    if (t == "delete") return (l, o = null) => {
      const f = e.has(l), c = e.get(l), y = u(l);
      return !this[h] && f && S.get(e)?.trigger?.(l, null, c, "delete"), y;
    };
    if (t == "set") return (l, o) => Ue(o, (f) => {
      const c = e.has(l), y = e.get(l), p = u(l, f);
      return this[h] || ((!c || A(y, f)) && S.get(e)?.trigger?.(l, f, c ? y : null, c ? "set" : "add"), k(o) && X(e, l, f, y)), p;
    });
    if (t == "getOrInsert" || t == "getOrInsertComputed") {
      const l = t == "getOrInsertComputed";
      return (o, f) => {
        if (e.has(o)) return e.get(o);
        const c = l && typeof f == "function" ? f(o) : f;
        return Ue(c, (y) => {
          const p = typeof e.getOrInsert == "function" ? e.getOrInsert(o, y) : (e.set(o, y), e.get(o));
          return this[h] || (S.get(e)?.trigger?.(o, y, null, "add"), k(c) && X(e, o, y, null)), p;
        });
      };
    }
    return u;
  }
  set(e, t, r) {
    return t == h ? (this[h] = !!r, !0) : t == h && !r ? (delete this[h], !0) : Reflect.set(e, t, r);
  }
  has(e, t) {
    return Reflect.has(e, t);
  }
  apply(e, t, r) {
    return Reflect.apply(e, t, r);
  }
  construct(e, t, r) {
    return Reflect.construct(e, t, r);
  }
  ownKeys(e) {
    return Reflect.ownKeys(e);
  }
  isExtensible(e) {
    return Reflect.isExtensible(e);
  }
  getOwnPropertyDescriptor(e, t) {
    let r;
    try {
      x?.getOrInsert?.(e, /* @__PURE__ */ new Set())?.add?.(t), x?.get?.(e)?.has?.(t) && (r = void 0), r = Reflect.getOwnPropertyDescriptor(e, t);
    } catch {
      r = void 0;
    } finally {
      x?.get?.(e)?.delete?.(t);
    }
    return r;
  }
  deleteProperty(e, t) {
    return t == h ? (delete this[h], !0) : Reflect.deleteProperty(e, t);
  }
}, ir = class {
  [h] = !1;
  constructor() {
  }
  get(e, t, r) {
    if ([
      w,
      N,
      "@target",
      "deref"
    ].indexOf(t) >= 0 && a(e, t) != null && a(e, t) != e) return typeof a(e, t) == "function" ? q(e, a(e, t)) : a(e, t);
    const n = S.get(e), i = Oe(e, t, n);
    if (i != null) return i;
    const s = Te(e, t, n);
    if (s != null) return s;
    e = a(e, w) ?? a(e, N) ?? e;
    const u = q(e, a(e, t));
    return typeof t == "symbol" && (t in e || a(e, t) != null) ? u : t == ge ? Se.call(this, this) : t == _ ? Ae(n, (l) => {
      const o = l.key ?? l.name;
      if (o == null) return;
      const f = G(l, "value", () => e.has(o)), c = G(l, "oldValue", () => {
      });
      return n?.trigger?.(o, f, c, we(l, "manual"));
    }, e) : t == "clear" ? () => {
      const l = Array.from(e?.values?.() || []), o = u();
      return l.forEach((f) => {
        this[h] || S.get(e)?.trigger?.(null, null, f, "delete");
      }), o;
    } : t == "delete" ? (l) => {
      const o = e.has(l), f = o ? l : null, c = u(l);
      return !this[h] && o && S.get(e)?.trigger?.(l, null, f, "delete"), c;
    } : t == "add" ? (l) => Ve(l, (o) => {
      const f = e.has(o), c = f ? o : null, y = u(o);
      return this[h] || (f || S.get(e)?.trigger?.(o, o, c, "add"), k(l) && X(e, o, o, c)), y;
    }) : u;
  }
  set(e, t, r) {
    return t == h && r ? (this[h] = !!r, !0) : t == h && !r ? (delete this[h], !0) : Reflect.set(e, t, r);
  }
  has(e, t) {
    return Reflect.has(e, t);
  }
  apply(e, t, r) {
    return Reflect.apply(e, t, r);
  }
  construct(e, t, r) {
    return Reflect.construct(e, t, r);
  }
  ownKeys(e) {
    return Reflect.ownKeys(e);
  }
  isExtensible(e) {
    return Reflect.isExtensible(e);
  }
  getOwnPropertyDescriptor(e, t) {
    let r;
    try {
      x?.getOrInsert?.(e, /* @__PURE__ */ new Set())?.add?.(t), x?.get?.(e)?.has?.(t) && (r = void 0), r = Reflect.getOwnPropertyDescriptor(e, t);
    } catch {
      r = void 0;
    } finally {
      x?.get?.(e)?.delete?.(t);
    }
    return r;
  }
  deleteProperty(e, t) {
    return t == h ? (delete this[h], !0) : Reflect.deleteProperty(e, t);
  }
}, ee = (e) => !!((typeof e == "object" || typeof e == "function") && e != null && (e?.[w] || e?.[ue])), Re = (e) => {
  if (Array.isArray(e)) {
    const t = e.entries();
    for (const [r, n] of t) Z(e, r);
  } else if (e != null && (typeof e == "object" || typeof e == "function")) {
    const t = Object.entries(e);
    for (const [r, n] of t) Z(e, r);
  }
}, We = (e) => ee(e) ? e : (Re(e), Ne(fe(e, new tr()), e)), lr = (e) => ee(e) ? e : (Re(e), Ne(fe(e, new rr()), e)), sr = (e) => ee(e) ? e : (Re(e), Ne(fe(e, new nr()), e)), ur = (e) => ee(e) ? e : (Re(e), fe(e, new ir())), or = (e, t) => {
  const r = e instanceof Promise || typeof e?.then == "function", n = {
    [z]: r ? e : null,
    [d]: r ? 0 : Number(D(e) || 0) || 0,
    [U]: t,
    [Symbol?.toStringTag]() {
      return String(this?.[d] ?? "") || "";
    },
    [Symbol?.toPrimitive](s) {
      return C((typeof this?.[d] != "object" ? this?.[d] : this?.[d]?.value || 0) ?? 0, s);
    },
    set value(s) {
      this[d] = (s != null && !Number.isNaN(s) ? Number(s) : this[d]) || 0;
    },
    get value() {
      return Number(this[d] || 0) || 0;
    }
  };
  Z(n, "value");
  const i = E(n);
  return e?.then?.((s) => {
    i.value = s, i[_]?.({
      key: "value",
      value: s,
      trigger: "resolved"
    });
  }), i;
}, fr = (e, t) => {
  const r = e instanceof Promise || typeof e?.then == "function", n = {
    [z]: r ? e : null,
    [d]: (r ? "" : String(D(typeof e == "number" ? String(e) : e || ""))) ?? "",
    [U]: t,
    [Symbol?.toStringTag]() {
      return String(this?.[d] ?? "") ?? "";
    },
    [Symbol?.toPrimitive](s) {
      return C(this?.[d] ?? "", s);
    },
    set value(s) {
      this[d] = String(typeof s == "number" ? String(s) : s || "") ?? "";
    },
    get value() {
      return String(this[d] ?? "") ?? "";
    }
  };
  Z(n, "value");
  const i = E(n);
  return e?.then?.((s) => {
    i.value = s, i[_]?.({
      key: "value",
      value: s,
      trigger: "resolved"
    });
  }), i;
}, cr = (e, t) => {
  const r = e instanceof Promise || typeof e?.then == "function", n = {
    [z]: r ? e : null,
    [d]: (r ? !1 : (D(e) != null ? typeof D(e) == "string" ? !0 : !!D(e) : !1) || !1) || !1,
    [U]: t,
    [Symbol?.toStringTag]() {
      return String(this?.[d] ?? "") || "";
    },
    [Symbol?.toPrimitive](s) {
      return C(!!this?.[d] || !1, s);
    },
    set value(s) {
      this[d] = (s != null ? typeof s == "string" ? !0 : !!s : this[d]) || !1;
    },
    get value() {
      return this[d] || !1;
    }
  };
  Z(n, "value");
  const i = E(n);
  return e?.then?.((s) => {
    i.value = s, i[_]?.({
      key: "value",
      value: s,
      trigger: "resolved"
    });
  }), i;
}, it = (e, t) => {
  const r = e instanceof Promise || typeof e?.then == "function", n = {
    [z]: r ? e : null,
    [U]: t,
    [Symbol?.toStringTag]() {
      return String(this.value ?? "") || "";
    },
    [Symbol?.toPrimitive](s) {
      return C(this.value, s);
    },
    value: r ? null : D(e)
  };
  Z(n, "value");
  const i = E(n);
  return e?.then?.((s) => {
    i.value = s, i[_]?.({
      key: "value",
      value: s,
      trigger: "resolved"
    });
  }), m(e, (s) => {
    i?.[_]?.();
  }), i;
}, Ie = (e, t) => {
  if (e == null || typeof e != "object" && typeof e != "function") return e;
  try {
    Object.defineProperty(e, he, {
      value: t,
      writable: !0,
      configurable: !0
    });
  } catch {
    try {
      e[he] = t;
    } catch {
    }
  }
  try {
    Object.defineProperty(e, "realProp", {
      value: t,
      writable: !0,
      configurable: !0
    });
  } catch {
    try {
      e.realProp = t;
    } catch {
    }
  }
  return e;
}, ar = (e, t = "value", r, n) => {
  if (T(e) || !e) return e;
  Array.isArray(e) && e.length == 2 && e[0] != null && (e[0] instanceof Map || e[0] instanceof WeakMap || e[0] instanceof Set || e[0] instanceof WeakSet) ? ((t == null || t === "value") && (t = e[1]), e = e[0]) : Array.isArray(e) && !le(e?.[1], e) && (Array.isArray(e?.[0]) || typeof e?.[0] == "object" || typeof e?.[0] == "function") && (e = e?.[0]);
  const i = e instanceof Map || e instanceof WeakMap || typeof e?.get == "function" && typeof e?.set == "function" && (typeof e?.delete == "function" || typeof e?.remove == "function"), s = e instanceof Set || e instanceof WeakSet || typeof e?.has == "function" && typeof e?.add == "function" && (typeof e?.delete == "function" || typeof e?.remove == "function");
  if (i || s) {
    if (t == null) return;
  } else if ((t ??= Array.isArray(e) ? null : "value") == null || le(t, e)) return;
  const u = () => i ? e?.get?.(t) : s ? e?.has?.(t) ? t : null : e?.[t], l = (y) => {
    if (i) {
      const p = e;
      return A(y, p?.get?.(t)) && p?.set?.(t, y), y;
    }
    if (s) {
      const p = e, g = y ?? t;
      return g == null ? (p?.delete?.(t), g) : (p?.has?.(g) || p?.add?.(g), g);
    }
    return A(y, e?.[t]) && (e[t] = y), y;
  };
  i && r !== void 0 && !e?.has?.(t) ? e?.set?.(t, r) : s && r && !e?.has?.(t) && e?.add?.(t);
  const o = u();
  if (!s && t != null && W(o) && K(o)) return Ie(hr(o), t);
  if (!i && !s && t && typeof e?.getProperty == "function" && K(e?.getProperty?.(t))) return Ie(e?.getProperty?.(t), t);
  !i && !s ? e[t] ??= r ?? e?.[t] : i && A(r ?? e?.get?.(t), e?.get?.(t)) ? e?.set?.(t, r ?? e?.get?.(t)) : s && e?.has?.(r ?? t) && e?.add?.(r ?? t);
  const f = E({
    [d]: s ? u() : u() ?? r,
    [U]: n,
    [Symbol?.toStringTag]() {
      return String(u() ?? this[d] ?? "") || "";
    },
    [Symbol?.toPrimitive](y) {
      return C(u(), y);
    },
    set value(y) {
      if (f[Pe] = !0, s) this[d] = l(y);
      else {
        const p = y ?? Pt(u());
        this[d] = l(p);
      }
      f[Pe] = !1;
    },
    get value() {
      const y = u();
      return this[d] = y ?? this[d];
    }
  });
  Ie(f, t);
  const c = m(e, (y, p, g, b) => {
    if (p != t || f[Pe]) return;
    const O = s ? u() : y, I = f[d];
    f[d] = O, f[_]?.({
      key: "value",
      value: O,
      oldValue: g ?? I,
      trigger: b ?? "set"
    });
  });
  return M(f, Symbol.dispose, c), f;
}, yr = (e, t) => {
  switch (typeof e) {
    case "boolean":
      return cr(e, t);
    case "number":
      return or(e, t);
    case "string":
      return fr(e, t);
    case "object":
      if (e != null) return it(E(e), t);
    default:
      return it(e, t);
  }
}, dr = (e, t = "value", r) => {
  const n = K(e) ? e : yr(e, r);
  return t != null ? ar(n, t, r) : n;
}, Vr = (e, t) => dr(e, t), je = (e, t, r = 100) => {
  if (e?.value ?? e) return setTimeout(() => {
    e.value && t?.();
  }, r);
}, Cr = (e = 100) => (t, [r], [n]) => {
  let i = je(r, t, e);
  n?.addEventListener?.("abort", () => {
    i && clearTimeout(i);
  }, { once: !0 });
}, Dr = (e = 100) => (t, [r], [n]) => {
  let i = je(r, t, e);
  n?.addEventListener?.("abort", () => {
    i && clearTimeout(i);
  }, { once: !0 }), i || t?.();
};
function E(e, t) {
  if (e == null || typeof e == "symbol" || !(typeof e == "object" || typeof e == "function") || ee(e) || (e = D?.(e)) == null || e instanceof Promise || e instanceof WeakRef || ee(e)) return e;
  const r = e;
  if (r == null || typeof r == "symbol" || !(typeof r == "object" || typeof r == "function") || r instanceof Promise || r instanceof WeakRef) return r;
  let n = r;
  return Array.isArray(r) ? (n = We(r), n) : r instanceof Map ? (n = sr(r), n) : r instanceof Set ? (n = ur(r), n) : ((typeof r == "function" || typeof r == "object") && (n = lr(r)), n);
}
var K = (e) => typeof HTMLInputElement < "u" && e instanceof HTMLInputElement ? !0 : !!((typeof e == "object" || typeof e == "function") && e != null && (e?.[w] || e?.[ue] || S?.has?.(e))), hr = (e) => K(e) ? E(e) : null, Nr = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function" || e?.[Symbol.observable] != null) return e;
  try {
    e[Symbol.observable] = self?.compatible;
  } catch {
    console.warn("Unable to assign <[Symbol.observable]>, object will not observable by other frameworks");
  }
  return e[ue] = (t, r, n) => {
    const i = e?.[Symbol?.observable];
    return i?.()?.affected?.(t, r, n), () => i?.()?.unaffected?.(t, r);
  }, e;
}, L = /* @__PURE__ */ new WeakMap(), Ke = (e) => {
  if (!(typeof e == "symbol" || e == null || !(typeof e == "object" || typeof e == "function")))
    return e;
}, be = "initial", Be = (e) => {
  const t = e?.[he] ?? e?.realProp;
  return B(t) ? t : null;
}, Ge = (e, t) => {
  const r = Be(e);
  return r != null && (t == null || t == "value") ? r : t;
}, pr = (e, t) => t != null && t == Be(e) ? e?.value : e?.[t], ze = (e, t, r, n) => {
  if (t != null && t == Be(e)) {
    const i = pr(e, t);
    if (i != null) return r?.(i, t, null, "set");
  }
  return Rt(e, t, r, n);
}, Ot = (e, t, r) => {
  const n = me(t);
  if (r == be) {
    if (!n.triggerImmediately) return;
  } else if (!J(n.affectTypes, r)) return;
  return (i, s, u, ...l) => e?.(i, s, u, r, ...l);
}, vr = (e, t, r, n = ["*"]) => {
  if (!e || !Ke(e)) return;
  const i = t != Symbol.iterator ? Ge(e, t) : null;
  let s = e?.[se] ?? S.get(e);
  e = e?.[w] ?? e, ((o) => ot() ? st(o) : queueMicrotask(o))?.(() => {
    const o = Ot(r, n, be);
    o && (i != null && i != Symbol.iterator ? ze(e, i, o, null) : ut(e, o, null));
  });
  let l = s?.affected?.(r, i, n);
  return e?.[Symbol.dispose] || (M(l, Symbol.dispose, l), M(l, Symbol.asyncDispose, l), M(e, Symbol.dispose, l), M(e, Symbol.asyncDispose, l)), l;
}, br = (e, t, r, n = ["*"]) => {
  const i = me(n).affectTypes, s = {};
  let u = e?.value;
  const l = (o) => {
    const f = o?.target?.value;
    J(i, "set") && r?.(f, "value", u, "set", o), u = f;
  };
  return e?.addEventListener?.("change", l, s), () => e?.removeEventListener?.("change", l, s);
}, ie = (e) => Array.isArray(e) && e?.length == 2 && Ke(e?.[0]) && (B(e?.[1]) || e?.[1] == Symbol.iterator), Sr = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), gr = (e) => e == null ? [] : Array.isArray(e) && !ie(e) && !K(e) ? e : [e], mr = (e) => {
  if (ie(e)) {
    const t = e?.[0];
    return {
      source: e,
      target: t,
      prop: Ge(t, e?.[1])
    };
  }
  return {
    source: e,
    target: e,
    prop: null
  };
}, wr = (e, t, r, n, i, s, u) => ({
  source: e,
  target: t,
  value: r,
  prop: n,
  name: n,
  oldValue: i,
  trigger: s,
  args: u
}), Ar = (e, t, r, n = ["*"]) => {
  const i = B(e?.[1]) ? e?.[1] : null;
  return m(e?.[0], i, r, n);
}, Or = (e, t, r, n = ["*"]) => e?.then?.((i) => m?.(i, t, r, n))?.catch?.((i) => (console.warn(i), null)), m = (e, t, r = () => {
}, n) => {
  let i = null;
  if (typeof t == "function" ? (n = r, r = t) : i = Ge(e, t), (typeof r == "object" || Array.isArray(r)) && (n = r, r = () => {
  }), (T(e) || typeof e == "symbol") && me(n).triggerImmediately)
    return qe(globalThis?.Promise?.try?.(() => r?.(e, null, null, null, be)));
  if (typeof e?.[ue] == "function") return e?.[ue]?.(r, i, n);
  if (Ke(e)) {
    const s = e;
    if (L?.has?.(e = e?.[w] ?? e)) return L?.get?.(e)?.(s, i, r, n);
    if (K(s) || ie(e) && K(e?.[0]))
      return ye(e) ? L?.getOrInsert?.(e, Or)?.(e, i, r, n) : ie(e) ? L?.getOrInsert?.(e, Ar)?.(e, i, r, n) : typeof HTMLInputElement < "u" && e instanceof HTMLInputElement ? L?.getOrInsert?.(e, br)?.(e, i, r, n) : L?.getOrInsert?.(e, vr)?.(s, i, r, n);
    {
      const u = Ot(r, n, be);
      return u ? qe(globalThis?.Promise?.try?.(() => ie(e) ? ze?.(e?.[0], e?.[1], u, null) : i != null && i != Symbol.iterator ? ze?.(e, i, u, null) : ut?.(e, u, null))) : void 0;
    }
  }
};
function Tr(e, t, r) {
  if (e == null || typeof e != "function") return;
  if (Sr(t) && r === void 0) return Ze(e, t);
  if (t == null) return Ze(e, r);
  const n = gt(r), i = {
    affectTypes: n.affectTypes,
    triggerImmediately: n.triggerImmediately
  }, s = gr(t).map((u) => {
    const l = mr(u);
    return m(l.target, l.prop, (o, f, c, y, ...p) => e(wr(l.source, l.target, o, f, c, y ?? null, p)), i);
  }).filter((u) => typeof u == "function");
  return () => s.forEach((u) => u?.());
}
function jr(e, t, r) {
  return Tr(t, e, r);
}
var Kr = (e) => e instanceof Set ? Tt(e) : e instanceof Map ? Ir(e) : e, Rr = class {
  #r = /* @__PURE__ */ new WeakMap();
  #e(e) {
    if (e == null || typeof e != "object" && typeof e != "function") return null;
    let t = this.#r.get(e);
    return t || (t = /* @__PURE__ */ new WeakMap(), this.#r.set(e, t)), t;
  }
  #t(e) {
    return !Array.isArray(e) || e.length !== 2 ? [null, null] : e;
  }
  hasL1(e) {
    return this.#r.has(e);
  }
  set(e, t) {
    const [r, n] = this.#t(e), i = this.#e(r);
    return !i || n == null || typeof n != "object" && typeof n != "function" ? this : (i.set(n, t), this);
  }
  get(e) {
    const [t, r] = this.#t(e);
    if (!(t == null || typeof t != "object" && typeof t != "function"))
      return this.#r.get(t)?.get(r);
  }
  has(e) {
    const [t, r] = this.#t(e);
    return t == null || typeof t != "object" && typeof t != "function" ? !1 : this.#r.get(t)?.has(r) ?? !1;
  }
  delete(e) {
    const [t, r] = this.#t(e);
    if (t == null || typeof t != "object" && typeof t != "function") return !1;
    const n = this.#r.get(t);
    return n ? n.delete(r) : !1;
  }
  deleteTop(e) {
    return e == null || typeof e != "object" && typeof e != "function" ? !1 : this.#r.delete(e);
  }
  getOrCreate(e, t) {
    const [r, n] = this.#t(e), i = this.#e(r);
    if (!i || n == null || typeof n != "object" && typeof n != "function") return t?.();
    if (i.has(n)) return i.get(n);
    const s = t();
    return i.set(n, s), s;
  }
  getOrInsert(e, t) {
    const [r, n] = this.#t(e), i = this.#e(r);
    return !i || n == null || typeof n != "object" && typeof n != "function" ? t : i.has(n) ? i.get(n) : (i.set(n, t), t);
  }
  getOrInsertComputed(e, t) {
    const [r, n] = this.#t(e), i = this.#e(r);
    if (!i || n == null || typeof n != "object" && typeof n != "function") return t?.([r, n]);
    if (i.has(n)) return i.get(n);
    const s = t([r, n]);
    return i.set(n, s), s;
  }
}, Me = new Rr();
function Pr(e, t, r = ["*"]) {
  if (!e || typeof e != "object" && typeof e != "function") return;
  if (Me.has([e, t])) return Me.get([e, t]);
  const n = (i, s, u, l) => {
    if (s == "value") {
      const o = (u?.value ?? u)?.entries?.(), f = e?.value ?? i?.value ?? i;
      if (o) for (const [c, y] of o) {
        const p = y ?? (u?.value ?? u)?.[c] ?? null, g = f?.[c];
        p == null && g != null ? t(g, c, null, "add") : p != null && g == null ? t(null, c, p, "delete") : A(p, g) && t(g, c, p, "set");
      }
      return Pr(i ?? e?.value, t, r);
    }
    return s == null ? void 0 : e[s];
  };
  return Me.getOrInsertComputed([e, t], () => e instanceof Set ? m([Tt(e), Symbol.iterator], t, r) : e instanceof Map ? m(e, t, r) : W(e) ? m(e, n, r) : Array.isArray(e) && !(e?.length == 2 && B(e?.[1]) && K(e?.[0])) ? m([e, Symbol.iterator], t, r) : m(e, t, r));
}
function ke(e, t) {
  return Vt(e, (r) => {
    const n = Array.isArray(r) && r?.length == 2 && ["object", "function"].indexOf(typeof r?.[0]) >= 0 && B(r?.[1]), i = n ? r?.[1] : null;
    r = n && i != null ? r?.[0] ?? r : r;
    const s = typeof r == "object" || typeof r == "function" ? r?.[w] ?? r : r;
    (r?.[se] ?? S.get(s))?.unaffected?.(t, i);
  });
}
var xr = (e, t, r) => (m(t, null, (n, i) => {
  de(e, n, i, !0);
}), r?.(() => e, (n) => {
  for (const i in n) de(t, n[i], i, !0);
}, { deep: !0 }), e), Br = (e, t, r) => xr(t(ae(e)), e, r), Gr = (e, t, r = () => "") => m(t, null, (n, i) => {
  i == r() && de(e, n, null, !0);
}), Fr = (e = []) => {
  const t = E({ value: 0 }), r = (l) => typeof l == "function" ? l() : W(l) ? l.value : l, i = Mr([t, "value"], () => e.findIndex((l) => !!r(l)), "value"), s = () => {
    t.value++;
  }, u = [];
  K(e) && u.push(m(e, s, {
    affectTypes: [
      "add",
      "set",
      "delete"
    ],
    triggerImmediately: !1
  }));
  for (const l of e) W(l) && u.push(m([l, "value"], s, {
    affectTypes: ["setter"],
    triggerImmediately: !1
  }));
  return M(i, Symbol.dispose, () => u.forEach((l) => l?.())), i;
}, Er = (e, t, r, n) => {
  if (T(e)) return e ? t : r;
  const i = () => t, s = () => r, u = (f) => (f != null && (e.value = W(f) ? f?.value : f), (W(e) ? e?.value : e) ? i() : s()), l = E({
    [d]: u(),
    [U]: n,
    [Symbol?.toStringTag]() {
      return String(u() ?? this[d] ?? "") || "";
    },
    [Symbol?.toPrimitive](f) {
      return C(u() ?? this[d], f);
    },
    set value(f) {
      this[d] = u(f);
    },
    get value() {
      return this[d] = u() ?? this[d];
    }
  }), o = m([e, "value"], () => {
    const f = l?.[d], c = u();
    l[d] = c, l?.[_]?.({
      key: "value",
      value: c,
      oldValue: f,
      trigger: "manual"
    });
  });
  return M(l, Symbol.dispose, o), l;
}, Hr = Er, Yr = (e, t, r) => {
  r || (r = E({}));
  const n = m(e, (i, s, u) => {
    if (s == null) return;
    const l = t?.(i, s, u);
    typeof l == "object" ? xt(r, l) : A(r[s], l) && (r[s] = l);
  });
  return r && M(r, Symbol.dispose, n), r;
}, qr = (...e) => {
  const t = E({});
  return e?.forEach?.((r) => m(r, (n, i, s) => {
    i != null && A(t[i], n) && (t[i] = n);
  })), t;
}, Tt = (e) => {
  const t = E([]);
  return t.push(...Array.from(e?.values?.() || [])), M(t, Symbol.dispose, m(e, (r, n, i) => {
    if (A(r, i))
      if (i == null && r != null) t.push(r);
      else if (i != null && r == null) {
        const s = t.indexOf(i);
        s >= 0 && t.splice(s, 1);
      } else {
        const s = t.indexOf(i);
        s >= 0 && A(t[s], r) && (t[s] = r);
      }
  })), t;
}, Ir = (e) => {
  const t = E([]), r = Array.from(e.entries());
  return t.push(...r), M(t, Symbol.dispose, m(e, (n, i, s) => {
    if (A(n, s) || s == null && n != null || s != null && n == null)
      if (s != null && n == null) {
        let u = t.findIndex(([l, o]) => l == i);
        u < 0 && (u = t.findLastIndex(([l, o]) => s === o)), u >= 0 && t.splice(u, 1);
      } else {
        let u = t.findIndex(([l, o]) => l == i);
        u >= 0 && u < t.length ? A(t[u]?.[1], n) && (t[u] = [i, n]) : t.push([i, n]);
      }
  })), t;
}, H = /* @__PURE__ */ new WeakMap(), lt = (e, t, r = "value") => {
  const n = typeof e?.[1] == "function" && e?.length == 2, i = typeof t?.[1] == "function" && t?.length == 2, s = i ? t?.[1] : null, u = (B(e?.[1]) || e?.[1] == Symbol.iterator) && e?.length == 2;
  let l = u && !n ? e?.[1] : Array.isArray(e) ? null : r;
  !u && !n && (e = [e, l]), n && (e[1] = l);
  const o = (B(t?.[1]) || t?.[1] == Symbol.iterator) && t?.length == 2;
  let f = o && !i ? t?.[1] : Array.isArray(t) ? null : r;
  if (!o && !i && (t = [t, f]), i && (t[1] = f), l == null || f == null || le(l, e?.[0]) || le(f, t?.[0])) return;
  if (!((typeof t?.[0] == "object" || typeof t?.[0] == "function") && t?.[0] != null) && !Array.isArray(e[0]))
    return ce(t, () => {
      e[0][l] = t?.[0];
    }), () => {
    };
  const c = (v, R) => {
    const P = g?.deref?.(), $ = p?.deref?.();
    if (H?.get?.(P)?.get?.(l)?.bound == $) {
      let j = null;
      const Fe = H?.get?.(P)?.get?.(l)?.cmpfx;
      ce($, () => {
        typeof Fe == "function" ? j = Fe?.(Ye($) ?? v, R, null) : j = $?.[R] ?? v;
      });
      const He = Ye(j);
      A(P[l], He) && ce($, () => {
        P[l] = He;
      });
    } else H?.get?.(P)?.get?.(l)?.dispose?.();
  }, y = () => {
    const v = g?.deref?.(), R = H?.get?.(v), P = R?.get?.(l);
    R?.delete?.(l), P?.unsub?.();
  }, p = t?.[0] != null && (typeof t?.[0] == "object" || typeof t?.[0] == "function") && !(t?.[0] instanceof WeakRef || typeof t?.[0]?.deref == "function") ? new WeakRef(t?.[0]) : t?.[0], g = e?.[0] != null && (typeof e?.[0] == "object" || typeof e?.[0] == "function") && !(e?.[0] instanceof WeakRef || typeof e?.[0]?.deref == "function") ? new WeakRef(e?.[0]) : e?.[0];
  let b = {
    compute: c,
    dispose: y,
    cmpfx: s
  };
  const O = g?.deref?.(), I = p?.deref?.();
  return g instanceof WeakRef && (H?.get?.(O)?.get?.(l)?.bound != I && H?.get?.(O)?.delete?.(l), b = H?.getOrInsert?.(O, /* @__PURE__ */ new Map())?.getOrInsertComputed?.(l, () => ({
    bound: I,
    cmpfx: s,
    unsub: null,
    compute: c,
    dispose: y
  })), b.unsub = m(t, c), b.cmpfx = s, M(O, Symbol.dispose, b?.dispose), M(I, Symbol.dispose, b?.dispose)), I && !Array.isArray(I) && ce(O, () => {
    I[f] ??= O?.[l] ?? I[f];
  }), b?.dispose;
}, Ur = (e, t, r = "value") => {
  const n = [lt(e, t, r), lt(t, e, r)];
  return () => n?.map?.((i) => i?.());
}, Mr = (e, t, r, n = "value") => {
  const i = typeof e?.[1] == "function" && e?.length == 2, s = (B(e?.[1]) || e?.[1] == Symbol.iterator) && e?.length == 2;
  let u = s && !i ? e?.[1] : Array.isArray(e) ? null : n;
  if (!s && !i && (e = [s ? e?.[0] : e, u]), i && (e[1] = u), u == null || le(u, e?.[0])) return;
  let l, o;
  const f = (v, R) => {
    if (v ??= e?.[0]?.[u] ?? o ?? v, R || A(o, v) && v != null || l == null) {
      let P = t?.(v, u, o);
      return l = P, P;
    }
    return l;
  }, c = (v, R = "value", P, $) => {
    if (o = P ?? o, v ??= e?.[0]?.[u], A(o, v) && v != null || l == null) {
      let j = t?.(v, u, o, $);
      return o = v, (A(j, l) || l == null) && (b[R] = l = j, l = b[R]), j;
    }
    return b[R];
  }, y = f(e[0][u] ?? o), p = k(y), g = /* @__PURE__ */ Symbol.for("@@apply");
  Object.defineProperty(c, z, {
    value: y,
    writable: !0
  }), Object.defineProperty(c, d, {
    value: y,
    writable: !0
  }), Object.defineProperty(c, U, {
    value: r,
    writable: !0
  }), Object.defineProperty(c, Symbol?.toStringTag, {
    value: String(c[d] ?? "") || "",
    writable: !1
  }), Object.defineProperty(c, Symbol?.toPrimitive, {
    value: C(c[d], "number"),
    writable: !1
  }), Object.defineProperty(c, "value", {
    enumerable: !0,
    get: function() {
      const v = f();
      return v != null && (c[d] = v), c[d];
    },
    set: function(v) {
      c[d] = f(v, !0);
    }
  }), Object.defineProperty(c, g, {
    value: (v) => (v == null || (b.value = v), b?.value),
    writable: !1
  });
  const b = E(c), O = (v, R) => {
    if (k(v)) return Promise.resolve(v).then(($) => {
      const j = b?.[d];
      return b[d] = $, b?.[_]?.({
        key: "value",
        value: $,
        oldValue: j,
        trigger: "resolved"
      }), $;
    });
    const P = b?.[d];
    return b[d] = v, b?.[_]?.({
      key: "value",
      value: v,
      oldValue: P,
      trigger: R
    }), v;
  };
  p && O(y, "resolved");
  const I = m([e?.[0] ?? e, u ?? "value"], () => {
    O(f(), "manual");
  });
  return M(b, Symbol.dispose, I), b;
}, Lr = (e, t, r = 100) => {
  let n;
  return m(e, "value", (i) => {
    !i && n ? (clearTimeout(n), n = null) : i && !n && (n = je(e, t, r) ?? n);
  });
};
$t();
export {
  ue as $affected,
  yr as $ref,
  ft as $resolved,
  _ as $trigger,
  Wt as $triggerControl,
  ge as $triggerLess,
  h as $triggerLock,
  Dt as AssignObjectHandler,
  Rr as DoubleWeakMap,
  M as addToCallChain,
  m as affected,
  lt as assign,
  H as assignMap,
  xr as bindBy,
  Gr as bindByKey,
  cr as booleanRef,
  Mr as computed,
  Hr as conditional,
  Fr as conditionalIndex,
  Er as conditionalRef,
  Cr as delayedBehavior,
  Dr as delayedOrInstantBehavior,
  Lr as delayedSubscribe,
  D as deref,
  Br as derivate,
  Tr as effect,
  jr as effected,
  $t as installObjectDiagnostics,
  K as isObservable,
  Pr as iterated,
  Ur as link,
  Kr as makeArrayObservable,
  $r as makeObjectAssignable,
  wt as makeResolvedOp,
  or as numberRef,
  _t as objectDiagnostic,
  Ir as observableByMap,
  Tt as observableBySet,
  E as observe,
  Vr as promised,
  ar as propRef,
  hr as recoverReactive,
  dr as ref,
  Yr as remap,
  tt as resolved,
  ae as safe,
  L as specializedSubscribe,
  fr as stringRef,
  vr as subscribeDirectly,
  br as subscribeInput,
  Ar as subscribePaired,
  Or as subscribeThenable,
  je as triggerWithDelay,
  ke as unaffected,
  qr as unified,
  zt as unwrap,
  Nr as useObservable,
  it as wrapRef,
  _r as wrapSetAsArray
};

//# sourceMappingURL=object.js.map