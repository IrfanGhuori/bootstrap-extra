/*!
 * Bootstrap  v5.3.2 (https://github.com/IrfanGhuori/bootstrap-extra-7.8)
 * Copyright 2011-2024 The Bootstrap Authors
 * Licensed under MIT (https://github.com/IrfanGhuori/bootstrap-extra-7.8/blob/master/LICENSE)
 */
var $videoSrc;
!(function (t, e) {
    "object" == typeof exports && "undefined" != typeof module
        ? (module.exports = e(require("@popperjs/core")))
        : "function" == typeof define && define.amd
          ? define(["@popperjs/core"], e)
          : ((t = "undefined" != typeof globalThis ? globalThis : t || self).bootstrap = e(t.Popper));
})(this, function (t) {
    "use strict";
    const e = (function (t) {
            const e = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
            if (t)
                for (const s in t)
                    if ("default" !== s) {
                        const i = Object.getOwnPropertyDescriptor(t, s);
                        Object.defineProperty(e, s, i.get ? i : { enumerable: !0, get: () => t[s] });
                    }
            return (e.default = t), Object.freeze(e);
        })(t),
        s = new Map(),
        i = {
            set(t, e, i) {
                s.has(t) || s.set(t, new Map());
                const n = s.get(t);
                n.has(e) || 0 === n.size
                    ? n.set(e, i)
                    : console.error(
                          `Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(n.keys())[0]}.`
                      );
            },
            get: (t, e) => (s.has(t) && s.get(t).get(e)) || null,
            remove(t, e) {
                if (!s.has(t)) return;
                const i = s.get(t);
                i.delete(e), 0 === i.size && s.delete(t);
            },
        },
        n = "transitionend",
        o = (t) => (
            t && window.CSS && window.CSS.escape && (t = t.replace(/#([^\s"#']+)/g, (t, e) => `#${CSS.escape(e)}`)), t
        ),
        r = (t) => {
            t.dispatchEvent(new Event(n));
        },
        a = (t) => !(!t || "object" != typeof t) && (void 0 !== t.jquery && (t = t[0]), void 0 !== t.nodeType),
        l = (t) =>
            a(t) ? (t.jquery ? t[0] : t) : "string" == typeof t && t.length > 0 ? document.querySelector(o(t)) : null,
        c = (t) => {
            if (!a(t) || 0 === t.getClientRects().length) return !1;
            const e = "visible" === getComputedStyle(t).getPropertyValue("visibility"),
                s = t.closest("details:not([open])");
            if (!s) return e;
            if (s !== t) {
                const e = t.closest("summary");
                if (e && e.parentNode !== s) return !1;
                if (null === e) return !1;
            }
            return e;
        },
        h = (t) =>
            !t ||
            t.nodeType !== Node.ELEMENT_NODE ||
            !!t.classList.contains("disabled") ||
            (void 0 !== t.disabled ? t.disabled : t.hasAttribute("disabled") && "false" !== t.getAttribute("disabled")),
        d = (t) => {
            if (!document.documentElement.attachShadow) return null;
            if ("function" == typeof t.getRootNode) {
                const e = t.getRootNode();
                return e instanceof ShadowRoot ? e : null;
            }
            return t instanceof ShadowRoot ? t : t.parentNode ? d(t.parentNode) : null;
        },
        u = () => {},
        g = (t) => {
            t.offsetHeight;
        },
        f = () => (window.jQuery && !document.body.hasAttribute("data-bs-no-jquery") ? window.jQuery : null),
        m = [],
        p = () => "rtl" === document.documentElement.dir,
        _ = (t) => {
            var e;
            (e = () => {
                const e = f();
                if (e) {
                    const s = t.NAME,
                        i = e.fn[s];
                    (e.fn[s] = t.jQueryInterface),
                        (e.fn[s].Constructor = t),
                        (e.fn[s].noConflict = () => ((e.fn[s] = i), t.jQueryInterface));
                }
            }),
                "loading" === document.readyState
                    ? (m.length ||
                          document.addEventListener("DOMContentLoaded", () => {
                              for (const t of m) t();
                          }),
                      m.push(e))
                    : e();
        },
        b = (t, e = [], s = t) => ("function" == typeof t ? t(...e) : s),
        v = (t, e, s = !0) => {
            if (!s) return void b(t);
            const i =
                ((t) => {
                    if (!t) return 0;
                    let { transitionDuration: e, transitionDelay: s } = window.getComputedStyle(t);
                    const i = Number.parseFloat(e),
                        n = Number.parseFloat(s);
                    return i || n
                        ? ((e = e.split(",")[0]),
                          (s = s.split(",")[0]),
                          1e3 * (Number.parseFloat(e) + Number.parseFloat(s)))
                        : 0;
                })(e) + 5;
            let o = !1;
            const a = ({ target: s }) => {
                s === e && ((o = !0), e.removeEventListener(n, a), b(t));
            };
            e.addEventListener(n, a),
                setTimeout(() => {
                    o || r(e);
                }, i);
        },
        y = (t, e, s, i) => {
            const n = t.length;
            let o = t.indexOf(e);
            return -1 === o
                ? !s && i
                    ? t[n - 1]
                    : t[0]
                : ((o += s ? 1 : -1), i && (o = (o + n) % n), t[Math.max(0, Math.min(o, n - 1))]);
        },
        w = /[^.]*(?=\..*)\.|.*/,
        A = /\..*/,
        C = /::\d+$/,
        E = {};
    let $ = 1;
    const T = { mouseenter: "mouseover", mouseleave: "mouseout" },
        k = new Set([
            "click",
            "dblclick",
            "mouseup",
            "mousedown",
            "contextmenu",
            "mousewheel",
            "DOMMouseScroll",
            "mouseover",
            "mouseout",
            "mousemove",
            "selectstart",
            "selectend",
            "keydown",
            "keypress",
            "keyup",
            "orientationchange",
            "touchstart",
            "touchmove",
            "touchend",
            "touchcancel",
            "pointerdown",
            "pointermove",
            "pointerup",
            "pointerleave",
            "pointercancel",
            "gesturestart",
            "gesturechange",
            "gestureend",
            "focus",
            "blur",
            "change",
            "reset",
            "select",
            "submit",
            "focusin",
            "focusout",
            "load",
            "unload",
            "beforeunload",
            "resize",
            "move",
            "DOMContentLoaded",
            "readystatechange",
            "error",
            "abort",
            "scroll",
        ]);
    function S(t, e) {
        return (e && `${e}::${$++}`) || t.uidEvent || $++;
    }
    function I(t) {
        const e = S(t);
        return (t.uidEvent = e), (E[e] = E[e] || {}), E[e];
    }
    function L(t, e, s = null) {
        return Object.values(t).find((t) => t.callable === e && t.delegationSelector === s);
    }
    function x(t, e, s) {
        const i = "string" == typeof e,
            n = i ? s : e || s;
        let o = M(t);
        return k.has(o) || (o = t), [i, n, o];
    }
    function O(t, e, s, i, n) {
        if ("string" != typeof e || !t) return;
        let [o, r, a] = x(e, s, i);
        if (e in T) {
            const t = (t) =>
                function (e) {
                    if (
                        !e.relatedTarget ||
                        (e.relatedTarget !== e.delegateTarget && !e.delegateTarget.contains(e.relatedTarget))
                    )
                        return t.call(this, e);
                };
            r = t(r);
        }
        const l = I(t),
            c = l[a] || (l[a] = {}),
            h = L(c, r, o ? s : null);
        if (h) return void (h.oneOff = h.oneOff && n);
        const d = S(r, e.replace(w, "")),
            u = o
                ? (function (t, e, s) {
                      return function i(n) {
                          const o = t.querySelectorAll(e);
                          for (let { target: r } = n; r && r !== this; r = r.parentNode)
                              for (const a of o)
                                  if (a === r)
                                      return (
                                          j(n, { delegateTarget: r }),
                                          i.oneOff && P.off(t, n.type, e, s),
                                          s.apply(r, [n])
                                      );
                      };
                  })(t, s, r)
                : (function (t, e) {
                      return function s(i) {
                          return j(i, { delegateTarget: t }), s.oneOff && P.off(t, i.type, e), e.apply(t, [i]);
                      };
                  })(t, r);
        (u.delegationSelector = o ? s : null),
            (u.callable = r),
            (u.oneOff = n),
            (u.uidEvent = d),
            (c[d] = u),
            t.addEventListener(a, u, o);
    }
    function D(t, e, s, i, n) {
        const o = L(e[s], i, n);
        o && (t.removeEventListener(s, o, Boolean(n)), delete e[s][o.uidEvent]);
    }
    function N(t, e, s, i) {
        const n = e[s] || {};
        for (const [o, r] of Object.entries(n)) o.includes(i) && D(t, e, s, r.callable, r.delegationSelector);
    }
    function M(t) {
        return (t = t.replace(A, "")), T[t] || t;
    }
    const P = {
        on(t, e, s, i) {
            O(t, e, s, i, !1);
        },
        one(t, e, s, i) {
            O(t, e, s, i, !0);
        },
        off(t, e, s, i) {
            if ("string" != typeof e || !t) return;
            const [n, o, r] = x(e, s, i),
                a = r !== e,
                l = I(t),
                c = l[r] || {},
                h = e.startsWith(".");
            if (void 0 === o) {
                if (h) for (const s of Object.keys(l)) N(t, l, s, e.slice(1));
                for (const [s, i] of Object.entries(c)) {
                    const n = s.replace(C, "");
                    (a && !e.includes(n)) || D(t, l, r, i.callable, i.delegationSelector);
                }
            } else {
                if (!Object.keys(c).length) return;
                D(t, l, r, o, n ? s : null);
            }
        },
        trigger(t, e, s) {
            if ("string" != typeof e || !t) return null;
            const i = f();
            let n = null,
                o = !0,
                r = !0,
                a = !1;
            e !== M(e) &&
                i &&
                ((n = i.Event(e, s)),
                i(t).trigger(n),
                (o = !n.isPropagationStopped()),
                (r = !n.isImmediatePropagationStopped()),
                (a = n.isDefaultPrevented()));
            const l = j(new Event(e, { bubbles: o, cancelable: !0 }), s);
            return a && l.preventDefault(), r && t.dispatchEvent(l), l.defaultPrevented && n && n.preventDefault(), l;
        },
    };
    function j(t, e = {}) {
        for (const [s, i] of Object.entries(e))
            try {
                t[s] = i;
            } catch (e) {
                Object.defineProperty(t, s, { configurable: !0, get: () => i });
            }
        return t;
    }
    function F(t) {
        if ("true" === t) return !0;
        if ("false" === t) return !1;
        if (t === Number(t).toString()) return Number(t);
        if ("" === t || "null" === t) return null;
        if ("string" != typeof t) return t;
        try {
            return JSON.parse(decodeURIComponent(t));
        } catch (e) {
            return t;
        }
    }
    function H(t) {
        return t.replace(/[A-Z]/g, (t) => `-${t.toLowerCase()}`);
    }
    const z = {
        setDataAttribute(t, e, s) {
            t.setAttribute(`data-bs-${H(e)}`, s);
        },
        removeDataAttribute(t, e) {
            t.removeAttribute(`data-bs-${H(e)}`);
        },
        getDataAttributes(t) {
            if (!t) return {};
            const e = {},
                s = Object.keys(t.dataset).filter((t) => t.startsWith("bs") && !t.startsWith("bsConfig"));
            for (const i of s) {
                let s = i.replace(/^bs/, "");
                (s = s.charAt(0).toLowerCase() + s.slice(1, s.length)), (e[s] = F(t.dataset[i]));
            }
            return e;
        },
        getDataAttribute: (t, e) => F(t.getAttribute(`data-bs-${H(e)}`)),
    };
    class B {
        static get Default() {
            return {};
        }
        static get DefaultType() {
            return {};
        }
        static get NAME() {
            throw new Error('You have to implement the static method "NAME", for each component!');
        }
        _getConfig(t) {
            return (t = this._mergeConfigObj(t)), (t = this._configAfterMerge(t)), this._typeCheckConfig(t), t;
        }
        _configAfterMerge(t) {
            return t;
        }
        _mergeConfigObj(t, e) {
            const s = a(e) ? z.getDataAttribute(e, "config") : {};
            return {
                ...this.constructor.Default,
                ...("object" == typeof s ? s : {}),
                ...(a(e) ? z.getDataAttributes(e) : {}),
                ...("object" == typeof t ? t : {}),
            };
        }
        _typeCheckConfig(t, e = this.constructor.DefaultType) {
            for (const [i, n] of Object.entries(e)) {
                const e = t[i],
                    o = a(e)
                        ? "element"
                        : null == (s = e)
                          ? `${s}`
                          : Object.prototype.toString
                                .call(s)
                                .match(/\s([a-z]+)/i)[1]
                                .toLowerCase();
                if (!new RegExp(n).test(o))
                    throw new TypeError(
                        `${this.constructor.NAME.toUpperCase()}: Option "${i}" provided type "${o}" but expected type "${n}".`
                    );
            }
            var s;
        }
    }
    class q extends B {
        constructor(t, e) {
            super(),
                (t = l(t)) &&
                    ((this._element = t),
                    (this._config = this._getConfig(e)),
                    i.set(this._element, this.constructor.DATA_KEY, this));
        }
        dispose() {
            i.remove(this._element, this.constructor.DATA_KEY), P.off(this._element, this.constructor.EVENT_KEY);
            for (const t of Object.getOwnPropertyNames(this)) this[t] = null;
        }
        _queueCallback(t, e, s = !0) {
            v(t, e, s);
        }
        _getConfig(t) {
            return (
                (t = this._mergeConfigObj(t, this._element)),
                (t = this._configAfterMerge(t)),
                this._typeCheckConfig(t),
                t
            );
        }
        static getInstance(t) {
            return i.get(l(t), this.DATA_KEY);
        }
        static getOrCreateInstance(t, e = {}) {
            return this.getInstance(t) || new this(t, "object" == typeof e ? e : null);
        }
        static get VERSION() {
            return "5.3.2";
        }
        static get DATA_KEY() {
            return `bs.${this.NAME}`;
        }
        static get EVENT_KEY() {
            return `.${this.DATA_KEY}`;
        }
        static eventName(t) {
            return `${t}${this.EVENT_KEY}`;
        }
    }
    const R = (t) => {
            let e = t.getAttribute("data-bs-target");
            if (!e || "#" === e) {
                let s = t.getAttribute("href");
                if (!s || (!s.includes("#") && !s.startsWith("."))) return null;
                s.includes("#") && !s.startsWith("#") && (s = `#${s.split("#")[1]}`),
                    (e = s && "#" !== s ? o(s.trim()) : null);
            }
            return e;
        },
        W = {
            find: (t, e = document.documentElement) => [].concat(...Element.prototype.querySelectorAll.call(e, t)),
            findOne: (t, e = document.documentElement) => Element.prototype.querySelector.call(e, t),
            children: (t, e) => [].concat(...t.children).filter((t) => t.matches(e)),
            parents(t, e) {
                const s = [];
                let i = t.parentNode.closest(e);
                for (; i; ) s.push(i), (i = i.parentNode.closest(e));
                return s;
            },
            prev(t, e) {
                let s = t.previousElementSibling;
                for (; s; ) {
                    if (s.matches(e)) return [s];
                    s = s.previousElementSibling;
                }
                return [];
            },
            next(t, e) {
                let s = t.nextElementSibling;
                for (; s; ) {
                    if (s.matches(e)) return [s];
                    s = s.nextElementSibling;
                }
                return [];
            },
            focusableChildren(t) {
                const e = [
                    "a",
                    "button",
                    "input",
                    "textarea",
                    "select",
                    "details",
                    "[tabindex]",
                    '[contenteditable="true"]',
                ]
                    .map((t) => `${t}:not([tabindex^="-"])`)
                    .join(",");
                return this.find(e, t).filter((t) => !h(t) && c(t));
            },
            getSelectorFromElement(t) {
                const e = R(t);
                return e && W.findOne(e) ? e : null;
            },
            getElementFromSelector(t) {
                const e = R(t);
                return e ? W.findOne(e) : null;
            },
            getMultipleElementsFromSelector(t) {
                const e = R(t);
                return e ? W.find(e) : [];
            },
        },
        Q = (t, e = "hide") => {
            const s = `click.dismiss${t.EVENT_KEY}`,
                i = t.NAME;
            P.on(document, s, `[data-bs-dismiss="${i}"]`, function (s) {
                if ((["A", "AREA"].includes(this.tagName) && s.preventDefault(), h(this))) return;
                const n = W.getElementFromSelector(this) || this.closest(`.${i}`);
                t.getOrCreateInstance(n)[e]();
            });
        },
        K = ".bs.alert",
        V = `close${K}`,
        X = `closed${K}`;
    class Y extends q {
        static get NAME() {
            return "alert";
        }
        close() {
            if (P.trigger(this._element, V).defaultPrevented) return;
            this._element.classList.remove("show");
            const t = this._element.classList.contains("fade");
            this._queueCallback(() => this._destroyElement(), this._element, t);
        }
        _destroyElement() {
            this._element.remove(), P.trigger(this._element, X), this.dispose();
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = Y.getOrCreateInstance(this);
                if ("string" == typeof t) {
                    if (void 0 === e[t] || t.startsWith("_") || "constructor" === t)
                        throw new TypeError(`No method named "${t}"`);
                    e[t](this);
                }
            });
        }
    }
    Q(Y, "close"), _(Y);
    const U = '[data-bs-toggle="button"]';
    class G extends q {
        static get NAME() {
            return "button";
        }
        toggle() {
            this._element.setAttribute("aria-pressed", this._element.classList.toggle("active"));
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = G.getOrCreateInstance(this);
                "toggle" === t && e[t]();
            });
        }
    }
    P.on(document, "click.bs.button.data-api", U, (t) => {
        t.preventDefault();
        const e = t.target.closest(U);
        G.getOrCreateInstance(e).toggle();
    }),
        _(G);
    const J = ".bs.swipe",
        Z = `touchstart${J}`,
        tt = `touchmove${J}`,
        et = `touchend${J}`,
        st = `pointerdown${J}`,
        it = `pointerup${J}`,
        nt = { endCallback: null, leftCallback: null, rightCallback: null },
        ot = { endCallback: "(function|null)", leftCallback: "(function|null)", rightCallback: "(function|null)" };
    class rt extends B {
        constructor(t, e) {
            super(),
                (this._element = t),
                t &&
                    rt.isSupported() &&
                    ((this._config = this._getConfig(e)),
                    (this._deltaX = 0),
                    (this._supportPointerEvents = Boolean(window.PointerEvent)),
                    this._initEvents());
        }
        static get Default() {
            return nt;
        }
        static get DefaultType() {
            return ot;
        }
        static get NAME() {
            return "swipe";
        }
        dispose() {
            P.off(this._element, J);
        }
        _start(t) {
            this._supportPointerEvents
                ? this._eventIsPointerPenTouch(t) && (this._deltaX = t.clientX)
                : (this._deltaX = t.touches[0].clientX);
        }
        _end(t) {
            this._eventIsPointerPenTouch(t) && (this._deltaX = t.clientX - this._deltaX),
                this._handleSwipe(),
                b(this._config.endCallback);
        }
        _move(t) {
            this._deltaX = t.touches && t.touches.length > 1 ? 0 : t.touches[0].clientX - this._deltaX;
        }
        _handleSwipe() {
            const t = Math.abs(this._deltaX);
            if (t <= 40) return;
            const e = t / this._deltaX;
            (this._deltaX = 0), e && b(e > 0 ? this._config.rightCallback : this._config.leftCallback);
        }
        _initEvents() {
            this._supportPointerEvents
                ? (P.on(this._element, st, (t) => this._start(t)),
                  P.on(this._element, it, (t) => this._end(t)),
                  this._element.classList.add("pointer-event"))
                : (P.on(this._element, Z, (t) => this._start(t)),
                  P.on(this._element, tt, (t) => this._move(t)),
                  P.on(this._element, et, (t) => this._end(t)));
        }
        _eventIsPointerPenTouch(t) {
            return this._supportPointerEvents && ("pen" === t.pointerType || "touch" === t.pointerType);
        }
        static isSupported() {
            return "ontouchstart" in document.documentElement || navigator.maxTouchPoints > 0;
        }
    }
    const at = ".bs.carousel",
        lt = ".data-api",
        ct = "next",
        ht = "prev",
        dt = "left",
        ut = "right",
        gt = `slide${at}`,
        ft = `slid${at}`,
        mt = `keydown${at}`,
        pt = `mouseenter${at}`,
        _t = `mouseleave${at}`,
        bt = `dragstart${at}`,
        vt = `load${at}${lt}`,
        yt = `click${at}${lt}`,
        wt = "carousel",
        At = "active",
        Ct = ".active",
        Et = ".carousel-item",
        $t = Ct + Et,
        Tt = { ArrowLeft: ut, ArrowRight: dt },
        kt = { interval: 5e3, keyboard: !0, pause: "hover", ride: !1, touch: !0, wrap: !0 },
        St = {
            interval: "(number|boolean)",
            keyboard: "boolean",
            pause: "(string|boolean)",
            ride: "(boolean|string)",
            touch: "boolean",
            wrap: "boolean",
        };
    class It extends q {
        constructor(t, e) {
            super(t, e),
                (this._interval = null),
                (this._activeElement = null),
                (this._isSliding = !1),
                (this.touchTimeout = null),
                (this._swipeHelper = null),
                (this._indicatorsElement = W.findOne(".carousel-indicators", this._element)),
                this._addEventListeners(),
                this._config.ride === wt && this.cycle();
        }
        static get Default() {
            return kt;
        }
        static get DefaultType() {
            return St;
        }
        static get NAME() {
            return "carousel";
        }
        next() {
            this._slide(ct);
        }
        nextWhenVisible() {
            !document.hidden && c(this._element) && this.next();
        }
        prev() {
            this._slide(ht);
        }
        pause() {
            this._isSliding && r(this._element), this._clearInterval();
        }
        cycle() {
            this._clearInterval(),
                this._updateInterval(),
                (this._interval = setInterval(() => this.nextWhenVisible(), this._config.interval));
        }
        _maybeEnableCycle() {
            this._config.ride && (this._isSliding ? P.one(this._element, ft, () => this.cycle()) : this.cycle());
        }
        to(t) {
            const e = this._getItems();
            if (t > e.length - 1 || t < 0) return;
            if (this._isSliding) return void P.one(this._element, ft, () => this.to(t));
            const s = this._getItemIndex(this._getActive());
            if (s === t) return;
            const i = t > s ? ct : ht;
            this._slide(i, e[t]);
        }
        dispose() {
            this._swipeHelper && this._swipeHelper.dispose(), super.dispose();
        }
        _configAfterMerge(t) {
            return (t.defaultInterval = t.interval), t;
        }
        _addEventListeners() {
            this._config.keyboard && P.on(this._element, mt, (t) => this._keydown(t)),
                "hover" === this._config.pause &&
                    (P.on(this._element, pt, () => this.pause()),
                    P.on(this._element, _t, () => this._maybeEnableCycle())),
                this._config.touch && rt.isSupported() && this._addTouchEventListeners();
        }
        _addTouchEventListeners() {
            for (const t of W.find(".carousel-item img", this._element)) P.on(t, bt, (t) => t.preventDefault());
            const t = {
                leftCallback: () => this._slide(this._directionToOrder(dt)),
                rightCallback: () => this._slide(this._directionToOrder(ut)),
                endCallback: () => {
                    "hover" === this._config.pause &&
                        (this.pause(),
                        this.touchTimeout && clearTimeout(this.touchTimeout),
                        (this.touchTimeout = setTimeout(() => this._maybeEnableCycle(), 500 + this._config.interval)));
                },
            };
            this._swipeHelper = new rt(this._element, t);
        }
        _keydown(t) {
            if (/input|textarea/i.test(t.target.tagName)) return;
            const e = Tt[t.key];
            e && (t.preventDefault(), this._slide(this._directionToOrder(e)));
        }
        _getItemIndex(t) {
            return this._getItems().indexOf(t);
        }
        _setActiveIndicatorElement(t) {
            if (!this._indicatorsElement) return;
            const e = W.findOne(Ct, this._indicatorsElement);
            e.classList.remove(At), e.removeAttribute("aria-current");
            const s = W.findOne(`[data-bs-slide-to="${t}"]`, this._indicatorsElement);
            s && (s.classList.add(At), s.setAttribute("aria-current", "true"));
        }
        _updateInterval() {
            const t = this._activeElement || this._getActive();
            if (!t) return;
            const e = Number.parseInt(t.getAttribute("data-bs-interval"), 10);
            this._config.interval = e || this._config.defaultInterval;
        }
        _slide(t, e = null) {
            if (this._isSliding) return;
            const s = this._getActive(),
                i = t === ct,
                n = e || y(this._getItems(), s, i, this._config.wrap);
            if (n === s) return;
            const o = this._getItemIndex(n),
                r = (e) =>
                    P.trigger(this._element, e, {
                        relatedTarget: n,
                        direction: this._orderToDirection(t),
                        from: this._getItemIndex(s),
                        to: o,
                    });
            if (r(gt).defaultPrevented) return;
            if (!s || !n) return;
            const a = Boolean(this._interval);
            this.pause(), (this._isSliding = !0), this._setActiveIndicatorElement(o), (this._activeElement = n);
            const l = i ? "carousel-item-start" : "carousel-item-end",
                c = i ? "carousel-item-next" : "carousel-item-prev";
            n.classList.add(c),
                g(n),
                s.classList.add(l),
                n.classList.add(l),
                this._queueCallback(
                    () => {
                        n.classList.remove(l, c),
                            n.classList.add(At),
                            s.classList.remove(At, c, l),
                            (this._isSliding = !1),
                            r(ft);
                    },
                    s,
                    this._isAnimated()
                ),
                a && this.cycle();
        }
        _isAnimated() {
            return this._element.classList.contains("slide");
        }
        _getActive() {
            return W.findOne($t, this._element);
        }
        _getItems() {
            return W.find(Et, this._element);
        }
        _clearInterval() {
            this._interval && (clearInterval(this._interval), (this._interval = null));
        }
        _directionToOrder(t) {
            return p() ? (t === dt ? ht : ct) : t === dt ? ct : ht;
        }
        _orderToDirection(t) {
            return p() ? (t === ht ? dt : ut) : t === ht ? ut : dt;
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = It.getOrCreateInstance(this, t);
                if ("number" != typeof t) {
                    if ("string" == typeof t) {
                        if (void 0 === e[t] || t.startsWith("_") || "constructor" === t)
                            throw new TypeError(`No method named "${t}"`);
                        e[t]();
                    }
                } else e.to(t);
            });
        }
    }
    P.on(document, yt, "[data-bs-slide], [data-bs-slide-to]", function (t) {
        const e = W.getElementFromSelector(this);
        if (!e || !e.classList.contains(wt)) return;
        t.preventDefault();
        const s = It.getOrCreateInstance(e),
            i = this.getAttribute("data-bs-slide-to");
        return i
            ? (s.to(i), void s._maybeEnableCycle())
            : "next" === z.getDataAttribute(this, "slide")
              ? (s.next(), void s._maybeEnableCycle())
              : (s.prev(), void s._maybeEnableCycle());
    }),
        P.on(window, vt, () => {
            const t = W.find('[data-bs-ride="carousel"]');
            for (const e of t) It.getOrCreateInstance(e);
        }),
        _(It);
    const Lt = ".bs.collapse",
        xt = `show${Lt}`,
        Ot = `shown${Lt}`,
        Dt = `hide${Lt}`,
        Nt = `hidden${Lt}`,
        Mt = `click${Lt}.data-api`,
        Pt = "show",
        jt = "collapse",
        Ft = "collapsing",
        Ht = `:scope .${jt} .${jt}`,
        zt = '[data-bs-toggle="collapse"]',
        Bt = { parent: null, toggle: !0 },
        qt = { parent: "(null|element)", toggle: "boolean" };
    class Rt extends q {
        constructor(t, e) {
            super(t, e), (this._isTransitioning = !1), (this._triggerArray = []);
            const s = W.find(zt);
            for (const t of s) {
                const e = W.getSelectorFromElement(t),
                    s = W.find(e).filter((t) => t === this._element);
                null !== e && s.length && this._triggerArray.push(t);
            }
            this._initializeChildren(),
                this._config.parent || this._addAriaAndCollapsedClass(this._triggerArray, this._isShown()),
                this._config.toggle && this.toggle();
        }
        static get Default() {
            return Bt;
        }
        static get DefaultType() {
            return qt;
        }
        static get NAME() {
            return "collapse";
        }
        toggle() {
            this._isShown() ? this.hide() : this.show();
        }
        show() {
            if (this._isTransitioning || this._isShown()) return;
            let t = [];
            if (
                (this._config.parent &&
                    (t = this._getFirstLevelChildren(".collapse.show, .collapse.collapsing")
                        .filter((t) => t !== this._element)
                        .map((t) => Rt.getOrCreateInstance(t, { toggle: !1 }))),
                t.length && t[0]._isTransitioning)
            )
                return;
            if (P.trigger(this._element, xt).defaultPrevented) return;
            for (const e of t) e.hide();
            const e = this._getDimension();
            this._element.classList.remove(jt),
                this._element.classList.add(Ft),
                (this._element.style[e] = 0),
                this._addAriaAndCollapsedClass(this._triggerArray, !0),
                (this._isTransitioning = !0);
            const s = `scroll${e[0].toUpperCase() + e.slice(1)}`;
            this._queueCallback(
                () => {
                    (this._isTransitioning = !1),
                        this._element.classList.remove(Ft),
                        this._element.classList.add(jt, Pt),
                        (this._element.style[e] = ""),
                        P.trigger(this._element, Ot);
                },
                this._element,
                !0
            ),
                (this._element.style[e] = `${this._element[s]}px`);
        }
        hide() {
            if (this._isTransitioning || !this._isShown()) return;
            if (P.trigger(this._element, Dt).defaultPrevented) return;
            const t = this._getDimension();
            (this._element.style[t] = `${this._element.getBoundingClientRect()[t]}px`),
                g(this._element),
                this._element.classList.add(Ft),
                this._element.classList.remove(jt, Pt);
            for (const t of this._triggerArray) {
                const e = W.getElementFromSelector(t);
                e && !this._isShown(e) && this._addAriaAndCollapsedClass([t], !1);
            }
            (this._isTransitioning = !0),
                (this._element.style[t] = ""),
                this._queueCallback(
                    () => {
                        (this._isTransitioning = !1),
                            this._element.classList.remove(Ft),
                            this._element.classList.add(jt),
                            P.trigger(this._element, Nt);
                    },
                    this._element,
                    !0
                );
        }
        _isShown(t = this._element) {
            return t.classList.contains(Pt);
        }
        _configAfterMerge(t) {
            return (t.toggle = Boolean(t.toggle)), (t.parent = l(t.parent)), t;
        }
        _getDimension() {
            return this._element.classList.contains("collapse-horizontal") ? "width" : "height";
        }
        _initializeChildren() {
            if (!this._config.parent) return;
            const t = this._getFirstLevelChildren(zt);
            for (const e of t) {
                const t = W.getElementFromSelector(e);
                t && this._addAriaAndCollapsedClass([e], this._isShown(t));
            }
        }
        _getFirstLevelChildren(t) {
            const e = W.find(Ht, this._config.parent);
            return W.find(t, this._config.parent).filter((t) => !e.includes(t));
        }
        _addAriaAndCollapsedClass(t, e) {
            if (t.length) for (const s of t) s.classList.toggle("collapsed", !e), s.setAttribute("aria-expanded", e);
        }
        static jQueryInterface(t) {
            const e = {};
            return (
                "string" == typeof t && /show|hide/.test(t) && (e.toggle = !1),
                this.each(function () {
                    const s = Rt.getOrCreateInstance(this, e);
                    if ("string" == typeof t) {
                        if (void 0 === s[t]) throw new TypeError(`No method named "${t}"`);
                        s[t]();
                    }
                })
            );
        }
    }
    P.on(document, Mt, zt, function (t) {
        ("A" === t.target.tagName || (t.delegateTarget && "A" === t.delegateTarget.tagName)) && t.preventDefault();
        for (const t of W.getMultipleElementsFromSelector(this)) Rt.getOrCreateInstance(t, { toggle: !1 }).toggle();
    }),
        _(Rt);
    const Wt = "dropdown",
        Qt = ".bs.dropdown",
        Kt = ".data-api",
        Vt = "ArrowUp",
        Xt = "ArrowDown",
        Yt = `hide${Qt}`,
        Ut = `hidden${Qt}`,
        Gt = `show${Qt}`,
        Jt = `shown${Qt}`,
        Zt = `click${Qt}${Kt}`,
        te = `keydown${Qt}${Kt}`,
        ee = `keyup${Qt}${Kt}`,
        se = "show",
        ie = '[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)',
        ne = `${ie}.${se}`,
        oe = ".dropdown-menu",
        re = p() ? "top-end" : "top-start",
        ae = p() ? "top-start" : "top-end",
        le = p() ? "bottom-end" : "bottom-start",
        ce = p() ? "bottom-start" : "bottom-end",
        he = p() ? "left-start" : "right-start",
        de = p() ? "right-start" : "left-start",
        ue = {
            autoClose: !0,
            boundary: "clippingParents",
            display: "dynamic",
            offset: [0, 2],
            popperConfig: null,
            reference: "toggle",
        },
        ge = {
            autoClose: "(boolean|string)",
            boundary: "(string|element)",
            display: "string",
            offset: "(array|string|function)",
            popperConfig: "(null|object|function)",
            reference: "(string|element|object)",
        };
    class fe extends q {
        constructor(t, e) {
            super(t, e),
                (this._popper = null),
                (this._parent = this._element.parentNode),
                (this._menu =
                    W.next(this._element, oe)[0] || W.prev(this._element, oe)[0] || W.findOne(oe, this._parent)),
                (this._inNavbar = this._detectNavbar());
        }
        static get Default() {
            return ue;
        }
        static get DefaultType() {
            return ge;
        }
        static get NAME() {
            return Wt;
        }
        toggle() {
            return this._isShown() ? this.hide() : this.show();
        }
        show() {
            if (h(this._element) || this._isShown()) return;
            const t = { relatedTarget: this._element };
            if (!P.trigger(this._element, Gt, t).defaultPrevented) {
                if (
                    (this._createPopper(),
                    "ontouchstart" in document.documentElement && !this._parent.closest(".navbar-nav"))
                )
                    for (const t of [].concat(...document.body.children)) P.on(t, "mouseover", u);
                this._element.focus(),
                    this._element.setAttribute("aria-expanded", !0),
                    this._menu.classList.add(se),
                    this._element.classList.add(se),
                    P.trigger(this._element, Jt, t);
            }
        }
        hide() {
            if (h(this._element) || !this._isShown()) return;
            const t = { relatedTarget: this._element };
            this._completeHide(t);
        }
        dispose() {
            this._popper && this._popper.destroy(), super.dispose();
        }
        update() {
            (this._inNavbar = this._detectNavbar()), this._popper && this._popper.update();
        }
        _completeHide(t) {
            if (!P.trigger(this._element, Yt, t).defaultPrevented) {
                if ("ontouchstart" in document.documentElement)
                    for (const t of [].concat(...document.body.children)) P.off(t, "mouseover", u);
                this._popper && this._popper.destroy(),
                    this._menu.classList.remove(se),
                    this._element.classList.remove(se),
                    this._element.setAttribute("aria-expanded", "false"),
                    z.removeDataAttribute(this._menu, "popper"),
                    P.trigger(this._element, Ut, t);
            }
        }
        _getConfig(t) {
            if (
                "object" == typeof (t = super._getConfig(t)).reference &&
                !a(t.reference) &&
                "function" != typeof t.reference.getBoundingClientRect
            )
                throw new TypeError(
                    `${Wt.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`
                );
            return t;
        }
        _createPopper() {
            if (void 0 === e) throw new TypeError("Bootstrap's dropdowns require Popper (https://popper.js.org)");
            let t = this._element;
            "parent" === this._config.reference
                ? (t = this._parent)
                : a(this._config.reference)
                  ? (t = l(this._config.reference))
                  : "object" == typeof this._config.reference && (t = this._config.reference);
            const s = this._getPopperConfig();
            this._popper = e.createPopper(t, this._menu, s);
        }
        _isShown() {
            return this._menu.classList.contains(se);
        }
        _getPlacement() {
            const t = this._parent;
            if (t.classList.contains("dropend")) return he;
            if (t.classList.contains("dropstart")) return de;
            if (t.classList.contains("dropup-center")) return "top";
            if (t.classList.contains("dropdown-center")) return "bottom";
            const e = "end" === getComputedStyle(this._menu).getPropertyValue("--bs-position").trim();
            return t.classList.contains("dropup") ? (e ? ae : re) : e ? ce : le;
        }
        _detectNavbar() {
            return null !== this._element.closest(".navbar");
        }
        _getOffset() {
            const { offset: t } = this._config;
            return "string" == typeof t
                ? t.split(",").map((t) => Number.parseInt(t, 10))
                : "function" == typeof t
                  ? (e) => t(e, this._element)
                  : t;
        }
        _getPopperConfig() {
            const t = {
                placement: this._getPlacement(),
                modifiers: [
                    { name: "preventOverflow", options: { boundary: this._config.boundary } },
                    { name: "offset", options: { offset: this._getOffset() } },
                ],
            };
            return (
                (this._inNavbar || "static" === this._config.display) &&
                    (z.setDataAttribute(this._menu, "popper", "static"),
                    (t.modifiers = [{ name: "applyStyles", enabled: !1 }])),
                { ...t, ...b(this._config.popperConfig, [t]) }
            );
        }
        _selectMenuItem({ key: t, target: e }) {
            const s = W.find(".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)", this._menu).filter((t) =>
                c(t)
            );
            s.length && y(s, e, t === Xt, !s.includes(e)).focus();
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = fe.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t]) throw new TypeError(`No method named "${t}"`);
                    e[t]();
                }
            });
        }
        static clearMenus(t) {
            if (2 === t.button || ("keyup" === t.type && "Tab" !== t.key)) return;
            const e = W.find(ne);
            for (const s of e) {
                const e = fe.getInstance(s);
                if (!e || !1 === e._config.autoClose) continue;
                const i = t.composedPath(),
                    n = i.includes(e._menu);
                if (
                    i.includes(e._element) ||
                    ("inside" === e._config.autoClose && !n) ||
                    ("outside" === e._config.autoClose && n)
                )
                    continue;
                if (
                    e._menu.contains(t.target) &&
                    (("keyup" === t.type && "Tab" === t.key) ||
                        /input|select|option|textarea|form/i.test(t.target.tagName))
                )
                    continue;
                const o = { relatedTarget: e._element };
                "click" === t.type && (o.clickEvent = t), e._completeHide(o);
            }
        }
        static dataApiKeydownHandler(t) {
            const e = /input|textarea/i.test(t.target.tagName),
                s = "Escape" === t.key,
                i = [Vt, Xt].includes(t.key);
            if (!i && !s) return;
            if (e && !s) return;
            t.preventDefault();
            const n = this.matches(ie)
                    ? this
                    : W.prev(this, ie)[0] || W.next(this, ie)[0] || W.findOne(ie, t.delegateTarget.parentNode),
                o = fe.getOrCreateInstance(n);
            if (i) return t.stopPropagation(), o.show(), void o._selectMenuItem(t);
            o._isShown() && (t.stopPropagation(), o.hide(), n.focus());
        }
    }
    P.on(document, te, ie, fe.dataApiKeydownHandler),
        P.on(document, te, oe, fe.dataApiKeydownHandler),
        P.on(document, Zt, fe.clearMenus),
        P.on(document, ee, fe.clearMenus),
        P.on(document, Zt, ie, function (t) {
            t.preventDefault(), fe.getOrCreateInstance(this).toggle();
        }),
        _(fe);
    const me = "backdrop",
        pe = "show",
        _e = `mousedown.bs.${me}`,
        be = { className: "modal-backdrop", clickCallback: null, isAnimated: !1, isVisible: !0, rootElement: "body" },
        ve = {
            className: "string",
            clickCallback: "(function|null)",
            isAnimated: "boolean",
            isVisible: "boolean",
            rootElement: "(element|string)",
        };
    class ye extends B {
        constructor(t) {
            super(), (this._config = this._getConfig(t)), (this._isAppended = !1), (this._element = null);
        }
        static get Default() {
            return be;
        }
        static get DefaultType() {
            return ve;
        }
        static get NAME() {
            return me;
        }
        show(t) {
            if (!this._config.isVisible) return void b(t);
            this._append();
            const e = this._getElement();
            this._config.isAnimated && g(e),
                e.classList.add(pe),
                this._emulateAnimation(() => {
                    b(t);
                });
        }
        hide(t) {
            this._config.isVisible
                ? (this._getElement().classList.remove(pe),
                  this._emulateAnimation(() => {
                      this.dispose(), b(t);
                  }))
                : b(t);
        }
        dispose() {
            this._isAppended && (P.off(this._element, _e), this._element.remove(), (this._isAppended = !1));
        }
        _getElement() {
            if (!this._element) {
                const t = document.createElement("div");
                (t.className = this._config.className),
                    this._config.isAnimated && t.classList.add("fade"),
                    (this._element = t);
            }
            return this._element;
        }
        _configAfterMerge(t) {
            return (t.rootElement = l(t.rootElement)), t;
        }
        _append() {
            if (this._isAppended) return;
            const t = this._getElement();
            this._config.rootElement.append(t),
                P.on(t, _e, () => {
                    b(this._config.clickCallback);
                }),
                (this._isAppended = !0);
        }
        _emulateAnimation(t) {
            v(t, this._getElement(), this._config.isAnimated);
        }
    }
    const we = ".bs.focustrap",
        Ae = `focusin${we}`,
        Ce = `keydown.tab${we}`,
        Ee = "backward",
        $e = { autofocus: !0, trapElement: null },
        Te = { autofocus: "boolean", trapElement: "element" };
    class ke extends B {
        constructor(t) {
            super(), (this._config = this._getConfig(t)), (this._isActive = !1), (this._lastTabNavDirection = null);
        }
        static get Default() {
            return $e;
        }
        static get DefaultType() {
            return Te;
        }
        static get NAME() {
            return "focustrap";
        }
        activate() {
            this._isActive ||
                (this._config.autofocus && this._config.trapElement.focus(),
                P.off(document, we),
                P.on(document, Ae, (t) => this._handleFocusin(t)),
                P.on(document, Ce, (t) => this._handleKeydown(t)),
                (this._isActive = !0));
        }
        deactivate() {
            this._isActive && ((this._isActive = !1), P.off(document, we));
        }
        _handleFocusin(t) {
            const { trapElement: e } = this._config;
            if (t.target === document || t.target === e || e.contains(t.target)) return;
            const s = W.focusableChildren(e);
            0 === s.length ? e.focus() : this._lastTabNavDirection === Ee ? s[s.length - 1].focus() : s[0].focus();
        }
        _handleKeydown(t) {
            "Tab" === t.key && (this._lastTabNavDirection = t.shiftKey ? Ee : "forward");
        }
    }
    const Se = ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",
        Ie = ".sticky-top",
        Le = "padding-right",
        xe = "margin-right";
    class Oe {
        constructor() {
            this._element = document.body;
        }
        getWidth() {
            const t = document.documentElement.clientWidth;
            return Math.abs(window.innerWidth - t);
        }
        hide() {
            const t = this.getWidth();
            this._disableOverFlow(),
                this._setElementAttributes(this._element, Le, (e) => e + t),
                this._setElementAttributes(Se, Le, (e) => e + t),
                this._setElementAttributes(Ie, xe, (e) => e - t);
        }
        reset() {
            this._resetElementAttributes(this._element, "overflow"),
                this._resetElementAttributes(this._element, Le),
                this._resetElementAttributes(Se, Le),
                this._resetElementAttributes(Ie, xe);
        }
        isOverflowing() {
            return this.getWidth() > 0;
        }
        _disableOverFlow() {
            this._saveInitialAttribute(this._element, "overflow"), (this._element.style.overflow = "hidden");
        }
        _setElementAttributes(t, e, s) {
            const i = this.getWidth();
            this._applyManipulationCallback(t, (t) => {
                if (t !== this._element && window.innerWidth > t.clientWidth + i) return;
                this._saveInitialAttribute(t, e);
                const n = window.getComputedStyle(t).getPropertyValue(e);
                t.style.setProperty(e, `${s(Number.parseFloat(n))}px`);
            });
        }
        _saveInitialAttribute(t, e) {
            const s = t.style.getPropertyValue(e);
            s && z.setDataAttribute(t, e, s);
        }
        _resetElementAttributes(t, e) {
            this._applyManipulationCallback(t, (t) => {
                const s = z.getDataAttribute(t, e);
                null !== s ? (z.removeDataAttribute(t, e), t.style.setProperty(e, s)) : t.style.removeProperty(e);
            });
        }
        _applyManipulationCallback(t, e) {
            if (a(t)) e(t);
            else for (const s of W.find(t, this._element)) e(s);
        }
    }
    const De = ".bs.modal",
        Ne = `hide${De}`,
        Me = `hidePrevented${De}`,
        Pe = `hidden${De}`,
        je = `show${De}`,
        Fe = `shown${De}`,
        He = `resize${De}`,
        ze = `click.dismiss${De}`,
        Be = `mousedown.dismiss${De}`,
        qe = `keydown.dismiss${De}`,
        Re = `click${De}.data-api`,
        We = "modal-open",
        Qe = "show",
        Ke = "modal-static",
        Ve = { backdrop: !0, focus: !0, keyboard: !0 },
        Xe = { backdrop: "(boolean|string)", focus: "boolean", keyboard: "boolean" };
    class Ye extends q {
        constructor(t, e) {
            super(t, e),
                (this._dialog = W.findOne(".modal-dialog", this._element)),
                (this._backdrop = this._initializeBackDrop()),
                (this._focustrap = this._initializeFocusTrap()),
                (this._isShown = !1),
                (this._isTransitioning = !1),
                (this._scrollBar = new Oe()),
                this._addEventListeners();
        }
        static get Default() {
            return Ve;
        }
        static get DefaultType() {
            return Xe;
        }
        static get NAME() {
            return "modal";
        }
        toggle(t) {
            return this._isShown ? this.hide() : this.show(t);
        }
        show(t) {
            this._isShown ||
                this._isTransitioning ||
                P.trigger(this._element, je, { relatedTarget: t }).defaultPrevented ||
                ((this._isShown = !0),
                (this._isTransitioning = !0),
                this._scrollBar.hide(),
                document.body.classList.add(We),
                this._adjustDialog(),
                this._backdrop.show(() => this._showElement(t)));
        }
        hide() {
            this._isShown &&
                !this._isTransitioning &&
                (P.trigger(this._element, Ne).defaultPrevented ||
                    ((this._isShown = !1),
                    (this._isTransitioning = !0),
                    this._focustrap.deactivate(),
                    this._element.classList.remove(Qe),
                    this._queueCallback(() => this._hideModal(), this._element, this._isAnimated())));
        }
        dispose() {
            P.off(window, De),
                P.off(this._dialog, De),
                this._backdrop.dispose(),
                this._focustrap.deactivate(),
                super.dispose();
        }
        handleUpdate() {
            this._adjustDialog();
        }
        _initializeBackDrop() {
            return new ye({ isVisible: Boolean(this._config.backdrop), isAnimated: this._isAnimated() });
        }
        _initializeFocusTrap() {
            return new ke({ trapElement: this._element });
        }
        _showElement(t) {
            document.body.contains(this._element) || document.body.append(this._element),
                (this._element.style.display = "block"),
                this._element.removeAttribute("aria-hidden"),
                this._element.setAttribute("aria-modal", !0),
                this._element.setAttribute("role", "dialog"),
                (this._element.scrollTop = 0);
            const e = W.findOne(".modal-body", this._dialog);
            e && (e.scrollTop = 0),
                g(this._element),
                this._element.classList.add(Qe),
                this._queueCallback(
                    () => {
                        this._config.focus && this._focustrap.activate(),
                            (this._isTransitioning = !1),
                            P.trigger(this._element, Fe, { relatedTarget: t });
                    },
                    this._dialog,
                    this._isAnimated()
                );
        }
        _addEventListeners() {
            P.on(this._element, qe, (t) => {
                "Escape" === t.key && (this._config.keyboard ? this.hide() : this._triggerBackdropTransition());
            }),
                P.on(window, He, () => {
                    this._isShown && !this._isTransitioning && this._adjustDialog();
                }),
                P.on(this._element, Be, (t) => {
                    P.one(this._element, ze, (e) => {
                        this._element === t.target &&
                            this._element === e.target &&
                            ("static" !== this._config.backdrop
                                ? this._config.backdrop && this.hide()
                                : this._triggerBackdropTransition());
                    });
                });
        }
        _hideModal() {
            (this._element.style.display = "none"),
                this._element.setAttribute("aria-hidden", !0),
                this._element.removeAttribute("aria-modal"),
                this._element.removeAttribute("role"),
                (this._isTransitioning = !1),
                this._backdrop.hide(() => {
                    document.body.classList.remove(We),
                        this._resetAdjustments(),
                        this._scrollBar.reset(),
                        P.trigger(this._element, Pe);
                });
        }
        _isAnimated() {
            return this._element.classList.contains("fade");
        }
        _triggerBackdropTransition() {
            if (P.trigger(this._element, Me).defaultPrevented) return;
            const t = this._element.scrollHeight > document.documentElement.clientHeight,
                e = this._element.style.overflowY;
            "hidden" === e ||
                this._element.classList.contains(Ke) ||
                (t || (this._element.style.overflowY = "hidden"),
                this._element.classList.add(Ke),
                this._queueCallback(() => {
                    this._element.classList.remove(Ke),
                        this._queueCallback(() => {
                            this._element.style.overflowY = e;
                        }, this._dialog);
                }, this._dialog),
                this._element.focus());
        }
        _adjustDialog() {
            const t = this._element.scrollHeight > document.documentElement.clientHeight,
                e = this._scrollBar.getWidth(),
                s = e > 0;
            if (s && !t) {
                const t = p() ? "paddingLeft" : "paddingRight";
                this._element.style[t] = `${e}px`;
            }
            if (!s && t) {
                const t = p() ? "paddingRight" : "paddingLeft";
                this._element.style[t] = `${e}px`;
            }
        }
        _resetAdjustments() {
            (this._element.style.paddingLeft = ""), (this._element.style.paddingRight = "");
        }
        static jQueryInterface(t, e) {
            return this.each(function () {
                const s = Ye.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === s[t]) throw new TypeError(`No method named "${t}"`);
                    s[t](e);
                }
            });
        }
    }
    P.on(document, Re, '[data-bs-toggle="modal"]', function (t) {
        const e = W.getElementFromSelector(this);
        ["A", "AREA"].includes(this.tagName) && t.preventDefault(),
            P.one(e, je, (t) => {
                t.defaultPrevented ||
                    P.one(e, Pe, () => {
                        c(this) && this.focus();
                    });
            });
        const s = W.findOne(".modal.show");
        s && Ye.getInstance(s).hide(), Ye.getOrCreateInstance(e).toggle(this);
    }),
        Q(Ye),
        _(Ye);
    const Ue = ".bs.offcanvas",
        Ge = ".data-api",
        Je = `load${Ue}${Ge}`,
        Ze = "show",
        ts = "showing",
        es = "hiding",
        ss = ".offcanvas.show",
        is = `show${Ue}`,
        ns = `shown${Ue}`,
        os = `hide${Ue}`,
        rs = `hidePrevented${Ue}`,
        as = `hidden${Ue}`,
        ls = `resize${Ue}`,
        cs = `click${Ue}${Ge}`,
        hs = `keydown.dismiss${Ue}`,
        ds = { backdrop: !0, keyboard: !0, scroll: !1 },
        us = { backdrop: "(boolean|string)", keyboard: "boolean", scroll: "boolean" };
    class gs extends q {
        constructor(t, e) {
            super(t, e),
                (this._isShown = !1),
                (this._backdrop = this._initializeBackDrop()),
                (this._focustrap = this._initializeFocusTrap()),
                this._addEventListeners();
        }
        static get Default() {
            return ds;
        }
        static get DefaultType() {
            return us;
        }
        static get NAME() {
            return "offcanvas";
        }
        toggle(t) {
            return this._isShown ? this.hide() : this.show(t);
        }
        show(t) {
            this._isShown ||
                P.trigger(this._element, is, { relatedTarget: t }).defaultPrevented ||
                ((this._isShown = !0),
                this._backdrop.show(),
                this._config.scroll || new Oe().hide(),
                this._element.setAttribute("aria-modal", !0),
                this._element.setAttribute("role", "dialog"),
                this._element.classList.add(ts),
                this._queueCallback(
                    () => {
                        (this._config.scroll && !this._config.backdrop) || this._focustrap.activate(),
                            this._element.classList.add(Ze),
                            this._element.classList.remove(ts),
                            P.trigger(this._element, ns, { relatedTarget: t });
                    },
                    this._element,
                    !0
                ));
        }
        hide() {
            this._isShown &&
                (P.trigger(this._element, os).defaultPrevented ||
                    (this._focustrap.deactivate(),
                    this._element.blur(),
                    (this._isShown = !1),
                    this._element.classList.add(es),
                    this._backdrop.hide(),
                    this._queueCallback(
                        () => {
                            this._element.classList.remove(Ze, es),
                                this._element.removeAttribute("aria-modal"),
                                this._element.removeAttribute("role"),
                                this._config.scroll || new Oe().reset(),
                                P.trigger(this._element, as);
                        },
                        this._element,
                        !0
                    )));
        }
        dispose() {
            this._backdrop.dispose(), this._focustrap.deactivate(), super.dispose();
        }
        _initializeBackDrop() {
            const t = Boolean(this._config.backdrop);
            return new ye({
                className: "offcanvas-backdrop",
                isVisible: t,
                isAnimated: !0,
                rootElement: this._element.parentNode,
                clickCallback: t
                    ? () => {
                          "static" !== this._config.backdrop ? this.hide() : P.trigger(this._element, rs);
                      }
                    : null,
            });
        }
        _initializeFocusTrap() {
            return new ke({ trapElement: this._element });
        }
        _addEventListeners() {
            P.on(this._element, hs, (t) => {
                "Escape" === t.key && (this._config.keyboard ? this.hide() : P.trigger(this._element, rs));
            });
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = gs.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t] || t.startsWith("_") || "constructor" === t)
                        throw new TypeError(`No method named "${t}"`);
                    e[t](this);
                }
            });
        }
    }
    P.on(document, cs, '[data-bs-toggle="offcanvas"]', function (t) {
        const e = W.getElementFromSelector(this);
        if ((["A", "AREA"].includes(this.tagName) && t.preventDefault(), h(this))) return;
        P.one(e, as, () => {
            c(this) && this.focus();
        });
        const s = W.findOne(ss);
        s && s !== e && gs.getInstance(s).hide(), gs.getOrCreateInstance(e).toggle(this);
    }),
        P.on(window, Je, () => {
            for (const t of W.find(ss)) gs.getOrCreateInstance(t).show();
        }),
        P.on(window, ls, () => {
            for (const t of W.find("[aria-modal][class*=show][class*=offcanvas-]"))
                "fixed" !== getComputedStyle(t).position && gs.getOrCreateInstance(t).hide();
        }),
        Q(gs),
        _(gs);
    const fs = {
            "*": ["class", "dir", "id", "lang", "role", /^aria-[\w-]*$/i],
            a: ["target", "href", "title", "rel"],
            area: [],
            b: [],
            br: [],
            col: [],
            code: [],
            div: [],
            em: [],
            hr: [],
            h1: [],
            h2: [],
            h3: [],
            h4: [],
            h5: [],
            h6: [],
            i: [],
            img: ["src", "srcset", "alt", "title", "width", "height"],
            li: [],
            ol: [],
            p: [],
            pre: [],
            s: [],
            small: [],
            span: [],
            sub: [],
            sup: [],
            strong: [],
            u: [],
            ul: [],
        },
        ms = new Set(["background", "cite", "href", "itemtype", "longdesc", "poster", "src", "xlink:href"]),
        ps = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i,
        _s = (t, e) => {
            const s = t.nodeName.toLowerCase();
            return e.includes(s)
                ? !ms.has(s) || Boolean(ps.test(t.nodeValue))
                : e.filter((t) => t instanceof RegExp).some((t) => t.test(s));
        },
        bs = {
            allowList: fs,
            content: {},
            extraClass: "",
            html: !1,
            sanitize: !0,
            sanitizeFn: null,
            template: "<div></div>",
        },
        vs = {
            allowList: "object",
            content: "object",
            extraClass: "(string|function)",
            html: "boolean",
            sanitize: "boolean",
            sanitizeFn: "(null|function)",
            template: "string",
        },
        ys = { entry: "(string|element|function|null)", selector: "(string|element)" };
    class ws extends B {
        constructor(t) {
            super(), (this._config = this._getConfig(t));
        }
        static get Default() {
            return bs;
        }
        static get DefaultType() {
            return vs;
        }
        static get NAME() {
            return "TemplateFactory";
        }
        getContent() {
            return Object.values(this._config.content)
                .map((t) => this._resolvePossibleFunction(t))
                .filter(Boolean);
        }
        hasContent() {
            return this.getContent().length > 0;
        }
        changeContent(t) {
            return this._checkContent(t), (this._config.content = { ...this._config.content, ...t }), this;
        }
        toHtml() {
            const t = document.createElement("div");
            t.innerHTML = this._maybeSanitize(this._config.template);
            for (const [e, s] of Object.entries(this._config.content)) this._setContent(t, s, e);
            const e = t.children[0],
                s = this._resolvePossibleFunction(this._config.extraClass);
            return s && e.classList.add(...s.split(" ")), e;
        }
        _typeCheckConfig(t) {
            super._typeCheckConfig(t), this._checkContent(t.content);
        }
        _checkContent(t) {
            for (const [e, s] of Object.entries(t)) super._typeCheckConfig({ selector: e, entry: s }, ys);
        }
        _setContent(t, e, s) {
            const i = W.findOne(s, t);
            i &&
                ((e = this._resolvePossibleFunction(e))
                    ? a(e)
                        ? this._putElementInTemplate(l(e), i)
                        : this._config.html
                          ? (i.innerHTML = this._maybeSanitize(e))
                          : (i.textContent = e)
                    : i.remove());
        }
        _maybeSanitize(t) {
            return this._config.sanitize
                ? (function (t, e, s) {
                      if (!t.length) return t;
                      if (s && "function" == typeof s) return s(t);
                      const i = new window.DOMParser().parseFromString(t, "text/html"),
                          n = [].concat(...i.body.querySelectorAll("*"));
                      for (const t of n) {
                          const s = t.nodeName.toLowerCase();
                          if (!Object.keys(e).includes(s)) {
                              t.remove();
                              continue;
                          }
                          const i = [].concat(...t.attributes),
                              n = [].concat(e["*"] || [], e[s] || []);
                          for (const e of i) _s(e, n) || t.removeAttribute(e.nodeName);
                      }
                      return i.body.innerHTML;
                  })(t, this._config.allowList, this._config.sanitizeFn)
                : t;
        }
        _resolvePossibleFunction(t) {
            return b(t, [this]);
        }
        _putElementInTemplate(t, e) {
            if (this._config.html) return (e.innerHTML = ""), void e.append(t);
            e.textContent = t.textContent;
        }
    }
    const As = new Set(["sanitize", "allowList", "sanitizeFn"]),
        Cs = "fade",
        Es = "show",
        $s = ".modal",
        Ts = "hide.bs.modal",
        ks = "hover",
        Ss = "focus",
        Is = {
            AUTO: "auto",
            TOP: "top",
            RIGHT: p() ? "left" : "right",
            BOTTOM: "bottom",
            LEFT: p() ? "right" : "left",
        },
        Ls = {
            allowList: fs,
            animation: !0,
            boundary: "clippingParents",
            container: !1,
            customClass: "",
            delay: 0,
            fallbackPlacements: ["top", "right", "bottom", "left"],
            html: !1,
            offset: [0, 6],
            placement: "top",
            popperConfig: null,
            sanitize: !0,
            sanitizeFn: null,
            selector: !1,
            template:
                '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
            title: "",
            trigger: "hover focus",
        },
        xs = {
            allowList: "object",
            animation: "boolean",
            boundary: "(string|element)",
            container: "(string|element|boolean)",
            customClass: "(string|function)",
            delay: "(number|object)",
            fallbackPlacements: "array",
            html: "boolean",
            offset: "(array|string|function)",
            placement: "(string|function)",
            popperConfig: "(null|object|function)",
            sanitize: "boolean",
            sanitizeFn: "(null|function)",
            selector: "(string|boolean)",
            template: "string",
            title: "(string|element|function)",
            trigger: "string",
        };
    class Os extends q {
        constructor(t, s) {
            if (void 0 === e) throw new TypeError("Bootstrap's tooltips require Popper (https://popper.js.org)");
            super(t, s),
                (this._isEnabled = !0),
                (this._timeout = 0),
                (this._isHovered = null),
                (this._activeTrigger = {}),
                (this._popper = null),
                (this._templateFactory = null),
                (this._newContent = null),
                (this.tip = null),
                this._setListeners(),
                this._config.selector || this._fixTitle();
        }
        static get Default() {
            return Ls;
        }
        static get DefaultType() {
            return xs;
        }
        static get NAME() {
            return "tooltip";
        }
        enable() {
            this._isEnabled = !0;
        }
        disable() {
            this._isEnabled = !1;
        }
        toggleEnabled() {
            this._isEnabled = !this._isEnabled;
        }
        toggle() {
            this._isEnabled &&
                ((this._activeTrigger.click = !this._activeTrigger.click),
                this._isShown() ? this._leave() : this._enter());
        }
        dispose() {
            clearTimeout(this._timeout),
                P.off(this._element.closest($s), Ts, this._hideModalHandler),
                this._element.getAttribute("data-bs-original-title") &&
                    this._element.setAttribute("title", this._element.getAttribute("data-bs-original-title")),
                this._disposePopper(),
                super.dispose();
        }
        show() {
            if ("none" === this._element.style.display) throw new Error("Please use show on visible elements");
            if (!this._isWithContent() || !this._isEnabled) return;
            const t = P.trigger(this._element, this.constructor.eventName("show")),
                e = (d(this._element) || this._element.ownerDocument.documentElement).contains(this._element);
            if (t.defaultPrevented || !e) return;
            this._disposePopper();
            const s = this._getTipElement();
            this._element.setAttribute("aria-describedby", s.getAttribute("id"));
            const { container: i } = this._config;
            if (
                (this._element.ownerDocument.documentElement.contains(this.tip) ||
                    (i.append(s), P.trigger(this._element, this.constructor.eventName("inserted"))),
                (this._popper = this._createPopper(s)),
                s.classList.add(Es),
                "ontouchstart" in document.documentElement)
            )
                for (const t of [].concat(...document.body.children)) P.on(t, "mouseover", u);
            this._queueCallback(
                () => {
                    P.trigger(this._element, this.constructor.eventName("shown")),
                        !1 === this._isHovered && this._leave(),
                        (this._isHovered = !1);
                },
                this.tip,
                this._isAnimated()
            );
        }
        hide() {
            if (this._isShown() && !P.trigger(this._element, this.constructor.eventName("hide")).defaultPrevented) {
                if ((this._getTipElement().classList.remove(Es), "ontouchstart" in document.documentElement))
                    for (const t of [].concat(...document.body.children)) P.off(t, "mouseover", u);
                (this._activeTrigger.click = !1),
                    (this._activeTrigger[Ss] = !1),
                    (this._activeTrigger[ks] = !1),
                    (this._isHovered = null),
                    this._queueCallback(
                        () => {
                            this._isWithActiveTrigger() ||
                                (this._isHovered || this._disposePopper(),
                                this._element.removeAttribute("aria-describedby"),
                                P.trigger(this._element, this.constructor.eventName("hidden")));
                        },
                        this.tip,
                        this._isAnimated()
                    );
            }
        }
        update() {
            this._popper && this._popper.update();
        }
        _isWithContent() {
            return Boolean(this._getTitle());
        }
        _getTipElement() {
            return (
                this.tip || (this.tip = this._createTipElement(this._newContent || this._getContentForTemplate())),
                this.tip
            );
        }
        _createTipElement(t) {
            const e = this._getTemplateFactory(t).toHtml();
            if (!e) return null;
            e.classList.remove(Cs, Es), e.classList.add(`bs-${this.constructor.NAME}-auto`);
            const s = ((t) => {
                do {
                    t += Math.floor(1e6 * Math.random());
                } while (document.getElementById(t));
                return t;
            })(this.constructor.NAME).toString();
            return e.setAttribute("id", s), this._isAnimated() && e.classList.add(Cs), e;
        }
        setContent(t) {
            (this._newContent = t), this._isShown() && (this._disposePopper(), this.show());
        }
        _getTemplateFactory(t) {
            return (
                this._templateFactory
                    ? this._templateFactory.changeContent(t)
                    : (this._templateFactory = new ws({
                          ...this._config,
                          content: t,
                          extraClass: this._resolvePossibleFunction(this._config.customClass),
                      })),
                this._templateFactory
            );
        }
        _getContentForTemplate() {
            return { ".tooltip-inner": this._getTitle() };
        }
        _getTitle() {
            return (
                this._resolvePossibleFunction(this._config.title) ||
                this._element.getAttribute("data-bs-original-title")
            );
        }
        _initializeOnDelegatedTarget(t) {
            return this.constructor.getOrCreateInstance(t.delegateTarget, this._getDelegateConfig());
        }
        _isAnimated() {
            return this._config.animation || (this.tip && this.tip.classList.contains(Cs));
        }
        _isShown() {
            return this.tip && this.tip.classList.contains(Es);
        }
        _createPopper(t) {
            const s = b(this._config.placement, [this, t, this._element]),
                i = Is[s.toUpperCase()];
            return e.createPopper(this._element, t, this._getPopperConfig(i));
        }
        _getOffset() {
            const { offset: t } = this._config;
            return "string" == typeof t
                ? t.split(",").map((t) => Number.parseInt(t, 10))
                : "function" == typeof t
                  ? (e) => t(e, this._element)
                  : t;
        }
        _resolvePossibleFunction(t) {
            return b(t, [this._element]);
        }
        _getPopperConfig(t) {
            const e = {
                placement: t,
                modifiers: [
                    { name: "flip", options: { fallbackPlacements: this._config.fallbackPlacements } },
                    { name: "offset", options: { offset: this._getOffset() } },
                    { name: "preventOverflow", options: { boundary: this._config.boundary } },
                    { name: "arrow", options: { element: `.${this.constructor.NAME}-arrow` } },
                    {
                        name: "preSetPlacement",
                        enabled: !0,
                        phase: "beforeMain",
                        fn: (t) => {
                            this._getTipElement().setAttribute("data-popper-placement", t.state.placement);
                        },
                    },
                ],
            };
            return { ...e, ...b(this._config.popperConfig, [e]) };
        }
        _setListeners() {
            const t = this._config.trigger.split(" ");
            for (const e of t)
                if ("click" === e)
                    P.on(this._element, this.constructor.eventName("click"), this._config.selector, (t) => {
                        this._initializeOnDelegatedTarget(t).toggle();
                    });
                else if ("manual" !== e) {
                    const t =
                            e === ks ? this.constructor.eventName("mouseenter") : this.constructor.eventName("focusin"),
                        s =
                            e === ks
                                ? this.constructor.eventName("mouseleave")
                                : this.constructor.eventName("focusout");
                    P.on(this._element, t, this._config.selector, (t) => {
                        const e = this._initializeOnDelegatedTarget(t);
                        (e._activeTrigger["focusin" === t.type ? Ss : ks] = !0), e._enter();
                    }),
                        P.on(this._element, s, this._config.selector, (t) => {
                            const e = this._initializeOnDelegatedTarget(t);
                            (e._activeTrigger["focusout" === t.type ? Ss : ks] = e._element.contains(t.relatedTarget)),
                                e._leave();
                        });
                }
            (this._hideModalHandler = () => {
                this._element && this.hide();
            }),
                P.on(this._element.closest($s), Ts, this._hideModalHandler);
        }
        _fixTitle() {
            const t = this._element.getAttribute("title");
            t &&
                (this._element.getAttribute("aria-label") ||
                    this._element.textContent.trim() ||
                    this._element.setAttribute("aria-label", t),
                this._element.setAttribute("data-bs-original-title", t),
                this._element.removeAttribute("title"));
        }
        _enter() {
            this._isShown() || this._isHovered
                ? (this._isHovered = !0)
                : ((this._isHovered = !0),
                  this._setTimeout(() => {
                      this._isHovered && this.show();
                  }, this._config.delay.show));
        }
        _leave() {
            this._isWithActiveTrigger() ||
                ((this._isHovered = !1),
                this._setTimeout(() => {
                    this._isHovered || this.hide();
                }, this._config.delay.hide));
        }
        _setTimeout(t, e) {
            clearTimeout(this._timeout), (this._timeout = setTimeout(t, e));
        }
        _isWithActiveTrigger() {
            return Object.values(this._activeTrigger).includes(!0);
        }
        _getConfig(t) {
            const e = z.getDataAttributes(this._element);
            for (const t of Object.keys(e)) As.has(t) && delete e[t];
            return (
                (t = { ...e, ...("object" == typeof t && t ? t : {}) }),
                (t = this._mergeConfigObj(t)),
                (t = this._configAfterMerge(t)),
                this._typeCheckConfig(t),
                t
            );
        }
        _configAfterMerge(t) {
            return (
                (t.container = !1 === t.container ? document.body : l(t.container)),
                "number" == typeof t.delay && (t.delay = { show: t.delay, hide: t.delay }),
                "number" == typeof t.title && (t.title = t.title.toString()),
                "number" == typeof t.content && (t.content = t.content.toString()),
                t
            );
        }
        _getDelegateConfig() {
            const t = {};
            for (const [e, s] of Object.entries(this._config)) this.constructor.Default[e] !== s && (t[e] = s);
            return (t.selector = !1), (t.trigger = "manual"), t;
        }
        _disposePopper() {
            this._popper && (this._popper.destroy(), (this._popper = null)),
                this.tip && (this.tip.remove(), (this.tip = null));
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = Os.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t]) throw new TypeError(`No method named "${t}"`);
                    e[t]();
                }
            });
        }
    }
    _(Os);
    const Ds = {
            ...Os.Default,
            content: "",
            offset: [0, 8],
            placement: "right",
            template:
                '<div class="popover" role="tooltip"><div class="popover-arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>',
            trigger: "click",
        },
        Ns = { ...Os.DefaultType, content: "(null|string|element|function)" };
    class Ms extends Os {
        static get Default() {
            return Ds;
        }
        static get DefaultType() {
            return Ns;
        }
        static get NAME() {
            return "popover";
        }
        _isWithContent() {
            return this._getTitle() || this._getContent();
        }
        _getContentForTemplate() {
            return { ".popover-header": this._getTitle(), ".popover-body": this._getContent() };
        }
        _getContent() {
            return this._resolvePossibleFunction(this._config.content);
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = Ms.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t]) throw new TypeError(`No method named "${t}"`);
                    e[t]();
                }
            });
        }
    }
    _(Ms);
    const Ps = ".bs.scrollspy",
        js = `activate${Ps}`,
        Fs = `click${Ps}`,
        Hs = `load${Ps}.data-api`,
        zs = "active",
        Bs = "[href]",
        qs = ".nav-link",
        Rs = `${qs}, .nav-item > ${qs}, .list-group-item`,
        Ws = { offset: null, rootMargin: "0px 0px -25%", smoothScroll: !1, target: null, threshold: [0.1, 0.5, 1] },
        Qs = {
            offset: "(number|null)",
            rootMargin: "string",
            smoothScroll: "boolean",
            target: "element",
            threshold: "array",
        };
    class Ks extends q {
        constructor(t, e) {
            super(t, e),
                (this._targetLinks = new Map()),
                (this._observableSections = new Map()),
                (this._rootElement = "visible" === getComputedStyle(this._element).overflowY ? null : this._element),
                (this._activeTarget = null),
                (this._observer = null),
                (this._previousScrollData = { visibleEntryTop: 0, parentScrollTop: 0 }),
                this.refresh();
        }
        static get Default() {
            return Ws;
        }
        static get DefaultType() {
            return Qs;
        }
        static get NAME() {
            return "scrollspy";
        }
        refresh() {
            this._initializeTargetsAndObservables(),
                this._maybeEnableSmoothScroll(),
                this._observer ? this._observer.disconnect() : (this._observer = this._getNewObserver());
            for (const t of this._observableSections.values()) this._observer.observe(t);
        }
        dispose() {
            this._observer.disconnect(), super.dispose();
        }
        _configAfterMerge(t) {
            return (
                (t.target = l(t.target) || document.body),
                (t.rootMargin = t.offset ? `${t.offset}px 0px -30%` : t.rootMargin),
                "string" == typeof t.threshold &&
                    (t.threshold = t.threshold.split(",").map((t) => Number.parseFloat(t))),
                t
            );
        }
        _maybeEnableSmoothScroll() {
            this._config.smoothScroll &&
                (P.off(this._config.target, Fs),
                P.on(this._config.target, Fs, Bs, (t) => {
                    const e = this._observableSections.get(t.target.hash);
                    if (e) {
                        t.preventDefault();
                        const s = this._rootElement || window,
                            i = e.offsetTop - this._element.offsetTop;
                        if (s.scrollTo) return void s.scrollTo({ top: i, behavior: "smooth" });
                        s.scrollTop = i;
                    }
                }));
        }
        _getNewObserver() {
            const t = {
                root: this._rootElement,
                threshold: this._config.threshold,
                rootMargin: this._config.rootMargin,
            };
            return new IntersectionObserver((t) => this._observerCallback(t), t);
        }
        _observerCallback(t) {
            const e = (t) => this._targetLinks.get(`#${t.target.id}`),
                s = (t) => {
                    (this._previousScrollData.visibleEntryTop = t.target.offsetTop), this._process(e(t));
                },
                i = (this._rootElement || document.documentElement).scrollTop,
                n = i >= this._previousScrollData.parentScrollTop;
            this._previousScrollData.parentScrollTop = i;
            for (const o of t) {
                if (!o.isIntersecting) {
                    (this._activeTarget = null), this._clearActiveClass(e(o));
                    continue;
                }
                const t = o.target.offsetTop >= this._previousScrollData.visibleEntryTop;
                if (n && t) {
                    if ((s(o), !i)) return;
                } else n || t || s(o);
            }
        }
        _initializeTargetsAndObservables() {
            (this._targetLinks = new Map()), (this._observableSections = new Map());
            const t = W.find(Bs, this._config.target);
            for (const e of t) {
                if (!e.hash || h(e)) continue;
                const t = W.findOne(decodeURI(e.hash), this._element);
                c(t) && (this._targetLinks.set(decodeURI(e.hash), e), this._observableSections.set(e.hash, t));
            }
        }
        _process(t) {
            this._activeTarget !== t &&
                (this._clearActiveClass(this._config.target),
                (this._activeTarget = t),
                t.classList.add(zs),
                this._activateParents(t),
                P.trigger(this._element, js, { relatedTarget: t }));
        }
        _activateParents(t) {
            if (t.classList.contains("dropdown-item"))
                W.findOne(".dropdown-toggle", t.closest(".dropdown")).classList.add(zs);
            else for (const e of W.parents(t, ".nav, .list-group")) for (const t of W.prev(e, Rs)) t.classList.add(zs);
        }
        _clearActiveClass(t) {
            t.classList.remove(zs);
            const e = W.find(`${Bs}.${zs}`, t);
            for (const t of e) t.classList.remove(zs);
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = Ks.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t] || t.startsWith("_") || "constructor" === t)
                        throw new TypeError(`No method named "${t}"`);
                    e[t]();
                }
            });
        }
    }
    P.on(window, Hs, () => {
        for (const t of W.find('[data-bs-spy="scroll"]')) Ks.getOrCreateInstance(t);
    }),
        _(Ks);
    const Vs = ".bs.tab",
        Xs = `hide${Vs}`,
        Ys = `hidden${Vs}`,
        Us = `show${Vs}`,
        Gs = `shown${Vs}`,
        Js = `click${Vs}`,
        Zs = `keydown${Vs}`,
        ti = `load${Vs}`,
        ei = "ArrowLeft",
        si = "ArrowRight",
        ii = "ArrowUp",
        ni = "ArrowDown",
        oi = "Home",
        ri = "End",
        ai = "active",
        li = "fade",
        ci = "show",
        hi = ".dropdown-toggle",
        di = `:not(${hi})`,
        ui = '[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]',
        gi = `.nav-link${di}, .list-group-item${di}, [role="tab"]${di}, ${ui}`,
        fi = `.${ai}[data-bs-toggle="tab"], .${ai}[data-bs-toggle="pill"], .${ai}[data-bs-toggle="list"]`;
    class mi extends q {
        constructor(t) {
            super(t),
                (this._parent = this._element.closest('.list-group, .nav, [role="tablist"]')),
                this._parent &&
                    (this._setInitialAttributes(this._parent, this._getChildren()),
                    P.on(this._element, Zs, (t) => this._keydown(t)));
        }
        static get NAME() {
            return "tab";
        }
        show() {
            const t = this._element;
            if (this._elemIsActive(t)) return;
            const e = this._getActiveElem(),
                s = e ? P.trigger(e, Xs, { relatedTarget: t }) : null;
            P.trigger(t, Us, { relatedTarget: e }).defaultPrevented ||
                (s && s.defaultPrevented) ||
                (this._deactivate(e, t), this._activate(t, e));
        }
        _activate(t, e) {
            t &&
                (t.classList.add(ai),
                this._activate(W.getElementFromSelector(t)),
                this._queueCallback(
                    () => {
                        "tab" === t.getAttribute("role")
                            ? (t.removeAttribute("tabindex"),
                              t.setAttribute("aria-selected", !0),
                              this._toggleDropDown(t, !0),
                              P.trigger(t, Gs, { relatedTarget: e }))
                            : t.classList.add(ci);
                    },
                    t,
                    t.classList.contains(li)
                ));
        }
        _deactivate(t, e) {
            t &&
                (t.classList.remove(ai),
                t.blur(),
                this._deactivate(W.getElementFromSelector(t)),
                this._queueCallback(
                    () => {
                        "tab" === t.getAttribute("role")
                            ? (t.setAttribute("aria-selected", !1),
                              t.setAttribute("tabindex", "-1"),
                              this._toggleDropDown(t, !1),
                              P.trigger(t, Ys, { relatedTarget: e }))
                            : t.classList.remove(ci);
                    },
                    t,
                    t.classList.contains(li)
                ));
        }
        _keydown(t) {
            if (![ei, si, ii, ni, oi, ri].includes(t.key)) return;
            t.stopPropagation(), t.preventDefault();
            const e = this._getChildren().filter((t) => !h(t));
            let s;
            if ([oi, ri].includes(t.key)) s = e[t.key === oi ? 0 : e.length - 1];
            else {
                const i = [si, ni].includes(t.key);
                s = y(e, t.target, i, !0);
            }
            s && (s.focus({ preventScroll: !0 }), mi.getOrCreateInstance(s).show());
        }
        _getChildren() {
            return W.find(gi, this._parent);
        }
        _getActiveElem() {
            return this._getChildren().find((t) => this._elemIsActive(t)) || null;
        }
        _setInitialAttributes(t, e) {
            this._setAttributeIfNotExists(t, "role", "tablist");
            for (const t of e) this._setInitialAttributesOnChild(t);
        }
        _setInitialAttributesOnChild(t) {
            t = this._getInnerElement(t);
            const e = this._elemIsActive(t),
                s = this._getOuterElement(t);
            t.setAttribute("aria-selected", e),
                s !== t && this._setAttributeIfNotExists(s, "role", "presentation"),
                e || t.setAttribute("tabindex", "-1"),
                this._setAttributeIfNotExists(t, "role", "tab"),
                this._setInitialAttributesOnTargetPanel(t);
        }
        _setInitialAttributesOnTargetPanel(t) {
            const e = W.getElementFromSelector(t);
            e &&
                (this._setAttributeIfNotExists(e, "role", "tabpanel"),
                t.id && this._setAttributeIfNotExists(e, "aria-labelledby", `${t.id}`));
        }
        _toggleDropDown(t, e) {
            const s = this._getOuterElement(t);
            if (!s.classList.contains("dropdown")) return;
            const i = (t, i) => {
                const n = W.findOne(t, s);
                n && n.classList.toggle(i, e);
            };
            i(hi, ai), i(".dropdown-menu", ci), s.setAttribute("aria-expanded", e);
        }
        _setAttributeIfNotExists(t, e, s) {
            t.hasAttribute(e) || t.setAttribute(e, s);
        }
        _elemIsActive(t) {
            return t.classList.contains(ai);
        }
        _getInnerElement(t) {
            return t.matches(gi) ? t : W.findOne(gi, t);
        }
        _getOuterElement(t) {
            return t.closest(".nav-item, .list-group-item") || t;
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = mi.getOrCreateInstance(this);
                if ("string" == typeof t) {
                    if (void 0 === e[t] || t.startsWith("_") || "constructor" === t)
                        throw new TypeError(`No method named "${t}"`);
                    e[t]();
                }
            });
        }
    }
    P.on(document, Js, ui, function (t) {
        ["A", "AREA"].includes(this.tagName) && t.preventDefault(), h(this) || mi.getOrCreateInstance(this).show();
    }),
        P.on(window, ti, () => {
            for (const t of W.find(fi)) mi.getOrCreateInstance(t);
        }),
        _(mi);
    const pi = ".bs.toast",
        _i = `mouseover${pi}`,
        bi = `mouseout${pi}`,
        vi = `focusin${pi}`,
        yi = `focusout${pi}`,
        wi = `hide${pi}`,
        Ai = `hidden${pi}`,
        Ci = `show${pi}`,
        Ei = `shown${pi}`,
        $i = "hide",
        Ti = "show",
        ki = "showing",
        Si = { animation: "boolean", autohide: "boolean", delay: "number" },
        Ii = { animation: !0, autohide: !0, delay: 5e3 };
    class Li extends q {
        constructor(t, e) {
            super(t, e),
                (this._timeout = null),
                (this._hasMouseInteraction = !1),
                (this._hasKeyboardInteraction = !1),
                this._setListeners();
        }
        static get Default() {
            return Ii;
        }
        static get DefaultType() {
            return Si;
        }
        static get NAME() {
            return "toast";
        }
        show() {
            P.trigger(this._element, Ci).defaultPrevented ||
                (this._clearTimeout(),
                this._config.animation && this._element.classList.add("fade"),
                this._element.classList.remove($i),
                g(this._element),
                this._element.classList.add(Ti, ki),
                this._queueCallback(
                    () => {
                        this._element.classList.remove(ki), P.trigger(this._element, Ei), this._maybeScheduleHide();
                    },
                    this._element,
                    this._config.animation
                ));
        }
        hide() {
            this.isShown() &&
                (P.trigger(this._element, wi).defaultPrevented ||
                    (this._element.classList.add(ki),
                    this._queueCallback(
                        () => {
                            this._element.classList.add($i),
                                this._element.classList.remove(ki, Ti),
                                P.trigger(this._element, Ai);
                        },
                        this._element,
                        this._config.animation
                    )));
        }
        dispose() {
            this._clearTimeout(), this.isShown() && this._element.classList.remove(Ti), super.dispose();
        }
        isShown() {
            return this._element.classList.contains(Ti);
        }
        _maybeScheduleHide() {
            this._config.autohide &&
                (this._hasMouseInteraction ||
                    this._hasKeyboardInteraction ||
                    (this._timeout = setTimeout(() => {
                        this.hide();
                    }, this._config.delay)));
        }
        _onInteraction(t, e) {
            switch (t.type) {
                case "mouseover":
                case "mouseout":
                    this._hasMouseInteraction = e;
                    break;
                case "focusin":
                case "focusout":
                    this._hasKeyboardInteraction = e;
            }
            if (e) return void this._clearTimeout();
            const s = t.relatedTarget;
            this._element === s || this._element.contains(s) || this._maybeScheduleHide();
        }
        _setListeners() {
            P.on(this._element, _i, (t) => this._onInteraction(t, !0)),
                P.on(this._element, bi, (t) => this._onInteraction(t, !1)),
                P.on(this._element, vi, (t) => this._onInteraction(t, !0)),
                P.on(this._element, yi, (t) => this._onInteraction(t, !1));
        }
        _clearTimeout() {
            clearTimeout(this._timeout), (this._timeout = null);
        }
        static jQueryInterface(t) {
            return this.each(function () {
                const e = Li.getOrCreateInstance(this, t);
                if ("string" == typeof t) {
                    if (void 0 === e[t]) throw new TypeError(`No method named "${t}"`);
                    e[t](this);
                }
            });
        }
    }
    return (
        Q(Li),
        _(Li),
        {
            Alert: Y,
            Button: G,
            Carousel: It,
            Collapse: Rt,
            Dropdown: fe,
            Modal: Ye,
            Offcanvas: gs,
            Popover: Ms,
            ScrollSpy: Ks,
            Tab: mi,
            Toast: Li,
            Tooltip: Os,
        }
    );
}),
    (function (t) {
        "function" == typeof define && define.amd
            ? define(["jquery"], t)
            : t("object" == typeof exports ? require("jquery") : jQuery);
    })(function (t) {
        function e(e, i, n) {
            var o = {
                content: {
                    message: "object" == typeof i ? i.message : i,
                    title: i.title ? i.title : "",
                    icon: i.icon ? i.icon : "",
                    url: i.url ? i.url : "#",
                    target: i.target ? i.target : "-",
                },
            };
            (n = t.extend(!0, {}, o, n)),
                (this.settings = t.extend(!0, {}, s, n)),
                (this._defaults = s),
                "-" === this.settings.content.target && (this.settings.content.target = this.settings.url_target),
                (this.animations = {
                    start: "webkitAnimationStart oanimationstart MSAnimationStart animationstart",
                    end: "webkitAnimationEnd oanimationend MSAnimationEnd animationend",
                }),
                "number" == typeof this.settings.offset &&
                    (this.settings.offset = { x: this.settings.offset, y: this.settings.offset }),
                (this.settings.allow_duplicates ||
                    (!this.settings.allow_duplicates &&
                        !(function (e) {
                            var s = !1;
                            return (
                                t('[data-alret="container"]').each(function (i, n) {
                                    var o = t(n),
                                        r = o.find('[data-alret="title"]').text().trim(),
                                        a = o.find('[data-alret="message"]').html().trim(),
                                        l =
                                            r ===
                                            t("<div>" + e.settings.content.title + "</div>")
                                                .html()
                                                .trim(),
                                        c =
                                            a ===
                                            t("<div>" + e.settings.content.message + "</div>")
                                                .html()
                                                .trim(),
                                        h = o.hasClass("alert-" + e.settings.type);
                                    return l && c && h && (s = !0), !s;
                                }),
                                s
                            );
                        })(this))) &&
                    this.init();
        }
        var s = {
            element: "body",
            position: null,
            type: "info",
            allow_dismiss: !0,
            allow_duplicates: !0,
            newest_on_top: !1,
            showProgressbar: !1,
            placement: { from: "top", align: "right" },
            offset: 20,
            spacing: 10,
            z_index: 1031,
            delay: 5e3,
            timer: 1e3,
            url_target: "_blank",
            mouse_over: null,
            animate: { enter: "animated fadeInDown", exit: "animated fadeOutUp" },
            onShow: null,
            onShown: null,
            onClose: null,
            onClosed: null,
            icon_type: "class",
            template:
                '<div data-alret="container" class="col-10 col-xs-11 col-sm-4 alert alert-{0}" role="alert"><button type="button" aria-hidden="true" class="close" data-alret="dismiss">close</button><span data-alret="icon"></span> <span data-alret="title">{1}</span> <span data-alret="message">{2}</span><div class="progress" data-alret="progressbar"><div class="progress-bar progress-bar-{0}" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div></div><a href="{3}" target="{4}" data-alret="url"></a></div>',
        };
        (String.format = function () {
            for (var t = arguments[0], e = 1; e < arguments.length; e++)
                t = t.replace(RegExp("\\{" + (e - 1) + "\\}", "gm"), arguments[e]);
            return t;
        }),
            t.extend(e.prototype, {
                init: function () {
                    var t = this;
                    this.buildalret(),
                        this.settings.content.icon && this.setIcon(),
                        "#" != this.settings.content.url && this.styleURL(),
                        this.styleDismiss(),
                        this.placement(),
                        this.bind(),
                        (this.alret = {
                            $ele: this.$ele,
                            update: function (e, s) {
                                var i = {};
                                for (var n in ("string" == typeof e ? (i[e] = s) : (i = e), i))
                                    switch (n) {
                                        case "type":
                                            this.$ele.removeClass("alert-" + t.settings.type),
                                                this.$ele
                                                    .find('[data-alret="progressbar"] > .progress-bar')
                                                    .removeClass("progress-bar-" + t.settings.type),
                                                (t.settings.type = i[n]),
                                                this.$ele
                                                    .addClass("alert-" + i[n])
                                                    .find('[data-alret="progressbar"] > .progress-bar')
                                                    .addClass("progress-bar-" + i[n]);
                                            break;
                                        case "icon":
                                            var o = this.$ele.find('[data-alret="icon"]');
                                            "class" === t.settings.icon_type.toLowerCase()
                                                ? o.removeClass(t.settings.content.icon).addClass(i[n])
                                                : (o.is("img") || o.find("img"), o.attr("src", i[n]));
                                            break;
                                        case "progress":
                                            var r = t.settings.delay - t.settings.delay * (i[n] / 100);
                                            this.$ele.data("alret-delay", r),
                                                this.$ele
                                                    .find('[data-alret="progressbar"] > div')
                                                    .attr("aria-valuenow", i[n])
                                                    .css("width", i[n] + "%");
                                            break;
                                        case "url":
                                            this.$ele.find('[data-alret="url"]').attr("href", i[n]);
                                            break;
                                        case "target":
                                            this.$ele.find('[data-alret="url"]').attr("target", i[n]);
                                            break;
                                        default:
                                            this.$ele.find('[data-alret="' + n + '"]').html(i[n]);
                                    }
                                var a =
                                    this.$ele.outerHeight() +
                                    parseInt(t.settings.spacing) +
                                    parseInt(t.settings.offset.y);
                                t.reposition(a);
                            },
                            close: function () {
                                t.close();
                            },
                        });
                },
                buildalret: function () {
                    var e = this.settings.content;
                    (this.$ele = t(
                        String.format(this.settings.template, this.settings.type, e.title, e.message, e.url, e.target)
                    )),
                        this.$ele.attr(
                            "data-alret-position",
                            this.settings.placement.from + "-" + this.settings.placement.align
                        ),
                        this.settings.allow_dismiss || this.$ele.find('[data-alret="dismiss"]').css("display", "none"),
                        ((this.settings.delay <= 0 && !this.settings.showProgressbar) ||
                            !this.settings.showProgressbar) &&
                            this.$ele.find('[data-alret="progressbar"]').remove();
                },
                setIcon: function () {
                    "class" === this.settings.icon_type.toLowerCase()
                        ? this.$ele.find('[data-alret="icon"]').addClass(this.settings.content.icon)
                        : this.$ele.find('[data-alret="icon"]').is("img")
                          ? this.$ele.find('[data-alret="icon"]').attr("src", this.settings.content.icon)
                          : this.$ele
                                .find('[data-alret="icon"]')
                                .append('<img src="' + this.settings.content.icon + '" alt="alret Icon" />');
                },
                styleDismiss: function () {
                    this.$ele
                        .find('[data-alret="dismiss"]')
                        .css({ position: "absolute", right: "10px", top: "5px", zIndex: this.settings.z_index + 2 });
                },
                styleURL: function () {
                    this.$ele
                        .find('[data-alret="url"]')
                        .css({
                            backgroundImage:
                                "url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)",
                            height: "100%",
                            left: 0,
                            position: "absolute",
                            top: 0,
                            width: "100%",
                            zIndex: this.settings.z_index + 1,
                        });
                },
                placement: function () {
                    var e = this,
                        s = this.settings.offset.y,
                        i = {
                            display: "inline-block",
                            margin: "0px auto",
                            paddingLeft: "65px",
                            position: this.settings.position
                                ? this.settings.position
                                : "body" === this.settings.element
                                  ? "fixed"
                                  : "absolute",
                            transition: "all .5s ease-in-out",
                            zIndex: this.settings.z_index,
                        },
                        n = !1,
                        o = this.settings;
                    switch (
                        (t(
                            '[data-alret-position="' +
                                this.settings.placement.from +
                                "-" +
                                this.settings.placement.align +
                                '"]:not([data-closing="true"])'
                        ).each(function () {
                            s = Math.max(
                                s,
                                parseInt(t(this).css(o.placement.from)) +
                                    parseInt(t(this).outerHeight()) +
                                    parseInt(o.spacing)
                            );
                        }),
                        !0 === this.settings.newest_on_top && (s = this.settings.offset.y),
                        (i[this.settings.placement.from] = s + "px"),
                        this.settings.placement.align)
                    ) {
                        case "left":
                        case "right":
                            i[this.settings.placement.align] = this.settings.offset.x + "px";
                            break;
                        case "center":
                            (i.left = 0), (i.right = 0);
                    }
                    this.$ele.css(i).addClass(this.settings.animate.enter),
                        t.each(Array("webkit-", "moz-", "o-", "ms-", ""), function (t, s) {
                            e.$ele[0].style[s + "AnimationIterationCount"] = 1;
                        }),
                        t(this.settings.element).append(this.$ele),
                        !0 === this.settings.newest_on_top &&
                            ((s = parseInt(s) + parseInt(this.settings.spacing) + this.$ele.outerHeight()),
                            this.reposition(s)),
                        t.isFunction(e.settings.onShow) && e.settings.onShow.call(this.$ele),
                        this.$ele
                            .one(this.animations.start, function () {
                                n = !0;
                            })
                            .one(this.animations.end, function () {
                                e.$ele.removeClass(e.settings.animate.enter),
                                    t.isFunction(e.settings.onShown) && e.settings.onShown.call(this);
                            }),
                        setTimeout(function () {
                            n || (t.isFunction(e.settings.onShown) && e.settings.onShown.call(this));
                        }, 600);
                },
                bind: function () {
                    var e = this;
                    if (
                        (this.$ele.find('[data-alret="dismiss"]').on("click", function () {
                            e.close();
                        }),
                        this.$ele
                            .mouseover(function () {
                                t(this).data("data-hover", "true");
                            })
                            .mouseout(function () {
                                t(this).data("data-hover", "false");
                            }),
                        this.$ele.data("data-hover", "false"),
                        this.settings.delay > 0)
                    ) {
                        e.$ele.data("alret-delay", e.settings.delay);
                        var s = setInterval(function () {
                            var t = parseInt(e.$ele.data("alret-delay")) - e.settings.timer;
                            if (
                                ("false" === e.$ele.data("data-hover") && "pause" === e.settings.mouse_over) ||
                                "pause" != e.settings.mouse_over
                            ) {
                                var i = ((e.settings.delay - t) / e.settings.delay) * 100;
                                e.$ele.data("alret-delay", t),
                                    e.$ele
                                        .find('[data-alret="progressbar"] > div')
                                        .attr("aria-valuenow", i)
                                        .css("width", i + "%");
                            }
                            t <= -e.settings.timer && (clearInterval(s), e.close());
                        }, e.settings.timer);
                    }
                },
                close: function () {
                    var e = this,
                        s = parseInt(this.$ele.css(this.settings.placement.from)),
                        i = !1;
                    this.$ele.attr("data-closing", "true").addClass(this.settings.animate.exit),
                        e.reposition(s),
                        t.isFunction(e.settings.onClose) && e.settings.onClose.call(this.$ele),
                        this.$ele
                            .one(this.animations.start, function () {
                                i = !0;
                            })
                            .one(this.animations.end, function () {
                                t(this).remove(), t.isFunction(e.settings.onClosed) && e.settings.onClosed.call(this);
                            }),
                        setTimeout(function () {
                            i || (e.$ele.remove(), e.settings.onClosed && e.settings.onClosed(e.$ele));
                        }, 600);
                },
                reposition: function (e) {
                    var s = this,
                        i =
                            '[data-alret-position="' +
                            this.settings.placement.from +
                            "-" +
                            this.settings.placement.align +
                            '"]:not([data-closing="true"])',
                        n = this.$ele.nextAll(i);
                    !0 === this.settings.newest_on_top && (n = this.$ele.prevAll(i)),
                        n.each(function () {
                            t(this).css(s.settings.placement.from, e),
                                (e = parseInt(e) + parseInt(s.settings.spacing) + t(this).outerHeight());
                        });
                },
            }),
            (t.alret = function (t, s) {
                return new e(this, t, s).alret;
            }),
            (t.alretDefaults = function (e) {
                return (s = t.extend(!0, {}, s, e));
            }),
            (t.alretClose = function (e) {
                "warning" === e && (e = "danger"),
                    void 0 === e || "all" === e
                        ? t("[data-alret]").find('[data-alret="dismiss"]').trigger("click")
                        : "success" === e || "info" === e || "warning" === e || "danger" === e
                          ? t(".alert-" + e + "[data-alret]")
                                .find('[data-alret="dismiss"]')
                                .trigger("click")
                          : e
                            ? t(e + "[data-alret]")
                                  .find('[data-alret="dismiss"]')
                                  .trigger("click")
                            : t('[data-alret-position="' + e + '"]')
                                  .find('[data-alret="dismiss"]')
                                  .trigger("click");
            }),
            (t.alretCloseExcept = function (e) {
                "warning" === e && (e = "danger"),
                    "success" === e || "info" === e || "warning" === e || "danger" === e
                        ? t("[data-alret]")
                              .not(".alert-" + e)
                              .find('[data-alret="dismiss"]')
                              .trigger("click")
                        : t("[data-alret]").not(e).find('[data-alret="dismiss"]').trigger("click");
            });
    }),
    $(".video-btn").on("click", function () {
        $videoSrc = $(this).data("src");
    }),
    $(".video-btn").click(function () {
        $videoSrc = $(this).data("src");
    }),
    $("#myModal").on("shown.bs.modal", function (t) {
        $("#video").attr("src", $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    }),
    $("#myModal").on("hide.bs.modal", function (t) {
        $("#video").attr("src", $videoSrc);
    });
const el = document.querySelectorAll(".set-colors");
for (let t = 0; t < el.length; t++) {
    let e = $(el[t]).attr("data-setcolor");
    var em = document.createElement("div");
    (em.style.color = e), document.body.appendChild(em);
    let s = window.getComputedStyle(em).color;
    document.body.removeChild(em);
    let i = s;
    (i = i.replaceAll("rgba(", "")), (i = i.replaceAll(")", ""));
    const n = i.split(",");
    var colorMixer = n[0] + "," + n[1] + "," + n[2] + ",0.4)";
    $('[data-setcolor="' + e + '"]').css({ background: colorMixer });
}
if ($(".img-cover")[0]) {
    const t = $(".img-cover").attr("src");
    $("body").css({
        "background-image": "url('" + t + "')",
        "background-position": "center",
        "background-repeat": "no-repeat",
        "background-size": "cover",
        "background-attachment": "fixed",
    });
}
if (
    ($("a.scrollLink").on("click", function (t) {
        t.preventDefault(), $("html, body").animate({ scrollTop: $($(this).attr("href")).offset().top }, 500);
    }),
    $(window).scroll(function () {
        $(this).scrollTop() >= 50 ? $(".goup").fadeIn(200) : $(".goup").fadeOut(200);
    }),
    $(".goup").on("click", function () {
        $("body,html").animate({ scrollTop: 0 }, 500);
    }),
    $(".navbar-toggler-icon")[0])
) {
    $(".navbar-toggler-icon").wrapInner(
        '<div class="line-menu half start"></div><div class="line-menu"></div><div class="line-menu half end"></div>'
    );
    var wrapperMenu = document.querySelector(".navbar-toggler-icon");
    wrapperMenu.addEventListener("click", function () {
        wrapperMenu.classList.toggle("open");
    });
}
const SetShadow = document.querySelectorAll(".shadow");
for (let t = 0; t < SetShadow.length; t++) {
    const e = SetShadow[t].dataset.shadow;
    $('[data-shadow="' + e + '"]').css({
        "box-shadow": " 0 0 8px rgba(0, 0, 0, 0.18), 0 8px 16px rgba(0, 0, 0, 0." + e + ")",
    });
}
var showChar = null,
    ellipsestext = "...",
    moretext = "Show more",
    lesstext = "Show less";
if (
    ($('[class*="text-limit-"]').each(function () {
        var t = $(this).html(),
            e = $(this).attr("class").split("-")[2];
        if (t.length > e) {
            var s = t.substring(0, e),
                i = t.substring(e, t.length - e),
                n =
                    s +
                    '<span class="moreellipses">' +
                    ellipsestext +
                    '&nbsp;</span><span class="morecontent"><span>' +
                    i +
                    '</span>&nbsp;&nbsp;<a href="" class="morelink">' +
                    moretext +
                    "</a></span>";
            $(this).html(n);
        }
    }),
    $(".morelink").on("click", function () {
        return (
            $(this).hasClass("less")
                ? ($(this).removeClass("less"), $(this).html(moretext))
                : ($(this).addClass("less"), $(this).html(lesstext)),
            $(this).parent().prev().toggle(),
            $(this).prev().toggle(),
            !1
        );
    }),
    (function (t) {
        t.extend({
            playSound: function () {
                return t(
                    '<audio class="sound-player" autoplay="autoplay" style="display:none;"><source src="' +
                        arguments[0] +
                        '" /><embed src="' +
                        arguments[0] +
                        '" hidden="true" autostart="true" loop="false"/></audio>'
                ).appendTo("body");
            },
            stopSound: function () {
                t(".sound-player").remove();
            },
        });
    })(jQuery),
    $(".ripple-effect").on("click", function (e) {
        0 === $(this).find(".ink").length && $(this).prepend("<span class='ink'></span>"),
            (t = $(this).find(".ink")).removeClass("animate"),
            t.height() ||
                t.width() ||
                ((n = Math.max($(this).outerWidth(), $(this).outerHeight())), t.css({ height: n, width: n })),
            (i = e.pageX - $(this).offset().left - t.width() / 2),
            (s = e.pageY - $(this).offset().top - t.height() / 2),
            t.css({ top: s + "px", left: i + "px" }).addClass("animate");
    }),
    $("div").hasClass("preloader"))
)
    var counting = setInterval(function () {
        var t = document.getElementById("percentage"),
            e = parseInt(t.innerHTML),
            s = 99 - e,
            i = document.getElementById("loader-progress");
        (t.innerHTML = ++e),
            e > 89 &&
                ((t.innerHTML = 90),
                window.jQuery &&
                    ((t.innerHTML = 95),
                    "interactive" == document.readyState && (t.innerHTML = 99),
                    "complete" == document.readyState &&
                        (clearInterval(counting),
                        (t.innerHTML = 100),
                        jQuery("body").toggleClass("page-loaded"),
                        setTimeout(function () {
                            jQuery("nav").css("visibility", "visible");
                        }, 880)))),
            (i.style.transition = "0.15s"),
            (i.style.width = s + "%");
    }, 20);