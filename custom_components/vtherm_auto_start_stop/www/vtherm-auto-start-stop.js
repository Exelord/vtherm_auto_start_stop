const ft = ["top_tab", "tab_page", "global_page", "global_widget", "general_config", "thermostat_config", "thermostat_widget"], te = [1, 2, 3, "full"], ee = [1, 2, 3];
class se extends Error {
  /** The problems of the definition. */
  issues;
  /**
   * @param issues - The problems of the definition.
   */
  constructor(t) {
    super(`The plugin definition is not valid:
${t.map((e) => `  ${e.path}: ${e.message}`).join(`
`)}`), this.name = "UiPluginValidationError", this.issues = t;
  }
}
const oe = ["top_tab", "tab_page", "global_page", "general_config", "thermostat_config"], re = ["tab_page", "global_page", "global_widget", "general_config", "thermostat_config", "thermostat_widget"], G = ["first", "last", "before", "after", "replace", "remove"], ne = ["order", "priority", "position", "weight"];
function w(o) {
  return typeof o == "object" && o !== null && !Array.isArray(o);
}
function A(o) {
  return typeof o == "string" && o.trim() !== "";
}
function g(o) {
  return typeof o == "string" ? JSON.stringify(o) : String(o);
}
function ie(o, t, e) {
  if (!w(o))
    return e.push({ path: t, message: "The placement must be an object with one form: first, last, before, after, replace or remove" }), !1;
  const s = Object.keys(o), r = s.filter((a) => !G.includes(a));
  for (const a of r)
    e.push({ path: `${t}.${a}`, message: `Unknown placement form '${a}', expected one of ${G.join(", ")}. A numeric order is not supported` });
  const n = s.filter((a) => G.includes(a));
  if (n.length !== 1)
    return e.push({ path: t, message: `A placement has exactly one form, found ${n.length === 0 ? "none" : n.join(" and ")}` }), !1;
  const i = n[0], d = o[i];
  return (i === "first" || i === "last") && d !== !0 ? (e.push({ path: `${t}.${i}`, message: `The value of '${i}' must be true, got ${g(d)}` }), !1) : i !== "first" && i !== "last" && !A(d) ? (e.push({ path: `${t}.${i}`, message: `The value of '${i}' must be the identifier of a contribution, got ${g(d)}` }), !1) : r.length === 0;
}
function _t(o, t, e, s) {
  t in o && !A(o[t]) && s.push({ path: `${e}.${t}`, message: `'${t}' must be a non-empty string, got ${g(o[t])}` });
}
function Z(o, t, e, s, r) {
  A(o[t]) || s.push({ path: `${e}.${t}`, message: `'${t}' is required: ${r}` });
}
const j = ["general_config", "thermostat_config"];
function ae(o, t, e, s) {
  j.includes(o) ? t !== "component" && t !== "dashboard" && s.push({ path: e, message: `'save_actions' must be "component" or "dashboard", got ${g(t)}` }) : s.push({ path: e, message: `'save_actions' is only accepted by the contributions of ${j.join(" and ")}` });
}
function mt(o, t, e, s, r) {
  j.includes(o) ? r !== void 0 && s.push({ path: `${e}.${t}`, message: r }) : s.push({ path: `${e}.${t}`, message: `'${t}' is only accepted by the contributions of ${j.join(" and ")}` });
}
const gt = ["global_widget", "thermostat_widget"], $t = ["columns", "rows"];
function le(o, t, e, s) {
  if (!gt.includes(o)) {
    s.push({ path: e, message: `'size' is only accepted by the contributions of ${gt.join(" and ")}` });
    return;
  }
  if (!w(t)) {
    s.push({ path: e, message: `'size' must be an object with 'columns' and 'rows', got ${g(t)}` });
    return;
  }
  for (const r of Object.keys(t).filter((n) => !$t.includes(n)))
    s.push({ path: `${e}.${r}`, message: `Unknown key '${r}' of 'size', expected ${$t.join(" or ")}` });
  "columns" in t && !te.includes(t.columns) && s.push({ path: `${e}.columns`, message: `'columns' must be 1, 2, 3 or "full", got ${g(t.columns)}` }), "rows" in t && !ee.includes(t.rows) && s.push({ path: `${e}.rows`, message: `'rows' must be 1, 2 or 3, got ${g(t.rows)}` });
}
function ce(o, t, e, s, r) {
  if (!w(e)) {
    r.push({ path: s, message: "A contribution must be an object" });
    return;
  }
  const n = `${o}.`, i = e.id;
  A(i) ? (!i.startsWith(n) || i.length === n.length) && r.push({ path: `${s}.id`, message: `The identifier ${g(i)} must start with the identifier of the plugin and a dot, followed by a name (${n}<name>)` }) : r.push({ path: `${s}.id`, message: "'id' is required and must be a non-empty string" });
  for (const a of ne)
    a in e && r.push({ path: `${s}.${a}`, message: "A numeric order is not supported, declare the position with 'placement'" });
  let d = !1;
  return "placement" in e && (ie(e.placement, `${s}.placement`, r), d = w(e.placement) && "remove" in e.placement), "on_missing" in e && e.on_missing !== "last" && e.on_missing !== "skip" && r.push({ path: `${s}.on_missing`, message: `'on_missing' must be "last" or "skip", got ${g(e.on_missing)}` }), "visible" in e && typeof e.visible != "function" && r.push({ path: `${s}.visible`, message: "'visible' must be a function" }), d || (oe.includes(t) && Z(e, "title", s, r, "the key of the title in the translation catalog of the plugin"), re.includes(t) && Z(e, "component", s, r, "the tag name of the custom element"), t === "tab_page" && Z(e, "tab", s, r, "the identifier of the top tab where the entry is shown"), t === "top_tab" && "zone" in e && e.zone !== "start" && e.zone !== "end" && r.push({ path: `${s}.zone`, message: `'zone' must be "start" or "end", got ${g(e.zone)}` }), "save_actions" in e && ae(t, e.save_actions, `${s}.save_actions`, r), "status" in e && mt(t, "status", s, r, typeof e.status == "function" ? void 0 : "'status' must be a function"), "feature" in e && mt(t, "feature", s, r, A(e.feature) ? void 0 : "'feature' must be a non-empty string: the key of the value that turns the feature on"), "size" in e && le(t, e.size, `${s}.size`, r), _t(e, "icon", s, r), _t(e, "group", s, r)), A(i) ? i : void 0;
}
function de(o) {
  const t = [];
  if (!w(o))
    return [{ path: "definition", message: "The definition must be an object with an 'id' and 'contributions'" }];
  const e = o.id;
  A(e) || t.push({ path: "id", message: "'id' is required and must be a non-empty string" });
  const s = o.translations;
  (!w(s) || !w(s.english)) && t.push({ path: "translations", message: "'translations' is required and must be made with defineTranslations: a plugin needs at least an English catalog" });
  const r = o.contributions;
  if (!w(r))
    return t.push({ path: "contributions", message: "'contributions' is required and must be an object with the contributions by hook" }), t;
  for (const [n, i] of Object.entries(r)) {
    if (!ft.includes(n)) {
      t.push({ path: `contributions.${n}`, message: `Unknown hook '${n}', expected one of ${ft.join(", ")}` });
      continue;
    }
    if (!Array.isArray(i)) {
      t.push({ path: `contributions.${n}`, message: "The contributions of a hook must be a list" });
      continue;
    }
    const d = /* @__PURE__ */ new Map();
    i.forEach((a, c) => {
      const l = `contributions.${n}[${c}]`, h = ce(A(e) ? e : "", n, a, l, t);
      if (h !== void 0) {
        const f = d.get(h);
        f !== void 0 ? t.push({ path: `${l}.id`, message: `The identifier ${g(h)} is already used by contributions.${n}[${f}]` }) : d.set(h, c);
      }
    });
  }
  return t;
}
function he(o) {
  const t = de(o);
  if (t.length > 0)
    throw new se(t);
}
class ue extends Error {
  constructor() {
    super("The Versatile Thermostat dashboard was not found in this page: window.VThermUiPluginRegistry is missing. A plugin module must be loaded by the dashboard."), this.name = "DashboardNotFoundError";
  }
}
const pe = "VThermUiPluginRegistry";
function fe() {
  const o = globalThis[pe];
  if (o === void 0)
    throw new ue();
  return o;
}
function _e(o) {
  he(o), fe().register(o);
}
function st(o) {
  return o.trim().toLowerCase().replace(/_/g, "-");
}
function vt(o) {
  const t = st(o), e = t.split("-")[0] ?? t;
  return [...new Set([t, e, "en"].filter((s) => s !== ""))];
}
function me(o) {
  return typeof o == "function";
}
function ge(o) {
  const t = Object.keys(o), e = o.default, s = Object.prototype.toString.call(o) === "[object Module]" && "default" in o, r = t.length === 1 && t[0] === "default" && typeof e == "object" && e !== null && typeof e.other != "string";
  return s || r ? e : o;
}
function $e(o, t, e) {
  const s = new Intl.PluralRules(t).select(e);
  return o[s] ?? o.other;
}
function ve(o, t = {}) {
  const e = /* @__PURE__ */ new Map([["en", o]]), s = /* @__PURE__ */ new Map();
  for (const [c, l] of Object.entries(t))
    me(l) ? s.set(st(c), l) : e.set(st(c), l);
  const r = [], n = /* @__PURE__ */ new Set();
  let i = "en";
  const d = (c) => {
    const l = `${c.code}|${c.language}|${c.key}|${c.detail ?? ""}`;
    n.has(l) || (n.add(l), r.push(c));
  }, a = (c, l, h = {}) => {
    const f = vt(c);
    for (const _ of f) {
      const $ = e.get(_)?.[l];
      if ($ === void 0)
        continue;
      _ === "en" && f.some((v) => v !== "en" && e.has(v)) && d({ code: "fallback", language: c, key: l });
      let Y;
      if (typeof $ == "string")
        Y = $;
      else {
        const v = h.count;
        typeof v != "number" && d({ code: "missing_param", language: c, key: l, detail: "count" }), Y = $e($, _, typeof v == "number" ? v : Number.NaN);
      }
      return Y.replace(/\{(\w+)\}/g, (v, ut) => {
        const pt = h[ut];
        return pt === void 0 ? (d({ code: "missing_param", language: c, key: l, detail: ut }), v) : String(pt);
      });
    }
    return d({ code: "missing_key", language: c, key: l }), l;
  };
  return {
    english: o,
    catalogs: t,
    t: (c, l) => a(i, c, l),
    get language() {
      return i;
    },
    async setLanguage(c) {
      i = c, await Promise.all(vt(c).filter((l) => s.has(l) && !e.has(l)).map(async (l) => {
        try {
          const h = await s.get(l)();
          e.set(l, ge(h));
        } catch (h) {
          s.delete(l), d({ code: "load_failed", language: l, key: "", detail: h instanceof Error ? h.message : String(h) });
        }
      }));
    },
    resolve: a,
    get warnings() {
      return r;
    }
  };
}
const ye = {
  features: "core:features"
}, be = "versatile_thermostat", yt = Object.freeze({ deviceId: void 0, entities: Object.freeze([]), climate: void 0, byKey: Object.freeze({}) });
function K(o, t) {
  const e = o.devices, s = o.entities;
  if (e === void 0 || s === void 0 || typeof t != "string" || t === "")
    return yt;
  const r = Object.values(e).find((a) => (a.identifiers ?? []).some((c) => c[0] === be && c[1] === t));
  if (r === void 0)
    return yt;
  const n = [], i = {};
  let d;
  for (const a of Object.values(s)) {
    if (a.device_id !== r.id)
      continue;
    const c = a.entity_id.slice(0, Math.max(0, a.entity_id.indexOf("."))), l = typeof a.translation_key == "string" && a.translation_key !== "" ? a.translation_key : void 0;
    n.push({ entityId: a.entity_id, domain: c, translationKey: l, platform: a.platform }), l !== void 0 && !(l in i) && (i[l] = a.entity_id), c === "climate" && d === void 0 && (d = a.entity_id);
  }
  return { deviceId: r.id, entities: n, climate: d, byKey: i };
}
const we = ["sensor", "binary_sensor"];
function bt(o) {
  const t = o.domains ?? [], e = o.device_classes ?? [];
  if (e.length === 0)
    return t.length === 0 ? void 0 : [{ domain: [...t] }];
  const s = o.device_class_domains ?? we, r = t.length === 0 ? [...s] : t.filter((i) => s.includes(i)), n = t.filter((i) => !s.includes(i));
  return [
    ...r.length === 0 ? [] : [{ domain: r, device_class: [...e] }],
    ...n.length === 0 ? [] : [{ domain: n }]
  ];
}
function R(o, t) {
  return t === void 0 ? {} : { [o]: t };
}
function wt(o) {
  switch (o.type) {
    case "boolean":
      return { boolean: {} };
    case "number":
    case "integer":
      return {
        number: {
          ...R("min", o.min),
          ...R("max", o.max),
          step: o.step ?? (o.type === "integer" ? 1 : "any"),
          mode: "box",
          ...R("unit_of_measurement", o.unit)
        }
      };
    case "text":
      return { text: o.multiline === !0 ? { multiline: !0 } : {} };
    case "text_list":
      return { text: { multiple: !0 } };
    case "entity":
      return { entity: { ...R("filter", bt(o)) } };
    case "entity_list":
      return { entity: { multiple: !0, reorder: o.reorder ?? !0, ...R("filter", bt(o)) } };
    case "select":
      return { select: { options: o.options.map((t) => ({ value: t.value, label: t.label })), mode: o.mode ?? "dropdown" } };
    case "duration":
      return { duration: {} };
    case "time":
      return { time: {} };
    case "template":
      return { template: {} };
  }
}
const H = globalThis, at = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, lt = /* @__PURE__ */ Symbol(), At = /* @__PURE__ */ new WeakMap();
let Ht = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== lt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (at && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = At.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && At.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ae = (o) => new Ht(typeof o == "string" ? o : o + "", void 0, lt), jt = (o, ...t) => {
  const e = o.length === 1 ? o[0] : t.reduce((s, r, n) => s + ((i) => {
    if (i._$cssResult$ === !0) return i.cssText;
    if (typeof i == "number") return i;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + o[n + 1], o[0]);
  return new Ht(e, o, lt);
}, Ee = (o, t) => {
  if (at) o.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = H.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, o.appendChild(s);
  }
}, Et = at ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Ae(e);
})(o) : o;
const { is: Se, defineProperty: Te, getOwnPropertyDescriptor: Oe, getOwnPropertyNames: xe, getOwnPropertySymbols: Ce, getPrototypeOf: Ne } = Object, q = globalThis, St = q.trustedTypes, Re = St ? St.emptyScript : "", Me = q.reactiveElementPolyfillSupport, P = (o, t) => o, ot = { toAttribute(o, t) {
  switch (t) {
    case Boolean:
      o = o ? Re : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, t) {
  let e = o;
  switch (t) {
    case Boolean:
      e = o !== null;
      break;
    case Number:
      e = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(o);
      } catch {
        e = null;
      }
  }
  return e;
} }, kt = (o, t) => !Se(o, t), Tt = { attribute: !0, type: String, converter: ot, reflect: !1, useDefault: !1, hasChanged: kt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), q.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let O = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Tt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && Te(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: n } = Oe(this.prototype, t) ?? { get() {
      return this[e];
    }, set(i) {
      this[e] = i;
    } };
    return { get: r, set(i) {
      const d = r?.call(this);
      n?.call(this, i), this.requestUpdate(t, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Tt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(P("elementProperties"))) return;
    const t = Ne(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(P("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
      const e = this.properties, s = [...xe(e), ...Ce(e)];
      for (const r of s) this.createProperty(r, e[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, r] of e) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const r = this._$Eu(e, s);
      r !== void 0 && this._$Eh.set(r, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) e.unshift(Et(r));
    } else t !== void 0 && e.push(Et(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ee(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : ot).toAttribute(e, s.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const n = s.getPropertyOptions(r), i = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : ot;
      this._$Em = r;
      const d = i.fromAttribute(e, n.type);
      this[r] = d ?? this._$Ej?.get(r) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, n) {
    if (t !== void 0) {
      const i = this.constructor;
      if (r === !1 && (n = this[t]), s ??= i.getPropertyOptions(t), !((s.hasChanged ?? kt)(n, e) || s.useDefault && s.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(i._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: r, wrapped: n }, i) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, i ?? e ?? this[t]), n !== !0 || i !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: i } = n, d = this[r];
        i !== !0 || this._$AL.has(r) || d === void 0 || this.C(r, void 0, n, d);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[P("elementProperties")] = /* @__PURE__ */ new Map(), O[P("finalized")] = /* @__PURE__ */ new Map(), Me?.({ ReactiveElement: O }), (q.reactiveElementVersions ??= []).push("2.1.2");
const ct = globalThis, Ot = (o) => o, k = ct.trustedTypes, xt = k ? k.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, zt = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, Vt = "?" + b, Pe = `<${Vt}>`, T = document, I = () => T.createComment(""), D = (o) => o === null || typeof o != "object" && typeof o != "function", dt = Array.isArray, Ie = (o) => dt(o) || typeof o?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ct = /-->/g, Nt = />/g, E = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rt = /'/g, Mt = /"/g, Kt = /^(?:script|style|textarea|title)$/i, De = (o) => (t, ...e) => ({ _$litType$: o, strings: t, values: e }), m = De(1), C = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), Pt = /* @__PURE__ */ new WeakMap(), S = T.createTreeWalker(T, 129);
function qt(o, t) {
  if (!dt(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return xt !== void 0 ? xt.createHTML(t) : t;
}
const Ue = (o, t) => {
  const e = o.length - 1, s = [];
  let r, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", i = M;
  for (let d = 0; d < e; d++) {
    const a = o[d];
    let c, l, h = -1, f = 0;
    for (; f < a.length && (i.lastIndex = f, l = i.exec(a), l !== null); ) f = i.lastIndex, i === M ? l[1] === "!--" ? i = Ct : l[1] !== void 0 ? i = Nt : l[2] !== void 0 ? (Kt.test(l[2]) && (r = RegExp("</" + l[2], "g")), i = E) : l[3] !== void 0 && (i = E) : i === E ? l[0] === ">" ? (i = r ?? M, h = -1) : l[1] === void 0 ? h = -2 : (h = i.lastIndex - l[2].length, c = l[1], i = l[3] === void 0 ? E : l[3] === '"' ? Mt : Rt) : i === Mt || i === Rt ? i = E : i === Ct || i === Nt ? i = M : (i = E, r = void 0);
    const _ = i === E && o[d + 1].startsWith("/>") ? " " : "";
    n += i === M ? a + Pe : h >= 0 ? (s.push(c), a.slice(0, h) + zt + a.slice(h) + b + _) : a + b + (h === -2 ? d : _);
  }
  return [qt(o, n + (o[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class U {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let n = 0, i = 0;
    const d = t.length - 1, a = this.parts, [c, l] = Ue(t, e);
    if (this.el = U.createElement(c, s), S.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (r = S.nextNode()) !== null && a.length < d; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const h of r.getAttributeNames()) if (h.endsWith(zt)) {
          const f = l[i++], _ = r.getAttribute(h).split(b), $ = /([.?@])?(.*)/.exec(f);
          a.push({ type: 1, index: n, name: $[2], strings: _, ctor: $[1] === "." ? He : $[1] === "?" ? je : $[1] === "@" ? ke : B }), r.removeAttribute(h);
        } else h.startsWith(b) && (a.push({ type: 6, index: n }), r.removeAttribute(h));
        if (Kt.test(r.tagName)) {
          const h = r.textContent.split(b), f = h.length - 1;
          if (f > 0) {
            r.textContent = k ? k.emptyScript : "";
            for (let _ = 0; _ < f; _++) r.append(h[_], I()), S.nextNode(), a.push({ type: 2, index: ++n });
            r.append(h[f], I());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Vt) a.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = r.data.indexOf(b, h + 1)) !== -1; ) a.push({ type: 7, index: n }), h += b.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = T.createElement("template");
    return s.innerHTML = t, s;
  }
}
function N(o, t, e = o, s) {
  if (t === C) return t;
  let r = s !== void 0 ? e._$Co?.[s] : e._$Cl;
  const n = D(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== n && (r?._$AO?.(!1), n === void 0 ? r = void 0 : (r = new n(o), r._$AT(o, e, s)), s !== void 0 ? (e._$Co ??= [])[s] = r : e._$Cl = r), r !== void 0 && (t = N(o, r._$AS(o, t.values), r, s)), t;
}
class Le {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, r = (t?.creationScope ?? T).importNode(e, !0);
    S.currentNode = r;
    let n = S.nextNode(), i = 0, d = 0, a = s[0];
    for (; a !== void 0; ) {
      if (i === a.index) {
        let c;
        a.type === 2 ? c = new L(n, n.nextSibling, this, t) : a.type === 1 ? c = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (c = new ze(n, this, t)), this._$AV.push(c), a = s[++d];
      }
      i !== a?.index && (n = S.nextNode(), i++);
    }
    return S.currentNode = T, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class L {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = N(this, t, e), D(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== C && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ie(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && D(this._$AH) ? this._$AA.nextSibling.data = t : this.T(T.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = U.createElement(qt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(e);
    else {
      const n = new Le(r, this), i = n.u(this.options);
      n.p(e), this.T(i), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = Pt.get(t.strings);
    return e === void 0 && Pt.set(t.strings, e = new U(t)), e;
  }
  k(t) {
    dt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const n of t) r === e.length ? e.push(s = new L(this.O(I()), this.O(I()), this, this.options)) : s = e[r], s._$AI(n), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const s = Ot(t).nextSibling;
      Ot(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class B {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(t, e = this, s, r) {
    const n = this.strings;
    let i = !1;
    if (n === void 0) t = N(this, t, e, 0), i = !D(t) || t !== this._$AH && t !== C, i && (this._$AH = t);
    else {
      const d = t;
      let a, c;
      for (t = n[0], a = 0; a < n.length - 1; a++) c = N(this, d[s + a], e, a), c === C && (c = this._$AH[a]), i ||= !D(c) || c !== this._$AH[a], c === p ? t = p : t !== p && (t += (c ?? "") + n[a + 1]), this._$AH[a] = c;
    }
    i && !r && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class He extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class je extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class ke extends B {
  constructor(t, e, s, r, n) {
    super(t, e, s, r, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = N(this, t, e, 0) ?? p) === C) return;
    const s = this._$AH, r = t === p && s !== p || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== p && (s === p || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ze {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    N(this, t);
  }
}
const Ve = ct.litHtmlPolyfillSupport;
Ve?.(U, L), (ct.litHtmlVersions ??= []).push("3.3.3");
const Ke = (o, t, e) => {
  const s = e?.renderBefore ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = e?.renderBefore ?? null;
    s._$litPart$ = r = new L(t.insertBefore(I(), n), n, void 0, e ?? {});
  }
  return r._$AI(o), r;
};
const ht = globalThis;
class x extends O {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ke(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return C;
  }
}
x._$litElement$ = !0, x.finalized = !0, ht.litElementHydrateSupport?.({ LitElement: x });
const qe = ht.litElementPolyfillSupport;
qe?.({ LitElement: x });
(ht.litElementVersions ??= []).push("4.2.2");
const Bt = [
  "auto_start_stop_enable",
  "auto_start_stop_stop_mode",
  "auto_start_stop_level",
  "auto_start_stop_dtmin",
  "auto_start_stop_error_threshold"
], y = "auto_start_stop_enable", Ft = "auto_start_stop_stop_mode", Wt = "auto_start_stop_level", F = "auto_start_stop_dtmin", W = "auto_start_stop_error_threshold", Be = [
  "auto_start_stop_very_slow",
  "auto_start_stop_slow",
  "auto_start_stop_medium",
  "auto_start_stop_fast",
  "auto_start_stop_personnalise"
], Fe = ["off", "fan_only", "dry"], We = "auto_start_stop_manager", Ye = "is_auto_start_stop_configured", Ge = "auto_start_stop_level", Ze = "auto_start_stop_accumulated_error", Je = "auto_start_stop_accumulated_error_threshold", Qe = "auto_start_stop_last_switch_date", Xe = "is_auto_stop_detected", ts = "switch", It = "select", Dt = "number", Q = {
  [y]: ts,
  [Ft]: It,
  [Wt]: It,
  [F]: Dt,
  [W]: Dt
};
function rt(o, t) {
  try {
    const { byKey: e } = K(o, t);
    return Bt.every((s) => s in e);
  } catch {
    return !1;
  }
}
function Yt(o) {
  if (o === void 0)
    return !1;
  const t = o.trim();
  return t !== "" && Number.isFinite(Number(t));
}
function es(o, t) {
  try {
    const { byKey: e } = K(o, t);
    if (!Bt.every((n) => n in e))
      return;
    const s = (n) => {
      const i = e[n];
      return i === void 0 ? void 0 : o.states[i]?.state;
    };
    if (s(y) !== "on")
      return { kind: "off" };
    const r = [F, W].filter(
      (n) => !Yt(s(n))
    ).length;
    return r > 0 ? { kind: "incomplete", missing: r } : { kind: "complete" };
  } catch {
    return;
  }
}
function Gt(o, t, e) {
  try {
    return K(o, t).byKey[e];
  } catch {
    return;
  }
}
function X(o, t, e) {
  const s = Gt(o, t, e);
  return s === void 0 ? void 0 : o.states[s]?.state;
}
const Zt = {
  "config.title": "Auto start/stop",
  "config.help": "Each change is written immediately to the thermostat's entities. There is no save button.",
  "config.uncovered": "This thermostat is not covered by the auto start/stop plugin, so it has no control to show.",
  "control.enable.label": "Enable auto start/stop",
  "control.enable.helper": "While off, detection does not accumulate and never asks for a stop.",
  "control.stop_mode.label": "Stop mode",
  "control.stop_mode.helper": "The HVAC mode applied to the thermostat when a stop is detected.",
  "control.level.label": "Detection level",
  "control.level.helper": "Presets the minimum duration and the error threshold. “Custom” keeps the two custom values below.",
  "control.dtmin.label": "Minimum duration",
  "control.dtmin.helper": "How long the error must stay below its threshold before a stop is detected.",
  "control.error_threshold.label": "Error threshold",
  "control.error_threshold.helper": "The accumulated error below which a stop is detected.",
  "level.very_slow": "Very slow",
  "level.slow": "Slow",
  "level.medium": "Medium",
  "level.fast": "Fast",
  "level.personnalise": "Custom",
  "stop_mode.off": "Off",
  "stop_mode.fan_only": "Fan only",
  "stop_mode.dry": "Dry",
  "error.missing_configuration": "The thermostat no longer has the configuration this control needs.",
  "error.invalid_auto_start_stop_option": "This value is not accepted for this control.",
  "error.invalid_auto_start_stop_bound": "This value is outside the allowed range.",
  "error.level_already_named": "The custom level only applies to the custom parameters; the level stays as it is.",
  "error.unknown": "The change was refused.",
  "error.read_only": "This configuration is read-only.",
  "widget.title": "Auto start/stop",
  "widget.state": "Detection",
  "widget.state.on": "Active",
  "widget.state.off": "Off",
  "widget.error": "Error / threshold",
  "widget.last_switch": "Last switch",
  "widget.level": "Level",
  "widget.never": "never",
  "widget.unknown": "—",
  "contribution.config.title": "Auto start/stop",
  "contribution.widget.title": "Auto start/stop"
}, ss = {
  "config.title": "Auto start/stop",
  "config.help": "Chaque modification est écrite immédiatement dans les entités du thermostat. Il n'y a pas de bouton Enregistrer.",
  "config.uncovered": "Ce thermostat n'est pas couvert par le plugin auto start/stop : il n'a aucun contrôle à afficher.",
  "control.enable.label": "Activer l'auto start/stop",
  "control.enable.helper": "Tant que c'est désactivé, la détection n'accumule rien et ne demande jamais d'arrêt.",
  "control.stop_mode.label": "Mode d'arrêt",
  "control.stop_mode.helper": "Le mode HVAC appliqué au thermostat lorsqu'un arrêt est détecté.",
  "control.level.label": "Niveau de détection",
  "control.level.helper": "Prérègle la durée minimale et le seuil d'erreur. « Personnalisé » conserve les deux valeurs ci-dessous.",
  "control.dtmin.label": "Durée minimale",
  "control.dtmin.helper": "Durée pendant laquelle l'erreur doit rester sous son seuil avant qu'un arrêt soit détecté.",
  "control.error_threshold.label": "Seuil d'erreur",
  "control.error_threshold.helper": "L'erreur accumulée en dessous de laquelle un arrêt est détecté.",
  "level.very_slow": "Très lent",
  "level.slow": "Lent",
  "level.medium": "Moyen",
  "level.fast": "Rapide",
  "level.personnalise": "Personnalisé",
  "stop_mode.off": "Arrêt",
  "stop_mode.fan_only": "Ventilation seule",
  "stop_mode.dry": "Déshumidification",
  "error.missing_configuration": "Le thermostat n'a plus la configuration nécessaire à ce contrôle.",
  "error.invalid_auto_start_stop_option": "Cette valeur n'est pas acceptée pour ce contrôle.",
  "error.invalid_auto_start_stop_bound": "Cette valeur est hors de la plage autorisée.",
  "error.level_already_named": "Le niveau personnalisé ne s'applique qu'aux paramètres personnalisés ; le niveau reste inchangé.",
  "error.unknown": "La modification a été refusée.",
  "error.read_only": "Cette configuration est en lecture seule.",
  "widget.title": "Auto start/stop",
  "widget.state": "Détection",
  "widget.state.on": "Active",
  "widget.state.off": "Arrêtée",
  "widget.error": "Erreur / seuil",
  "widget.last_switch": "Dernier basculement",
  "widget.level": "Niveau",
  "widget.never": "jamais",
  "widget.unknown": "—",
  "contribution.config.title": "Auto start/stop",
  "contribution.widget.title": "Auto start/stop"
}, Jt = ve(Zt, { fr: ss }), { t: u } = Jt;
function os(o) {
  const t = `error.${o}`;
  return t in Zt ? t : "error.unknown";
}
const Qt = {
  auto_start_stop_very_slow: "level.very_slow",
  auto_start_stop_slow: "level.slow",
  auto_start_stop_medium: "level.medium",
  auto_start_stop_fast: "level.fast",
  auto_start_stop_personnalise: "level.personnalise"
}, rs = {
  off: "stop_mode.off",
  fan_only: "stop_mode.fan_only",
  dry: "stop_mode.dry"
}, ns = {
  type: "number",
  key: F,
  min: 5,
  max: 120,
  step: 1,
  unit: "min"
}, is = {
  type: "number",
  key: W,
  min: 1,
  max: 50,
  step: 0.5
}, tt = {
  auto_start_stop_enable: {
    label: "control.enable.label",
    helper: "control.enable.helper"
  },
  auto_start_stop_stop_mode: {
    label: "control.stop_mode.label",
    helper: "control.stop_mode.helper"
  },
  auto_start_stop_level: {
    label: "control.level.label",
    helper: "control.level.helper"
  },
  auto_start_stop_dtmin: {
    label: "control.dtmin.label",
    helper: "control.dtmin.helper"
  },
  auto_start_stop_error_threshold: {
    label: "control.error_threshold.label",
    helper: "control.error_threshold.helper"
  }
}, z = class z extends x {
  constructor() {
    super(), this._writeErrors = {}, this.narrow = !1, this.thermostatId = "", this.values = {}, this.centralValues = {}, this.errors = {}, this.draft = void 0, this.language = "", this.contributionId = "";
  }
  /** Whether every control is read-only: only when no draft exists. */
  get _readOnly() {
    return this.draft === void 0;
  }
  render() {
    const t = this.hass;
    return t === void 0 ? m`` : rt(t, this.thermostatId) ? this._renderCard(t) : m`<p class="uncovered">${u("config.uncovered")}</p>`;
  }
  /**
   * Draw the card of the section, at parity with the native tabs of the
   * dashboard.
   *
   * The dashboard renders a `thermostat_config` contribution bare and, because
   * this contribution declares `save_actions: "component"`, draws neither a
   * frame nor a footer under it. The frame and the title are therefore ours.
   * `ha-card` renders the title itself in its `header`; the plain fallback has
   * to draw it, since `.header` belongs to that component.
   */
  _renderCard(t) {
    const e = m`
      <p class="helper">${u("config.help")}</p>
      ${this._renderEnable(t)}
      ${this._renderSelect(t, Ft, Fe, rs)}
      ${this._renderSelect(t, Wt, Be, Qt)}
      ${this._renderNumber(t, F, ns)}
      ${this._renderNumber(t, W, is)}
    `, s = u("contribution.config.title");
    return customElements.get("ha-card") === void 0 ? m`<div class="card"><h2>${s}</h2>${e}</div>` : m`
      <ha-card .header=${s}>
        <div class="card-content">${e}</div>
      </ha-card>
    `;
  }
  _renderError(t) {
    const e = this._writeErrors[t];
    return e === void 0 ? p : m`<ha-alert alert-type="error">${e}</ha-alert>`;
  }
  _renderEnable(t) {
    const e = X(t, this.thermostatId, y), s = tt[y];
    return m`
      <div class="row">
        ${this._renderError(y)}
        <div class="label">${u(s.label)}</div>
        <ha-switch
          .checked=${e === "on"}
          .disabled=${this._readOnly || e === void 0}
          @change=${(r) => this._writeSwitch(r.target.checked)}
        ></ha-switch>
        <div class="helper">${u(s.helper)}</div>
      </div>
    `;
  }
  _renderSelect(t, e, s, r) {
    const n = X(t, this.thermostatId, e), i = tt[e], d = {
      type: "select",
      options: s.map((a) => ({ value: a, label: u(r[a]) }))
    };
    return m`
      <div class="row">
        ${this._renderError(e)}
        <ha-selector
          .hass=${t}
          .selector=${wt(d)}
          .value=${n}
          .label=${u(i.label)}
          .helper=${u(i.helper)}
          .disabled=${this._readOnly || n === void 0}
          @value-changed=${(a) => this._writeSelect(e, a.detail.value)}
        ></ha-selector>
      </div>
    `;
  }
  _renderNumber(t, e, s) {
    const r = X(t, this.thermostatId, e), n = tt[e];
    return m`
      <div class="row">
        ${this._renderError(e)}
        <ha-selector
          .hass=${t}
          .selector=${wt(s)}
          .value=${Yt(r) ? Number(r) : void 0}
          .label=${u(n.label)}
          .helper=${u(n.helper)}
          .disabled=${this._readOnly || r === void 0}
          @value-changed=${(i) => this._writeNumber(e, i.detail.value)}
        ></ha-selector>
      </div>
    `;
  }
  async _writeSwitch(t) {
    const e = this._entityId(y);
    e === void 0 || this.hass === void 0 || await this._call(
      y,
      Q[y],
      t ? "turn_on" : "turn_off",
      { entity_id: e }
    );
  }
  async _writeSelect(t, e) {
    const s = this._entityId(t);
    s === void 0 || e === void 0 || this.hass === void 0 || await this._call(t, Q[t], "select_option", {
      entity_id: s,
      option: e
    });
  }
  async _writeNumber(t, e) {
    const s = this._entityId(t);
    s === void 0 || e === void 0 || !Number.isFinite(e) || this.hass === void 0 || await this._call(t, Q[t], "set_value", {
      entity_id: s,
      value: e
    });
  }
  _entityId(t) {
    return this.hass === void 0 ? void 0 : Gt(this.hass, this.thermostatId, t);
  }
  /** Call a service, recording the translated error when it is refused. */
  async _call(t, e, s, r) {
    const n = this.hass;
    if (n !== void 0)
      try {
        await n.callService(e, s, r), this._setWriteError(t, void 0);
      } catch (i) {
        const d = as(i);
        this._setWriteError(t, u(d === void 0 ? "error.unknown" : os(d)));
      }
  }
  _setWriteError(t, e) {
    const s = { ...this._writeErrors };
    e === void 0 ? delete s[t] : s[t] = e, this._writeErrors = s, this.requestUpdate();
  }
};
z.styles = jt`
    :host {
      display: block;
      padding: 16px;
      color: var(--primary-text-color);
    }
    /* The card uses the width of the page, up to a width that stays readable. */
    ha-card {
      display: block;
      max-width: 1240px;
    }
    .card-content {
      padding: 0 16px 16px;
    }
    /* fallback: the card of the section when ha-card is not defined. */
    .card {
      max-width: 1240px;
      padding: 16px;
      background-color: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    h2 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 500;
    }
    .row {
      display: block;
      margin-bottom: 16px;
    }
    .label {
      font-weight: 500;
      margin-bottom: 4px;
    }
    .helper {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
      margin-top: 4px;
    }
    ha-alert {
      display: block;
      margin-bottom: 12px;
    }
    .uncovered {
      color: var(--secondary-text-color);
    }
  `, z.properties = {
  hass: { attribute: !1 },
  narrow: { attribute: !1 },
  thermostatId: { type: String },
  values: { attribute: !1 },
  centralValues: { attribute: !1 },
  errors: { attribute: !1 },
  draft: { attribute: !1 },
  language: { type: String },
  contributionId: { type: String }
};
let nt = z;
function as(o) {
  if (typeof o != "object" || o === null)
    return;
  const t = o;
  for (const s of [t.code, ls(t.data)])
    if (typeof s == "string" && s !== "")
      return s;
  const e = t.message;
  if (typeof e == "string") {
    for (const s of [
      "missing_configuration",
      "invalid_auto_start_stop_option",
      "invalid_auto_start_stop_bound",
      "level_already_named"
    ])
      if (e.includes(s))
        return s;
  }
}
function ls(o) {
  return typeof o == "object" && o !== null ? o.code : void 0;
}
function Ut(o) {
  if (typeof o == "number")
    return Number.isFinite(o) ? o : void 0;
  if (typeof o == "string" && o.trim() !== "") {
    const t = Number(o);
    return Number.isFinite(t) ? t : void 0;
  }
}
function Lt(o) {
  return typeof o == "string" && o !== "" ? o : void 0;
}
function et(o) {
  return typeof o == "boolean" ? o : void 0;
}
function cs(o, t) {
  try {
    const e = K(o, t).climate;
    if (e === void 0)
      return;
    const s = o.states[e]?.attributes;
    if (s === void 0)
      return;
    const r = s[We];
    if (typeof r != "object" || r === null)
      return;
    const n = r;
    return {
      active: et(n.auto_start_stop_enable) ?? !1,
      configured: et(s[Ye]) ?? !1,
      stopDetected: et(n[Xe]),
      error: Ut(n[Ze]),
      threshold: Ut(n[Je]),
      lastSwitch: Lt(n[Qe]),
      level: Lt(n[Ge])
    };
  } catch {
    return;
  }
}
function ds(o, t = Date.now()) {
  if (o === void 0)
    return;
  const e = Date.parse(o);
  return Number.isNaN(e) ? void 0 : Math.max(0, Math.round((t - e) / 6e4));
}
const V = class V extends x {
  constructor() {
    super(), this.narrow = !1, this.thermostatId = "", this.language = "";
  }
  render() {
    const t = this.hass;
    if (t === void 0)
      return m``;
    const e = cs(t, this.thermostatId);
    if (e === void 0 || !e.configured || !e.active)
      return m``;
    const s = u("widget.unknown"), r = ds(e.lastSwitch);
    return m`
      <div class="header">
        <span>${u("widget.title")}</span>
        <span>${e.stopDetected ? u("widget.state.on") : u("widget.state.off")}</span>
      </div>
      <div class="row">
        <span>${u("widget.error")}</span>
        <span class="value">${hs(e, s)}</span>
      </div>
      <div class="row">
        <span>${u("widget.last_switch")}</span>
        <span class="value">${r === void 0 ? u("widget.never") : `${r} min`}</span>
      </div>
      <div class="row">
        <span>${u("widget.level")}</span>
        <span class="value">${us(e.level, s)}</span>
      </div>
    `;
  }
};
V.styles = jt`
    :host {
      display: block;
      padding: 12px;
      color: var(--primary-text-color);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      margin-top: 4px;
    }
    .value {
      font-variant-numeric: tabular-nums;
    }
  `, V.properties = {
  hass: { attribute: !1 },
  narrow: { attribute: !1 },
  thermostatId: { type: String },
  language: { type: String }
};
let it = V;
function hs(o, t) {
  if (o.error === void 0 && o.threshold === void 0)
    return t;
  const e = o.error === void 0 ? t : String(o.error), s = o.threshold === void 0 ? t : String(o.threshold);
  return `${e} / ${s}`;
}
function us(o, t) {
  if (o === void 0)
    return t;
  const e = Qt[o];
  return e === void 0 ? t : u(e);
}
function Xt(o, t) {
  customElements.get(o) === void 0 && customElements.define(o, t);
}
Xt("vtherm-auto-start-stop-config", nt);
Xt("vtherm-auto-start-stop-widget", it);
_e({
  id: "vtherm_auto_start_stop",
  translations: Jt,
  contributions: {
    thermostat_config: [
      {
        id: "vtherm_auto_start_stop.tab.main",
        title: "contribution.config.title",
        icon: "mdi:power-cycle",
        component: "vtherm-auto-start-stop-config",
        placement: { after: "core_auto_start_stop.tab.main" },
        on_missing: "last",
        group: ye.features,
        save_actions: "component",
        visible: ({ hass: o, thermostatId: t }) => rt(o, t),
        status: ({ hass: o, thermostatId: t }) => es(o, t)
      }
    ],
    thermostat_widget: [
      {
        id: "vtherm_auto_start_stop.widget.auto_start_stop",
        component: "vtherm-auto-start-stop-widget",
        size: { columns: 1, rows: 2 },
        placement: { after: "core_auto_start_stop.widget.auto_start_stop" },
        on_missing: "last",
        visible: ({ hass: o, thermostatId: t }) => rt(o, t)
      }
    ]
  }
});
