import { getEntryEntities as D, defineTranslations as Ut, selectorOf as st, registerUiPlugin as Lt, CORE_MENU_GROUPS as It } from "@vtherm/dashboard-sdk";
const M = globalThis, J = M.ShadowRoot && (M.ShadyCSS === void 0 || M.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), rt = /* @__PURE__ */ new WeakMap();
let $t = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (J && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = rt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && rt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Dt = (r) => new $t(typeof r == "string" ? r : r + "", void 0, Q), gt = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((s, o, i) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + r[i + 1], r[0]);
  return new $t(e, r, Q);
}, Ht = (r, t) => {
  if (J) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), o = M.litNonce;
    o !== void 0 && s.setAttribute("nonce", o), s.textContent = e.cssText, r.appendChild(s);
  }
}, ot = J ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Dt(e);
})(r) : r;
const { is: kt, defineProperty: jt, getOwnPropertyDescriptor: Bt, getOwnPropertyNames: zt, getOwnPropertySymbols: Vt, getPrototypeOf: qt } = Object, H = globalThis, it = H.trustedTypes, Kt = it ? it.emptyScript : "", Wt = H.reactiveElementPolyfillSupport, C = (r, t) => r, F = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Kt : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, yt = (r, t) => !kt(r, t), nt = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: yt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), H.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let A = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = nt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, s, e);
      o !== void 0 && jt(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: o, set: i } = Bt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(n) {
      this[e] = n;
    } };
    return { get: o, set(n) {
      const l = o?.call(this);
      i?.call(this, n), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? nt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(C("elementProperties"))) return;
    const t = qt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(C("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(C("properties"))) {
      const e = this.properties, s = [...zt(e), ...Vt(e)];
      for (const o of s) this.createProperty(o, e[o]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, o] of e) this.elementProperties.set(s, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const o = this._$Eu(e, s);
      o !== void 0 && this._$Eh.set(o, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const o of s) e.unshift(ot(o));
    } else t !== void 0 && e.push(ot(t));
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
    return Ht(t, this.constructor.elementStyles), t;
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
    const s = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, s);
    if (o !== void 0 && s.reflect === !0) {
      const i = (s.converter?.toAttribute !== void 0 ? s.converter : F).toAttribute(e, s.type);
      this._$Em = t, i == null ? this.removeAttribute(o) : this.setAttribute(o, i), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const s = this.constructor, o = s._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const i = s.getPropertyOptions(o), n = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : F;
      this._$Em = o;
      const l = n.fromAttribute(e, i.type);
      this[o] = l ?? this._$Ej?.get(o) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, o = !1, i) {
    if (t !== void 0) {
      const n = this.constructor;
      if (o === !1 && (i = this[t]), s ??= n.getPropertyOptions(t), !((s.hasChanged ?? yt)(i, e) || s.useDefault && s.reflect && i === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: o, wrapped: i }, n) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? e ?? this[t]), i !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [o, i] of this._$Ep) this[o] = i;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [o, i] of s) {
        const { wrapped: n } = i, l = this[o];
        n !== !0 || this._$AL.has(o) || l === void 0 || this.C(o, void 0, i, l);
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
A.elementStyles = [], A.shadowRootOptions = { mode: "open" }, A[C("elementProperties")] = /* @__PURE__ */ new Map(), A[C("finalized")] = /* @__PURE__ */ new Map(), Wt?.({ ReactiveElement: A }), (H.reactiveElementVersions ??= []).push("2.1.2");
const X = globalThis, at = (r) => r, U = X.trustedTypes, lt = U ? U.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, bt = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, At = "?" + $, Ft = `<${At}>`, b = document, O = () => b.createComment(""), x = (r) => r === null || typeof r != "object" && typeof r != "function", tt = Array.isArray, Yt = (r) => tt(r) || typeof r?.[Symbol.iterator] == "function", z = `[ 	
\f\r]`, T = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ht = /-->/g, ct = />/g, g = RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), dt = /'/g, ut = /"/g, wt = /^(?:script|style|textarea|title)$/i, Gt = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), _ = Gt(1), E = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), pt = /* @__PURE__ */ new WeakMap(), y = b.createTreeWalker(b, 129);
function Et(r, t) {
  if (!tt(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return lt !== void 0 ? lt.createHTML(t) : t;
}
const Zt = (r, t) => {
  const e = r.length - 1, s = [];
  let o, i = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = T;
  for (let l = 0; l < e; l++) {
    const a = r[l];
    let u, p, h = -1, f = 0;
    for (; f < a.length && (n.lastIndex = f, p = n.exec(a), p !== null); ) f = n.lastIndex, n === T ? p[1] === "!--" ? n = ht : p[1] !== void 0 ? n = ct : p[2] !== void 0 ? (wt.test(p[2]) && (o = RegExp("</" + p[2], "g")), n = g) : p[3] !== void 0 && (n = g) : n === g ? p[0] === ">" ? (n = o ?? T, h = -1) : p[1] === void 0 ? h = -2 : (h = n.lastIndex - p[2].length, u = p[1], n = p[3] === void 0 ? g : p[3] === '"' ? ut : dt) : n === ut || n === dt ? n = g : n === ht || n === ct ? n = T : (n = g, o = void 0);
    const m = n === g && r[l + 1].startsWith("/>") ? " " : "";
    i += n === T ? a + Ft : h >= 0 ? (s.push(u), a.slice(0, h) + bt + a.slice(h) + $ + m) : a + $ + (h === -2 ? l : m);
  }
  return [Et(r, i + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class N {
  constructor({ strings: t, _$litType$: e }, s) {
    let o;
    this.parts = [];
    let i = 0, n = 0;
    const l = t.length - 1, a = this.parts, [u, p] = Zt(t, e);
    if (this.el = N.createElement(u, s), y.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (o = y.nextNode()) !== null && a.length < l; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const h of o.getAttributeNames()) if (h.endsWith(bt)) {
          const f = p[n++], m = o.getAttribute(h).split($), P = /([.?@])?(.*)/.exec(f);
          a.push({ type: 1, index: i, name: P[2], strings: m, ctor: P[1] === "." ? Qt : P[1] === "?" ? Xt : P[1] === "@" ? te : k }), o.removeAttribute(h);
        } else h.startsWith($) && (a.push({ type: 6, index: i }), o.removeAttribute(h));
        if (wt.test(o.tagName)) {
          const h = o.textContent.split($), f = h.length - 1;
          if (f > 0) {
            o.textContent = U ? U.emptyScript : "";
            for (let m = 0; m < f; m++) o.append(h[m], O()), y.nextNode(), a.push({ type: 2, index: ++i });
            o.append(h[f], O());
          }
        }
      } else if (o.nodeType === 8) if (o.data === At) a.push({ type: 2, index: i });
      else {
        let h = -1;
        for (; (h = o.data.indexOf($, h + 1)) !== -1; ) a.push({ type: 7, index: i }), h += $.length - 1;
      }
      i++;
    }
  }
  static createElement(t, e) {
    const s = b.createElement("template");
    return s.innerHTML = t, s;
  }
}
function S(r, t, e = r, s) {
  if (t === E) return t;
  let o = s !== void 0 ? e._$Co?.[s] : e._$Cl;
  const i = x(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== i && (o?._$AO?.(!1), i === void 0 ? o = void 0 : (o = new i(r), o._$AT(r, e, s)), s !== void 0 ? (e._$Co ??= [])[s] = o : e._$Cl = o), o !== void 0 && (t = S(r, o._$AS(r, t.values), o, s)), t;
}
class Jt {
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
    const { el: { content: e }, parts: s } = this._$AD, o = (t?.creationScope ?? b).importNode(e, !0);
    y.currentNode = o;
    let i = y.nextNode(), n = 0, l = 0, a = s[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let u;
        a.type === 2 ? u = new R(i, i.nextSibling, this, t) : a.type === 1 ? u = new a.ctor(i, a.name, a.strings, this, t) : a.type === 6 && (u = new ee(i, this, t)), this._$AV.push(u), a = s[++l];
      }
      n !== a?.index && (i = y.nextNode(), n++);
    }
    return y.currentNode = b, o;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class R {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, s, o) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    t = S(this, t, e), x(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== E && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Yt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && x(this._$AH) ? this._$AA.nextSibling.data = t : this.T(b.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: s } = t, o = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = N.createElement(Et(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === o) this._$AH.p(e);
    else {
      const i = new Jt(o, this), n = i.u(this.options);
      i.p(e), this.T(n), this._$AH = i;
    }
  }
  _$AC(t) {
    let e = pt.get(t.strings);
    return e === void 0 && pt.set(t.strings, e = new N(t)), e;
  }
  k(t) {
    tt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, o = 0;
    for (const i of t) o === e.length ? e.push(s = new R(this.O(O()), this.O(O()), this, this.options)) : s = e[o], s._$AI(i), o++;
    o < e.length && (this._$AR(s && s._$AB.nextSibling, o), e.length = o);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const s = at(t).nextSibling;
      at(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class k {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, o, i) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = o, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(t, e = this, s, o) {
    const i = this.strings;
    let n = !1;
    if (i === void 0) t = S(this, t, e, 0), n = !x(t) || t !== this._$AH && t !== E, n && (this._$AH = t);
    else {
      const l = t;
      let a, u;
      for (t = i[0], a = 0; a < i.length - 1; a++) u = S(this, l[s + a], e, a), u === E && (u = this._$AH[a]), n ||= !x(u) || u !== this._$AH[a], u === d ? t = d : t !== d && (t += (u ?? "") + i[a + 1]), this._$AH[a] = u;
    }
    n && !o && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Qt extends k {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Xt extends k {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class te extends k {
  constructor(t, e, s, o, i) {
    super(t, e, s, o, i), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = S(this, t, e, 0) ?? d) === E) return;
    const s = this._$AH, o = t === d && s !== d || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, i = t !== d && (s === d || o);
    o && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ee {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    S(this, t);
  }
}
const se = X.litHtmlPolyfillSupport;
se?.(N, R), (X.litHtmlVersions ??= []).push("3.3.3");
const re = (r, t, e) => {
  const s = e?.renderBefore ?? t;
  let o = s._$litPart$;
  if (o === void 0) {
    const i = e?.renderBefore ?? null;
    s._$litPart$ = o = new R(t.insertBefore(O(), i), i, void 0, e ?? {});
  }
  return o._$AI(r), o;
};
const et = globalThis;
class w extends A {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = re(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return E;
  }
}
w._$litElement$ = !0, w.finalized = !0, et.litElementHydrateSupport?.({ LitElement: w });
const oe = et.litElementPolyfillSupport;
oe?.({ LitElement: w });
(et.litElementVersions ??= []).push("4.2.2");
const St = [
  "auto_start_stop_enable",
  "auto_start_stop_stop_mode",
  "auto_start_stop_level",
  "auto_start_stop_dtmin",
  "auto_start_stop_error_threshold"
], v = "auto_start_stop_enable", Tt = "auto_start_stop_stop_mode", Ct = "auto_start_stop_level", j = "auto_start_stop_dtmin", B = "auto_start_stop_error_threshold", ie = [
  "auto_start_stop_very_slow",
  "auto_start_stop_slow",
  "auto_start_stop_medium",
  "auto_start_stop_fast",
  "auto_start_stop_personnalise"
], ne = ["off", "fan_only", "dry"], ae = "auto_start_stop_manager", le = "is_auto_start_stop_configured", he = "auto_start_stop_level", ce = "auto_start_stop_accumulated_error", de = "auto_start_stop_accumulated_error_threshold", ue = "auto_start_stop_last_switch_date", pe = "is_auto_stop_detected", _e = "switch", _t = "select", ft = "number", V = {
  [v]: _e,
  [Tt]: _t,
  [Ct]: _t,
  [j]: ft,
  [B]: ft
};
function Y(r, t) {
  try {
    const { byKey: e } = D(r, t);
    return St.every((s) => s in e);
  } catch {
    return !1;
  }
}
function Ot(r) {
  if (r === void 0)
    return !1;
  const t = r.trim();
  return t !== "" && Number.isFinite(Number(t));
}
function fe(r, t) {
  try {
    const { byKey: e } = D(r, t);
    if (!St.every((i) => i in e))
      return;
    const s = (i) => {
      const n = e[i];
      return n === void 0 ? void 0 : r.states[n]?.state;
    };
    if (s(v) !== "on")
      return { kind: "off" };
    const o = [j, B].filter(
      (i) => !Ot(s(i))
    ).length;
    return o > 0 ? { kind: "incomplete", missing: o } : { kind: "complete" };
  } catch {
    return;
  }
}
function xt(r, t, e) {
  try {
    return D(r, t).byKey[e];
  } catch {
    return;
  }
}
function q(r, t, e) {
  const s = xt(r, t, e);
  return s === void 0 ? void 0 : r.states[s]?.state;
}
const Nt = {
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
}, me = {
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
}, Rt = Ut(Nt, { fr: me }), { t: c } = Rt;
function ve(r) {
  const t = `error.${r}`;
  return t in Nt ? t : "error.unknown";
}
const Pt = {
  auto_start_stop_very_slow: "level.very_slow",
  auto_start_stop_slow: "level.slow",
  auto_start_stop_medium: "level.medium",
  auto_start_stop_fast: "level.fast",
  auto_start_stop_personnalise: "level.personnalise"
}, $e = {
  off: "stop_mode.off",
  fan_only: "stop_mode.fan_only",
  dry: "stop_mode.dry"
}, ge = {
  type: "number",
  key: j,
  min: 5,
  max: 120,
  step: 1,
  unit: "min"
}, ye = {
  type: "number",
  key: B,
  min: 1,
  max: 50,
  step: 0.5
}, K = {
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
}, L = class L extends w {
  constructor() {
    super(), this._writeErrors = {}, this.narrow = !1, this.thermostatId = "", this.values = {}, this.centralValues = {}, this.errors = {}, this.draft = void 0, this.language = "", this.contributionId = "";
  }
  /** Whether every control is read-only: only when no draft exists. */
  get _readOnly() {
    return this.draft === void 0;
  }
  render() {
    const t = this.hass;
    return t === void 0 ? _`` : Y(t, this.thermostatId) ? _`
      <p class="helper">${c("config.help")}</p>
      ${this._renderEnable(t)}
      ${this._renderSelect(t, Tt, ne, $e)}
      ${this._renderSelect(t, Ct, ie, Pt)}
      ${this._renderNumber(t, j, ge)}
      ${this._renderNumber(t, B, ye)}
    ` : _`<p class="uncovered">${c("config.uncovered")}</p>`;
  }
  _renderError(t) {
    const e = this._writeErrors[t];
    return e === void 0 ? d : _`<ha-alert alert-type="error">${e}</ha-alert>`;
  }
  _renderEnable(t) {
    const e = q(t, this.thermostatId, v), s = K[v];
    return _`
      <div class="row">
        ${this._renderError(v)}
        <div class="label">${c(s.label)}</div>
        <ha-switch
          .checked=${e === "on"}
          .disabled=${this._readOnly || e === void 0}
          @change=${(o) => this._writeSwitch(o.target.checked)}
        ></ha-switch>
        <div class="helper">${c(s.helper)}</div>
      </div>
    `;
  }
  _renderSelect(t, e, s, o) {
    const i = q(t, this.thermostatId, e), n = K[e], l = {
      type: "select",
      key: e,
      options: s.map((a) => ({ value: a, label: c(o[a]) }))
    };
    return _`
      <div class="row">
        ${this._renderError(e)}
        <ha-selector
          .hass=${t}
          .selector=${st(l)}
          .value=${i}
          .label=${c(n.label)}
          .helper=${c(n.helper)}
          .disabled=${this._readOnly || i === void 0}
          @value-changed=${(a) => this._writeSelect(e, a.detail.value)}
        ></ha-selector>
      </div>
    `;
  }
  _renderNumber(t, e, s) {
    const o = q(t, this.thermostatId, e), i = K[e];
    return _`
      <div class="row">
        ${this._renderError(e)}
        <ha-selector
          .hass=${t}
          .selector=${st(s)}
          .value=${Ot(o) ? Number(o) : void 0}
          .label=${c(i.label)}
          .helper=${c(i.helper)}
          .disabled=${this._readOnly || o === void 0}
          @value-changed=${(n) => this._writeNumber(e, n.detail.value)}
        ></ha-selector>
      </div>
    `;
  }
  async _writeSwitch(t) {
    const e = this._entityId(v);
    e === void 0 || this.hass === void 0 || await this._call(
      v,
      V[v],
      t ? "turn_on" : "turn_off",
      { entity_id: e }
    );
  }
  async _writeSelect(t, e) {
    const s = this._entityId(t);
    s === void 0 || e === void 0 || this.hass === void 0 || await this._call(t, V[t], "select_option", {
      entity_id: s,
      option: e
    });
  }
  async _writeNumber(t, e) {
    const s = this._entityId(t);
    s === void 0 || e === void 0 || !Number.isFinite(e) || this.hass === void 0 || await this._call(t, V[t], "set_value", {
      entity_id: s,
      value: e
    });
  }
  _entityId(t) {
    return this.hass === void 0 ? void 0 : xt(this.hass, this.thermostatId, t);
  }
  /** Call a service, recording the translated error when it is refused. */
  async _call(t, e, s, o) {
    const i = this.hass;
    if (i !== void 0)
      try {
        await i.callService(e, s, o), this._setWriteError(t, void 0);
      } catch (n) {
        const l = be(n);
        this._setWriteError(t, c(l === void 0 ? "error.unknown" : ve(l)));
      }
  }
  _setWriteError(t, e) {
    const s = { ...this._writeErrors };
    e === void 0 ? delete s[t] : s[t] = e, this._writeErrors = s, this.requestUpdate();
  }
};
L.styles = gt`
    :host {
      display: block;
      color: var(--primary-text-color);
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
  `, L.properties = {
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
let G = L;
function be(r) {
  if (typeof r != "object" || r === null)
    return;
  const t = r;
  for (const s of [t.code, Ae(t.data)])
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
function Ae(r) {
  return typeof r == "object" && r !== null ? r.code : void 0;
}
function mt(r) {
  if (typeof r == "number")
    return Number.isFinite(r) ? r : void 0;
  if (typeof r == "string" && r.trim() !== "") {
    const t = Number(r);
    return Number.isFinite(t) ? t : void 0;
  }
}
function vt(r) {
  return typeof r == "string" && r !== "" ? r : void 0;
}
function W(r) {
  return typeof r == "boolean" ? r : void 0;
}
function we(r, t) {
  try {
    const e = D(r, t).climate;
    if (e === void 0)
      return;
    const s = r.states[e]?.attributes;
    if (s === void 0)
      return;
    const o = s[ae];
    if (typeof o != "object" || o === null)
      return;
    const i = o;
    return {
      active: W(i.auto_start_stop_enable) ?? !1,
      configured: W(s[le]) ?? !1,
      stopDetected: W(i[pe]),
      error: mt(i[ce]),
      threshold: mt(i[de]),
      lastSwitch: vt(i[ue]),
      level: vt(i[he])
    };
  } catch {
    return;
  }
}
function Ee(r, t = Date.now()) {
  if (r === void 0)
    return;
  const e = Date.parse(r);
  return Number.isNaN(e) ? void 0 : Math.max(0, Math.round((t - e) / 6e4));
}
const I = class I extends w {
  constructor() {
    super(), this.narrow = !1, this.thermostatId = "", this.language = "";
  }
  render() {
    const t = this.hass;
    if (t === void 0)
      return _``;
    const e = we(t, this.thermostatId);
    if (e === void 0 || !e.configured || !e.active)
      return _``;
    const s = c("widget.unknown"), o = Ee(e.lastSwitch);
    return _`
      <ha-card>
        <div class="header">
          <span>${c("widget.title")}</span>
          <span>${e.stopDetected ? c("widget.state.on") : c("widget.state.off")}</span>
        </div>
        <div class="row">
          <span>${c("widget.error")}</span>
          <span class="value">${Se(e, s)}</span>
        </div>
        <div class="row">
          <span>${c("widget.last_switch")}</span>
          <span class="value">${o === void 0 ? c("widget.never") : `${o} min`}</span>
        </div>
        <div class="row">
          <span>${c("widget.level")}</span>
          <span class="value">${Te(e.level, s)}</span>
        </div>
      </ha-card>
    `;
  }
};
I.styles = gt`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    ha-card {
      padding: 12px;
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
  `, I.properties = {
  hass: { attribute: !1 },
  narrow: { attribute: !1 },
  thermostatId: { type: String },
  language: { type: String }
};
let Z = I;
function Se(r, t) {
  if (r.error === void 0 && r.threshold === void 0)
    return t;
  const e = r.error === void 0 ? t : String(r.error), s = r.threshold === void 0 ? t : String(r.threshold);
  return `${e} / ${s}`;
}
function Te(r, t) {
  if (r === void 0)
    return t;
  const e = Pt[r];
  return e === void 0 ? t : c(e);
}
function Mt(r, t) {
  customElements.get(r) === void 0 && customElements.define(r, t);
}
Mt("vtherm-auto-start-stop-config", G);
Mt("vtherm-auto-start-stop-widget", Z);
Lt({
  id: "vtherm_auto_start_stop",
  translations: Rt,
  contributions: {
    thermostat_config: [
      {
        id: "vtherm_auto_start_stop.tab.main",
        title: "contribution.config.title",
        icon: "mdi:power-cycle",
        component: "vtherm-auto-start-stop-config",
        placement: { after: "core_auto_start_stop.tab.main" },
        on_missing: "last",
        group: It.features,
        save_actions: "component",
        visible: ({ hass: r, thermostatId: t }) => Y(r, t),
        status: ({ hass: r, thermostatId: t }) => fe(r, t)
      }
    ],
    thermostat_widget: [
      {
        id: "vtherm_auto_start_stop.widget.auto_start_stop",
        component: "vtherm-auto-start-stop-widget",
        size: { columns: 1, rows: 2 },
        placement: { after: "core_auto_start_stop.widget.auto_start_stop" },
        on_missing: "last",
        visible: ({ hass: r, thermostatId: t }) => Y(r, t)
      }
    ]
  }
});
