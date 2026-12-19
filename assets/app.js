import { updateSearchData } from "./seo.js?v=14";
import { artwork } from "./service-art.js";
import { guides, specifications } from "./catalog.js";
import pageMetadata from "./pages.js?v=11";
// Remove only the two legacy form caches when the visitor returns.
for (const key of ["razon:requests:v1", "razon:feedback:v1"]) {
  try { window.localStorage.removeItem(key); } catch { /* Storage is disabled. */ }
}
const siteBase = new URL("../", import.meta.url).pathname.slice(0,-1);
import copyRu from "./content.js?v=10";
import {
  a as iu,
  r as le,
  o as U,
  v as ou,
  j as f,
  C as Cc,
  P as lu,
  g as cu,
  c as Jo,
  b as fu,
  S as du,
} from "./ui-vendor-Em90KPoo.js";
import {
  t as uu,
  c as hu,
  A as Sc,
  C as Nc,
  R as pu,
  L as kc,
  a as Nr,
  F as mu,
  M as gu,
  T as yu,
  b as bu,
  d as Ec,
  e as xu,
  f as vu,
  g as wu,
  X as Au,
  h as Cu,
  i as Su,
} from "./utils-vendor-BHWIugmq.js";
import { Q as Nu, a as ku } from "./query-vendor-C8rt6Fgp.js";
import {
  L as se,
  u as $i,
  N as jc,
  R as Oc,
  a as Mt,
  b as Tc,
  O as Eu,
  c as ju,
  B as Ou,
} from "./router-vendor-CafwfqVe.js";
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) n(s);
  new MutationObserver((s) => {
    for (const a of s)
      if (a.type === "childList")
        for (const i of a.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && n(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const a = {};
    return (
      s.integrity && (a.integrity = s.integrity),
      s.referrerPolicy && (a.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (a.credentials = "omit")
          : (a.credentials = "same-origin"),
      a
    );
  }
  function n(s) {
    if (s.ep) return;
    s.ep = !0;
    const a = r(s);
    fetch(s.href, a);
  }
})();
const vn = {
  routeTree: [
    {
      path: "/blog/*",
      hasElement: !0,
      elementName: "BlogRoutes",
      isWildcard: !1,
      isIndex: !1,
    },
    {
      path: "/auth/callback",
      hasElement: !0,
      elementName: "AuthCallback",
      isWildcard: !1,
      isIndex: !1,
    },
    {
      path: "/auth/error",
      hasElement: !0,
      elementName: "AuthError",
      isWildcard: !1,
      isIndex: !1,
    },
  ],
  routes: [
    { path: "/blog/*", elementName: "BlogRoutes" },
    { path: "/auth/callback", elementName: "AuthCallback" },
    { path: "/auth/error", elementName: "AuthError" },
  ],
  pageCount: 0,
  total: 3,
  generatedAt: "2026-12-15T12:01:04.537Z",
};
vn.routeTree;
vn.routes;
vn.pageCount;
vn.total;
function Vo() {
  if (
    (console.log("[routes-scanner] notifyParentWindow", vn),
    typeof window < "u" && window.parent && window.parent !== window)
  )
    try {
      window.parent.postMessage(
        { type: "routes-manifest", targetName: window.name, data: vn },
        "*",
      );
    } catch (e) {
      console.warn("[routes-scanner] Failed to notify parent window:", e);
    }
}
typeof window < "u" &&
  (document.readyState === "complete"
    ? Vo()
    : window.addEventListener("load", Vo));
var _c,
  Yo = iu;
((_c = Yo.createRoot), Yo.hydrateRoot);
var Xo = ["light", "dark"],
  Tu = "(prefers-color-scheme: dark)",
  _u = le.createContext(void 0),
  Lu = { setTheme: (e) => {}, themes: [] },
  Ru = () => {
    var e;
    return (e = le.useContext(_u)) != null ? e : Lu;
  };
le.memo(
  ({
    forcedTheme: e,
    storageKey: t,
    attribute: r,
    enableSystem: n,
    enableColorScheme: s,
    defaultTheme: a,
    value: i,
    attrs: o,
    nonce: l,
  }) => {
    let c = a === "system",
      u =
        r === "class"
          ? `var d=document.documentElement,c=d.classList;${`c.remove(${o.map((b) => `'${b}'`).join(",")})`};`
          : `var d=document.documentElement,n='${r}',s='setAttribute';`,
      h = s
        ? Xo.includes(a) && a
          ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${a}'`
          : "if(e==='light'||e==='dark')d.style.colorScheme=e"
        : "",
      p = (b, m = !1, y = !0) => {
        let g = i ? i[b] : b,
          x = m ? b + "|| ''" : `'${g}'`,
          v = "";
        return (
          s &&
            y &&
            !m &&
            Xo.includes(b) &&
            (v += `d.style.colorScheme = '${b}';`),
          r === "class"
            ? m || g
              ? (v += `c.add(${x})`)
              : (v += "null")
            : g && (v += `d[s](n,${x})`),
          v
        );
      },
      d = e
        ? `!function(){${u}${p(e)}}()`
        : n
          ? `!function(){try{${u}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${c})){var t='${Tu}',m=window.matchMedia(t);if(m.media!==t||m.matches){${p("dark")}}else{${p("light")}}}else if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${p(i ? "x[e]" : "e", !0)}}${c ? "" : "else{" + p(a, !1, !1) + "}"}${h}}catch(e){}}()`
          : `!function(){try{${u}var e=localStorage.getItem('${t}');if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${p(i ? "x[e]" : "e", !0)}}else{${p(a, !1, !1)};}${h}}catch(t){}}();`;
    return le.createElement("script", {
      nonce: l,
      dangerouslySetInnerHTML: { __html: d },
    });
  },
);
var Pu = (e) => {
    switch (e) {
      case "success":
        return Du;
      case "info":
        return Fu;
      case "warning":
        return Mu;
      case "error":
        return Uu;
      default:
        return null;
    }
  },
  Iu = Array(12).fill(0),
  Bu = ({ visible: e, className: t }) =>
    U.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e,
      },
      U.createElement(
        "div",
        { className: "sonner-spinner" },
        Iu.map((r, n) =>
          U.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${n}`,
          }),
        ),
      ),
    ),
  Du = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  Mu = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  Fu = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  Uu = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  qu = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    U.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    U.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  ),
  Hu = () => {
    let [e, t] = U.useState(document.hidden);
    return (
      U.useEffect(() => {
        let r = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", r),
          () => window.removeEventListener("visibilitychange", r)
        );
      }, []),
      e
    );
  },
  gi = 1,
  zu = class {
    constructor() {
      ((this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          (this.publish(e), (this.toasts = [...this.toasts, e]));
        }),
        (this.create = (e) => {
          var t;
          let { message: r, ...n } = e,
            s =
              typeof (e == null ? void 0 : e.id) == "number" ||
              ((t = e.id) == null ? void 0 : t.length) > 0
                ? e.id
                : gi++,
            a = this.toasts.find((o) => o.id === s),
            i = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            this.dismissedToasts.has(s) && this.dismissedToasts.delete(s),
            a
              ? (this.toasts = this.toasts.map((o) =>
                  o.id === s
                    ? (this.publish({ ...o, ...e, id: s, title: r }),
                      { ...o, ...e, id: s, dismissible: i, title: r })
                    : o,
                ))
              : this.addToast({ title: r, ...n, dismissible: i, id: s }),
            s
          );
        }),
        (this.dismiss = (e) => (
          this.dismissedToasts.add(e),
          e ||
            this.toasts.forEach((t) => {
              this.subscribers.forEach((r) => r({ id: t.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: "error" })),
        (this.success = (e, t) =>
          this.create({ ...t, type: "success", message: e })),
        (this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: "warning", message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: "loading", message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let r;
          t.loading !== void 0 &&
            (r = this.create({
              ...t,
              promise: e,
              type: "loading",
              message: t.loading,
              description:
                typeof t.description != "function" ? t.description : void 0,
            }));
          let n = e instanceof Promise ? e : e(),
            s = r !== void 0,
            a,
            i = n
              .then(async (l) => {
                if (((a = ["resolve", l]), U.isValidElement(l)))
                  ((s = !1),
                    this.create({ id: r, type: "default", message: l }));
                else if (Wu(l) && !l.ok) {
                  s = !1;
                  let c =
                      typeof t.error == "function"
                        ? await t.error(`HTTP error! status: ${l.status}`)
                        : t.error,
                    u =
                      typeof t.description == "function"
                        ? await t.description(`HTTP error! status: ${l.status}`)
                        : t.description;
                  this.create({
                    id: r,
                    type: "error",
                    message: c,
                    description: u,
                  });
                } else if (t.success !== void 0) {
                  s = !1;
                  let c =
                      typeof t.success == "function"
                        ? await t.success(l)
                        : t.success,
                    u =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: r,
                    type: "success",
                    message: c,
                    description: u,
                  });
                }
              })
              .catch(async (l) => {
                if (((a = ["reject", l]), t.error !== void 0)) {
                  s = !1;
                  let c =
                      typeof t.error == "function" ? await t.error(l) : t.error,
                    u =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: r,
                    type: "error",
                    message: c,
                    description: u,
                  });
                }
              })
              .finally(() => {
                var l;
                (s && (this.dismiss(r), (r = void 0)),
                  (l = t.finally) == null || l.call(t));
              }),
            o = () =>
              new Promise((l, c) =>
                i.then(() => (a[0] === "reject" ? c(a[1]) : l(a[1]))).catch(c),
              );
          return typeof r != "string" && typeof r != "number"
            ? { unwrap: o }
            : Object.assign(r, { unwrap: o });
        }),
        (this.custom = (e, t) => {
          let r = (t == null ? void 0 : t.id) || gi++;
          return (this.create({ jsx: e(r), id: r, ...t }), r);
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set()));
    }
  },
  Et = new zu(),
  Ku = (e, t) => {
    let r = (t == null ? void 0 : t.id) || gi++;
    return (Et.addToast({ title: e, ...t, id: r }), r);
  },
  Wu = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  Gu = Ku,
  Ju = () => Et.toasts,
  Vu = () => Et.getActiveToasts();
Object.assign(
  Gu,
  {
    success: Et.success,
    info: Et.info,
    warning: Et.warning,
    error: Et.error,
    custom: Et.custom,
    message: Et.message,
    promise: Et.promise,
    dismiss: Et.dismiss,
    loading: Et.loading,
  },
  { getHistory: Ju, getToasts: Vu },
);
function Yu(e, { insertAt: t } = {}) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0],
    n = document.createElement("style");
  ((n.type = "text/css"),
    t === "top" && r.firstChild
      ? r.insertBefore(n, r.firstChild)
      : r.appendChild(n),
    n.styleSheet
      ? (n.styleSheet.cssText = e)
      : n.appendChild(document.createTextNode(e)));
}
Yu(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Cs(e) {
  return e.label !== void 0;
}
var Xu = 3,
  Zu = "32px",
  Qu = "16px",
  Zo = 4e3,
  $u = 356,
  eh = 14,
  th = 20,
  rh = 200;
function Vt(...e) {
  return e.filter(Boolean).join(" ");
}
function nh(e) {
  let [t, r] = e.split("-"),
    n = [];
  return (t && n.push(t), r && n.push(r), n);
}
var sh = (e) => {
  var t, r, n, s, a, i, o, l, c, u, h;
  let {
      invert: p,
      toast: d,
      unstyled: b,
      interacting: m,
      setHeights: y,
      visibleToasts: g,
      heights: x,
      index: v,
      toasts: A,
      expanded: S,
      removeToast: w,
      defaultRichColors: k,
      closeButton: N,
      style: j,
      cancelButtonStyle: E,
      actionButtonStyle: L,
      className: T = "",
      descriptionClassName: q = "",
      duration: _,
      position: I,
      gap: B,
      loadingIcon: D,
      expandByDefault: we,
      classNames: R,
      icons: K,
      closeButtonAriaLabel: te = "Close toast",
      pauseWhenPageIsHidden: X,
    } = e,
    [Y, Z] = U.useState(null),
    [Q, F] = U.useState(null),
    [$, ee] = U.useState(!1),
    [ge, ie] = U.useState(!1),
    [Le, ne] = U.useState(!1),
    [ye, V] = U.useState(!1),
    [me, G] = U.useState(!1),
    [be, Re] = U.useState(0),
    [ze, Ze] = U.useState(0),
    Ue = U.useRef(d.duration || _ || Zo),
    W = U.useRef(null),
    rt = U.useRef(null),
    Be = v === 0,
    Nt = v + 1 <= g,
    Ye = d.type,
    ce = d.dismissible !== !1,
    H = d.className || "",
    mt = d.descriptionClassName || "",
    ut = U.useMemo(
      () => x.findIndex((re) => re.toastId === d.id) || 0,
      [x, d.id],
    ),
    It = U.useMemo(() => {
      var re;
      return (re = d.closeButton) != null ? re : N;
    }, [d.closeButton, N]),
    lt = U.useMemo(() => d.duration || _ || Zo, [d.duration, _]),
    Oe = U.useRef(0),
    Pe = U.useRef(0),
    Ke = U.useRef(0),
    We = U.useRef(null),
    [vt, De] = I.split("-"),
    Jt = U.useMemo(
      () => x.reduce((re, Se, Ce) => (Ce >= ut ? re : re + Se.height), 0),
      [x, ut],
    ),
    _t = Hu(),
    Bt = d.invert || p,
    nr = Ye === "loading";
  ((Pe.current = U.useMemo(() => ut * B + Jt, [ut, Jt])),
    U.useEffect(() => {
      Ue.current = lt;
    }, [lt]),
    U.useEffect(() => {
      ee(!0);
    }, []),
    U.useEffect(() => {
      let re = rt.current;
      if (re) {
        let Se = re.getBoundingClientRect().height;
        return (
          Ze(Se),
          y((Ce) => [
            { toastId: d.id, height: Se, position: d.position },
            ...Ce,
          ]),
          () => y((Ce) => Ce.filter((Me) => Me.toastId !== d.id))
        );
      }
    }, [y, d.id]),
    U.useLayoutEffect(() => {
      if (!$) return;
      let re = rt.current,
        Se = re.style.height;
      re.style.height = "auto";
      let Ce = re.getBoundingClientRect().height;
      ((re.style.height = Se),
        Ze(Ce),
        y((Me) =>
          Me.find((ft) => ft.toastId === d.id)
            ? Me.map((ft) => (ft.toastId === d.id ? { ...ft, height: Ce } : ft))
            : [{ toastId: d.id, height: Ce, position: d.position }, ...Me],
        ));
    }, [$, d.title, d.description, y, d.id]));
  let ct = U.useCallback(() => {
    (ie(!0),
      Re(Pe.current),
      y((re) => re.filter((Se) => Se.toastId !== d.id)),
      setTimeout(() => {
        w(d);
      }, rh));
  }, [d, w, y, Pe]);
  (U.useEffect(() => {
    if (
      (d.promise && Ye === "loading") ||
      d.duration === 1 / 0 ||
      d.type === "loading"
    )
      return;
    let re;
    return (
      S || m || (X && _t)
        ? (() => {
            if (Ke.current < Oe.current) {
              let Se = new Date().getTime() - Oe.current;
              Ue.current = Ue.current - Se;
            }
            Ke.current = new Date().getTime();
          })()
        : Ue.current !== 1 / 0 &&
          ((Oe.current = new Date().getTime()),
          (re = setTimeout(() => {
            var Se;
            ((Se = d.onAutoClose) == null || Se.call(d, d), ct());
          }, Ue.current))),
      () => clearTimeout(re)
    );
  }, [S, m, d, Ye, X, _t, ct]),
    U.useEffect(() => {
      d.delete && ct();
    }, [ct, d.delete]));
  function Dt() {
    var re, Se, Ce;
    return K != null && K.loading
      ? U.createElement(
          "div",
          {
            className: Vt(
              R == null ? void 0 : R.loader,
              (re = d == null ? void 0 : d.classNames) == null
                ? void 0
                : re.loader,
              "sonner-loader",
            ),
            "data-visible": Ye === "loading",
          },
          K.loading,
        )
      : D
        ? U.createElement(
            "div",
            {
              className: Vt(
                R == null ? void 0 : R.loader,
                (Se = d == null ? void 0 : d.classNames) == null
                  ? void 0
                  : Se.loader,
                "sonner-loader",
              ),
              "data-visible": Ye === "loading",
            },
            D,
          )
        : U.createElement(Bu, {
            className: Vt(
              R == null ? void 0 : R.loader,
              (Ce = d == null ? void 0 : d.classNames) == null
                ? void 0
                : Ce.loader,
            ),
            visible: Ye === "loading",
          });
  }
  return U.createElement(
    "li",
    {
      tabIndex: 0,
      ref: rt,
      className: Vt(
        T,
        H,
        R == null ? void 0 : R.toast,
        (t = d == null ? void 0 : d.classNames) == null ? void 0 : t.toast,
        R == null ? void 0 : R.default,
        R == null ? void 0 : R[Ye],
        (r = d == null ? void 0 : d.classNames) == null ? void 0 : r[Ye],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (n = d.richColors) != null ? n : k,
      "data-styled": !(d.jsx || d.unstyled || b),
      "data-mounted": $,
      "data-promise": !!d.promise,
      "data-swiped": me,
      "data-removed": ge,
      "data-visible": Nt,
      "data-y-position": vt,
      "data-x-position": De,
      "data-index": v,
      "data-front": Be,
      "data-swiping": Le,
      "data-dismissible": ce,
      "data-type": Ye,
      "data-invert": Bt,
      "data-swipe-out": ye,
      "data-swipe-direction": Q,
      "data-expanded": !!(S || (we && $)),
      style: {
        "--index": v,
        "--toasts-before": v,
        "--z-index": A.length - v,
        "--offset": `${ge ? be : Pe.current}px`,
        "--initial-height": we ? "auto" : `${ze}px`,
        ...j,
        ...d.style,
      },
      onDragEnd: () => {
        (ne(!1), Z(null), (We.current = null));
      },
      onPointerDown: (re) => {
        nr ||
          !ce ||
          ((W.current = new Date()),
          Re(Pe.current),
          re.target.setPointerCapture(re.pointerId),
          re.target.tagName !== "BUTTON" &&
            (ne(!0), (We.current = { x: re.clientX, y: re.clientY })));
      },
      onPointerUp: () => {
        var re, Se, Ce, Me;
        if (ye || !ce) return;
        We.current = null;
        let ft = Number(
            ((re = rt.current) == null
              ? void 0
              : re.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0,
          ),
          sr = Number(
            ((Se = rt.current) == null
              ? void 0
              : Se.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0,
          ),
          ur =
            new Date().getTime() -
            ((Ce = W.current) == null ? void 0 : Ce.getTime()),
          Lt = Y === "x" ? ft : sr,
          ar = Math.abs(Lt) / ur;
        if (Math.abs(Lt) >= th || ar > 0.11) {
          (Re(Pe.current),
            (Me = d.onDismiss) == null || Me.call(d, d),
            F(Y === "x" ? (ft > 0 ? "right" : "left") : sr > 0 ? "down" : "up"),
            ct(),
            V(!0),
            G(!1));
          return;
        }
        (ne(!1), Z(null));
      },
      onPointerMove: (re) => {
        var Se, Ce, Me, ft;
        if (
          !We.current ||
          !ce ||
          ((Se = window.getSelection()) == null
            ? void 0
            : Se.toString().length) > 0
        )
          return;
        let sr = re.clientY - We.current.y,
          ur = re.clientX - We.current.x,
          Lt = (Ce = e.swipeDirections) != null ? Ce : nh(I);
        !Y &&
          (Math.abs(ur) > 1 || Math.abs(sr) > 1) &&
          Z(Math.abs(ur) > Math.abs(sr) ? "x" : "y");
        let ar = { x: 0, y: 0 };
        (Y === "y"
          ? (Lt.includes("top") || Lt.includes("bottom")) &&
            ((Lt.includes("top") && sr < 0) ||
              (Lt.includes("bottom") && sr > 0)) &&
            (ar.y = sr)
          : Y === "x" &&
            (Lt.includes("left") || Lt.includes("right")) &&
            ((Lt.includes("left") && ur < 0) ||
              (Lt.includes("right") && ur > 0)) &&
            (ar.x = ur),
          (Math.abs(ar.x) > 0 || Math.abs(ar.y) > 0) && G(!0),
          (Me = rt.current) == null ||
            Me.style.setProperty("--swipe-amount-x", `${ar.x}px`),
          (ft = rt.current) == null ||
            ft.style.setProperty("--swipe-amount-y", `${ar.y}px`));
      },
    },
    It && !d.jsx
      ? U.createElement(
          "button",
          {
            "aria-label": te,
            "data-disabled": nr,
            "data-close-button": !0,
            onClick:
              nr || !ce
                ? () => {}
                : () => {
                    var re;
                    (ct(), (re = d.onDismiss) == null || re.call(d, d));
                  },
            className: Vt(
              R == null ? void 0 : R.closeButton,
              (s = d == null ? void 0 : d.classNames) == null
                ? void 0
                : s.closeButton,
            ),
          },
          (a = K == null ? void 0 : K.close) != null ? a : qu,
        )
      : null,
    d.jsx || le.isValidElement(d.title)
      ? d.jsx
        ? d.jsx
        : typeof d.title == "function"
          ? d.title()
          : d.title
      : U.createElement(
          U.Fragment,
          null,
          Ye || d.icon || d.promise
            ? U.createElement(
                "div",
                {
                  "data-icon": "",
                  className: Vt(
                    R == null ? void 0 : R.icon,
                    (i = d == null ? void 0 : d.classNames) == null
                      ? void 0
                      : i.icon,
                  ),
                },
                d.promise || (d.type === "loading" && !d.icon)
                  ? d.icon || Dt()
                  : null,
                d.type !== "loading"
                  ? d.icon || (K == null ? void 0 : K[Ye]) || Pu(Ye)
                  : null,
              )
            : null,
          U.createElement(
            "div",
            {
              "data-content": "",
              className: Vt(
                R == null ? void 0 : R.content,
                (o = d == null ? void 0 : d.classNames) == null
                  ? void 0
                  : o.content,
              ),
            },
            U.createElement(
              "div",
              {
                "data-title": "",
                className: Vt(
                  R == null ? void 0 : R.title,
                  (l = d == null ? void 0 : d.classNames) == null
                    ? void 0
                    : l.title,
                ),
              },
              typeof d.title == "function" ? d.title() : d.title,
            ),
            d.description
              ? U.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: Vt(
                      q,
                      mt,
                      R == null ? void 0 : R.description,
                      (c = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : c.description,
                    ),
                  },
                  typeof d.description == "function"
                    ? d.description()
                    : d.description,
                )
              : null,
          ),
          le.isValidElement(d.cancel)
            ? d.cancel
            : d.cancel && Cs(d.cancel)
              ? U.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-cancel": !0,
                    style: d.cancelButtonStyle || E,
                    onClick: (re) => {
                      var Se, Ce;
                      Cs(d.cancel) &&
                        ce &&
                        ((Ce = (Se = d.cancel).onClick) == null ||
                          Ce.call(Se, re),
                        ct());
                    },
                    className: Vt(
                      R == null ? void 0 : R.cancelButton,
                      (u = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : u.cancelButton,
                    ),
                  },
                  d.cancel.label,
                )
              : null,
          le.isValidElement(d.action)
            ? d.action
            : d.action && Cs(d.action)
              ? U.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-action": !0,
                    style: d.actionButtonStyle || L,
                    onClick: (re) => {
                      var Se, Ce;
                      Cs(d.action) &&
                        ((Ce = (Se = d.action).onClick) == null ||
                          Ce.call(Se, re),
                        !re.defaultPrevented && ct());
                    },
                    className: Vt(
                      R == null ? void 0 : R.actionButton,
                      (h = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : h.actionButton,
                    ),
                  },
                  d.action.label,
                )
              : null,
        ),
  );
};
function Qo() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
function ah(e, t) {
  let r = {};
  return (
    [e, t].forEach((n, s) => {
      let a = s === 1,
        i = a ? "--mobile-offset" : "--offset",
        o = a ? Qu : Zu;
      function l(c) {
        ["top", "right", "bottom", "left"].forEach((u) => {
          r[`${i}-${u}`] = typeof c == "number" ? `${c}px` : c;
        });
      }
      typeof n == "number" || typeof n == "string"
        ? l(n)
        : typeof n == "object"
          ? ["top", "right", "bottom", "left"].forEach((c) => {
              n[c] === void 0
                ? (r[`${i}-${c}`] = o)
                : (r[`${i}-${c}`] =
                    typeof n[c] == "number" ? `${n[c]}px` : n[c]);
            })
          : l(o);
    }),
    r
  );
}
var ih = le.forwardRef(function (e, t) {
  let {
      invert: r,
      position: n = "bottom-right",
      hotkey: s = ["altKey", "KeyT"],
      expand: a,
      closeButton: i,
      className: o,
      offset: l,
      mobileOffset: c,
      theme: u = "light",
      richColors: h,
      duration: p,
      style: d,
      visibleToasts: b = Xu,
      toastOptions: m,
      dir: y = Qo(),
      gap: g = eh,
      loadingIcon: x,
      icons: v,
      containerAriaLabel: A = "Notifications",
      pauseWhenPageIsHidden: S,
    } = e,
    [w, k] = U.useState([]),
    N = U.useMemo(
      () =>
        Array.from(
          new Set(
            [n].concat(w.filter((X) => X.position).map((X) => X.position)),
          ),
        ),
      [w, n],
    ),
    [j, E] = U.useState([]),
    [L, T] = U.useState(!1),
    [q, _] = U.useState(!1),
    [I, B] = U.useState(
      u !== "system"
        ? u
        : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    ),
    D = U.useRef(null),
    we = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    R = U.useRef(null),
    K = U.useRef(!1),
    te = U.useCallback((X) => {
      k((Y) => {
        var Z;
        return (
          ((Z = Y.find((Q) => Q.id === X.id)) != null && Z.delete) ||
            Et.dismiss(X.id),
          Y.filter(({ id: Q }) => Q !== X.id)
        );
      });
    }, []);
  return (
    U.useEffect(
      () =>
        Et.subscribe((X) => {
          if (X.dismiss) {
            k((Y) => Y.map((Z) => (Z.id === X.id ? { ...Z, delete: !0 } : Z)));
            return;
          }
          setTimeout(() => {
            ou.flushSync(() => {
              k((Y) => {
                let Z = Y.findIndex((Q) => Q.id === X.id);
                return Z !== -1
                  ? [...Y.slice(0, Z), { ...Y[Z], ...X }, ...Y.slice(Z + 1)]
                  : [X, ...Y];
              });
            });
          });
        }),
      [],
    ),
    U.useEffect(() => {
      if (u !== "system") {
        B(u);
        return;
      }
      if (
        (u === "system" &&
          (window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? B("dark")
            : B("light")),
        typeof window > "u")
      )
        return;
      let X = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        X.addEventListener("change", ({ matches: Y }) => {
          B(Y ? "dark" : "light");
        });
      } catch {
        X.addListener(({ matches: Z }) => {
          try {
            B(Z ? "dark" : "light");
          } catch (Q) {
            console.error(Q);
          }
        });
      }
    }, [u]),
    U.useEffect(() => {
      w.length <= 1 && T(!1);
    }, [w]),
    U.useEffect(() => {
      let X = (Y) => {
        var Z, Q;
        (s.every((F) => Y[F] || Y.code === F) &&
          (T(!0), (Z = D.current) == null || Z.focus()),
          Y.code === "Escape" &&
            (document.activeElement === D.current ||
              ((Q = D.current) != null &&
                Q.contains(document.activeElement))) &&
            T(!1));
      };
      return (
        document.addEventListener("keydown", X),
        () => document.removeEventListener("keydown", X)
      );
    }, [s]),
    U.useEffect(() => {
      if (D.current)
        return () => {
          R.current &&
            (R.current.focus({ preventScroll: !0 }),
            (R.current = null),
            (K.current = !1));
        };
    }, [D.current]),
    U.createElement(
      "section",
      {
        ref: t,
        "aria-label": `${A} ${we}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0,
      },
      N.map((X, Y) => {
        var Z;
        let [Q, F] = X.split("-");
        return w.length
          ? U.createElement(
              "ol",
              {
                key: X,
                dir: y === "auto" ? Qo() : y,
                tabIndex: -1,
                ref: D,
                className: o,
                "data-sonner-toaster": !0,
                "data-theme": I,
                "data-y-position": Q,
                "data-lifted": L && w.length > 1 && !a,
                "data-x-position": F,
                style: {
                  "--front-toast-height": `${((Z = j[0]) == null ? void 0 : Z.height) || 0}px`,
                  "--width": `${$u}px`,
                  "--gap": `${g}px`,
                  ...d,
                  ...ah(l, c),
                },
                onBlur: ($) => {
                  K.current &&
                    !$.currentTarget.contains($.relatedTarget) &&
                    ((K.current = !1),
                    R.current &&
                      (R.current.focus({ preventScroll: !0 }),
                      (R.current = null)));
                },
                onFocus: ($) => {
                  ($.target instanceof HTMLElement &&
                    $.target.dataset.dismissible === "false") ||
                    K.current ||
                    ((K.current = !0), (R.current = $.relatedTarget));
                },
                onMouseEnter: () => T(!0),
                onMouseMove: () => T(!0),
                onMouseLeave: () => {
                  q || T(!1);
                },
                onDragEnd: () => T(!1),
                onPointerDown: ($) => {
                  ($.target instanceof HTMLElement &&
                    $.target.dataset.dismissible === "false") ||
                    _(!0);
                },
                onPointerUp: () => _(!1),
              },
              w
                .filter(($) => (!$.position && Y === 0) || $.position === X)
                .map(($, ee) => {
                  var ge, ie;
                  return U.createElement(sh, {
                    key: $.id,
                    icons: v,
                    index: ee,
                    toast: $,
                    defaultRichColors: h,
                    duration:
                      (ge = m == null ? void 0 : m.duration) != null ? ge : p,
                    className: m == null ? void 0 : m.className,
                    descriptionClassName:
                      m == null ? void 0 : m.descriptionClassName,
                    invert: r,
                    visibleToasts: b,
                    closeButton:
                      (ie = m == null ? void 0 : m.closeButton) != null
                        ? ie
                        : i,
                    interacting: q,
                    position: X,
                    style: m == null ? void 0 : m.style,
                    unstyled: m == null ? void 0 : m.unstyled,
                    classNames: m == null ? void 0 : m.classNames,
                    cancelButtonStyle: m == null ? void 0 : m.cancelButtonStyle,
                    actionButtonStyle: m == null ? void 0 : m.actionButtonStyle,
                    removeToast: te,
                    toasts: w.filter((Le) => Le.position == $.position),
                    heights: j.filter((Le) => Le.position == $.position),
                    setHeights: E,
                    expandByDefault: a,
                    gap: g,
                    loadingIcon: x,
                    expanded: L,
                    pauseWhenPageIsHidden: S,
                    swipeDirections: e.swipeDirections,
                  });
                }),
            )
          : null;
      }),
    )
  );
});
const oh = ({ ...e }) => {
  const { theme: t = "system" } = Ru();
  return f.jsx(ih, {
    theme: t,
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton:
          "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton:
          "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...e,
  });
};
function Ae(...e) {
  return uu(hu(e));
}
const lh = lu,
  ch = le.forwardRef(({ className: e, sideOffset: t = 4, ...r }, n) =>
    f.jsx(Cc, {
      ref: n,
      sideOffset: t,
      className: Ae(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        e,
      ),
      ...r,
    }),
  );
ch.displayName = Cc.displayName;
const eo = Symbol.for("yaml.alias"),
  yi = Symbol.for("yaml.document"),
  kr = Symbol.for("yaml.map"),
  Lc = Symbol.for("yaml.pair"),
  dr = Symbol.for("yaml.scalar"),
  jn = Symbol.for("yaml.seq"),
  Wt = Symbol.for("yaml.node.type"),
  On = (e) => !!e && typeof e == "object" && e[Wt] === eo,
  da = (e) => !!e && typeof e == "object" && e[Wt] === yi,
  as = (e) => !!e && typeof e == "object" && e[Wt] === kr,
  et = (e) => !!e && typeof e == "object" && e[Wt] === Lc,
  Fe = (e) => !!e && typeof e == "object" && e[Wt] === dr,
  is = (e) => !!e && typeof e == "object" && e[Wt] === jn;
function Qe(e) {
  if (e && typeof e == "object")
    switch (e[Wt]) {
      case kr:
      case jn:
        return !0;
    }
  return !1;
}
function $e(e) {
  if (e && typeof e == "object")
    switch (e[Wt]) {
      case eo:
      case kr:
      case dr:
      case jn:
        return !0;
    }
  return !1;
}
const Rc = (e) => (Fe(e) || Qe(e)) && !!e.anchor,
  Pr = Symbol("break visit"),
  fh = Symbol("skip children"),
  Gn = Symbol("remove node");
function Tn(e, t) {
  const r = dh(t);
  da(e)
    ? ln(null, e.contents, r, Object.freeze([e])) === Gn && (e.contents = null)
    : ln(null, e, r, Object.freeze([]));
}
Tn.BREAK = Pr;
Tn.SKIP = fh;
Tn.REMOVE = Gn;
function ln(e, t, r, n) {
  const s = uh(e, t, r, n);
  if ($e(s) || et(s)) return (hh(e, n, s), ln(e, s, r, n));
  if (typeof s != "symbol") {
    if (Qe(t)) {
      n = Object.freeze(n.concat(t));
      for (let a = 0; a < t.items.length; ++a) {
        const i = ln(a, t.items[a], r, n);
        if (typeof i == "number") a = i - 1;
        else {
          if (i === Pr) return Pr;
          i === Gn && (t.items.splice(a, 1), (a -= 1));
        }
      }
    } else if (et(t)) {
      n = Object.freeze(n.concat(t));
      const a = ln("key", t.key, r, n);
      if (a === Pr) return Pr;
      a === Gn && (t.key = null);
      const i = ln("value", t.value, r, n);
      if (i === Pr) return Pr;
      i === Gn && (t.value = null);
    }
  }
  return s;
}
function dh(e) {
  return typeof e == "object" && (e.Collection || e.Node || e.Value)
    ? Object.assign(
        { Alias: e.Node, Map: e.Node, Scalar: e.Node, Seq: e.Node },
        e.Value && { Map: e.Value, Scalar: e.Value, Seq: e.Value },
        e.Collection && { Map: e.Collection, Seq: e.Collection },
        e,
      )
    : e;
}
function uh(e, t, r, n) {
  var s, a, i, o, l;
  if (typeof r == "function") return r(e, t, n);
  if (as(t)) return (s = r.Map) == null ? void 0 : s.call(r, e, t, n);
  if (is(t)) return (a = r.Seq) == null ? void 0 : a.call(r, e, t, n);
  if (et(t)) return (i = r.Pair) == null ? void 0 : i.call(r, e, t, n);
  if (Fe(t)) return (o = r.Scalar) == null ? void 0 : o.call(r, e, t, n);
  if (On(t)) return (l = r.Alias) == null ? void 0 : l.call(r, e, t, n);
}
function hh(e, t, r) {
  const n = t[t.length - 1];
  if (Qe(n)) n.items[e] = r;
  else if (et(n)) e === "key" ? (n.key = r) : (n.value = r);
  else if (da(n)) n.contents = r;
  else {
    const s = On(n) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${s} parent`);
  }
}
const ph = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D",
  },
  mh = (e) => e.replace(/[!,[\]{}]/g, (t) => ph[t]);
class wt {
  constructor(t, r) {
    ((this.docStart = null),
      (this.docEnd = !1),
      (this.yaml = Object.assign({}, wt.defaultYaml, t)),
      (this.tags = Object.assign({}, wt.defaultTags, r)));
  }
  clone() {
    const t = new wt(this.yaml, this.tags);
    return ((t.docStart = this.docStart), t);
  }
  atDocument() {
    const t = new wt(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = !0;
        break;
      case "1.2":
        ((this.atNextDocument = !1),
          (this.yaml = { explicit: wt.defaultYaml.explicit, version: "1.2" }),
          (this.tags = Object.assign({}, wt.defaultTags)));
        break;
    }
    return t;
  }
  add(t, r) {
    this.atNextDocument &&
      ((this.yaml = { explicit: wt.defaultYaml.explicit, version: "1.1" }),
      (this.tags = Object.assign({}, wt.defaultTags)),
      (this.atNextDocument = !1));
    const n = t.trim().split(/[ \t]+/),
      s = n.shift();
    switch (s) {
      case "%TAG": {
        if (
          n.length !== 2 &&
          (r(0, "%TAG directive should contain exactly two parts"),
          n.length < 2)
        )
          return !1;
        const [a, i] = n;
        return ((this.tags[a] = i), !0);
      }
      case "%YAML": {
        if (((this.yaml.explicit = !0), n.length !== 1))
          return (r(0, "%YAML directive should contain exactly one part"), !1);
        const [a] = n;
        if (a === "1.1" || a === "1.2") return ((this.yaml.version = a), !0);
        {
          const i = /^\d+\.\d+$/.test(a);
          return (r(6, `Unsupported YAML version ${a}`, i), !1);
        }
      }
      default:
        return (r(0, `Unknown directive ${s}`, !0), !1);
    }
  }
  tagName(t, r) {
    if (t === "!") return "!";
    if (t[0] !== "!") return (r(`Not a valid tag: ${t}`), null);
    if (t[1] === "<") {
      const i = t.slice(2, -1);
      return i === "!" || i === "!!"
        ? (r(`Verbatim tags aren't resolved, so ${t} is invalid.`), null)
        : (t[t.length - 1] !== ">" && r("Verbatim tags must end with a >"), i);
    }
    const [, n, s] = t.match(/^(.*!)([^!]*)$/s);
    s || r(`The ${t} tag has no suffix`);
    const a = this.tags[n];
    if (a)
      try {
        return a + decodeURIComponent(s);
      } catch (i) {
        return (r(String(i)), null);
      }
    return n === "!" ? t : (r(`Could not resolve tag: ${t}`), null);
  }
  tagString(t) {
    for (const [r, n] of Object.entries(this.tags))
      if (t.startsWith(n)) return r + mh(t.substring(n.length));
    return t[0] === "!" ? t : `!<${t}>`;
  }
  toString(t) {
    const r = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [],
      n = Object.entries(this.tags);
    let s;
    if (t && n.length > 0 && $e(t.contents)) {
      const a = {};
      (Tn(t.contents, (i, o) => {
        $e(o) && o.tag && (a[o.tag] = !0);
      }),
        (s = Object.keys(a)));
    } else s = [];
    for (const [a, i] of n)
      (a === "!!" && i === "tag:yaml.org,2002:") ||
        ((!t || s.some((o) => o.startsWith(i))) && r.push(`%TAG ${a} ${i}`));
    return r.join(`
`);
  }
}
wt.defaultYaml = { explicit: !1, version: "1.2" };
wt.defaultTags = { "!!": "tag:yaml.org,2002:" };
function Pc(e) {
  if (/[\x00-\x19\s,[\]{}]/.test(e)) {
    const r = `Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;
    throw new Error(r);
  }
  return !0;
}
function Ic(e) {
  const t = new Set();
  return (
    Tn(e, {
      Value(r, n) {
        n.anchor && t.add(n.anchor);
      },
    }),
    t
  );
}
function Bc(e, t) {
  for (let r = 1; ; ++r) {
    const n = `${e}${r}`;
    if (!t.has(n)) return n;
  }
}
function gh(e, t) {
  const r = [],
    n = new Map();
  let s = null;
  return {
    onAnchor: (a) => {
      (r.push(a), s ?? (s = Ic(e)));
      const i = Bc(t, s);
      return (s.add(i), i);
    },
    setAnchors: () => {
      for (const a of r) {
        const i = n.get(a);
        if (typeof i == "object" && i.anchor && (Fe(i.node) || Qe(i.node)))
          i.node.anchor = i.anchor;
        else {
          const o = new Error(
            "Failed to resolve repeated object (this should not happen)",
          );
          throw ((o.source = a), o);
        }
      }
    },
    sourceObjects: n,
  };
}
function cn(e, t, r, n) {
  if (n && typeof n == "object")
    if (Array.isArray(n))
      for (let s = 0, a = n.length; s < a; ++s) {
        const i = n[s],
          o = cn(e, n, String(s), i);
        o === void 0 ? delete n[s] : o !== i && (n[s] = o);
      }
    else if (n instanceof Map)
      for (const s of Array.from(n.keys())) {
        const a = n.get(s),
          i = cn(e, n, s, a);
        i === void 0 ? n.delete(s) : i !== a && n.set(s, i);
      }
    else if (n instanceof Set)
      for (const s of Array.from(n)) {
        const a = cn(e, n, s, s);
        a === void 0 ? n.delete(s) : a !== s && (n.delete(s), n.add(a));
      }
    else
      for (const [s, a] of Object.entries(n)) {
        const i = cn(e, n, s, a);
        i === void 0 ? delete n[s] : i !== a && (n[s] = i);
      }
  return e.call(t, r, n);
}
function zt(e, t, r) {
  if (Array.isArray(e)) return e.map((n, s) => zt(n, String(s), r));
  if (e && typeof e.toJSON == "function") {
    if (!r || !Rc(e)) return e.toJSON(t, r);
    const n = { aliasCount: 0, count: 1, res: void 0 };
    (r.anchors.set(e, n),
      (r.onCreate = (a) => {
        ((n.res = a), delete r.onCreate);
      }));
    const s = e.toJSON(t, r);
    return (r.onCreate && r.onCreate(s), s);
  }
  return typeof e == "bigint" && !(r != null && r.keep) ? Number(e) : e;
}
class to {
  constructor(t) {
    Object.defineProperty(this, Wt, { value: t });
  }
  clone() {
    const t = Object.create(
      Object.getPrototypeOf(this),
      Object.getOwnPropertyDescriptors(this),
    );
    return (this.range && (t.range = this.range.slice()), t);
  }
  toJS(t, { mapAsMap: r, maxAliasCount: n, onAnchor: s, reviver: a } = {}) {
    if (!da(t)) throw new TypeError("A document argument is required");
    const i = {
        anchors: new Map(),
        doc: t,
        keep: !0,
        mapAsMap: r === !0,
        mapKeyWarned: !1,
        maxAliasCount: typeof n == "number" ? n : 100,
      },
      o = zt(this, "", i);
    if (typeof s == "function")
      for (const { count: l, res: c } of i.anchors.values()) s(c, l);
    return typeof a == "function" ? cn(a, { "": o }, "", o) : o;
  }
}
class ro extends to {
  constructor(t) {
    (super(eo),
      (this.source = t),
      Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        },
      }));
  }
  resolve(t, r) {
    if ((r == null ? void 0 : r.maxAliasCount) === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let n;
    r != null && r.aliasResolveCache
      ? (n = r.aliasResolveCache)
      : ((n = []),
        Tn(t, {
          Node: (a, i) => {
            (On(i) || Rc(i)) && n.push(i);
          },
        }),
        r && (r.aliasResolveCache = n));
    let s;
    for (const a of n) {
      if (a === this) break;
      a.anchor === this.source && (s = a);
    }
    return s;
  }
  toJSON(t, r) {
    if (!r) return { source: this.source };
    const { anchors: n, doc: s, maxAliasCount: a } = r,
      i = this.resolve(s, r);
    if (!i) {
      const l = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(l);
    }
    let o = n.get(i);
    if (
      (o || (zt(i, null, r), (o = n.get(i))),
      (o == null ? void 0 : o.res) === void 0)
    ) {
      const l = "This should not happen: Alias anchor was not resolved?";
      throw new ReferenceError(l);
    }
    if (
      a >= 0 &&
      ((o.count += 1),
      o.aliasCount === 0 && (o.aliasCount = Ps(s, i, n)),
      o.count * o.aliasCount > a)
    ) {
      const l = "Excessive alias count indicates a resource exhaustion attack";
      throw new ReferenceError(l);
    }
    return o.res;
  }
  toString(t, r, n) {
    const s = `*${this.source}`;
    if (t) {
      if (
        (Pc(this.source),
        t.options.verifyAliasOrder && !t.anchors.has(this.source))
      ) {
        const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(a);
      }
      if (t.implicitKey) return `${s} `;
    }
    return s;
  }
}
function Ps(e, t, r) {
  if (On(t)) {
    const n = t.resolve(e),
      s = r && n && r.get(n);
    return s ? s.count * s.aliasCount : 0;
  } else if (Qe(t)) {
    let n = 0;
    for (const s of t.items) {
      const a = Ps(e, s, r);
      a > n && (n = a);
    }
    return n;
  } else if (et(t)) {
    const n = Ps(e, t.key, r),
      s = Ps(e, t.value, r);
    return Math.max(n, s);
  }
  return 1;
}
const Dc = (e) => !e || (typeof e != "function" && typeof e != "object");
class oe extends to {
  constructor(t) {
    (super(dr), (this.value = t));
  }
  toJSON(t, r) {
    return r != null && r.keep ? this.value : zt(this.value, t, r);
  }
  toString() {
    return String(this.value);
  }
}
oe.BLOCK_FOLDED = "BLOCK_FOLDED";
oe.BLOCK_LITERAL = "BLOCK_LITERAL";
oe.PLAIN = "PLAIN";
oe.QUOTE_DOUBLE = "QUOTE_DOUBLE";
oe.QUOTE_SINGLE = "QUOTE_SINGLE";
const yh = "tag:yaml.org,2002:";
function bh(e, t, r) {
  if (t) {
    const n = r.filter((a) => a.tag === t),
      s = n.find((a) => !a.format) ?? n[0];
    if (!s) throw new Error(`Tag ${t} not found`);
    return s;
  }
  return r.find((n) => {
    var s;
    return ((s = n.identify) == null ? void 0 : s.call(n, e)) && !n.format;
  });
}
function es(e, t, r) {
  var h, p, d;
  if ((da(e) && (e = e.contents), $e(e))) return e;
  if (et(e)) {
    const b =
      (p = (h = r.schema[kr]).createNode) == null
        ? void 0
        : p.call(h, r.schema, null, r);
    return (b.items.push(e), b);
  }
  (e instanceof String ||
    e instanceof Number ||
    e instanceof Boolean ||
    (typeof BigInt < "u" && e instanceof BigInt)) &&
    (e = e.valueOf());
  const {
    aliasDuplicateObjects: n,
    onAnchor: s,
    onTagObj: a,
    schema: i,
    sourceObjects: o,
  } = r;
  let l;
  if (n && e && typeof e == "object") {
    if (((l = o.get(e)), l))
      return (l.anchor ?? (l.anchor = s(e)), new ro(l.anchor));
    ((l = { anchor: null, node: null }), o.set(e, l));
  }
  t != null && t.startsWith("!!") && (t = yh + t.slice(2));
  let c = bh(e, t, i.tags);
  if (!c) {
    if (
      (e && typeof e.toJSON == "function" && (e = e.toJSON()),
      !e || typeof e != "object")
    ) {
      const b = new oe(e);
      return (l && (l.node = b), b);
    }
    c = e instanceof Map ? i[kr] : Symbol.iterator in Object(e) ? i[jn] : i[kr];
  }
  a && (a(c), delete r.onTagObj);
  const u =
    c != null && c.createNode
      ? c.createNode(r.schema, e, r)
      : typeof ((d = c == null ? void 0 : c.nodeClass) == null
            ? void 0
            : d.from) == "function"
        ? c.nodeClass.from(r.schema, e, r)
        : new oe(e);
  return (t ? (u.tag = t) : c.default || (u.tag = c.tag), l && (l.node = u), u);
}
function Js(e, t, r) {
  let n = r;
  for (let s = t.length - 1; s >= 0; --s) {
    const a = t[s];
    if (typeof a == "number" && Number.isInteger(a) && a >= 0) {
      const i = [];
      ((i[a] = n), (n = i));
    } else n = new Map([[a, n]]);
  }
  return es(n, void 0, {
    aliasDuplicateObjects: !1,
    keepUndefined: !1,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: e,
    sourceObjects: new Map(),
  });
}
const Hn = (e) =>
  e == null || (typeof e == "object" && !!e[Symbol.iterator]().next().done);
class Mc extends to {
  constructor(t, r) {
    (super(t),
      Object.defineProperty(this, "schema", {
        value: r,
        configurable: !0,
        enumerable: !1,
        writable: !0,
      }));
  }
  clone(t) {
    const r = Object.create(
      Object.getPrototypeOf(this),
      Object.getOwnPropertyDescriptors(this),
    );
    return (
      t && (r.schema = t),
      (r.items = r.items.map((n) => ($e(n) || et(n) ? n.clone(t) : n))),
      this.range && (r.range = this.range.slice()),
      r
    );
  }
  addIn(t, r) {
    if (Hn(t)) this.add(r);
    else {
      const [n, ...s] = t,
        a = this.get(n, !0);
      if (Qe(a)) a.addIn(s, r);
      else if (a === void 0 && this.schema) this.set(n, Js(this.schema, s, r));
      else
        throw new Error(
          `Expected YAML collection at ${n}. Remaining path: ${s}`,
        );
    }
  }
  deleteIn(t) {
    const [r, ...n] = t;
    if (n.length === 0) return this.delete(r);
    const s = this.get(r, !0);
    if (Qe(s)) return s.deleteIn(n);
    throw new Error(`Expected YAML collection at ${r}. Remaining path: ${n}`);
  }
  getIn(t, r) {
    const [n, ...s] = t,
      a = this.get(n, !0);
    return s.length === 0
      ? !r && Fe(a)
        ? a.value
        : a
      : Qe(a)
        ? a.getIn(s, r)
        : void 0;
  }
  hasAllNullValues(t) {
    return this.items.every((r) => {
      if (!et(r)) return !1;
      const n = r.value;
      return (
        n == null ||
        (t &&
          Fe(n) &&
          n.value == null &&
          !n.commentBefore &&
          !n.comment &&
          !n.tag)
      );
    });
  }
  hasIn(t) {
    const [r, ...n] = t;
    if (n.length === 0) return this.has(r);
    const s = this.get(r, !0);
    return Qe(s) ? s.hasIn(n) : !1;
  }
  setIn(t, r) {
    const [n, ...s] = t;
    if (s.length === 0) this.set(n, r);
    else {
      const a = this.get(n, !0);
      if (Qe(a)) a.setIn(s, r);
      else if (a === void 0 && this.schema) this.set(n, Js(this.schema, s, r));
      else
        throw new Error(
          `Expected YAML collection at ${n}. Remaining path: ${s}`,
        );
    }
  }
}
const xh = (e) => e.replace(/^(?!$)(?: $)?/gm, "#");
function gr(e, t) {
  return /^\n+$/.test(e) ? e.substring(1) : t ? e.replace(/^(?! *$)/gm, t) : e;
}
const Mr = (e, t, r) =>
    e.endsWith(`
`)
      ? gr(r, t)
      : r.includes(`
`)
        ? `
` + gr(r, t)
        : (e.endsWith(" ") ? "" : " ") + r,
  Fc = "flow",
  bi = "block",
  Is = "quoted";
function ua(
  e,
  t,
  r = "flow",
  {
    indentAtStart: n,
    lineWidth: s = 80,
    minContentWidth: a = 20,
    onFold: i,
    onOverflow: o,
  } = {},
) {
  if (!s || s < 0) return e;
  s < a && (a = 0);
  const l = Math.max(1 + a, 1 + s - t.length);
  if (e.length <= l) return e;
  const c = [],
    u = {};
  let h = s - t.length;
  typeof n == "number" && (n > s - Math.max(2, a) ? c.push(0) : (h = s - n));
  let p,
    d,
    b = !1,
    m = -1,
    y = -1,
    g = -1;
  r === bi && ((m = $o(e, m, t.length)), m !== -1 && (h = m + l));
  for (let v; (v = e[(m += 1)]);) {
    if (r === Is && v === "\\") {
      switch (((y = m), e[m + 1])) {
        case "x":
          m += 3;
          break;
        case "u":
          m += 5;
          break;
        case "U":
          m += 9;
          break;
        default:
          m += 1;
      }
      g = m;
    }
    if (
      v ===
      `
`
    )
      (r === bi && (m = $o(e, m, t.length)),
        (h = m + t.length + l),
        (p = void 0));
    else {
      if (
        v === " " &&
        d &&
        d !== " " &&
        d !==
          `
` &&
        d !== "	"
      ) {
        const A = e[m + 1];
        A &&
          A !== " " &&
          A !==
            `
` &&
          A !== "	" &&
          (p = m);
      }
      if (m >= h)
        if (p) (c.push(p), (h = p + l), (p = void 0));
        else if (r === Is) {
          for (; d === " " || d === "	";) ((d = v), (v = e[(m += 1)]), (b = !0));
          const A = m > g + 1 ? m - 2 : y - 1;
          if (u[A]) return e;
          (c.push(A), (u[A] = !0), (h = A + l), (p = void 0));
        } else b = !0;
    }
    d = v;
  }
  if ((b && o && o(), c.length === 0)) return e;
  i && i();
  let x = e.slice(0, c[0]);
  for (let v = 0; v < c.length; ++v) {
    const A = c[v],
      S = c[v + 1] || e.length;
    A === 0
      ? (x = `
${t}${e.slice(0, S)}`)
      : (r === Is && u[A] && (x += `${e[A]}\\`),
        (x += `
${t}${e.slice(A + 1, S)}`));
  }
  return x;
}
function $o(e, t, r) {
  let n = t,
    s = t + 1,
    a = e[s];
  for (; a === " " || a === "	";)
    if (t < s + r) a = e[++t];
    else {
      do a = e[++t];
      while (
        a &&
        a !==
          `
`
      );
      ((n = t), (s = t + 1), (a = e[s]));
    }
  return n;
}
const ha = (e, t) => ({
    indentAtStart: t ? e.indent.length : e.indentAtStart,
    lineWidth: e.options.lineWidth,
    minContentWidth: e.options.minContentWidth,
  }),
  pa = (e) => /^(%|---|\.\.\.)/m.test(e);
function vh(e, t, r) {
  if (!t || t < 0) return !1;
  const n = t - r,
    s = e.length;
  if (s <= n) return !1;
  for (let a = 0, i = 0; a < s; ++a)
    if (
      e[a] ===
      `
`
    ) {
      if (a - i > n) return !0;
      if (((i = a + 1), s - i <= n)) return !1;
    }
  return !0;
}
function Jn(e, t) {
  const r = JSON.stringify(e);
  if (t.options.doubleQuotedAsJSON) return r;
  const { implicitKey: n } = t,
    s = t.options.doubleQuotedMinMultiLineLength,
    a = t.indent || (pa(e) ? "  " : "");
  let i = "",
    o = 0;
  for (let l = 0, c = r[l]; c; c = r[++l])
    if (
      (c === " " &&
        r[l + 1] === "\\" &&
        r[l + 2] === "n" &&
        ((i += r.slice(o, l) + "\\ "), (l += 1), (o = l), (c = "\\")),
      c === "\\")
    )
      switch (r[l + 1]) {
        case "u":
          {
            i += r.slice(o, l);
            const u = r.substr(l + 2, 4);
            switch (u) {
              case "0000":
                i += "\\0";
                break;
              case "0007":
                i += "\\a";
                break;
              case "000b":
                i += "\\v";
                break;
              case "001b":
                i += "\\e";
                break;
              case "0085":
                i += "\\N";
                break;
              case "00a0":
                i += "\\_";
                break;
              case "2028":
                i += "\\L";
                break;
              case "2029":
                i += "\\P";
                break;
              default:
                u.substr(0, 2) === "00"
                  ? (i += "\\x" + u.substr(2))
                  : (i += r.substr(l, 6));
            }
            ((l += 5), (o = l + 1));
          }
          break;
        case "n":
          if (n || r[l + 2] === '"' || r.length < s) l += 1;
          else {
            for (
              i +=
                r.slice(o, l) +
                `

`;
              r[l + 2] === "\\" && r[l + 3] === "n" && r[l + 4] !== '"';
            )
              ((i += `
`),
                (l += 2));
            ((i += a), r[l + 2] === " " && (i += "\\"), (l += 1), (o = l + 1));
          }
          break;
        default:
          l += 1;
      }
  return ((i = o ? i + r.slice(o) : r), n ? i : ua(i, a, Is, ha(t, !1)));
}
function xi(e, t) {
  if (
    t.options.singleQuote === !1 ||
    (t.implicitKey &&
      e.includes(`
`)) ||
    /[ \t]\n|\n[ \t]/.test(e)
  )
    return Jn(e, t);
  const r = t.indent || (pa(e) ? "  " : ""),
    n =
      "'" +
      e.replace(/'/g, "''").replace(
        /\n+/g,
        `$&
${r}`,
      ) +
      "'";
  return t.implicitKey ? n : ua(n, r, Fc, ha(t, !1));
}
function fn(e, t) {
  const { singleQuote: r } = t.options;
  let n;
  if (r === !1) n = Jn;
  else {
    const s = e.includes('"'),
      a = e.includes("'");
    s && !a ? (n = xi) : a && !s ? (n = Jn) : (n = r ? xi : Jn);
  }
  return n(e, t);
}
let vi;
try {
  vi = new RegExp(
    `(^|(?<!
))
+(?!
|$)`,
    "g",
  );
} catch {
  vi = /\n+(?!\n|$)/g;
}
function Bs({ comment: e, type: t, value: r }, n, s, a) {
  const { blockQuote: i, commentString: o, lineWidth: l } = n.options;
  if (!i || /\n[\t ]+$/.test(r)) return fn(r, n);
  const c = n.indent || (n.forceBlockIndent || pa(r) ? "  " : ""),
    u =
      i === "literal"
        ? !0
        : i === "folded" || t === oe.BLOCK_FOLDED
          ? !1
          : t === oe.BLOCK_LITERAL
            ? !0
            : !vh(r, l, c.length);
  if (!r)
    return u
      ? `|
`
      : `>
`;
  let h, p;
  for (p = r.length; p > 0; --p) {
    const S = r[p - 1];
    if (
      S !==
        `
` &&
      S !== "	" &&
      S !== " "
    )
      break;
  }
  let d = r.substring(p);
  const b = d.indexOf(`
`);
  (b === -1
    ? (h = "-")
    : r === d || b !== d.length - 1
      ? ((h = "+"), a && a())
      : (h = ""),
    d &&
      ((r = r.slice(0, -d.length)),
      d[d.length - 1] ===
        `
` && (d = d.slice(0, -1)),
      (d = d.replace(vi, `$&${c}`))));
  let m = !1,
    y,
    g = -1;
  for (y = 0; y < r.length; ++y) {
    const S = r[y];
    if (S === " ") m = !0;
    else if (
      S ===
      `
`
    )
      g = y;
    else break;
  }
  let x = r.substring(0, g < y ? g + 1 : y);
  x && ((r = r.substring(x.length)), (x = x.replace(/\n+/g, `$&${c}`)));
  let A = (m ? (c ? "2" : "1") : "") + h;
  if ((e && ((A += " " + o(e.replace(/ ?[\r\n]+/g, " "))), s && s()), !u)) {
    const S = r
      .replace(
        /\n+/g,
        `
$&`,
      )
      .replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2")
      .replace(/\n+/g, `$&${c}`);
    let w = !1;
    const k = ha(n, !0);
    i !== "folded" &&
      t !== oe.BLOCK_FOLDED &&
      (k.onOverflow = () => {
        w = !0;
      });
    const N = ua(`${x}${S}${d}`, c, bi, k);
    if (!w)
      return `>${A}
${c}${N}`;
  }
  return (
    (r = r.replace(/\n+/g, `$&${c}`)),
    `|${A}
${c}${x}${r}${d}`
  );
}
function wh(e, t, r, n) {
  const { type: s, value: a } = e,
    {
      actualString: i,
      implicitKey: o,
      indent: l,
      indentStep: c,
      inFlow: u,
    } = t;
  if (
    (o &&
      a.includes(`
`)) ||
    (u && /[[\]{},]/.test(a))
  )
    return fn(a, t);
  if (
    /^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(
      a,
    )
  )
    return o ||
      u ||
      !a.includes(`
`)
      ? fn(a, t)
      : Bs(e, t, r, n);
  if (
    !o &&
    !u &&
    s !== oe.PLAIN &&
    a.includes(`
`)
  )
    return Bs(e, t, r, n);
  if (pa(a)) {
    if (l === "") return ((t.forceBlockIndent = !0), Bs(e, t, r, n));
    if (o && l === c) return fn(a, t);
  }
  const h = a.replace(
    /\n+/g,
    `$&
${l}`,
  );
  if (i) {
    const p = (m) => {
        var y;
        return (
          m.default &&
          m.tag !== "tag:yaml.org,2002:str" &&
          ((y = m.test) == null ? void 0 : y.test(h))
        );
      },
      { compat: d, tags: b } = t.doc.schema;
    if (b.some(p) || (d != null && d.some(p))) return fn(a, t);
  }
  return o ? h : ua(h, l, Fc, ha(t, !1));
}
function no(e, t, r, n) {
  const { implicitKey: s, inFlow: a } = t,
    i =
      typeof e.value == "string"
        ? e
        : Object.assign({}, e, { value: String(e.value) });
  let { type: o } = e;
  o !== oe.QUOTE_DOUBLE &&
    /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(i.value) &&
    (o = oe.QUOTE_DOUBLE);
  const l = (u) => {
    switch (u) {
      case oe.BLOCK_FOLDED:
      case oe.BLOCK_LITERAL:
        return s || a ? fn(i.value, t) : Bs(i, t, r, n);
      case oe.QUOTE_DOUBLE:
        return Jn(i.value, t);
      case oe.QUOTE_SINGLE:
        return xi(i.value, t);
      case oe.PLAIN:
        return wh(i, t, r, n);
      default:
        return null;
    }
  };
  let c = l(o);
  if (c === null) {
    const { defaultKeyType: u, defaultStringType: h } = t.options,
      p = (s && u) || h;
    if (((c = l(p)), c === null))
      throw new Error(`Unsupported default string type ${p}`);
  }
  return c;
}
function Uc(e, t) {
  const r = Object.assign(
    {
      blockQuote: !0,
      commentString: xh,
      defaultKeyType: null,
      defaultStringType: "PLAIN",
      directives: null,
      doubleQuotedAsJSON: !1,
      doubleQuotedMinMultiLineLength: 40,
      falseStr: "false",
      flowCollectionPadding: !0,
      indentSeq: !0,
      lineWidth: 80,
      minContentWidth: 20,
      nullStr: "null",
      simpleKeys: !1,
      singleQuote: null,
      trailingComma: !1,
      trueStr: "true",
      verifyAliasOrder: !0,
    },
    e.schema.toStringOptions,
    t,
  );
  let n;
  switch (r.collectionStyle) {
    case "block":
      n = !1;
      break;
    case "flow":
      n = !0;
      break;
    default:
      n = null;
  }
  return {
    anchors: new Set(),
    doc: e,
    flowCollectionPadding: r.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof r.indent == "number" ? " ".repeat(r.indent) : "  ",
    inFlow: n,
    options: r,
  };
}
function Ah(e, t) {
  var s;
  if (t.tag) {
    const a = e.filter((i) => i.tag === t.tag);
    if (a.length > 0) return a.find((i) => i.format === t.format) ?? a[0];
  }
  let r, n;
  if (Fe(t)) {
    n = t.value;
    let a = e.filter((i) => {
      var o;
      return (o = i.identify) == null ? void 0 : o.call(i, n);
    });
    if (a.length > 1) {
      const i = a.filter((o) => o.test);
      i.length > 0 && (a = i);
    }
    r = a.find((i) => i.format === t.format) ?? a.find((i) => !i.format);
  } else
    ((n = t), (r = e.find((a) => a.nodeClass && n instanceof a.nodeClass)));
  if (!r) {
    const a =
      ((s = n == null ? void 0 : n.constructor) == null ? void 0 : s.name) ??
      (n === null ? "null" : typeof n);
    throw new Error(`Tag not resolved for ${a} value`);
  }
  return r;
}
function Ch(e, t, { anchors: r, doc: n }) {
  if (!n.directives) return "";
  const s = [],
    a = (Fe(e) || Qe(e)) && e.anchor;
  a && Pc(a) && (r.add(a), s.push(`&${a}`));
  const i = e.tag ?? (t.default ? null : t.tag);
  return (i && s.push(n.directives.tagString(i)), s.join(" "));
}
function wn(e, t, r, n) {
  var l;
  if (et(e)) return e.toString(t, r, n);
  if (On(e)) {
    if (t.doc.directives) return e.toString(t);
    if ((l = t.resolvedAliases) != null && l.has(e))
      throw new TypeError(
        "Cannot stringify circular structure without alias nodes",
      );
    (t.resolvedAliases
      ? t.resolvedAliases.add(e)
      : (t.resolvedAliases = new Set([e])),
      (e = e.resolve(t.doc)));
  }
  let s;
  const a = $e(e) ? e : t.doc.createNode(e, { onTagObj: (c) => (s = c) });
  s ?? (s = Ah(t.doc.schema.tags, a));
  const i = Ch(a, s, t);
  i.length > 0 && (t.indentAtStart = (t.indentAtStart ?? 0) + i.length + 1);
  const o =
    typeof s.stringify == "function"
      ? s.stringify(a, t, r, n)
      : Fe(a)
        ? no(a, t, r, n)
        : a.toString(t, r, n);
  return i
    ? Fe(a) || o[0] === "{" || o[0] === "["
      ? `${i} ${o}`
      : `${i}
${t.indent}${o}`
    : o;
}
function Sh({ key: e, value: t }, r, n, s) {
  const {
    allNullValues: a,
    doc: i,
    indent: o,
    indentStep: l,
    options: { commentString: c, indentSeq: u, simpleKeys: h },
  } = r;
  let p = ($e(e) && e.comment) || null;
  if (h) {
    if (p) throw new Error("With simple keys, key nodes cannot have comments");
    if (Qe(e) || (!$e(e) && typeof e == "object")) {
      const k = "With simple keys, collection cannot be used as a key value";
      throw new Error(k);
    }
  }
  let d =
    !h &&
    (!e ||
      (p && t == null && !r.inFlow) ||
      Qe(e) ||
      (Fe(e)
        ? e.type === oe.BLOCK_FOLDED || e.type === oe.BLOCK_LITERAL
        : typeof e == "object"));
  r = Object.assign({}, r, {
    allNullValues: !1,
    implicitKey: !d && (h || !a),
    indent: o + l,
  });
  let b = !1,
    m = !1,
    y = wn(
      e,
      r,
      () => (b = !0),
      () => (m = !0),
    );
  if (!d && !r.inFlow && y.length > 1024) {
    if (h)
      throw new Error(
        "With simple keys, single line scalar must not span more than 1024 characters",
      );
    d = !0;
  }
  if (r.inFlow) {
    if (a || t == null)
      return (b && n && n(), y === "" ? "?" : d ? `? ${y}` : y);
  } else if ((a && !h) || (t == null && d))
    return (
      (y = `? ${y}`),
      p && !b ? (y += Mr(y, r.indent, c(p))) : m && s && s(),
      y
    );
  (b && (p = null),
    d
      ? (p && (y += Mr(y, r.indent, c(p))),
        (y = `? ${y}
${o}:`))
      : ((y = `${y}:`), p && (y += Mr(y, r.indent, c(p)))));
  let g, x, v;
  ($e(t)
    ? ((g = !!t.spaceBefore), (x = t.commentBefore), (v = t.comment))
    : ((g = !1),
      (x = null),
      (v = null),
      t && typeof t == "object" && (t = i.createNode(t))),
    (r.implicitKey = !1),
    !d && !p && Fe(t) && (r.indentAtStart = y.length + 1),
    (m = !1),
    !u &&
      l.length >= 2 &&
      !r.inFlow &&
      !d &&
      is(t) &&
      !t.flow &&
      !t.tag &&
      !t.anchor &&
      (r.indent = r.indent.substring(2)));
  let A = !1;
  const S = wn(
    t,
    r,
    () => (A = !0),
    () => (m = !0),
  );
  let w = " ";
  if (p || g || x) {
    if (
      ((w = g
        ? `
`
        : ""),
      x)
    ) {
      const k = c(x);
      w += `
${gr(k, r.indent)}`;
    }
    S === "" && !r.inFlow
      ? w ===
          `
` &&
        v &&
        (w = `

`)
      : (w += `
${r.indent}`);
  } else if (!d && Qe(t)) {
    const k = S[0],
      N = S.indexOf(`
`),
      j = N !== -1,
      E = r.inFlow ?? t.flow ?? t.items.length === 0;
    if (j || !E) {
      let L = !1;
      if (j && (k === "&" || k === "!")) {
        let T = S.indexOf(" ");
        (k === "&" &&
          T !== -1 &&
          T < N &&
          S[T + 1] === "!" &&
          (T = S.indexOf(" ", T + 1)),
          (T === -1 || N < T) && (L = !0));
      }
      L ||
        (w = `
${r.indent}`);
    }
  } else
    (S === "" ||
      S[0] ===
        `
`) &&
      (w = "");
  return (
    (y += w + S),
    r.inFlow
      ? A && n && n()
      : v && !A
        ? (y += Mr(y, r.indent, c(v)))
        : m && s && s(),
    y
  );
}
function qc(e, t) {
  (e === "debug" || e === "warn") && console.warn(t);
}
const Ss = "<<",
  yr = {
    identify: (e) => e === Ss || (typeof e == "symbol" && e.description === Ss),
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new oe(Symbol(Ss)), { addToJSMap: Hc }),
    stringify: () => Ss,
  },
  Nh = (e, t) =>
    (yr.identify(t) ||
      (Fe(t) && (!t.type || t.type === oe.PLAIN) && yr.identify(t.value))) &&
    (e == null
      ? void 0
      : e.doc.schema.tags.some((r) => r.tag === yr.tag && r.default));
function Hc(e, t, r) {
  const n = zc(e, r);
  if (is(n)) for (const s of n.items) Fa(e, t, s);
  else if (Array.isArray(n)) for (const s of n) Fa(e, t, s);
  else Fa(e, t, n);
}
function Fa(e, t, r) {
  const n = zc(e, r);
  if (!as(n)) throw new Error("Merge sources must be maps or map aliases");
  const s = n.toJSON(null, e, Map);
  for (const [a, i] of s)
    t instanceof Map
      ? t.has(a) || t.set(a, i)
      : t instanceof Set
        ? t.add(a)
        : Object.prototype.hasOwnProperty.call(t, a) ||
          Object.defineProperty(t, a, {
            value: i,
            writable: !0,
            enumerable: !0,
            configurable: !0,
          });
  return t;
}
function zc(e, t) {
  return e && On(t) ? t.resolve(e.doc, e) : t;
}
function Kc(e, t, { key: r, value: n }) {
  if ($e(r) && r.addToJSMap) r.addToJSMap(e, t, n);
  else if (Nh(e, r)) Hc(e, t, n);
  else {
    const s = zt(r, "", e);
    if (t instanceof Map) t.set(s, zt(n, s, e));
    else if (t instanceof Set) t.add(s);
    else {
      const a = kh(r, s, e),
        i = zt(n, a, e);
      a in t
        ? Object.defineProperty(t, a, {
            value: i,
            writable: !0,
            enumerable: !0,
            configurable: !0,
          })
        : (t[a] = i);
    }
  }
  return t;
}
function kh(e, t, r) {
  if (t === null) return "";
  if (typeof t != "object") return String(t);
  if ($e(e) && r != null && r.doc) {
    const n = Uc(r.doc, {});
    n.anchors = new Set();
    for (const a of r.anchors.keys()) n.anchors.add(a.anchor);
    ((n.inFlow = !0), (n.inStringifyKey = !0));
    const s = e.toString(n);
    if (!r.mapKeyWarned) {
      let a = JSON.stringify(s);
      (a.length > 40 && (a = a.substring(0, 36) + '..."'),
        qc(
          r.doc.options.logLevel,
          `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`,
        ),
        (r.mapKeyWarned = !0));
    }
    return s;
  }
  return JSON.stringify(t);
}
function so(e, t, r) {
  const n = es(e, void 0, r),
    s = es(t, void 0, r);
  return new Ct(n, s);
}
class Ct {
  constructor(t, r = null) {
    (Object.defineProperty(this, Wt, { value: Lc }),
      (this.key = t),
      (this.value = r));
  }
  clone(t) {
    let { key: r, value: n } = this;
    return ($e(r) && (r = r.clone(t)), $e(n) && (n = n.clone(t)), new Ct(r, n));
  }
  toJSON(t, r) {
    const n = r != null && r.mapAsMap ? new Map() : {};
    return Kc(r, n, this);
  }
  toString(t, r, n) {
    return t != null && t.doc ? Sh(this, t, r, n) : JSON.stringify(this);
  }
}
function Wc(e, t, r) {
  return ((t.inFlow ?? e.flow) ? jh : Eh)(e, t, r);
}
function Eh(
  { comment: e, items: t },
  r,
  {
    blockItemPrefix: n,
    flowChars: s,
    itemIndent: a,
    onChompKeep: i,
    onComment: o,
  },
) {
  const {
      indent: l,
      options: { commentString: c },
    } = r,
    u = Object.assign({}, r, { indent: a, type: null });
  let h = !1;
  const p = [];
  for (let b = 0; b < t.length; ++b) {
    const m = t[b];
    let y = null;
    if ($e(m))
      (!h && m.spaceBefore && p.push(""),
        Vs(r, p, m.commentBefore, h),
        m.comment && (y = m.comment));
    else if (et(m)) {
      const x = $e(m.key) ? m.key : null;
      x && (!h && x.spaceBefore && p.push(""), Vs(r, p, x.commentBefore, h));
    }
    h = !1;
    let g = wn(
      m,
      u,
      () => (y = null),
      () => (h = !0),
    );
    (y && (g += Mr(g, a, c(y))), h && y && (h = !1), p.push(n + g));
  }
  let d;
  if (p.length === 0) d = s.start + s.end;
  else {
    d = p[0];
    for (let b = 1; b < p.length; ++b) {
      const m = p[b];
      d += m
        ? `
${l}${m}`
        : `
`;
    }
  }
  return (
    e
      ? ((d +=
          `
` + gr(c(e), l)),
        o && o())
      : h && i && i(),
    d
  );
}
function jh({ items: e }, t, { flowChars: r, itemIndent: n }) {
  const {
    indent: s,
    indentStep: a,
    flowCollectionPadding: i,
    options: { commentString: o },
  } = t;
  n += a;
  const l = Object.assign({}, t, { indent: n, inFlow: !0, type: null });
  let c = !1,
    u = 0;
  const h = [];
  for (let b = 0; b < e.length; ++b) {
    const m = e[b];
    let y = null;
    if ($e(m))
      (m.spaceBefore && h.push(""),
        Vs(t, h, m.commentBefore, !1),
        m.comment && (y = m.comment));
    else if (et(m)) {
      const x = $e(m.key) ? m.key : null;
      x &&
        (x.spaceBefore && h.push(""),
        Vs(t, h, x.commentBefore, !1),
        x.comment && (c = !0));
      const v = $e(m.value) ? m.value : null;
      v
        ? (v.comment && (y = v.comment), v.commentBefore && (c = !0))
        : m.value == null && x != null && x.comment && (y = x.comment);
    }
    y && (c = !0);
    let g = wn(m, l, () => (y = null));
    (c ||
      (c =
        h.length > u ||
        g.includes(`
`)),
      b < e.length - 1
        ? (g += ",")
        : t.options.trailingComma &&
          (t.options.lineWidth > 0 &&
            (c ||
              (c =
                h.reduce((x, v) => x + v.length + 2, 2) + (g.length + 2) >
                t.options.lineWidth)),
          c && (g += ",")),
      y && (g += Mr(g, n, o(y))),
      h.push(g),
      (u = h.length));
  }
  const { start: p, end: d } = r;
  if (h.length === 0) return p + d;
  if (!c) {
    const b = h.reduce((m, y) => m + y.length + 2, 2);
    c = t.options.lineWidth > 0 && b > t.options.lineWidth;
  }
  if (c) {
    let b = p;
    for (const m of h)
      b += m
        ? `
${a}${s}${m}`
        : `
`;
    return `${b}
${s}${d}`;
  } else return `${p}${i}${h.join(" ")}${i}${d}`;
}
function Vs({ indent: e, options: { commentString: t } }, r, n, s) {
  if ((n && s && (n = n.replace(/^\n+/, "")), n)) {
    const a = gr(t(n), e);
    r.push(a.trimStart());
  }
}
function Fr(e, t) {
  const r = Fe(t) ? t.value : t;
  for (const n of e)
    if (
      et(n) &&
      (n.key === t || n.key === r || (Fe(n.key) && n.key.value === r))
    )
      return n;
}
class Ut extends Mc {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(t) {
    (super(kr, t), (this.items = []));
  }
  static from(t, r, n) {
    const { keepUndefined: s, replacer: a } = n,
      i = new this(t),
      o = (l, c) => {
        if (typeof a == "function") c = a.call(r, l, c);
        else if (Array.isArray(a) && !a.includes(l)) return;
        (c !== void 0 || s) && i.items.push(so(l, c, n));
      };
    if (r instanceof Map) for (const [l, c] of r) o(l, c);
    else if (r && typeof r == "object")
      for (const l of Object.keys(r)) o(l, r[l]);
    return (
      typeof t.sortMapEntries == "function" && i.items.sort(t.sortMapEntries),
      i
    );
  }
  add(t, r) {
    var i;
    let n;
    et(t)
      ? (n = t)
      : !t || typeof t != "object" || !("key" in t)
        ? (n = new Ct(t, t == null ? void 0 : t.value))
        : (n = new Ct(t.key, t.value));
    const s = Fr(this.items, n.key),
      a = (i = this.schema) == null ? void 0 : i.sortMapEntries;
    if (s) {
      if (!r) throw new Error(`Key ${n.key} already set`);
      Fe(s.value) && Dc(n.value)
        ? (s.value.value = n.value)
        : (s.value = n.value);
    } else if (a) {
      const o = this.items.findIndex((l) => a(n, l) < 0);
      o === -1 ? this.items.push(n) : this.items.splice(o, 0, n);
    } else this.items.push(n);
  }
  delete(t) {
    const r = Fr(this.items, t);
    return r ? this.items.splice(this.items.indexOf(r), 1).length > 0 : !1;
  }
  get(t, r) {
    const n = Fr(this.items, t),
      s = n == null ? void 0 : n.value;
    return (!r && Fe(s) ? s.value : s) ?? void 0;
  }
  has(t) {
    return !!Fr(this.items, t);
  }
  set(t, r) {
    this.add(new Ct(t, r), !0);
  }
  toJSON(t, r, n) {
    const s = n ? new n() : r != null && r.mapAsMap ? new Map() : {};
    r != null && r.onCreate && r.onCreate(s);
    for (const a of this.items) Kc(r, s, a);
    return s;
  }
  toString(t, r, n) {
    if (!t) return JSON.stringify(this);
    for (const s of this.items)
      if (!et(s))
        throw new Error(
          `Map items must all be pairs; found ${JSON.stringify(s)} instead`,
        );
    return (
      !t.allNullValues &&
        this.hasAllNullValues(!1) &&
        (t = Object.assign({}, t, { allNullValues: !0 })),
      Wc(this, t, {
        blockItemPrefix: "",
        flowChars: { start: "{", end: "}" },
        itemIndent: t.indent || "",
        onChompKeep: n,
        onComment: r,
      })
    );
  }
}
const _n = {
  collection: "map",
  default: !0,
  nodeClass: Ut,
  tag: "tag:yaml.org,2002:map",
  resolve(e, t) {
    return (as(e) || t("Expected a mapping for this tag"), e);
  },
  createNode: (e, t, r) => Ut.from(e, t, r),
};
class Kr extends Mc {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(t) {
    (super(jn, t), (this.items = []));
  }
  add(t) {
    this.items.push(t);
  }
  delete(t) {
    const r = Ns(t);
    return typeof r != "number" ? !1 : this.items.splice(r, 1).length > 0;
  }
  get(t, r) {
    const n = Ns(t);
    if (typeof n != "number") return;
    const s = this.items[n];
    return !r && Fe(s) ? s.value : s;
  }
  has(t) {
    const r = Ns(t);
    return typeof r == "number" && r < this.items.length;
  }
  set(t, r) {
    const n = Ns(t);
    if (typeof n != "number")
      throw new Error(`Expected a valid index, not ${t}.`);
    const s = this.items[n];
    Fe(s) && Dc(r) ? (s.value = r) : (this.items[n] = r);
  }
  toJSON(t, r) {
    const n = [];
    r != null && r.onCreate && r.onCreate(n);
    let s = 0;
    for (const a of this.items) n.push(zt(a, String(s++), r));
    return n;
  }
  toString(t, r, n) {
    return t
      ? Wc(this, t, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (t.indent || "") + "  ",
          onChompKeep: n,
          onComment: r,
        })
      : JSON.stringify(this);
  }
  static from(t, r, n) {
    const { replacer: s } = n,
      a = new this(t);
    if (r && Symbol.iterator in Object(r)) {
      let i = 0;
      for (let o of r) {
        if (typeof s == "function") {
          const l = r instanceof Set ? o : String(i++);
          o = s.call(r, l, o);
        }
        a.items.push(es(o, void 0, n));
      }
    }
    return a;
  }
}
function Ns(e) {
  let t = Fe(e) ? e.value : e;
  return (
    t && typeof t == "string" && (t = Number(t)),
    typeof t == "number" && Number.isInteger(t) && t >= 0 ? t : null
  );
}
const Ln = {
    collection: "seq",
    default: !0,
    nodeClass: Kr,
    tag: "tag:yaml.org,2002:seq",
    resolve(e, t) {
      return (is(e) || t("Expected a sequence for this tag"), e);
    },
    createNode: (e, t, r) => Kr.from(e, t, r),
  },
  ma = {
    identify: (e) => typeof e == "string",
    default: !0,
    tag: "tag:yaml.org,2002:str",
    resolve: (e) => e,
    stringify(e, t, r, n) {
      return ((t = Object.assign({ actualString: !0 }, t)), no(e, t, r, n));
    },
  },
  ga = {
    identify: (e) => e == null,
    createNode: () => new oe(null),
    default: !0,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new oe(null),
    stringify: ({ source: e }, t) =>
      typeof e == "string" && ga.test.test(e) ? e : t.options.nullStr,
  },
  ao = {
    identify: (e) => typeof e == "boolean",
    default: !0,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (e) => new oe(e[0] === "t" || e[0] === "T"),
    stringify({ source: e, value: t }, r) {
      if (e && ao.test.test(e)) {
        const n = e[0] === "t" || e[0] === "T";
        if (t === n) return e;
      }
      return t ? r.options.trueStr : r.options.falseStr;
    },
  };
function tr({ format: e, minFractionDigits: t, tag: r, value: n }) {
  if (typeof n == "bigint") return String(n);
  const s = typeof n == "number" ? n : Number(n);
  if (!isFinite(s)) return isNaN(s) ? ".nan" : s < 0 ? "-.inf" : ".inf";
  let a = Object.is(n, -0) ? "-0" : JSON.stringify(n);
  if (
    !e &&
    t &&
    (!r || r === "tag:yaml.org,2002:float") &&
    /^-?\d/.test(a) &&
    !a.includes("e")
  ) {
    let i = a.indexOf(".");
    i < 0 && ((i = a.length), (a += "."));
    let o = t - (a.length - i - 1);
    for (; o-- > 0;) a += "0";
  }
  return a;
}
const Gc = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (e) =>
      e.slice(-3).toLowerCase() === "nan"
        ? NaN
        : e[0] === "-"
          ? Number.NEGATIVE_INFINITY
          : Number.POSITIVE_INFINITY,
    stringify: tr,
  },
  Jc = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (e) => parseFloat(e),
    stringify(e) {
      const t = Number(e.value);
      return isFinite(t) ? t.toExponential() : tr(e);
    },
  },
  Vc = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(e) {
      const t = new oe(parseFloat(e)),
        r = e.indexOf(".");
      return (
        r !== -1 &&
          e[e.length - 1] === "0" &&
          (t.minFractionDigits = e.length - r - 1),
        t
      );
    },
    stringify: tr,
  },
  ya = (e) => typeof e == "bigint" || Number.isInteger(e),
  io = (e, t, r, { intAsBigInt: n }) =>
    n ? BigInt(e) : parseInt(e.substring(t), r);
function Yc(e, t, r) {
  const { value: n } = e;
  return ya(n) && n >= 0 ? r + n.toString(t) : tr(e);
}
const Xc = {
    identify: (e) => ya(e) && e >= 0,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (e, t, r) => io(e, 2, 8, r),
    stringify: (e) => Yc(e, 8, "0o"),
  },
  Zc = {
    identify: ya,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (e, t, r) => io(e, 0, 10, r),
    stringify: tr,
  },
  Qc = {
    identify: (e) => ya(e) && e >= 0,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (e, t, r) => io(e, 2, 16, r),
    stringify: (e) => Yc(e, 16, "0x"),
  },
  Oh = [_n, Ln, ma, ga, ao, Xc, Zc, Qc, Gc, Jc, Vc];
function el(e) {
  return typeof e == "bigint" || Number.isInteger(e);
}
const ks = ({ value: e }) => JSON.stringify(e),
  Th = [
    {
      identify: (e) => typeof e == "string",
      default: !0,
      tag: "tag:yaml.org,2002:str",
      resolve: (e) => e,
      stringify: ks,
    },
    {
      identify: (e) => e == null,
      createNode: () => new oe(null),
      default: !0,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: ks,
    },
    {
      identify: (e) => typeof e == "boolean",
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (e) => e === "true",
      stringify: ks,
    },
    {
      identify: el,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (e, t, { intAsBigInt: r }) => (r ? BigInt(e) : parseInt(e, 10)),
      stringify: ({ value: e }) => (el(e) ? e.toString() : JSON.stringify(e)),
    },
    {
      identify: (e) => typeof e == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (e) => parseFloat(e),
      stringify: ks,
    },
  ],
  _h = {
    default: !0,
    tag: "",
    test: /^/,
    resolve(e, t) {
      return (t(`Unresolved plain scalar ${JSON.stringify(e)}`), e);
    },
  },
  Lh = [_n, Ln].concat(Th, _h),
  oo = {
    identify: (e) => e instanceof Uint8Array,
    default: !1,
    tag: "tag:yaml.org,2002:binary",
    resolve(e, t) {
      if (typeof atob == "function") {
        const r = atob(e.replace(/[\n\r]/g, "")),
          n = new Uint8Array(r.length);
        for (let s = 0; s < r.length; ++s) n[s] = r.charCodeAt(s);
        return n;
      } else
        return (
          t(
            "This environment does not support reading binary tags; either Buffer or atob is required",
          ),
          e
        );
    },
    stringify({ comment: e, type: t, value: r }, n, s, a) {
      if (!r) return "";
      const i = r;
      let o;
      if (typeof btoa == "function") {
        let l = "";
        for (let c = 0; c < i.length; ++c) l += String.fromCharCode(i[c]);
        o = btoa(l);
      } else
        throw new Error(
          "This environment does not support writing binary tags; either Buffer or btoa is required",
        );
      if ((t ?? (t = oe.BLOCK_LITERAL), t !== oe.QUOTE_DOUBLE)) {
        const l = Math.max(
            n.options.lineWidth - n.indent.length,
            n.options.minContentWidth,
          ),
          c = Math.ceil(o.length / l),
          u = new Array(c);
        for (let h = 0, p = 0; h < c; ++h, p += l) u[h] = o.substr(p, l);
        o = u.join(
          t === oe.BLOCK_LITERAL
            ? `
`
            : " ",
        );
      }
      return no({ comment: e, type: t, value: o }, n, s, a);
    },
  };
function $c(e, t) {
  if (is(e))
    for (let r = 0; r < e.items.length; ++r) {
      let n = e.items[r];
      if (!et(n)) {
        if (as(n)) {
          n.items.length > 1 &&
            t("Each pair must have its own sequence indicator");
          const s = n.items[0] || new Ct(new oe(null));
          if (
            (n.commentBefore &&
              (s.key.commentBefore = s.key.commentBefore
                ? `${n.commentBefore}
${s.key.commentBefore}`
                : n.commentBefore),
            n.comment)
          ) {
            const a = s.value ?? s.key;
            a.comment = a.comment
              ? `${n.comment}
${a.comment}`
              : n.comment;
          }
          n = s;
        }
        e.items[r] = et(n) ? n : new Ct(n);
      }
    }
  else t("Expected a sequence for this tag");
  return e;
}
function ef(e, t, r) {
  const { replacer: n } = r,
    s = new Kr(e);
  s.tag = "tag:yaml.org,2002:pairs";
  let a = 0;
  if (t && Symbol.iterator in Object(t))
    for (let i of t) {
      typeof n == "function" && (i = n.call(t, String(a++), i));
      let o, l;
      if (Array.isArray(i))
        if (i.length === 2) ((o = i[0]), (l = i[1]));
        else throw new TypeError(`Expected [key, value] tuple: ${i}`);
      else if (i && i instanceof Object) {
        const c = Object.keys(i);
        if (c.length === 1) ((o = c[0]), (l = i[o]));
        else
          throw new TypeError(
            `Expected tuple with one key, not ${c.length} keys`,
          );
      } else o = i;
      s.items.push(so(o, l, r));
    }
  return s;
}
const lo = {
  collection: "seq",
  default: !1,
  tag: "tag:yaml.org,2002:pairs",
  resolve: $c,
  createNode: ef,
};
class pn extends Kr {
  constructor() {
    (super(),
      (this.add = Ut.prototype.add.bind(this)),
      (this.delete = Ut.prototype.delete.bind(this)),
      (this.get = Ut.prototype.get.bind(this)),
      (this.has = Ut.prototype.has.bind(this)),
      (this.set = Ut.prototype.set.bind(this)),
      (this.tag = pn.tag));
  }
  toJSON(t, r) {
    if (!r) return super.toJSON(t);
    const n = new Map();
    r != null && r.onCreate && r.onCreate(n);
    for (const s of this.items) {
      let a, i;
      if (
        (et(s)
          ? ((a = zt(s.key, "", r)), (i = zt(s.value, a, r)))
          : (a = zt(s, "", r)),
        n.has(a))
      )
        throw new Error("Ordered maps must not include duplicate keys");
      n.set(a, i);
    }
    return n;
  }
  static from(t, r, n) {
    const s = ef(t, r, n),
      a = new this();
    return ((a.items = s.items), a);
  }
}
pn.tag = "tag:yaml.org,2002:omap";
const co = {
  collection: "seq",
  identify: (e) => e instanceof Map,
  nodeClass: pn,
  default: !1,
  tag: "tag:yaml.org,2002:omap",
  resolve(e, t) {
    const r = $c(e, t),
      n = [];
    for (const { key: s } of r.items)
      Fe(s) &&
        (n.includes(s.value)
          ? t(`Ordered maps must not include duplicate keys: ${s.value}`)
          : n.push(s.value));
    return Object.assign(new pn(), r);
  },
  createNode: (e, t, r) => pn.from(e, t, r),
};
function tf({ value: e, source: t }, r) {
  return t && (e ? rf : nf).test.test(t)
    ? t
    : e
      ? r.options.trueStr
      : r.options.falseStr;
}
const rf = {
    identify: (e) => e === !0,
    default: !0,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new oe(!0),
    stringify: tf,
  },
  nf = {
    identify: (e) => e === !1,
    default: !0,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new oe(!1),
    stringify: tf,
  },
  Rh = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (e) =>
      e.slice(-3).toLowerCase() === "nan"
        ? NaN
        : e[0] === "-"
          ? Number.NEGATIVE_INFINITY
          : Number.POSITIVE_INFINITY,
    stringify: tr,
  },
  Ph = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (e) => parseFloat(e.replace(/_/g, "")),
    stringify(e) {
      const t = Number(e.value);
      return isFinite(t) ? t.toExponential() : tr(e);
    },
  },
  Ih = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(e) {
      const t = new oe(parseFloat(e.replace(/_/g, ""))),
        r = e.indexOf(".");
      if (r !== -1) {
        const n = e.substring(r + 1).replace(/_/g, "");
        n[n.length - 1] === "0" && (t.minFractionDigits = n.length);
      }
      return t;
    },
    stringify: tr,
  },
  os = (e) => typeof e == "bigint" || Number.isInteger(e);
function ba(e, t, r, { intAsBigInt: n }) {
  const s = e[0];
  if (
    ((s === "-" || s === "+") && (t += 1),
    (e = e.substring(t).replace(/_/g, "")),
    n)
  ) {
    switch (r) {
      case 2:
        e = `0b${e}`;
        break;
      case 8:
        e = `0o${e}`;
        break;
      case 16:
        e = `0x${e}`;
        break;
    }
    const i = BigInt(e);
    return s === "-" ? BigInt(-1) * i : i;
  }
  const a = parseInt(e, r);
  return s === "-" ? -1 * a : a;
}
function fo(e, t, r) {
  const { value: n } = e;
  if (os(n)) {
    const s = n.toString(t);
    return n < 0 ? "-" + r + s.substr(1) : r + s;
  }
  return tr(e);
}
const Bh = {
    identify: os,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (e, t, r) => ba(e, 2, 2, r),
    stringify: (e) => fo(e, 2, "0b"),
  },
  Dh = {
    identify: os,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (e, t, r) => ba(e, 1, 8, r),
    stringify: (e) => fo(e, 8, "0"),
  },
  Mh = {
    identify: os,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (e, t, r) => ba(e, 0, 10, r),
    stringify: tr,
  },
  Fh = {
    identify: os,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (e, t, r) => ba(e, 2, 16, r),
    stringify: (e) => fo(e, 16, "0x"),
  };
class mn extends Ut {
  constructor(t) {
    (super(t), (this.tag = mn.tag));
  }
  add(t) {
    let r;
    (et(t)
      ? (r = t)
      : t &&
          typeof t == "object" &&
          "key" in t &&
          "value" in t &&
          t.value === null
        ? (r = new Ct(t.key, null))
        : (r = new Ct(t, null)),
      Fr(this.items, r.key) || this.items.push(r));
  }
  get(t, r) {
    const n = Fr(this.items, t);
    return !r && et(n) ? (Fe(n.key) ? n.key.value : n.key) : n;
  }
  set(t, r) {
    if (typeof r != "boolean")
      throw new Error(
        `Expected boolean value for set(key, value) in a YAML set, not ${typeof r}`,
      );
    const n = Fr(this.items, t);
    n && !r
      ? this.items.splice(this.items.indexOf(n), 1)
      : !n && r && this.items.push(new Ct(t));
  }
  toJSON(t, r) {
    return super.toJSON(t, r, Set);
  }
  toString(t, r, n) {
    if (!t) return JSON.stringify(this);
    if (this.hasAllNullValues(!0))
      return super.toString(Object.assign({}, t, { allNullValues: !0 }), r, n);
    throw new Error("Set items must all have null values");
  }
  static from(t, r, n) {
    const { replacer: s } = n,
      a = new this(t);
    if (r && Symbol.iterator in Object(r))
      for (let i of r)
        (typeof s == "function" && (i = s.call(r, i, i)),
          a.items.push(so(i, null, n)));
    return a;
  }
}
mn.tag = "tag:yaml.org,2002:set";
const uo = {
  collection: "map",
  identify: (e) => e instanceof Set,
  nodeClass: mn,
  default: !1,
  tag: "tag:yaml.org,2002:set",
  createNode: (e, t, r) => mn.from(e, t, r),
  resolve(e, t) {
    if (as(e)) {
      if (e.hasAllNullValues(!0)) return Object.assign(new mn(), e);
      t("Set items must all have null values");
    } else t("Expected a mapping for this tag");
    return e;
  },
};
function ho(e, t) {
  const r = e[0],
    n = r === "-" || r === "+" ? e.substring(1) : e,
    s = (i) => (t ? BigInt(i) : Number(i)),
    a = n
      .replace(/_/g, "")
      .split(":")
      .reduce((i, o) => i * s(60) + s(o), s(0));
  return r === "-" ? s(-1) * a : a;
}
function sf(e) {
  let { value: t } = e,
    r = (i) => i;
  if (typeof t == "bigint") r = (i) => BigInt(i);
  else if (isNaN(t) || !isFinite(t)) return tr(e);
  let n = "";
  t < 0 && ((n = "-"), (t *= r(-1)));
  const s = r(60),
    a = [t % s];
  return (
    t < 60
      ? a.unshift(0)
      : ((t = (t - a[0]) / s),
        a.unshift(t % s),
        t >= 60 && ((t = (t - a[0]) / s), a.unshift(t))),
    n +
      a
        .map((i) => String(i).padStart(2, "0"))
        .join(":")
        .replace(/000000\d*$/, "")
  );
}
const af = {
    identify: (e) => typeof e == "bigint" || Number.isInteger(e),
    default: !0,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (e, t, { intAsBigInt: r }) => ho(e, r),
    stringify: sf,
  },
  of = {
    identify: (e) => typeof e == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (e) => ho(e, !1),
    stringify: sf,
  },
  xa = {
    identify: (e) => e instanceof Date,
    default: !0,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp(
      "^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$",
    ),
    resolve(e) {
      const t = e.match(xa.test);
      if (!t)
        throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, r, n, s, a, i, o] = t.map(Number),
        l = t[7] ? Number((t[7] + "00").substr(1, 3)) : 0;
      let c = Date.UTC(r, n - 1, s, a || 0, i || 0, o || 0, l);
      const u = t[8];
      if (u && u !== "Z") {
        let h = ho(u, !1);
        (Math.abs(h) < 30 && (h *= 60), (c -= 6e4 * h));
      }
      return new Date(c);
    },
    stringify: ({ value: e }) =>
      (e == null
        ? void 0
        : e.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? "",
  },
  tl = [
    _n,
    Ln,
    ma,
    ga,
    rf,
    nf,
    Bh,
    Dh,
    Mh,
    Fh,
    Rh,
    Ph,
    Ih,
    oo,
    yr,
    co,
    lo,
    uo,
    af,
    of,
    xa,
  ],
  rl = new Map([
    ["core", Oh],
    ["failsafe", [_n, Ln, ma]],
    ["json", Lh],
    ["yaml11", tl],
    ["yaml-1.1", tl],
  ]),
  nl = {
    binary: oo,
    bool: ao,
    float: Vc,
    floatExp: Jc,
    floatNaN: Gc,
    floatTime: of,
    int: Zc,
    intHex: Qc,
    intOct: Xc,
    intTime: af,
    map: _n,
    merge: yr,
    null: ga,
    omap: co,
    pairs: lo,
    seq: Ln,
    set: uo,
    timestamp: xa,
  },
  Uh = {
    "tag:yaml.org,2002:binary": oo,
    "tag:yaml.org,2002:merge": yr,
    "tag:yaml.org,2002:omap": co,
    "tag:yaml.org,2002:pairs": lo,
    "tag:yaml.org,2002:set": uo,
    "tag:yaml.org,2002:timestamp": xa,
  };
function Ua(e, t, r) {
  const n = rl.get(t);
  if (n && !e) return r && !n.includes(yr) ? n.concat(yr) : n.slice();
  let s = n;
  if (!s)
    if (Array.isArray(e)) s = [];
    else {
      const a = Array.from(rl.keys())
        .filter((i) => i !== "yaml11")
        .map((i) => JSON.stringify(i))
        .join(", ");
      throw new Error(
        `Unknown schema "${t}"; use one of ${a} or define customTags array`,
      );
    }
  if (Array.isArray(e)) for (const a of e) s = s.concat(a);
  else typeof e == "function" && (s = e(s.slice()));
  return (
    r && (s = s.concat(yr)),
    s.reduce((a, i) => {
      const o = typeof i == "string" ? nl[i] : i;
      if (!o) {
        const l = JSON.stringify(i),
          c = Object.keys(nl)
            .map((u) => JSON.stringify(u))
            .join(", ");
        throw new Error(`Unknown custom tag ${l}; use one of ${c}`);
      }
      return (a.includes(o) || a.push(o), a);
    }, [])
  );
}
const qh = (e, t) => (e.key < t.key ? -1 : e.key > t.key ? 1 : 0);
class po {
  constructor({
    compat: t,
    customTags: r,
    merge: n,
    resolveKnownTags: s,
    schema: a,
    sortMapEntries: i,
    toStringDefaults: o,
  }) {
    ((this.compat = Array.isArray(t)
      ? Ua(t, "compat")
      : t
        ? Ua(null, t)
        : null),
      (this.name = (typeof a == "string" && a) || "core"),
      (this.knownTags = s ? Uh : {}),
      (this.tags = Ua(r, this.name, n)),
      (this.toStringOptions = o ?? null),
      Object.defineProperty(this, kr, { value: _n }),
      Object.defineProperty(this, dr, { value: ma }),
      Object.defineProperty(this, jn, { value: Ln }),
      (this.sortMapEntries =
        typeof i == "function" ? i : i === !0 ? qh : null));
  }
  clone() {
    const t = Object.create(
      po.prototype,
      Object.getOwnPropertyDescriptors(this),
    );
    return ((t.tags = this.tags.slice()), t);
  }
}
function Hh(e, t) {
  var l;
  const r = [];
  let n = t.directives === !0;
  if (t.directives !== !1 && e.directives) {
    const c = e.directives.toString(e);
    c ? (r.push(c), (n = !0)) : e.directives.docStart && (n = !0);
  }
  n && r.push("---");
  const s = Uc(e, t),
    { commentString: a } = s.options;
  if (e.commentBefore) {
    r.length !== 1 && r.unshift("");
    const c = a(e.commentBefore);
    r.unshift(gr(c, ""));
  }
  let i = !1,
    o = null;
  if (e.contents) {
    if ($e(e.contents)) {
      if (
        (e.contents.spaceBefore && n && r.push(""), e.contents.commentBefore)
      ) {
        const h = a(e.contents.commentBefore);
        r.push(gr(h, ""));
      }
      ((s.forceBlockIndent = !!e.comment), (o = e.contents.comment));
    }
    const c = o ? void 0 : () => (i = !0);
    let u = wn(e.contents, s, () => (o = null), c);
    (o && (u += Mr(u, "", a(o))),
      (u[0] === "|" || u[0] === ">") && r[r.length - 1] === "---"
        ? (r[r.length - 1] = `--- ${u}`)
        : r.push(u));
  } else r.push(wn(e.contents, s));
  if ((l = e.directives) != null && l.docEnd)
    if (e.comment) {
      const c = a(e.comment);
      c.includes(`
`)
        ? (r.push("..."), r.push(gr(c, "")))
        : r.push(`... ${c}`);
    } else r.push("...");
  else {
    let c = e.comment;
    (c && i && (c = c.replace(/^\n+/, "")),
      c &&
        ((!i || o) && r[r.length - 1] !== "" && r.push(""),
        r.push(gr(a(c), ""))));
  }
  return (
    r.join(`
`) +
    `
`
  );
}
class va {
  constructor(t, r, n) {
    ((this.commentBefore = null),
      (this.comment = null),
      (this.errors = []),
      (this.warnings = []),
      Object.defineProperty(this, Wt, { value: yi }));
    let s = null;
    typeof r == "function" || Array.isArray(r)
      ? (s = r)
      : n === void 0 && r && ((n = r), (r = void 0));
    const a = Object.assign(
      {
        intAsBigInt: !1,
        keepSourceTokens: !1,
        logLevel: "warn",
        prettyErrors: !0,
        strict: !0,
        stringKeys: !1,
        uniqueKeys: !0,
        version: "1.2",
      },
      n,
    );
    this.options = a;
    let { version: i } = a;
    (n != null && n._directives
      ? ((this.directives = n._directives.atDocument()),
        this.directives.yaml.explicit && (i = this.directives.yaml.version))
      : (this.directives = new wt({ version: i })),
      this.setSchema(i, n),
      (this.contents = t === void 0 ? null : this.createNode(t, s, n)));
  }
  clone() {
    const t = Object.create(va.prototype, { [Wt]: { value: yi } });
    return (
      (t.commentBefore = this.commentBefore),
      (t.comment = this.comment),
      (t.errors = this.errors.slice()),
      (t.warnings = this.warnings.slice()),
      (t.options = Object.assign({}, this.options)),
      this.directives && (t.directives = this.directives.clone()),
      (t.schema = this.schema.clone()),
      (t.contents = $e(this.contents)
        ? this.contents.clone(t.schema)
        : this.contents),
      this.range && (t.range = this.range.slice()),
      t
    );
  }
  add(t) {
    en(this.contents) && this.contents.add(t);
  }
  addIn(t, r) {
    en(this.contents) && this.contents.addIn(t, r);
  }
  createAlias(t, r) {
    if (!t.anchor) {
      const n = Ic(this);
      t.anchor = !r || n.has(r) ? Bc(r || "a", n) : r;
    }
    return new ro(t.anchor);
  }
  createNode(t, r, n) {
    let s;
    if (typeof r == "function") ((t = r.call({ "": t }, "", t)), (s = r));
    else if (Array.isArray(r)) {
      const y = (x) =>
          typeof x == "number" || x instanceof String || x instanceof Number,
        g = r.filter(y).map(String);
      (g.length > 0 && (r = r.concat(g)), (s = r));
    } else n === void 0 && r && ((n = r), (r = void 0));
    const {
        aliasDuplicateObjects: a,
        anchorPrefix: i,
        flow: o,
        keepUndefined: l,
        onTagObj: c,
        tag: u,
      } = n ?? {},
      { onAnchor: h, setAnchors: p, sourceObjects: d } = gh(this, i || "a"),
      b = {
        aliasDuplicateObjects: a ?? !0,
        keepUndefined: l ?? !1,
        onAnchor: h,
        onTagObj: c,
        replacer: s,
        schema: this.schema,
        sourceObjects: d,
      },
      m = es(t, u, b);
    return (o && Qe(m) && (m.flow = !0), p(), m);
  }
  createPair(t, r, n = {}) {
    const s = this.createNode(t, null, n),
      a = this.createNode(r, null, n);
    return new Ct(s, a);
  }
  delete(t) {
    return en(this.contents) ? this.contents.delete(t) : !1;
  }
  deleteIn(t) {
    return Hn(t)
      ? this.contents == null
        ? !1
        : ((this.contents = null), !0)
      : en(this.contents)
        ? this.contents.deleteIn(t)
        : !1;
  }
  get(t, r) {
    return Qe(this.contents) ? this.contents.get(t, r) : void 0;
  }
  getIn(t, r) {
    return Hn(t)
      ? !r && Fe(this.contents)
        ? this.contents.value
        : this.contents
      : Qe(this.contents)
        ? this.contents.getIn(t, r)
        : void 0;
  }
  has(t) {
    return Qe(this.contents) ? this.contents.has(t) : !1;
  }
  hasIn(t) {
    return Hn(t)
      ? this.contents !== void 0
      : Qe(this.contents)
        ? this.contents.hasIn(t)
        : !1;
  }
  set(t, r) {
    this.contents == null
      ? (this.contents = Js(this.schema, [t], r))
      : en(this.contents) && this.contents.set(t, r);
  }
  setIn(t, r) {
    Hn(t)
      ? (this.contents = r)
      : this.contents == null
        ? (this.contents = Js(this.schema, Array.from(t), r))
        : en(this.contents) && this.contents.setIn(t, r);
  }
  setSchema(t, r = {}) {
    typeof t == "number" && (t = String(t));
    let n;
    switch (t) {
      case "1.1":
        (this.directives
          ? (this.directives.yaml.version = "1.1")
          : (this.directives = new wt({ version: "1.1" })),
          (n = { resolveKnownTags: !1, schema: "yaml-1.1" }));
        break;
      case "1.2":
      case "next":
        (this.directives
          ? (this.directives.yaml.version = t)
          : (this.directives = new wt({ version: t })),
          (n = { resolveKnownTags: !0, schema: "core" }));
        break;
      case null:
        (this.directives && delete this.directives, (n = null));
        break;
      default: {
        const s = JSON.stringify(t);
        throw new Error(
          `Expected '1.1', '1.2' or null as first argument, but found: ${s}`,
        );
      }
    }
    if (r.schema instanceof Object) this.schema = r.schema;
    else if (n) this.schema = new po(Object.assign(n, r));
    else
      throw new Error(
        "With a null YAML version, the { schema: Schema } option is required",
      );
  }
  toJS({
    json: t,
    jsonArg: r,
    mapAsMap: n,
    maxAliasCount: s,
    onAnchor: a,
    reviver: i,
  } = {}) {
    const o = {
        anchors: new Map(),
        doc: this,
        keep: !t,
        mapAsMap: n === !0,
        mapKeyWarned: !1,
        maxAliasCount: typeof s == "number" ? s : 100,
      },
      l = zt(this.contents, r ?? "", o);
    if (typeof a == "function")
      for (const { count: c, res: u } of o.anchors.values()) a(u, c);
    return typeof i == "function" ? cn(i, { "": l }, "", l) : l;
  }
  toJSON(t, r) {
    return this.toJS({ json: !0, jsonArg: t, mapAsMap: !1, onAnchor: r });
  }
  toString(t = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if (
      "indent" in t &&
      (!Number.isInteger(t.indent) || Number(t.indent) <= 0)
    ) {
      const r = JSON.stringify(t.indent);
      throw new Error(`"indent" option must be a positive integer, not ${r}`);
    }
    return Hh(this, t);
  }
}
function en(e) {
  if (Qe(e)) return !0;
  throw new Error("Expected a YAML collection as document contents");
}
class lf extends Error {
  constructor(t, r, n, s) {
    (super(),
      (this.name = t),
      (this.code = n),
      (this.message = s),
      (this.pos = r));
  }
}
class zn extends lf {
  constructor(t, r, n) {
    super("YAMLParseError", t, r, n);
  }
}
class zh extends lf {
  constructor(t, r, n) {
    super("YAMLWarning", t, r, n);
  }
}
const sl = (e, t) => (r) => {
  if (r.pos[0] === -1) return;
  r.linePos = r.pos.map((o) => t.linePos(o));
  const { line: n, col: s } = r.linePos[0];
  r.message += ` at line ${n}, column ${s}`;
  let a = s - 1,
    i = e
      .substring(t.lineStarts[n - 1], t.lineStarts[n])
      .replace(/[\n\r]+$/, "");
  if (a >= 60 && i.length > 80) {
    const o = Math.min(a - 39, i.length - 79);
    ((i = "…" + i.substring(o)), (a -= o - 1));
  }
  if (
    (i.length > 80 && (i = i.substring(0, 79) + "…"),
    n > 1 && /^ *$/.test(i.substring(0, a)))
  ) {
    let o = e.substring(t.lineStarts[n - 2], t.lineStarts[n - 1]);
    (o.length > 80 &&
      (o =
        o.substring(0, 79) +
        `…
`),
      (i = o + i));
  }
  if (/[^ ]/.test(i)) {
    let o = 1;
    const l = r.linePos[1];
    (l == null ? void 0 : l.line) === n &&
      l.col > s &&
      (o = Math.max(1, Math.min(l.col - s, 80 - a)));
    const c = " ".repeat(a) + "^".repeat(o);
    r.message += `:

${i}
${c}
`;
  }
};
function An(
  e,
  {
    flow: t,
    indicator: r,
    next: n,
    offset: s,
    onError: a,
    parentIndent: i,
    startOnNewline: o,
  },
) {
  let l = !1,
    c = o,
    u = o,
    h = "",
    p = "",
    d = !1,
    b = !1,
    m = null,
    y = null,
    g = null,
    x = null,
    v = null,
    A = null,
    S = null;
  for (const N of e)
    switch (
      (b &&
        (N.type !== "space" &&
          N.type !== "newline" &&
          N.type !== "comma" &&
          a(
            N.offset,
            "MISSING_CHAR",
            "Tags and anchors must be separated from the next token by white space",
          ),
        (b = !1)),
      m &&
        (c &&
          N.type !== "comment" &&
          N.type !== "newline" &&
          a(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
        (m = null)),
      N.type)
    ) {
      case "space":
        (!t &&
          (r !== "doc-start" ||
            (n == null ? void 0 : n.type) !== "flow-collection") &&
          N.source.includes("	") &&
          (m = N),
          (u = !0));
        break;
      case "comment": {
        u ||
          a(
            N,
            "MISSING_CHAR",
            "Comments must be separated from other tokens by white space characters",
          );
        const j = N.source.substring(1) || " ";
        (h ? (h += p + j) : (h = j), (p = ""), (c = !1));
        break;
      }
      case "newline":
        (c
          ? h
            ? (h += N.source)
            : (!A || r !== "seq-item-ind") && (l = !0)
          : (p += N.source),
          (c = !0),
          (d = !0),
          (y || g) && (x = N),
          (u = !0));
        break;
      case "anchor":
        (y && a(N, "MULTIPLE_ANCHORS", "A node can have at most one anchor"),
          N.source.endsWith(":") &&
            a(
              N.offset + N.source.length - 1,
              "BAD_ALIAS",
              "Anchor ending in : is ambiguous",
              !0,
            ),
          (y = N),
          S ?? (S = N.offset),
          (c = !1),
          (u = !1),
          (b = !0));
        break;
      case "tag": {
        (g && a(N, "MULTIPLE_TAGS", "A node can have at most one tag"),
          (g = N),
          S ?? (S = N.offset),
          (c = !1),
          (u = !1),
          (b = !0));
        break;
      }
      case r:
        ((y || g) &&
          a(
            N,
            "BAD_PROP_ORDER",
            `Anchors and tags must be after the ${N.source} indicator`,
          ),
          A &&
            a(
              N,
              "UNEXPECTED_TOKEN",
              `Unexpected ${N.source} in ${t ?? "collection"}`,
            ),
          (A = N),
          (c = r === "seq-item-ind" || r === "explicit-key-ind"),
          (u = !1));
        break;
      case "comma":
        if (t) {
          (v && a(N, "UNEXPECTED_TOKEN", `Unexpected , in ${t}`),
            (v = N),
            (c = !1),
            (u = !1));
          break;
        }
      default:
        (a(N, "UNEXPECTED_TOKEN", `Unexpected ${N.type} token`),
          (c = !1),
          (u = !1));
    }
  const w = e[e.length - 1],
    k = w ? w.offset + w.source.length : s;
  return (
    b &&
      n &&
      n.type !== "space" &&
      n.type !== "newline" &&
      n.type !== "comma" &&
      (n.type !== "scalar" || n.source !== "") &&
      a(
        n.offset,
        "MISSING_CHAR",
        "Tags and anchors must be separated from the next token by white space",
      ),
    m &&
      ((c && m.indent <= i) ||
        (n == null ? void 0 : n.type) === "block-map" ||
        (n == null ? void 0 : n.type) === "block-seq") &&
      a(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
    {
      comma: v,
      found: A,
      spaceBefore: l,
      comment: h,
      hasNewline: d,
      anchor: y,
      tag: g,
      newlineAfterProp: x,
      end: k,
      start: S ?? k,
    }
  );
}
function ts(e) {
  if (!e) return null;
  switch (e.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (
        e.source.includes(`
`)
      )
        return !0;
      if (e.end) {
        for (const t of e.end) if (t.type === "newline") return !0;
      }
      return !1;
    case "flow-collection":
      for (const t of e.items) {
        for (const r of t.start) if (r.type === "newline") return !0;
        if (t.sep) {
          for (const r of t.sep) if (r.type === "newline") return !0;
        }
        if (ts(t.key) || ts(t.value)) return !0;
      }
      return !1;
    default:
      return !0;
  }
}
function wi(e, t, r) {
  if ((t == null ? void 0 : t.type) === "flow-collection") {
    const n = t.end[0];
    n.indent === e &&
      (n.source === "]" || n.source === "}") &&
      ts(t) &&
      r(
        n,
        "BAD_INDENT",
        "Flow end indicator should be more indented than parent",
        !0,
      );
  }
}
function cf(e, t, r) {
  const { uniqueKeys: n } = e.options;
  if (n === !1) return !1;
  const s =
    typeof n == "function"
      ? n
      : (a, i) => a === i || (Fe(a) && Fe(i) && a.value === i.value);
  return t.some((a) => s(a.key, r));
}
const al = "All mapping items must start at the same column";
function Kh({ composeNode: e, composeEmptyNode: t }, r, n, s, a) {
  var u;
  const i = (a == null ? void 0 : a.nodeClass) ?? Ut,
    o = new i(r.schema);
  r.atRoot && (r.atRoot = !1);
  let l = n.offset,
    c = null;
  for (const h of n.items) {
    const { start: p, key: d, sep: b, value: m } = h,
      y = An(p, {
        indicator: "explicit-key-ind",
        next: d ?? (b == null ? void 0 : b[0]),
        offset: l,
        onError: s,
        parentIndent: n.indent,
        startOnNewline: !0,
      }),
      g = !y.found;
    if (g) {
      if (
        (d &&
          (d.type === "block-seq"
            ? s(
                l,
                "BLOCK_AS_IMPLICIT_KEY",
                "A block sequence may not be used as an implicit map key",
              )
            : "indent" in d && d.indent !== n.indent && s(l, "BAD_INDENT", al)),
        !y.anchor && !y.tag && !b)
      ) {
        ((c = y.end),
          y.comment &&
            (o.comment
              ? (o.comment +=
                  `
` + y.comment)
              : (o.comment = y.comment)));
        continue;
      }
      (y.newlineAfterProp || ts(d)) &&
        s(
          d ?? p[p.length - 1],
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys need to be on a single line",
        );
    } else
      ((u = y.found) == null ? void 0 : u.indent) !== n.indent &&
        s(l, "BAD_INDENT", al);
    r.atKey = !0;
    const x = y.end,
      v = d ? e(r, d, y, s) : t(r, x, p, null, y, s);
    (r.schema.compat && wi(n.indent, d, s),
      (r.atKey = !1),
      cf(r, o.items, v) && s(x, "DUPLICATE_KEY", "Map keys must be unique"));
    const A = An(b ?? [], {
      indicator: "map-value-ind",
      next: m,
      offset: v.range[2],
      onError: s,
      parentIndent: n.indent,
      startOnNewline: !d || d.type === "block-scalar",
    });
    if (((l = A.end), A.found)) {
      g &&
        ((m == null ? void 0 : m.type) === "block-map" &&
          !A.hasNewline &&
          s(
            l,
            "BLOCK_AS_IMPLICIT_KEY",
            "Nested mappings are not allowed in compact mappings",
          ),
        r.options.strict &&
          y.start < A.found.offset - 1024 &&
          s(
            v.range,
            "KEY_OVER_1024_CHARS",
            "The : indicator must be at most 1024 chars after the start of an implicit block mapping key",
          ));
      const S = m ? e(r, m, A, s) : t(r, l, b, null, A, s);
      (r.schema.compat && wi(n.indent, m, s), (l = S.range[2]));
      const w = new Ct(v, S);
      (r.options.keepSourceTokens && (w.srcToken = h), o.items.push(w));
    } else {
      (g &&
        s(
          v.range,
          "MISSING_CHAR",
          "Implicit map keys need to be followed by map values",
        ),
        A.comment &&
          (v.comment
            ? (v.comment +=
                `
` + A.comment)
            : (v.comment = A.comment)));
      const S = new Ct(v);
      (r.options.keepSourceTokens && (S.srcToken = h), o.items.push(S));
    }
  }
  return (
    c && c < l && s(c, "IMPOSSIBLE", "Map comment with trailing content"),
    (o.range = [n.offset, l, c ?? l]),
    o
  );
}
function Wh({ composeNode: e, composeEmptyNode: t }, r, n, s, a) {
  const i = (a == null ? void 0 : a.nodeClass) ?? Kr,
    o = new i(r.schema);
  (r.atRoot && (r.atRoot = !1), r.atKey && (r.atKey = !1));
  let l = n.offset,
    c = null;
  for (const { start: u, value: h } of n.items) {
    const p = An(u, {
      indicator: "seq-item-ind",
      next: h,
      offset: l,
      onError: s,
      parentIndent: n.indent,
      startOnNewline: !0,
    });
    if (!p.found)
      if (p.anchor || p.tag || h)
        (h == null ? void 0 : h.type) === "block-seq"
          ? s(
              p.end,
              "BAD_INDENT",
              "All sequence items must start at the same column",
            )
          : s(l, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        ((c = p.end), p.comment && (o.comment = p.comment));
        continue;
      }
    const d = h ? e(r, h, p, s) : t(r, p.end, u, null, p, s);
    (r.schema.compat && wi(n.indent, h, s), (l = d.range[2]), o.items.push(d));
  }
  return ((o.range = [n.offset, l, c ?? l]), o);
}
function ls(e, t, r, n) {
  let s = "";
  if (e) {
    let a = !1,
      i = "";
    for (const o of e) {
      const { source: l, type: c } = o;
      switch (c) {
        case "space":
          a = !0;
          break;
        case "comment": {
          r &&
            !a &&
            n(
              o,
              "MISSING_CHAR",
              "Comments must be separated from other tokens by white space characters",
            );
          const u = l.substring(1) || " ";
          (s ? (s += i + u) : (s = u), (i = ""));
          break;
        }
        case "newline":
          (s && (i += l), (a = !0));
          break;
        default:
          n(o, "UNEXPECTED_TOKEN", `Unexpected ${c} at node end`);
      }
      t += l.length;
    }
  }
  return { comment: s, offset: t };
}
const qa = "Block collections are not allowed within flow collections",
  Ha = (e) => e && (e.type === "block-map" || e.type === "block-seq");
function Gh({ composeNode: e, composeEmptyNode: t }, r, n, s, a) {
  var y;
  const i = n.start.source === "{",
    o = i ? "flow map" : "flow sequence",
    l = (a == null ? void 0 : a.nodeClass) ?? (i ? Ut : Kr),
    c = new l(r.schema);
  c.flow = !0;
  const u = r.atRoot;
  (u && (r.atRoot = !1), r.atKey && (r.atKey = !1));
  let h = n.offset + n.start.source.length;
  for (let g = 0; g < n.items.length; ++g) {
    const x = n.items[g],
      { start: v, key: A, sep: S, value: w } = x,
      k = An(v, {
        flow: o,
        indicator: "explicit-key-ind",
        next: A ?? (S == null ? void 0 : S[0]),
        offset: h,
        onError: s,
        parentIndent: n.indent,
        startOnNewline: !1,
      });
    if (!k.found) {
      if (!k.anchor && !k.tag && !S && !w) {
        (g === 0 && k.comma
          ? s(k.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${o}`)
          : g < n.items.length - 1 &&
            s(k.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${o}`),
          k.comment &&
            (c.comment
              ? (c.comment +=
                  `
` + k.comment)
              : (c.comment = k.comment)),
          (h = k.end));
        continue;
      }
      !i &&
        r.options.strict &&
        ts(A) &&
        s(
          A,
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys of flow sequence pairs need to be on a single line",
        );
    }
    if (g === 0)
      k.comma && s(k.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${o}`);
    else if (
      (k.comma || s(k.start, "MISSING_CHAR", `Missing , between ${o} items`),
      k.comment)
    ) {
      let N = "";
      e: for (const j of v)
        switch (j.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            N = j.source.substring(1);
            break e;
          default:
            break e;
        }
      if (N) {
        let j = c.items[c.items.length - 1];
        (et(j) && (j = j.value ?? j.key),
          j.comment
            ? (j.comment +=
                `
` + N)
            : (j.comment = N),
          (k.comment = k.comment.substring(N.length + 1)));
      }
    }
    if (!i && !S && !k.found) {
      const N = w ? e(r, w, k, s) : t(r, k.end, S, null, k, s);
      (c.items.push(N),
        (h = N.range[2]),
        Ha(w) && s(N.range, "BLOCK_IN_FLOW", qa));
    } else {
      r.atKey = !0;
      const N = k.end,
        j = A ? e(r, A, k, s) : t(r, N, v, null, k, s);
      (Ha(A) && s(j.range, "BLOCK_IN_FLOW", qa), (r.atKey = !1));
      const E = An(S ?? [], {
        flow: o,
        indicator: "map-value-ind",
        next: w,
        offset: j.range[2],
        onError: s,
        parentIndent: n.indent,
        startOnNewline: !1,
      });
      if (E.found) {
        if (!i && !k.found && r.options.strict) {
          if (S)
            for (const q of S) {
              if (q === E.found) break;
              if (q.type === "newline") {
                s(
                  q,
                  "MULTILINE_IMPLICIT_KEY",
                  "Implicit keys of flow sequence pairs need to be on a single line",
                );
                break;
              }
            }
          k.start < E.found.offset - 1024 &&
            s(
              E.found,
              "KEY_OVER_1024_CHARS",
              "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key",
            );
        }
      } else
        w &&
          ("source" in w && ((y = w.source) == null ? void 0 : y[0]) === ":"
            ? s(w, "MISSING_CHAR", `Missing space after : in ${o}`)
            : s(E.start, "MISSING_CHAR", `Missing , or : between ${o} items`));
      const L = w ? e(r, w, E, s) : E.found ? t(r, E.end, S, null, E, s) : null;
      L
        ? Ha(w) && s(L.range, "BLOCK_IN_FLOW", qa)
        : E.comment &&
          (j.comment
            ? (j.comment +=
                `
` + E.comment)
            : (j.comment = E.comment));
      const T = new Ct(j, L);
      if ((r.options.keepSourceTokens && (T.srcToken = x), i)) {
        const q = c;
        (cf(r, q.items, j) && s(N, "DUPLICATE_KEY", "Map keys must be unique"),
          q.items.push(T));
      } else {
        const q = new Ut(r.schema);
        ((q.flow = !0), q.items.push(T));
        const _ = (L ?? j).range;
        ((q.range = [j.range[0], _[1], _[2]]), c.items.push(q));
      }
      h = L ? L.range[2] : E.end;
    }
  }
  const p = i ? "}" : "]",
    [d, ...b] = n.end;
  let m = h;
  if ((d == null ? void 0 : d.source) === p) m = d.offset + d.source.length;
  else {
    const g = o[0].toUpperCase() + o.substring(1),
      x = u
        ? `${g} must end with a ${p}`
        : `${g} in block collection must be sufficiently indented and end with a ${p}`;
    (s(h, u ? "MISSING_CHAR" : "BAD_INDENT", x),
      d && d.source.length !== 1 && b.unshift(d));
  }
  if (b.length > 0) {
    const g = ls(b, m, r.options.strict, s);
    (g.comment &&
      (c.comment
        ? (c.comment +=
            `
` + g.comment)
        : (c.comment = g.comment)),
      (c.range = [n.offset, m, g.offset]));
  } else c.range = [n.offset, m, m];
  return c;
}
function za(e, t, r, n, s, a) {
  const i =
      r.type === "block-map"
        ? Kh(e, t, r, n, a)
        : r.type === "block-seq"
          ? Wh(e, t, r, n, a)
          : Gh(e, t, r, n, a),
    o = i.constructor;
  return s === "!" || s === o.tagName
    ? ((i.tag = o.tagName), i)
    : (s && (i.tag = s), i);
}
function Jh(e, t, r, n, s) {
  var p;
  const a = n.tag,
    i = a
      ? t.directives.tagName(a.source, (d) => s(a, "TAG_RESOLVE_FAILED", d))
      : null;
  if (r.type === "block-seq") {
    const { anchor: d, newlineAfterProp: b } = n,
      m = d && a ? (d.offset > a.offset ? d : a) : (d ?? a);
    m &&
      (!b || b.offset < m.offset) &&
      s(m, "MISSING_CHAR", "Missing newline after block sequence props");
  }
  const o =
    r.type === "block-map"
      ? "map"
      : r.type === "block-seq"
        ? "seq"
        : r.start.source === "{"
          ? "map"
          : "seq";
  if (
    !a ||
    !i ||
    i === "!" ||
    (i === Ut.tagName && o === "map") ||
    (i === Kr.tagName && o === "seq")
  )
    return za(e, t, r, s, i);
  let l = t.schema.tags.find((d) => d.tag === i && d.collection === o);
  if (!l) {
    const d = t.schema.knownTags[i];
    if ((d == null ? void 0 : d.collection) === o)
      (t.schema.tags.push(Object.assign({}, d, { default: !1 })), (l = d));
    else
      return (
        d
          ? s(
              a,
              "BAD_COLLECTION_TYPE",
              `${d.tag} used for ${o} collection, but expects ${d.collection ?? "scalar"}`,
              !0,
            )
          : s(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${i}`, !0),
        za(e, t, r, s, i)
      );
  }
  const c = za(e, t, r, s, i, l),
    u =
      ((p = l.resolve) == null
        ? void 0
        : p.call(l, c, (d) => s(a, "TAG_RESOLVE_FAILED", d), t.options)) ?? c,
    h = $e(u) ? u : new oe(u);
  return (
    (h.range = c.range),
    (h.tag = i),
    l != null && l.format && (h.format = l.format),
    h
  );
}
function Vh(e, t, r) {
  const n = t.offset,
    s = Yh(t, e.options.strict, r);
  if (!s) return { value: "", type: null, comment: "", range: [n, n, n] };
  const a = s.mode === ">" ? oe.BLOCK_FOLDED : oe.BLOCK_LITERAL,
    i = t.source ? Xh(t.source) : [];
  let o = i.length;
  for (let m = i.length - 1; m >= 0; --m) {
    const y = i[m][1];
    if (y === "" || y === "\r") o = m;
    else break;
  }
  if (o === 0) {
    const m =
      s.chomp === "+" && i.length > 0
        ? `
`.repeat(Math.max(1, i.length - 1))
        : "";
    let y = n + s.length;
    return (
      t.source && (y += t.source.length),
      { value: m, type: a, comment: s.comment, range: [n, y, y] }
    );
  }
  let l = t.indent + s.indent,
    c = t.offset + s.length,
    u = 0;
  for (let m = 0; m < o; ++m) {
    const [y, g] = i[m];
    if (g === "" || g === "\r")
      s.indent === 0 && y.length > l && (l = y.length);
    else {
      (y.length < l &&
        r(
          c + y.length,
          "MISSING_CHAR",
          "Block scalars with more-indented leading empty lines must use an explicit indentation indicator",
        ),
        s.indent === 0 && (l = y.length),
        (u = m),
        l === 0 &&
          !e.atRoot &&
          r(
            c,
            "BAD_INDENT",
            "Block scalar values in collections must be indented",
          ));
      break;
    }
    c += y.length + g.length + 1;
  }
  for (let m = i.length - 1; m >= o; --m) i[m][0].length > l && (o = m + 1);
  let h = "",
    p = "",
    d = !1;
  for (let m = 0; m < u; ++m)
    h +=
      i[m][0].slice(l) +
      `
`;
  for (let m = u; m < o; ++m) {
    let [y, g] = i[m];
    c += y.length + g.length + 1;
    const x = g[g.length - 1] === "\r";
    if ((x && (g = g.slice(0, -1)), g && y.length < l)) {
      const A = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
      (r(c - g.length - (x ? 2 : 1), "BAD_INDENT", A), (y = ""));
    }
    a === oe.BLOCK_LITERAL
      ? ((h += p + y.slice(l) + g),
        (p = `
`))
      : y.length > l || g[0] === "	"
        ? (p === " "
            ? (p = `
`)
            : !d &&
              p ===
                `
` &&
              (p = `

`),
          (h += p + y.slice(l) + g),
          (p = `
`),
          (d = !0))
        : g === ""
          ? p ===
            `
`
            ? (h += `
`)
            : (p = `
`)
          : ((h += p + g), (p = " "), (d = !1));
  }
  switch (s.chomp) {
    case "-":
      break;
    case "+":
      for (let m = o; m < i.length; ++m)
        h +=
          `
` + i[m][0].slice(l);
      h[h.length - 1] !==
        `
` &&
        (h += `
`);
      break;
    default:
      h += `
`;
  }
  const b = n + s.length + t.source.length;
  return { value: h, type: a, comment: s.comment, range: [n, b, b] };
}
function Yh({ offset: e, props: t }, r, n) {
  if (t[0].type !== "block-scalar-header")
    return (n(t[0], "IMPOSSIBLE", "Block scalar header not found"), null);
  const { source: s } = t[0],
    a = s[0];
  let i = 0,
    o = "",
    l = -1;
  for (let p = 1; p < s.length; ++p) {
    const d = s[p];
    if (!o && (d === "-" || d === "+")) o = d;
    else {
      const b = Number(d);
      !i && b ? (i = b) : l === -1 && (l = e + p);
    }
  }
  l !== -1 &&
    n(
      l,
      "UNEXPECTED_TOKEN",
      `Block scalar header includes extra characters: ${s}`,
    );
  let c = !1,
    u = "",
    h = s.length;
  for (let p = 1; p < t.length; ++p) {
    const d = t[p];
    switch (d.type) {
      case "space":
        c = !0;
      case "newline":
        h += d.source.length;
        break;
      case "comment":
        (r &&
          !c &&
          n(
            d,
            "MISSING_CHAR",
            "Comments must be separated from other tokens by white space characters",
          ),
          (h += d.source.length),
          (u = d.source.substring(1)));
        break;
      case "error":
        (n(d, "UNEXPECTED_TOKEN", d.message), (h += d.source.length));
        break;
      default: {
        const b = `Unexpected token in block scalar header: ${d.type}`;
        n(d, "UNEXPECTED_TOKEN", b);
        const m = d.source;
        m && typeof m == "string" && (h += m.length);
      }
    }
  }
  return { mode: a, indent: i, chomp: o, comment: u, length: h };
}
function Xh(e) {
  const t = e.split(/\n( *)/),
    r = t[0],
    n = r.match(/^( *)/),
    a = [n != null && n[1] ? [n[1], r.slice(n[1].length)] : ["", r]];
  for (let i = 1; i < t.length; i += 2) a.push([t[i], t[i + 1]]);
  return a;
}
function Zh(e, t, r) {
  const { offset: n, type: s, source: a, end: i } = e;
  let o, l;
  const c = (p, d, b) => r(n + p, d, b);
  switch (s) {
    case "scalar":
      ((o = oe.PLAIN), (l = Qh(a, c)));
      break;
    case "single-quoted-scalar":
      ((o = oe.QUOTE_SINGLE), (l = $h(a, c)));
      break;
    case "double-quoted-scalar":
      ((o = oe.QUOTE_DOUBLE), (l = ep(a, c)));
      break;
    default:
      return (
        r(
          e,
          "UNEXPECTED_TOKEN",
          `Expected a flow scalar value, but found: ${s}`,
        ),
        {
          value: "",
          type: null,
          comment: "",
          range: [n, n + a.length, n + a.length],
        }
      );
  }
  const u = n + a.length,
    h = ls(i, u, t, r);
  return { value: l, type: o, comment: h.comment, range: [n, u, h.offset] };
}
function Qh(e, t) {
  let r = "";
  switch (e[0]) {
    case "	":
      r = "a tab character";
      break;
    case ",":
      r = "flow indicator character ,";
      break;
    case "%":
      r = "directive indicator character %";
      break;
    case "|":
    case ">": {
      r = `block scalar indicator ${e[0]}`;
      break;
    }
    case "@":
    case "`": {
      r = `reserved character ${e[0]}`;
      break;
    }
  }
  return (
    r && t(0, "BAD_SCALAR_START", `Plain value cannot start with ${r}`),
    ff(e)
  );
}
function $h(e, t) {
  return (
    (e[e.length - 1] !== "'" || e.length === 1) &&
      t(e.length, "MISSING_CHAR", "Missing closing 'quote"),
    ff(e.slice(1, -1)).replace(/''/g, "'")
  );
}
function ff(e) {
  let t, r;
  try {
    ((t = new RegExp(
      `(.*?)(?<![ 	])[ 	]*\r?
`,
      "sy",
    )),
      (r = new RegExp(
        `[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,
        "sy",
      )));
  } catch {
    ((t = /(.*?)[ \t]*\r?\n/sy), (r = /[ \t]*(.*?)[ \t]*\r?\n/sy));
  }
  let n = t.exec(e);
  if (!n) return e;
  let s = n[1],
    a = " ",
    i = t.lastIndex;
  for (r.lastIndex = i; (n = r.exec(e));)
    (n[1] === ""
      ? a ===
        `
`
        ? (s += a)
        : (a = `
`)
      : ((s += a + n[1]), (a = " ")),
      (i = r.lastIndex));
  const o = /[ \t]*(.*)/sy;
  return (
    (o.lastIndex = i),
    (n = o.exec(e)),
    s + a + ((n == null ? void 0 : n[1]) ?? "")
  );
}
function ep(e, t) {
  let r = "";
  for (let n = 1; n < e.length - 1; ++n) {
    const s = e[n];
    if (!(
      s === "\r" &&
      e[n + 1] ===
        `
`
    ))
      if (
        s ===
        `
`
      ) {
        const { fold: a, offset: i } = tp(e, n);
        ((r += a), (n = i));
      } else if (s === "\\") {
        let a = e[++n];
        const i = rp[a];
        if (i) r += i;
        else if (
          a ===
          `
`
        )
          for (a = e[n + 1]; a === " " || a === "	";) a = e[++n + 1];
        else if (
          a === "\r" &&
          e[n + 1] ===
            `
`
        )
          for (a = e[++n + 1]; a === " " || a === "	";) a = e[++n + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const o = a === "x" ? 2 : a === "u" ? 4 : 8;
          ((r += np(e, n + 1, o, t)), (n += o));
        } else {
          const o = e.substr(n - 1, 2);
          (t(n - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${o}`), (r += o));
        }
      } else if (s === " " || s === "	") {
        const a = n;
        let i = e[n + 1];
        for (; i === " " || i === "	";) i = e[++n + 1];
        i !==
          `
` &&
          !(
            i === "\r" &&
            e[n + 2] ===
              `
`
          ) &&
          (r += n > a ? e.slice(a, n + 1) : s);
      } else r += s;
  }
  return (
    (e[e.length - 1] !== '"' || e.length === 1) &&
      t(e.length, "MISSING_CHAR", 'Missing closing "quote'),
    r
  );
}
function tp(e, t) {
  let r = "",
    n = e[t + 1];
  for (
    ;
    (n === " " ||
      n === "	" ||
      n ===
        `
` ||
      n === "\r") &&
    !(
      n === "\r" &&
      e[t + 2] !==
        `
`
    );
  )
    (n ===
      `
` &&
      (r += `
`),
      (t += 1),
      (n = e[t + 1]));
  return (r || (r = " "), { fold: r, offset: t });
}
const rp = {
  0: "\0",
  a: "\x07",
  b: "\b",
  e: "\x1B",
  f: "\f",
  n: `
`,
  r: "\r",
  t: "	",
  v: "\v",
  N: "",
  _: " ",
  L: "\u2028",
  P: "\u2029",
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	",
};
function np(e, t, r, n) {
  const s = e.substr(t, r),
    i = s.length === r && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
  try {
    return String.fromCodePoint(i);
  } catch {
    const o = e.substr(t - 2, r + 2);
    return (n(t - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${o}`), o);
  }
}
function df(e, t, r, n) {
  const {
      value: s,
      type: a,
      comment: i,
      range: o,
    } = t.type === "block-scalar" ? Vh(e, t, n) : Zh(t, e.options.strict, n),
    l = r
      ? e.directives.tagName(r.source, (h) => n(r, "TAG_RESOLVE_FAILED", h))
      : null;
  let c;
  e.options.stringKeys && e.atKey
    ? (c = e.schema[dr])
    : l
      ? (c = sp(e.schema, s, l, r, n))
      : t.type === "scalar"
        ? (c = ap(e, s, t, n))
        : (c = e.schema[dr]);
  let u;
  try {
    const h = c.resolve(
      s,
      (p) => n(r ?? t, "TAG_RESOLVE_FAILED", p),
      e.options,
    );
    u = Fe(h) ? h : new oe(h);
  } catch (h) {
    const p = h instanceof Error ? h.message : String(h);
    (n(r ?? t, "TAG_RESOLVE_FAILED", p), (u = new oe(s)));
  }
  return (
    (u.range = o),
    (u.source = s),
    a && (u.type = a),
    l && (u.tag = l),
    c.format && (u.format = c.format),
    i && (u.comment = i),
    u
  );
}
function sp(e, t, r, n, s) {
  var o;
  if (r === "!") return e[dr];
  const a = [];
  for (const l of e.tags)
    if (!l.collection && l.tag === r)
      if (l.default && l.test) a.push(l);
      else return l;
  for (const l of a) if ((o = l.test) != null && o.test(t)) return l;
  const i = e.knownTags[r];
  return i && !i.collection
    ? (e.tags.push(Object.assign({}, i, { default: !1, test: void 0 })), i)
    : (s(
        n,
        "TAG_RESOLVE_FAILED",
        `Unresolved tag: ${r}`,
        r !== "tag:yaml.org,2002:str",
      ),
      e[dr]);
}
function ap({ atKey: e, directives: t, schema: r }, n, s, a) {
  const i =
    r.tags.find((o) => {
      var l;
      return (
        (o.default === !0 || (e && o.default === "key")) &&
        ((l = o.test) == null ? void 0 : l.test(n))
      );
    }) || r[dr];
  if (r.compat) {
    const o =
      r.compat.find((l) => {
        var c;
        return l.default && ((c = l.test) == null ? void 0 : c.test(n));
      }) ?? r[dr];
    if (i.tag !== o.tag) {
      const l = t.tagString(i.tag),
        c = t.tagString(o.tag),
        u = `Value may be parsed as either ${l} or ${c}`;
      a(s, "TAG_RESOLVE_FAILED", u, !0);
    }
  }
  return i;
}
function ip(e, t, r) {
  if (t) {
    r ?? (r = t.length);
    for (let n = r - 1; n >= 0; --n) {
      let s = t[n];
      switch (s.type) {
        case "space":
        case "comment":
        case "newline":
          e -= s.source.length;
          continue;
      }
      for (s = t[++n]; (s == null ? void 0 : s.type) === "space";)
        ((e += s.source.length), (s = t[++n]));
      break;
    }
  }
  return e;
}
const op = { composeNode: uf, composeEmptyNode: mo };
function uf(e, t, r, n) {
  const s = e.atKey,
    { spaceBefore: a, comment: i, anchor: o, tag: l } = r;
  let c,
    u = !0;
  switch (t.type) {
    case "alias":
      ((c = lp(e, t, n)),
        (o || l) &&
          n(t, "ALIAS_PROPS", "An alias node must not specify any properties"));
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      ((c = df(e, t, l, n)), o && (c.anchor = o.source.substring(1)));
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        ((c = Jh(op, e, t, r, n)), o && (c.anchor = o.source.substring(1)));
      } catch (h) {
        const p = h instanceof Error ? h.message : String(h);
        n(t, "RESOURCE_EXHAUSTION", p);
      }
      break;
    default: {
      const h =
        t.type === "error" ? t.message : `Unsupported token (type: ${t.type})`;
      (n(t, "UNEXPECTED_TOKEN", h), (u = !1));
    }
  }
  return (
    c ?? (c = mo(e, t.offset, void 0, null, r, n)),
    o &&
      c.anchor === "" &&
      n(o, "BAD_ALIAS", "Anchor cannot be an empty string"),
    s &&
      e.options.stringKeys &&
      (!Fe(c) ||
        typeof c.value != "string" ||
        (c.tag && c.tag !== "tag:yaml.org,2002:str")) &&
      n(l ?? t, "NON_STRING_KEY", "With stringKeys, all keys must be strings"),
    a && (c.spaceBefore = !0),
    i &&
      (t.type === "scalar" && t.source === ""
        ? (c.comment = i)
        : (c.commentBefore = i)),
    e.options.keepSourceTokens && u && (c.srcToken = t),
    c
  );
}
function mo(
  e,
  t,
  r,
  n,
  { spaceBefore: s, comment: a, anchor: i, tag: o, end: l },
  c,
) {
  const u = { type: "scalar", offset: ip(t, r, n), indent: -1, source: "" },
    h = df(e, u, o, c);
  return (
    i &&
      ((h.anchor = i.source.substring(1)),
      h.anchor === "" && c(i, "BAD_ALIAS", "Anchor cannot be an empty string")),
    s && (h.spaceBefore = !0),
    a && ((h.comment = a), (h.range[2] = l)),
    h
  );
}
function lp({ options: e }, { offset: t, source: r, end: n }, s) {
  const a = new ro(r.substring(1));
  (a.source === "" && s(t, "BAD_ALIAS", "Alias cannot be an empty string"),
    a.source.endsWith(":") &&
      s(t + r.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0));
  const i = t + r.length,
    o = ls(n, i, e.strict, s);
  return (
    (a.range = [t, i, o.offset]),
    o.comment && (a.comment = o.comment),
    a
  );
}
function cp(e, t, { offset: r, start: n, value: s, end: a }, i) {
  const o = Object.assign({ _directives: t }, e),
    l = new va(void 0, o),
    c = {
      atKey: !1,
      atRoot: !0,
      directives: l.directives,
      options: l.options,
      schema: l.schema,
    },
    u = An(n, {
      indicator: "doc-start",
      next: s ?? (a == null ? void 0 : a[0]),
      offset: r,
      onError: i,
      parentIndent: 0,
      startOnNewline: !0,
    });
  (u.found &&
    ((l.directives.docStart = !0),
    s &&
      (s.type === "block-map" || s.type === "block-seq") &&
      !u.hasNewline &&
      i(
        u.end,
        "MISSING_CHAR",
        "Block collection cannot start on same line with directives-end marker",
      )),
    (l.contents = s ? uf(c, s, u, i) : mo(c, u.end, n, null, u, i)));
  const h = l.contents.range[2],
    p = ls(a, h, !1, i);
  return (
    p.comment && (l.comment = p.comment),
    (l.range = [r, h, p.offset]),
    l
  );
}
function Fn(e) {
  if (typeof e == "number") return [e, e + 1];
  if (Array.isArray(e)) return e.length === 2 ? e : [e[0], e[1]];
  const { offset: t, source: r } = e;
  return [t, t + (typeof r == "string" ? r.length : 1)];
}
function il(e) {
  var s;
  let t = "",
    r = !1,
    n = !1;
  for (let a = 0; a < e.length; ++a) {
    const i = e[a];
    switch (i[0]) {
      case "#":
        ((t +=
          (t === ""
            ? ""
            : n
              ? `

`
              : `
`) + (i.substring(1) || " ")),
          (r = !0),
          (n = !1));
        break;
      case "%":
        (((s = e[a + 1]) == null ? void 0 : s[0]) !== "#" && (a += 1),
          (r = !1));
        break;
      default:
        (r || (n = !0), (r = !1));
    }
  }
  return { comment: t, afterEmptyLine: n };
}
class fp {
  constructor(t = {}) {
    ((this.doc = null),
      (this.atDirectives = !1),
      (this.prelude = []),
      (this.errors = []),
      (this.warnings = []),
      (this.onError = (r, n, s, a) => {
        const i = Fn(r);
        a
          ? this.warnings.push(new zh(i, n, s))
          : this.errors.push(new zn(i, n, s));
      }),
      (this.directives = new wt({ version: t.version || "1.2" })),
      (this.options = t));
  }
  decorate(t, r) {
    const { comment: n, afterEmptyLine: s } = il(this.prelude);
    if (n) {
      const a = t.contents;
      if (r)
        t.comment = t.comment
          ? `${t.comment}
${n}`
          : n;
      else if (s || t.directives.docStart || !a) t.commentBefore = n;
      else if (Qe(a) && !a.flow && a.items.length > 0) {
        let i = a.items[0];
        et(i) && (i = i.key);
        const o = i.commentBefore;
        i.commentBefore = o
          ? `${n}
${o}`
          : n;
      } else {
        const i = a.commentBefore;
        a.commentBefore = i
          ? `${n}
${i}`
          : n;
      }
    }
    if (r) {
      for (let a = 0; a < this.errors.length; ++a)
        t.errors.push(this.errors[a]);
      for (let a = 0; a < this.warnings.length; ++a)
        t.warnings.push(this.warnings[a]);
    } else ((t.errors = this.errors), (t.warnings = this.warnings));
    ((this.prelude = []), (this.errors = []), (this.warnings = []));
  }
  streamInfo() {
    return {
      comment: il(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings,
    };
  }
  *compose(t, r = !1, n = -1) {
    for (const s of t) yield* this.next(s);
    yield* this.end(r, n);
  }
  *next(t) {
    switch (t.type) {
      case "directive":
        (this.directives.add(t.source, (r, n, s) => {
          const a = Fn(t);
          ((a[0] += r), this.onError(a, "BAD_DIRECTIVE", n, s));
        }),
          this.prelude.push(t.source),
          (this.atDirectives = !0));
        break;
      case "document": {
        const r = cp(this.options, this.directives, t, this.onError);
        (this.atDirectives &&
          !r.directives.docStart &&
          this.onError(
            t,
            "MISSING_CHAR",
            "Missing directives-end/doc-start indicator line",
          ),
          this.decorate(r, !1),
          this.doc && (yield this.doc),
          (this.doc = r),
          (this.atDirectives = !1));
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(t.source);
        break;
      case "error": {
        const r = t.source
            ? `${t.message}: ${JSON.stringify(t.source)}`
            : t.message,
          n = new zn(Fn(t), "UNEXPECTED_TOKEN", r);
        this.atDirectives || !this.doc
          ? this.errors.push(n)
          : this.doc.errors.push(n);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const n = "Unexpected doc-end without preceding document";
          this.errors.push(new zn(Fn(t), "UNEXPECTED_TOKEN", n));
          break;
        }
        this.doc.directives.docEnd = !0;
        const r = ls(
          t.end,
          t.offset + t.source.length,
          this.doc.options.strict,
          this.onError,
        );
        if ((this.decorate(this.doc, !0), r.comment)) {
          const n = this.doc.comment;
          this.doc.comment = n
            ? `${n}
${r.comment}`
            : r.comment;
        }
        this.doc.range[2] = r.offset;
        break;
      }
      default:
        this.errors.push(
          new zn(Fn(t), "UNEXPECTED_TOKEN", `Unsupported token ${t.type}`),
        );
    }
  }
  *end(t = !1, r = -1) {
    if (this.doc)
      (this.decorate(this.doc, !0), yield this.doc, (this.doc = null));
    else if (t) {
      const n = Object.assign({ _directives: this.directives }, this.options),
        s = new va(void 0, n);
      (this.atDirectives &&
        this.onError(
          r,
          "MISSING_CHAR",
          "Missing directives-end indicator line",
        ),
        (s.range = [0, r, r]),
        this.decorate(s, !1),
        yield s);
    }
  }
}
const hf = "\uFEFF",
  pf = "",
  mf = "",
  Ai = "";
function dp(e) {
  switch (e) {
    case hf:
      return "byte-order-mark";
    case pf:
      return "doc-mode";
    case mf:
      return "flow-error-end";
    case Ai:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (e[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}
function Yt(e) {
  switch (e) {
    case void 0:
    case " ":
    case `
`:
    case "\r":
    case "	":
      return !0;
    default:
      return !1;
  }
}
const ol = new Set("0123456789ABCDEFabcdef"),
  up = new Set(
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()",
  ),
  Es = new Set(",[]{}"),
  hp = new Set(` ,[]{}
\r	`),
  Ka = (e) => !e || hp.has(e);
class pp {
  constructor() {
    ((this.atEnd = !1),
      (this.blockScalarIndent = -1),
      (this.blockScalarKeep = !1),
      (this.buffer = ""),
      (this.flowKey = !1),
      (this.flowLevel = 0),
      (this.indentNext = 0),
      (this.indentValue = 0),
      (this.lineEndPos = null),
      (this.next = null),
      (this.pos = 0));
  }
  *lex(t, r = !1) {
    if (t) {
      if (typeof t != "string") throw TypeError("source is not a string");
      ((this.buffer = this.buffer ? this.buffer + t : t),
        (this.lineEndPos = null));
    }
    this.atEnd = !r;
    let n = this.next ?? "stream";
    for (; n && (r || this.hasChars(1));) n = yield* this.parseNext(n);
  }
  atLineEnd() {
    let t = this.pos,
      r = this.buffer[t];
    for (; r === " " || r === "	";) r = this.buffer[++t];
    return !r ||
      r === "#" ||
      r ===
        `
`
      ? !0
      : r === "\r"
        ? this.buffer[t + 1] ===
          `
`
        : !1;
  }
  charAt(t) {
    return this.buffer[this.pos + t];
  }
  continueScalar(t) {
    let r = this.buffer[t];
    if (this.indentNext > 0) {
      let n = 0;
      for (; r === " ";) r = this.buffer[++n + t];
      if (r === "\r") {
        const s = this.buffer[n + t + 1];
        if (
          s ===
            `
` ||
          (!s && !this.atEnd)
        )
          return t + n + 1;
      }
      return r ===
        `
` ||
        n >= this.indentNext ||
        (!r && !this.atEnd)
        ? t + n
        : -1;
    }
    if (r === "-" || r === ".") {
      const n = this.buffer.substr(t, 3);
      if ((n === "---" || n === "...") && Yt(this.buffer[t + 3])) return -1;
    }
    return t;
  }
  getLine() {
    let t = this.lineEndPos;
    return (
      (typeof t != "number" || (t !== -1 && t < this.pos)) &&
        ((t = this.buffer.indexOf(
          `
`,
          this.pos,
        )),
        (this.lineEndPos = t)),
      t === -1
        ? this.atEnd
          ? this.buffer.substring(this.pos)
          : null
        : (this.buffer[t - 1] === "\r" && (t -= 1),
          this.buffer.substring(this.pos, t))
    );
  }
  hasChars(t) {
    return this.pos + t <= this.buffer.length;
  }
  setNext(t) {
    return (
      (this.buffer = this.buffer.substring(this.pos)),
      (this.pos = 0),
      (this.lineEndPos = null),
      (this.next = t),
      null
    );
  }
  peek(t) {
    return this.buffer.substr(this.pos, t);
  }
  *parseNext(t) {
    switch (t) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let t = this.getLine();
    if (t === null) return this.setNext("stream");
    if (
      (t[0] === hf && (yield* this.pushCount(1), (t = t.substring(1))),
      t[0] === "%")
    ) {
      let r = t.length,
        n = t.indexOf("#");
      for (; n !== -1;) {
        const a = t[n - 1];
        if (a === " " || a === "	") {
          r = n - 1;
          break;
        } else n = t.indexOf("#", n + 1);
      }
      for (;;) {
        const a = t[r - 1];
        if (a === " " || a === "	") r -= 1;
        else break;
      }
      const s = (yield* this.pushCount(r)) + (yield* this.pushSpaces(!0));
      return (
        yield* this.pushCount(t.length - s),
        this.pushNewline(),
        "stream"
      );
    }
    if (this.atLineEnd()) {
      const r = yield* this.pushSpaces(!0);
      return (
        yield* this.pushCount(t.length - r),
        yield* this.pushNewline(),
        "stream"
      );
    }
    return (yield pf, yield* this.parseLineStart());
  }
  *parseLineStart() {
    const t = this.charAt(0);
    if (!t && !this.atEnd) return this.setNext("line-start");
    if (t === "-" || t === ".") {
      if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
      const r = this.peek(3);
      if ((r === "---" || r === "...") && Yt(this.charAt(3)))
        return (
          yield* this.pushCount(3),
          (this.indentValue = 0),
          (this.indentNext = 0),
          r === "---" ? "doc" : "stream"
        );
    }
    return (
      (this.indentValue = yield* this.pushSpaces(!1)),
      this.indentNext > this.indentValue &&
        !Yt(this.charAt(1)) &&
        (this.indentNext = this.indentValue),
      yield* this.parseBlockStart()
    );
  }
  *parseBlockStart() {
    const [t, r] = this.peek(2);
    if (!r && !this.atEnd) return this.setNext("block-start");
    if ((t === "-" || t === "?" || t === ":") && Yt(r)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
      return (
        (this.indentNext = this.indentValue + 1),
        (this.indentValue += n),
        "block-start"
      );
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(!0);
    const t = this.getLine();
    if (t === null) return this.setNext("doc");
    let r = yield* this.pushIndicators();
    switch (t[r]) {
      case "#":
        yield* this.pushCount(t.length - r);
      case void 0:
        return (yield* this.pushNewline(), yield* this.parseLineStart());
      case "{":
      case "[":
        return (
          yield* this.pushCount(1),
          (this.flowKey = !1),
          (this.flowLevel = 1),
          "flow"
        );
      case "}":
      case "]":
        return (yield* this.pushCount(1), "doc");
      case "*":
        return (yield* this.pushUntil(Ka), "doc");
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        return (
          (r += yield* this.parseBlockScalarHeader()),
          (r += yield* this.pushSpaces(!0)),
          yield* this.pushCount(t.length - r),
          yield* this.pushNewline(),
          yield* this.parseBlockScalar()
        );
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let t,
      r,
      n = -1;
    do
      ((t = yield* this.pushNewline()),
        t > 0
          ? ((r = yield* this.pushSpaces(!1)), (this.indentValue = n = r))
          : (r = 0),
        (r += yield* this.pushSpaces(!0)));
    while (t + r > 0);
    const s = this.getLine();
    if (s === null) return this.setNext("flow");
    if (
      ((n !== -1 && n < this.indentNext && s[0] !== "#") ||
        (n === 0 &&
          (s.startsWith("---") || s.startsWith("...")) &&
          Yt(s[3]))) &&
      !(
        n === this.indentNext - 1 &&
        this.flowLevel === 1 &&
        (s[0] === "]" || s[0] === "}")
      )
    )
      return ((this.flowLevel = 0), yield mf, yield* this.parseLineStart());
    let a = 0;
    for (; s[a] === ",";)
      ((a += yield* this.pushCount(1)),
        (a += yield* this.pushSpaces(!0)),
        (this.flowKey = !1));
    switch (((a += yield* this.pushIndicators()), s[a])) {
      case void 0:
        return "flow";
      case "#":
        return (yield* this.pushCount(s.length - a), "flow");
      case "{":
      case "[":
        return (
          yield* this.pushCount(1),
          (this.flowKey = !1),
          (this.flowLevel += 1),
          "flow"
        );
      case "}":
      case "]":
        return (
          yield* this.pushCount(1),
          (this.flowKey = !0),
          (this.flowLevel -= 1),
          this.flowLevel ? "flow" : "doc"
        );
      case "*":
        return (yield* this.pushUntil(Ka), "flow");
      case '"':
      case "'":
        return ((this.flowKey = !0), yield* this.parseQuotedScalar());
      case ":": {
        const i = this.charAt(1);
        if (this.flowKey || Yt(i) || i === ",")
          return (
            (this.flowKey = !1),
            yield* this.pushCount(1),
            yield* this.pushSpaces(!0),
            "flow"
          );
      }
      default:
        return ((this.flowKey = !1), yield* this.parsePlainScalar());
    }
  }
  *parseQuotedScalar() {
    const t = this.charAt(0);
    let r = this.buffer.indexOf(t, this.pos + 1);
    if (t === "'")
      for (; r !== -1 && this.buffer[r + 1] === "'";)
        r = this.buffer.indexOf("'", r + 2);
    else
      for (; r !== -1;) {
        let a = 0;
        for (; this.buffer[r - 1 - a] === "\\";) a += 1;
        if (a % 2 === 0) break;
        r = this.buffer.indexOf('"', r + 1);
      }
    const n = this.buffer.substring(0, r);
    let s = n.indexOf(
      `
`,
      this.pos,
    );
    if (s !== -1) {
      for (; s !== -1;) {
        const a = this.continueScalar(s + 1);
        if (a === -1) break;
        s = n.indexOf(
          `
`,
          a,
        );
      }
      s !== -1 && (r = s - (n[s - 1] === "\r" ? 2 : 1));
    }
    if (r === -1) {
      if (!this.atEnd) return this.setNext("quoted-scalar");
      r = this.buffer.length;
    }
    return (
      yield* this.pushToIndex(r + 1, !1),
      this.flowLevel ? "flow" : "doc"
    );
  }
  *parseBlockScalarHeader() {
    ((this.blockScalarIndent = -1), (this.blockScalarKeep = !1));
    let t = this.pos;
    for (;;) {
      const r = this.buffer[++t];
      if (r === "+") this.blockScalarKeep = !0;
      else if (r > "0" && r <= "9") this.blockScalarIndent = Number(r) - 1;
      else if (r !== "-") break;
    }
    return yield* this.pushUntil((r) => Yt(r) || r === "#");
  }
  *parseBlockScalar() {
    let t = this.pos - 1,
      r = 0,
      n;
    e: for (let a = this.pos; (n = this.buffer[a]); ++a)
      switch (n) {
        case " ":
          r += 1;
          break;
        case `
`:
          ((t = a), (r = 0));
          break;
        case "\r": {
          const i = this.buffer[a + 1];
          if (!i && !this.atEnd) return this.setNext("block-scalar");
          if (
            i ===
            `
`
          )
            break;
        }
        default:
          break e;
      }
    if (!n && !this.atEnd) return this.setNext("block-scalar");
    if (r >= this.indentNext) {
      this.blockScalarIndent === -1
        ? (this.indentNext = r)
        : (this.indentNext =
            this.blockScalarIndent +
            (this.indentNext === 0 ? 1 : this.indentNext));
      do {
        const a = this.continueScalar(t + 1);
        if (a === -1) break;
        t = this.buffer.indexOf(
          `
`,
          a,
        );
      } while (t !== -1);
      if (t === -1) {
        if (!this.atEnd) return this.setNext("block-scalar");
        t = this.buffer.length;
      }
    }
    let s = t + 1;
    for (n = this.buffer[s]; n === " ";) n = this.buffer[++s];
    if (n === "	") {
      for (
        ;
        n === "	" ||
        n === " " ||
        n === "\r" ||
        n ===
          `
`;
      )
        n = this.buffer[++s];
      t = s - 1;
    } else if (!this.blockScalarKeep)
      do {
        let a = t - 1,
          i = this.buffer[a];
        i === "\r" && (i = this.buffer[--a]);
        const o = a;
        for (; i === " ";) i = this.buffer[--a];
        if (
          i ===
            `
` &&
          a >= this.pos &&
          a + 1 + r > o
        )
          t = a;
        else break;
      } while (!0);
    return (
      yield Ai,
      yield* this.pushToIndex(t + 1, !0),
      yield* this.parseLineStart()
    );
  }
  *parsePlainScalar() {
    const t = this.flowLevel > 0;
    let r = this.pos - 1,
      n = this.pos - 1,
      s;
    for (; (s = this.buffer[++n]);)
      if (s === ":") {
        const a = this.buffer[n + 1];
        if (Yt(a) || (t && Es.has(a))) break;
        r = n;
      } else if (Yt(s)) {
        let a = this.buffer[n + 1];
        if (
          (s === "\r" &&
            (a ===
            `
`
              ? ((n += 1),
                (s = `
`),
                (a = this.buffer[n + 1]))
              : (r = n)),
          a === "#" || (t && Es.has(a)))
        )
          break;
        if (
          s ===
          `
`
        ) {
          const i = this.continueScalar(n + 1);
          if (i === -1) break;
          n = Math.max(n, i - 2);
        }
      } else {
        if (t && Es.has(s)) break;
        r = n;
      }
    return !s && !this.atEnd
      ? this.setNext("plain-scalar")
      : (yield Ai, yield* this.pushToIndex(r + 1, !0), t ? "flow" : "doc");
  }
  *pushCount(t) {
    return t > 0
      ? (yield this.buffer.substr(this.pos, t), (this.pos += t), t)
      : 0;
  }
  *pushToIndex(t, r) {
    const n = this.buffer.slice(this.pos, t);
    return n
      ? (yield n, (this.pos += n.length), n.length)
      : (r && (yield ""), 0);
  }
  *pushIndicators() {
    let t = 0;
    e: for (;;) {
      switch (this.charAt(0)) {
        case "!":
          ((t += yield* this.pushTag()), (t += yield* this.pushSpaces(!0)));
          continue e;
        case "&":
          ((t += yield* this.pushUntil(Ka)), (t += yield* this.pushSpaces(!0)));
          continue e;
        case "-":
        case "?":
        case ":": {
          const r = this.flowLevel > 0,
            n = this.charAt(1);
          if (Yt(n) || (r && Es.has(n))) {
            (r
              ? this.flowKey && (this.flowKey = !1)
              : (this.indentNext = this.indentValue + 1),
              (t += yield* this.pushCount(1)),
              (t += yield* this.pushSpaces(!0)));
            continue e;
          }
        }
      }
      break e;
    }
    return t;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let t = this.pos + 2,
        r = this.buffer[t];
      for (; !Yt(r) && r !== ">";) r = this.buffer[++t];
      return yield* this.pushToIndex(r === ">" ? t + 1 : t, !1);
    } else {
      let t = this.pos + 1,
        r = this.buffer[t];
      for (; r;)
        if (up.has(r)) r = this.buffer[++t];
        else if (
          r === "%" &&
          ol.has(this.buffer[t + 1]) &&
          ol.has(this.buffer[t + 2])
        )
          r = this.buffer[(t += 3)];
        else break;
      return yield* this.pushToIndex(t, !1);
    }
  }
  *pushNewline() {
    const t = this.buffer[this.pos];
    return t ===
      `
`
      ? yield* this.pushCount(1)
      : t === "\r" &&
          this.charAt(1) ===
            `
`
        ? yield* this.pushCount(2)
        : 0;
  }
  *pushSpaces(t) {
    let r = this.pos - 1,
      n;
    do n = this.buffer[++r];
    while (n === " " || (t && n === "	"));
    const s = r - this.pos;
    return (
      s > 0 && (yield this.buffer.substr(this.pos, s), (this.pos = r)),
      s
    );
  }
  *pushUntil(t) {
    let r = this.pos,
      n = this.buffer[r];
    for (; !t(n);) n = this.buffer[++r];
    return yield* this.pushToIndex(r, !1);
  }
}
class mp {
  constructor() {
    ((this.lineStarts = []),
      (this.addNewLine = (t) => this.lineStarts.push(t)),
      (this.linePos = (t) => {
        let r = 0,
          n = this.lineStarts.length;
        for (; r < n;) {
          const a = (r + n) >> 1;
          this.lineStarts[a] < t ? (r = a + 1) : (n = a);
        }
        if (this.lineStarts[r] === t) return { line: r + 1, col: 1 };
        if (r === 0) return { line: 0, col: t };
        const s = this.lineStarts[r - 1];
        return { line: r, col: t - s + 1 };
      }));
  }
}
function Ar(e, t) {
  for (let r = 0; r < e.length; ++r) if (e[r].type === t) return !0;
  return !1;
}
function ll(e) {
  for (let t = 0; t < e.length; ++t)
    switch (e[t].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return t;
    }
  return -1;
}
function gf(e) {
  switch (e == null ? void 0 : e.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return !0;
    default:
      return !1;
  }
}
function js(e) {
  switch (e.type) {
    case "document":
      return e.start;
    case "block-map": {
      const t = e.items[e.items.length - 1];
      return t.sep ?? t.start;
    }
    case "block-seq":
      return e.items[e.items.length - 1].start;
    default:
      return [];
  }
}
function tn(e) {
  var r;
  if (e.length === 0) return [];
  let t = e.length;
  e: for (; --t >= 0;)
    switch (e[t].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break e;
    }
  for (; ((r = e[++t]) == null ? void 0 : r.type) === "space";);
  return e.splice(t, e.length);
}
function Ys(e, t) {
  if (t.length < 1e5) Array.prototype.push.apply(e, t);
  else for (let r = 0; r < t.length; ++r) e.push(t[r]);
}
function cl(e) {
  if (e.start.type === "flow-seq-start")
    for (const t of e.items)
      t.sep &&
        !t.value &&
        !Ar(t.start, "explicit-key-ind") &&
        !Ar(t.sep, "map-value-ind") &&
        (t.key && (t.value = t.key),
        delete t.key,
        gf(t.value)
          ? t.value.end
            ? Ys(t.value.end, t.sep)
            : (t.value.end = t.sep)
          : Ys(t.start, t.sep),
        delete t.sep);
}
class gp {
  constructor(t) {
    ((this.atNewLine = !0),
      (this.atScalar = !1),
      (this.indent = 0),
      (this.offset = 0),
      (this.onKeyLine = !1),
      (this.stack = []),
      (this.source = ""),
      (this.type = ""),
      (this.lexer = new pp()),
      (this.onNewLine = t));
  }
  *parse(t, r = !1) {
    this.onNewLine && this.offset === 0 && this.onNewLine(0);
    for (const n of this.lexer.lex(t, r)) yield* this.next(n);
    r || (yield* this.end());
  }
  *next(t) {
    if (((this.source = t), this.atScalar)) {
      ((this.atScalar = !1), yield* this.step(), (this.offset += t.length));
      return;
    }
    const r = dp(t);
    if (r)
      if (r === "scalar")
        ((this.atNewLine = !1), (this.atScalar = !0), (this.type = "scalar"));
      else {
        switch (((this.type = r), yield* this.step(), r)) {
          case "newline":
            ((this.atNewLine = !0),
              (this.indent = 0),
              this.onNewLine && this.onNewLine(this.offset + t.length));
            break;
          case "space":
            this.atNewLine && t[0] === " " && (this.indent += t.length);
            break;
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
            this.atNewLine && (this.indent += t.length);
            break;
          case "doc-mode":
          case "flow-error-end":
            return;
          default:
            this.atNewLine = !1;
        }
        this.offset += t.length;
      }
    else {
      const n = `Not a YAML token: ${t}`;
      (yield* this.pop({
        type: "error",
        offset: this.offset,
        message: n,
        source: t,
      }),
        (this.offset += t.length));
    }
  }
  *end() {
    for (; this.stack.length > 0;) yield* this.pop();
  }
  get sourceToken() {
    return {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source,
    };
  }
  *step() {
    const t = this.peek(1);
    if (
      this.type === "doc-end" &&
      (t == null ? void 0 : t.type) !== "doc-end"
    ) {
      for (; this.stack.length > 0;) yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source,
      });
      return;
    }
    if (!t) return yield* this.stream();
    switch (t.type) {
      case "document":
        return yield* this.document(t);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(t);
      case "block-scalar":
        return yield* this.blockScalar(t);
      case "block-map":
        return yield* this.blockMap(t);
      case "block-seq":
        return yield* this.blockSequence(t);
      case "flow-collection":
        return yield* this.flowCollection(t);
      case "doc-end":
        return yield* this.documentEnd(t);
    }
    yield* this.pop();
  }
  peek(t) {
    return this.stack[this.stack.length - t];
  }
  *pop(t) {
    const r = t ?? this.stack.pop();
    if (!r)
      yield {
        type: "error",
        offset: this.offset,
        source: "",
        message: "Tried to pop an empty stack",
      };
    else if (this.stack.length === 0) yield r;
    else {
      const n = this.peek(1);
      switch (
        (r.type === "block-scalar"
          ? (r.indent = "indent" in n ? n.indent : 0)
          : r.type === "flow-collection" &&
            n.type === "document" &&
            (r.indent = 0),
        r.type === "flow-collection" && cl(r),
        n.type)
      ) {
        case "document":
          n.value = r;
          break;
        case "block-scalar":
          n.props.push(r);
          break;
        case "block-map": {
          const s = n.items[n.items.length - 1];
          if (s.value) {
            (n.items.push({ start: [], key: r, sep: [] }),
              (this.onKeyLine = !0));
            return;
          } else if (s.sep) s.value = r;
          else {
            (Object.assign(s, { key: r, sep: [] }),
              (this.onKeyLine = !s.explicitKey));
            return;
          }
          break;
        }
        case "block-seq": {
          const s = n.items[n.items.length - 1];
          s.value ? n.items.push({ start: [], value: r }) : (s.value = r);
          break;
        }
        case "flow-collection": {
          const s = n.items[n.items.length - 1];
          !s || s.value
            ? n.items.push({ start: [], key: r, sep: [] })
            : s.sep
              ? (s.value = r)
              : Object.assign(s, { key: r, sep: [] });
          return;
        }
        default:
          (yield* this.pop(), yield* this.pop(r));
      }
      if (
        (n.type === "document" ||
          n.type === "block-map" ||
          n.type === "block-seq") &&
        (r.type === "block-map" || r.type === "block-seq")
      ) {
        const s = r.items[r.items.length - 1];
        s &&
          !s.sep &&
          !s.value &&
          s.start.length > 0 &&
          ll(s.start) === -1 &&
          (r.indent === 0 ||
            s.start.every(
              (a) => a.type !== "comment" || a.indent < r.indent,
            )) &&
          (n.type === "document"
            ? (n.end = s.start)
            : n.items.push({ start: s.start }),
          r.items.splice(-1, 1));
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const t = { type: "document", offset: this.offset, start: [] };
        (this.type === "doc-start" && t.start.push(this.sourceToken),
          this.stack.push(t));
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source,
    };
  }
  *document(t) {
    if (t.value) return yield* this.lineEnd(t);
    switch (this.type) {
      case "doc-start": {
        ll(t.start) !== -1
          ? (yield* this.pop(), yield* this.step())
          : t.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        t.start.push(this.sourceToken);
        return;
    }
    const r = this.startBlockValue(t);
    r
      ? this.stack.push(r)
      : yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML document`,
          source: this.source,
        };
  }
  *scalar(t) {
    if (this.type === "map-value-ind") {
      const r = js(this.peek(2)),
        n = tn(r);
      let s;
      t.end
        ? ((s = t.end), s.push(this.sourceToken), delete t.end)
        : (s = [this.sourceToken]);
      const a = {
        type: "block-map",
        offset: t.offset,
        indent: t.indent,
        items: [{ start: n, key: t, sep: s }],
      };
      ((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = a));
    } else yield* this.lineEnd(t);
  }
  *blockScalar(t) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        t.props.push(this.sourceToken);
        return;
      case "scalar":
        if (
          ((t.source = this.source),
          (this.atNewLine = !0),
          (this.indent = 0),
          this.onNewLine)
        ) {
          let r =
            this.source.indexOf(`
`) + 1;
          for (; r !== 0;)
            (this.onNewLine(this.offset + r),
              (r =
                this.source.indexOf(
                  `
`,
                  r,
                ) + 1));
        }
        yield* this.pop();
        break;
      default:
        (yield* this.pop(), yield* this.step());
    }
  }
  *blockMap(t) {
    var n;
    const r = t.items[t.items.length - 1];
    switch (this.type) {
      case "newline":
        if (((this.onKeyLine = !1), r.value)) {
          const s = "end" in r.value ? r.value.end : void 0,
            a = Array.isArray(s) ? s[s.length - 1] : void 0;
          (a == null ? void 0 : a.type) === "comment"
            ? s == null || s.push(this.sourceToken)
            : t.items.push({ start: [this.sourceToken] });
        } else
          r.sep ? r.sep.push(this.sourceToken) : r.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (r.value) t.items.push({ start: [this.sourceToken] });
        else if (r.sep) r.sep.push(this.sourceToken);
        else {
          if (this.atIndentedComment(r.start, t.indent)) {
            const s = t.items[t.items.length - 2],
              a = (n = s == null ? void 0 : s.value) == null ? void 0 : n.end;
            if (Array.isArray(a)) {
              (Ys(a, r.start), a.push(this.sourceToken), t.items.pop());
              return;
            }
          }
          r.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= t.indent) {
      const s = !this.onKeyLine && this.indent === t.indent,
        a = s && (r.sep || r.explicitKey) && this.type !== "seq-item-ind";
      let i = [];
      if (a && r.sep && !r.value) {
        const o = [];
        for (let l = 0; l < r.sep.length; ++l) {
          const c = r.sep[l];
          switch (c.type) {
            case "newline":
              o.push(l);
              break;
            case "space":
              break;
            case "comment":
              c.indent > t.indent && (o.length = 0);
              break;
            default:
              o.length = 0;
          }
        }
        o.length >= 2 && (i = r.sep.splice(o[1]));
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          a || r.value
            ? (i.push(this.sourceToken),
              t.items.push({ start: i }),
              (this.onKeyLine = !0))
            : r.sep
              ? r.sep.push(this.sourceToken)
              : r.start.push(this.sourceToken);
          return;
        case "explicit-key-ind":
          (!r.sep && !r.explicitKey
            ? (r.start.push(this.sourceToken), (r.explicitKey = !0))
            : a || r.value
              ? (i.push(this.sourceToken),
                t.items.push({ start: i, explicitKey: !0 }))
              : this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: !0 }],
                }),
            (this.onKeyLine = !0));
          return;
        case "map-value-ind":
          if (r.explicitKey)
            if (r.sep)
              if (r.value)
                t.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (Ar(r.sep, "map-value-ind"))
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: i, key: null, sep: [this.sourceToken] }],
                });
              else if (gf(r.key) && !Ar(r.sep, "newline")) {
                const o = tn(r.start),
                  l = r.key,
                  c = r.sep;
                (c.push(this.sourceToken),
                  delete r.key,
                  delete r.sep,
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: o, key: l, sep: c }],
                  }));
              } else
                i.length > 0
                  ? (r.sep = r.sep.concat(i, this.sourceToken))
                  : r.sep.push(this.sourceToken);
            else if (Ar(r.start, "newline"))
              Object.assign(r, { key: null, sep: [this.sourceToken] });
            else {
              const o = tn(r.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: o, key: null, sep: [this.sourceToken] }],
              });
            }
          else
            r.sep
              ? r.value || a
                ? t.items.push({ start: i, key: null, sep: [this.sourceToken] })
                : Ar(r.sep, "map-value-ind")
                  ? this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [
                        { start: [], key: null, sep: [this.sourceToken] },
                      ],
                    })
                  : r.sep.push(this.sourceToken)
              : Object.assign(r, { key: null, sep: [this.sourceToken] });
          this.onKeyLine = !0;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const o = this.flowScalar(this.type);
          a || r.value
            ? (t.items.push({ start: i, key: o, sep: [] }),
              (this.onKeyLine = !0))
            : r.sep
              ? this.stack.push(o)
              : (Object.assign(r, { key: o, sep: [] }), (this.onKeyLine = !0));
          return;
        }
        default: {
          const o = this.startBlockValue(t);
          if (o) {
            if (o.type === "block-seq") {
              if (!r.explicitKey && r.sep && !Ar(r.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source,
                });
                return;
              }
            } else s && t.items.push({ start: i });
            this.stack.push(o);
            return;
          }
        }
      }
    }
    (yield* this.pop(), yield* this.step());
  }
  *blockSequence(t) {
    var n;
    const r = t.items[t.items.length - 1];
    switch (this.type) {
      case "newline":
        if (r.value) {
          const s = "end" in r.value ? r.value.end : void 0,
            a = Array.isArray(s) ? s[s.length - 1] : void 0;
          (a == null ? void 0 : a.type) === "comment"
            ? s == null || s.push(this.sourceToken)
            : t.items.push({ start: [this.sourceToken] });
        } else r.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (r.value) t.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(r.start, t.indent)) {
            const s = t.items[t.items.length - 2],
              a = (n = s == null ? void 0 : s.value) == null ? void 0 : n.end;
            if (Array.isArray(a)) {
              (Ys(a, r.start), a.push(this.sourceToken), t.items.pop());
              return;
            }
          }
          r.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (r.value || this.indent <= t.indent) break;
        r.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== t.indent) break;
        r.value || Ar(r.start, "seq-item-ind")
          ? t.items.push({ start: [this.sourceToken] })
          : r.start.push(this.sourceToken);
        return;
    }
    if (this.indent > t.indent) {
      const s = this.startBlockValue(t);
      if (s) {
        this.stack.push(s);
        return;
      }
    }
    (yield* this.pop(), yield* this.step());
  }
  *flowCollection(t) {
    const r = t.items[t.items.length - 1];
    if (this.type === "flow-error-end") {
      let n;
      do (yield* this.pop(), (n = this.peek(1)));
      while ((n == null ? void 0 : n.type) === "flow-collection");
    } else if (t.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          !r || r.sep
            ? t.items.push({ start: [this.sourceToken] })
            : r.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          !r || r.value
            ? t.items.push({ start: [], key: null, sep: [this.sourceToken] })
            : r.sep
              ? r.sep.push(this.sourceToken)
              : Object.assign(r, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          !r || r.value
            ? t.items.push({ start: [this.sourceToken] })
            : r.sep
              ? r.sep.push(this.sourceToken)
              : r.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const s = this.flowScalar(this.type);
          !r || r.value
            ? t.items.push({ start: [], key: s, sep: [] })
            : r.sep
              ? this.stack.push(s)
              : Object.assign(r, { key: s, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          t.end.push(this.sourceToken);
          return;
      }
      const n = this.startBlockValue(t);
      n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
    } else {
      const n = this.peek(2);
      if (
        n.type === "block-map" &&
        ((this.type === "map-value-ind" && n.indent === t.indent) ||
          (this.type === "newline" && !n.items[n.items.length - 1].sep))
      )
        (yield* this.pop(), yield* this.step());
      else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
        const s = js(n),
          a = tn(s);
        cl(t);
        const i = t.end.splice(1, t.end.length);
        i.push(this.sourceToken);
        const o = {
          type: "block-map",
          offset: t.offset,
          indent: t.indent,
          items: [{ start: a, key: t, sep: i }],
        };
        ((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = o));
      } else yield* this.lineEnd(t);
    }
  }
  flowScalar(t) {
    if (this.onNewLine) {
      let r =
        this.source.indexOf(`
`) + 1;
      for (; r !== 0;)
        (this.onNewLine(this.offset + r),
          (r =
            this.source.indexOf(
              `
`,
              r,
            ) + 1));
    }
    return {
      type: t,
      offset: this.offset,
      indent: this.indent,
      source: this.source,
    };
  }
  startBlockValue(t) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: "",
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: [],
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }],
        };
      case "explicit-key-ind": {
        this.onKeyLine = !0;
        const r = js(t),
          n = tn(r);
        return (
          n.push(this.sourceToken),
          {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: n, explicitKey: !0 }],
          }
        );
      }
      case "map-value-ind": {
        this.onKeyLine = !0;
        const r = js(t),
          n = tn(r);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: n, key: null, sep: [this.sourceToken] }],
        };
      }
    }
    return null;
  }
  atIndentedComment(t, r) {
    return this.type !== "comment" || this.indent <= r
      ? !1
      : t.every((n) => n.type === "newline" || n.type === "space");
  }
  *documentEnd(t) {
    this.type !== "doc-mode" &&
      (t.end ? t.end.push(this.sourceToken) : (t.end = [this.sourceToken]),
      this.type === "newline" && (yield* this.pop()));
  }
  *lineEnd(t) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        (yield* this.pop(), yield* this.step());
        break;
      case "newline":
        this.onKeyLine = !1;
      case "space":
      case "comment":
      default:
        (t.end ? t.end.push(this.sourceToken) : (t.end = [this.sourceToken]),
          this.type === "newline" && (yield* this.pop()));
    }
  }
}
function yp(e) {
  const t = e.prettyErrors !== !1;
  return {
    lineCounter: e.lineCounter || (t && new mp()) || null,
    prettyErrors: t,
  };
}
function bp(e, t = {}) {
  const { lineCounter: r, prettyErrors: n } = yp(t),
    s = new gp(r == null ? void 0 : r.addNewLine),
    a = new fp(t);
  let i = null;
  for (const o of a.compose(s.parse(e), !0, e.length))
    if (!i) i = o;
    else if (i.options.logLevel !== "silent") {
      i.errors.push(
        new zn(
          o.range.slice(0, 2),
          "MULTIPLE_DOCS",
          "Source contains multiple documents; please use YAML.parseAllDocuments()",
        ),
      );
      break;
    }
  return (
    n && r && (i.errors.forEach(sl(e, r)), i.warnings.forEach(sl(e, r))),
    i
  );
}
function xp(e, t, r) {
  let n;
  const s = bp(e, r);
  if (!s) return null;
  if (
    (s.warnings.forEach((a) => qc(s.options.logLevel, a)), s.errors.length > 0)
  ) {
    if (s.options.logLevel !== "silent") throw s.errors[0];
    s.errors = [];
  }
  return s.toJS(Object.assign({ reviver: n }, r));
}
const vp = Object.assign({});
function wp(e) {
  if (!e.startsWith("---")) return { data: {}, content: e };
  const t = e.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!t) return { data: {}, content: e };
  const r = t[1],
    n = e.slice(t[0].length);
  try {
    const s = xp(r);
    return { data: Ap(s), content: n };
  } catch (s) {
    return (
      console.warn(
        "Failed to parse blog frontmatter, falling back to raw content",
        s,
      ),
      { data: {}, content: e }
    );
  }
}
function Ap(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = Object.entries(e).map(([r, n]) =>
    Array.isArray(n)
      ? [r, n.map((s) => String(s).trim()).filter(Boolean)]
      : n === null || typeof n > "u"
        ? [r, void 0]
        : [r, String(n).trim()],
  );
  return Object.fromEntries(t);
}
function Cp(e) {
  return e
    .split("-")
    .filter(Boolean)
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join(" ");
}
function Sp(e) {
  return e
    .replace(/^#+\s+/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[*_`>#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
}
function Np(e) {
  return e
    .replace(/\\/g, "/")
    .replace(/^.*\/seo\/content\//, "")
    .replace(/\/index\.md$/, "")
    .replace(/\.md$/, "");
}
function kp(e, t) {
  const r = e.frontmatter.date ? Date.parse(e.frontmatter.date) : NaN,
    n = t.frontmatter.date ? Date.parse(t.frontmatter.date) : NaN;
  return !Number.isNaN(r) && !Number.isNaN(n) && r !== n
    ? n - r
    : !Number.isNaN(r) && Number.isNaN(n)
      ? -1
      : Number.isNaN(r) && !Number.isNaN(n)
        ? 1
        : e.slug.localeCompare(t.slug);
}
const Ci = Object.entries(vp)
  .map(([e, t]) => {
    const { data: r, content: n } = wp(t),
      s = Np(e),
      a = r,
      i = a.title || Cp(s.split("/").pop() || s),
      o = a.description || Sp(n);
    return { slug: s, markdown: n, title: i, description: o, frontmatter: a };
  })
  .sort(kp);
function Ep(e) {
  return Ci.find((t) => t.slug === e);
}
function Si(e) {
  return `/blog/${e}/`.replace(/\/+/g, "/");
}
function jp() {
  return "Razon Group";
}
function yf() {
  return "Razon Group";
}
function Op() {
  return yf();
}
function ht(e, t) {
  const r = e[t];
  return typeof r == "string" ? r : void 0;
}
function Tp(e, t) {
  const r = e[t];
  if (Array.isArray(r)) return r.filter((n) => typeof n == "string");
  if (typeof r == "string")
    return r
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean);
}
function _p(e) {
  var d;
  const t = jp(),
    r = yf(),
    n = Op(),
    s = `Blog | ${t}`,
    a =
      "This is a flexible blog starter that can be filled with Markdown content and prerendered into indexable pages.";
  if (!e) {
    const b = void 0;
    return {
      title: s,
      description: a,
      url: b,
      siteName: t,
      ogTitle: s,
      ogDescription: a,
      ogImageAlt: t,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterSite: r,
      twitterCreator: n,
      twitterTitle: s,
      twitterDescription: a,
    };
  }
  const i = `${e.title} | Blog`,
    o = e.description,
    l = ht(e.frontmatter, "og_url") ?? (Si(e.slug), void 0),
    c = Tp(e.frontmatter, "keywords") ?? e.frontmatter.tags,
    u = ht(e.frontmatter, "og_image") ?? ht(e.frontmatter, "hero_image"),
    h =
      ht(e.frontmatter, "og_image_alt") ??
      ht(e.frontmatter, "twitter_image_alt") ??
      e.title,
    p = ht(e.frontmatter, "twitter_image") ?? u;
  return {
    title: i,
    description: o,
    keywords: c == null ? void 0 : c.join(", "),
    lang: ht(e.frontmatter, "lang"),
    url: l,
    siteName:
      ((d = ht(e.frontmatter, "og_site_name")) == null ? void 0 : d.trim()) ||
      t,
    ogTitle: ht(e.frontmatter, "og_title") ?? i,
    ogDescription: ht(e.frontmatter, "og_description") ?? o,
    ogImage: u,
    ogImageAlt: h,
    ogType: ht(e.frontmatter, "og_type") ?? "article",
    twitterCard:
      ht(e.frontmatter, "twitter_card") ??
      (p ? "summary_large_image" : "summary"),
    twitterSite: ht(e.frontmatter, "twitter_site") ?? r,
    twitterCreator: ht(e.frontmatter, "twitter_creator") ?? n,
    twitterTitle: ht(e.frontmatter, "twitter_title") || i,
    twitterDescription: ht(e.frontmatter, "twitter_description") || o,
    twitterImage: p,
    twitterImageAlt: h,
    publishedTime: ht(e.frontmatter, "date"),
    tags: e.frontmatter.tags,
  };
}
const Lp = () =>
    f.jsx("main", {
      className:
        "min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.14),_transparent_36%),linear-gradient(180deg,_#f8fafc_0%,_#eff6ff_100%)] text-slate-900",
      children: f.jsxs("section", {
        className: "mx-auto max-w-5xl px-6 py-16 sm:py-20",
        children: [
          f.jsxs("div", {
            className: "max-w-3xl space-y-5",
            children: [
              f.jsx("p", {
                className:
                  "text-sm font-semibold uppercase tracking-[0.24em] text-sky-700",
                children: "Blog Starter",
              }),
              f.jsx("h1", {
                className:
                  "font-serif text-4xl leading-tight text-slate-950 sm:text-5xl",
                children:
                  "Start with a blog section that is ready to grow with your SEO site",
              }),
              f.jsx("p", {
                className: "text-lg leading-8 text-slate-600",
                children:
                  "This is the starter blog index. Add Markdown files under `seo/content/` and the site will automatically generate the list, article pages, and prerender routes.",
              }),
            ],
          }),
          f.jsx("div", {
            className: "mt-12 grid gap-6",
            children:
              Ci.length > 0
                ? Ci.map((e) => {
                    var t;
                    return f.jsxs(
                      "article",
                      {
                        className:
                          "rounded-3xl border border-sky-100 bg-white/90 p-6 shadow-sm shadow-sky-100/60 transition-transform duration-200 hover:-translate-y-1",
                        children: [
                          f.jsxs("div", {
                            className:
                              "flex flex-wrap items-center gap-3 text-sm text-slate-500",
                            children: [
                              e.frontmatter.date
                                ? f.jsx("span", {
                                    children: e.frontmatter.date,
                                  })
                                : null,
                              (t = e.frontmatter.tags) == null
                                ? void 0
                                : t.map((r) =>
                                    f.jsx(
                                      "span",
                                      {
                                        className:
                                          "rounded-full bg-sky-50 px-3 py-1 text-sky-700",
                                        children: r,
                                      },
                                      r,
                                    ),
                                  ),
                            ],
                          }),
                          f.jsx("h2", {
                            className:
                              "mt-4 font-serif text-2xl text-slate-950",
                            children: f.jsx(se, {
                              className: "hover:text-sky-700",
                              to: Si(e.slug),
                              children: e.title,
                            }),
                          }),
                          f.jsx("p", {
                            className:
                              "mt-3 text-base leading-7 text-slate-600",
                            children: e.description,
                          }),
                          f.jsx(se, {
                            to: Si(e.slug),
                            className:
                              "mt-5 inline-flex text-sm font-semibold text-sky-700 underline underline-offset-4",
                            children: "Read article",
                          }),
                        ],
                      },
                      e.slug,
                    );
                  })
                : f.jsxs("section", {
                    className:
                      "rounded-[2rem] border border-dashed border-sky-200 bg-white/80 p-8",
                    children: [
                      f.jsx("h2", {
                        className: "font-serif text-2xl text-slate-950",
                        children: "No articles yet",
                      }),
                      f.jsx("p", {
                        className:
                          "mt-3 max-w-2xl text-base leading-7 text-slate-600",
                        children:
                          "Add Markdown files under `seo/content/` and article cards will appear here automatically. This keeps the starter clean by default while making it easy to begin publishing content for your own SEO strategy.",
                      }),
                    ],
                  }),
          }),
        ],
      }),
    }),
  Rp = ({ title: e, description: t, children: r }) =>
    f.jsxs("main", {
      className: "min-h-screen bg-slate-50 text-slate-900",
      children: [
        f.jsx("div", {
          className: "mx-auto max-w-4xl px-6 pt-8",
          children: f.jsx(se, {
            to: "/blog/",
            className:
              "text-sm text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline",
            children: "Back to blog",
          }),
        }),
        f.jsxs("article", {
          className: "mx-auto max-w-3xl px-6 py-12",
          children: [
            f.jsxs("header", {
              className: "border-b border-slate-200 pb-10",
              children: [
                f.jsx("p", {
                  className:
                    "text-xs font-semibold uppercase tracking-[0.28em] text-sky-700",
                  children: "Blog Article",
                }),
                f.jsx("h1", {
                  className:
                    "mt-4 font-serif text-4xl leading-tight text-slate-950 sm:text-5xl",
                  children: e,
                }),
                t
                  ? f.jsx("p", {
                      className:
                        "mt-5 max-w-2xl text-lg leading-8 text-slate-600",
                      children: t,
                    })
                  : null,
              ],
            }),
            f.jsx("div", { className: "mt-10", children: r }),
          ],
        }),
      ],
    });
var Os;
function Pp(e) {
  if (!Os)
    if (typeof document < "u") Os = document.createElement("textarea");
    else return;
  var t = "&" + e + ";";
  Os.innerHTML = t;
  var r = Os.value;
  return r !== t ? r : void 0;
}
var P = 32,
  M = 9,
  Wr = 13,
  J = 10,
  Ee = 96,
  st = 126,
  He = 91,
  br = 94,
  pe = 62,
  Gt = 35,
  Ni = 37,
  fe = 45,
  qt = 61,
  ot = 92,
  Ve = 42,
  qe = 95,
  Te = 60,
  bf = 64,
  er = 93,
  Tt = 33,
  wa = 38,
  At = 58,
  ki = 70,
  Gr = 102,
  Xs = 104,
  qr = 119,
  gn = 116,
  Ei = 112,
  xf = 115,
  Ip = 160,
  Bp = 12,
  Dp = 44,
  Zs = 59,
  cs = 63,
  Kt = 46,
  Je = 47,
  Jr = 39,
  Vr = 34,
  Or = 43,
  nt = 124,
  Cn = 123,
  go = 125,
  Qt = 40,
  $t = 41,
  Mp = 120,
  Fp = 88,
  ji = 30,
  ue = 48,
  he = 57,
  ae = 65,
  de = 90,
  _e = 97,
  Ie = 122,
  Aa = 128,
  Zt = 32,
  Up = {
    blockQuote: 0,
    breakLine: 1,
    breakThematic: 2,
    codeBlock: 3,
    codeInline: 4,
    footnote: 5,
    footnoteReference: 6,
    frontmatter: 7,
    gfmTask: 8,
    heading: 9,
    htmlBlock: 10,
    htmlComment: 11,
    htmlSelfClosing: 12,
    image: 13,
    link: 14,
    orderedList: 15,
    paragraph: 16,
    ref: 17,
    refCollection: 18,
    table: 19,
    text: 20,
    textFormatted: 21,
    unorderedList: 22,
  },
  O = Up;
function qp(e) {
  if (!dl(e, "---")) return null;
  let t = 3;
  for (; t < e.length && (e[t] === " " || e[t] === "	");) t++;
  if (
    (t < e.length && e[t] === "\r" && t++,
    t >= e.length ||
      e[t] !==
        `
`)
  )
    return null;
  t++;
  let r = !1;
  for (; t < e.length;) {
    let n = t;
    for (
      ;
      t < e.length &&
      e[t] !==
        `
` &&
      e[t] !== "\r";
    )
      t++;
    if (t >= e.length) break;
    let s = t;
    if (
      (e[t] === "\r" && t++,
      t < e.length &&
        e[t] ===
          `
` &&
        t++,
      dl(e, "---", n))
    )
      return { endPos: t, hasValidYaml: r };
    if (!r) {
      let a = Zp(e, n, s);
      if (a < s) {
        let i = e.charCodeAt(a);
        if (
          (i >= _e && i <= Ie) ||
          (i >= ae && i <= de) ||
          (i >= ue && i <= he) ||
          i === qe
        ) {
          for (
            a++;
            a < s &&
            ((i = e.charCodeAt(a)),
            (i >= _e && i <= Ie) ||
              (i >= ae && i <= de) ||
              (i >= ue && i <= he) ||
              i === qe ||
              i === fe ||
              i === Kt);
          )
            a++;
          a < s &&
            e.charCodeAt(a) === At &&
            (a++,
            a >= s
              ? (r = !0)
              : ((i = e.charCodeAt(a)), (i === P || i === M) && (r = !0)));
        }
      }
    }
  }
  return null;
}
var Hp = /&([a-zA-Z0-9]+|#[0-9]{1,7}|#x[0-9a-fA-F]{1,6});/gi,
  zp = {
    class: "className",
    for: "htmlFor",
    allowfullscreen: "allowFullScreen",
    allowtransparency: "allowTransparency",
    autocomplete: "autoComplete",
    autofocus: "autoFocus",
    autoplay: "autoPlay",
    cellpadding: "cellPadding",
    cellspacing: "cellSpacing",
    charset: "charSet",
    classid: "classId",
    colspan: "colSpan",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    crossorigin: "crossOrigin",
    enctype: "encType",
    formaction: "formAction",
    formenctype: "formEncType",
    formmethod: "formMethod",
    formnovalidate: "formNoValidate",
    formtarget: "formTarget",
    frameborder: "frameBorder",
    hreflang: "hrefLang",
    inputmode: "inputMode",
    keyparams: "keyParams",
    keytype: "keyType",
    marginheight: "marginHeight",
    marginwidth: "marginWidth",
    maxlength: "maxLength",
    mediagroup: "mediaGroup",
    minlength: "minLength",
    novalidate: "noValidate",
    radiogroup: "radioGroup",
    readonly: "readOnly",
    rowspan: "rowSpan",
    spellcheck: "spellCheck",
    srcdoc: "srcDoc",
    srclang: "srcLang",
    srcset: "srcSet",
    tabindex: "tabIndex",
    usemap: "useMap",
    viewbox: "viewBox",
  },
  Kp = {};
function Pt(e) {
  if (!e) return Kp;
  var t = {};
  for (var r in e) {
    var n = r.toLowerCase(),
      s = zp[n];
    if (s) t[s] = e[r];
    else {
      var a = r.indexOf(":");
      a !== -1
        ? (t[r.slice(0, a) + r[a + 1].toUpperCase() + r.slice(a + 2)] = e[r])
        : (t[r] = e[r]);
    }
  }
  return t;
}
var Wp =
  /(\n|^[-*]\s|^#|^ {2,}|^-{2,}|^>\s|^<(div|p|h[1-6]|ul|ol|li|blockquote|pre|table|thead|tbody|tr|td|th|dl|dt|dd|hr|address|article|aside|details|dialog|figure|figcaption|footer|form|header|main|menu|nav|section|summary|textarea|fieldset|legend|center|dir|hgroup|marquee|search|output|template)\b)/i;
function Ca(e) {
  return e.indexOf("&") === -1
    ? e
    : e.replace(Hp, (t, r) => {
        var n = Pp(r);
        if (n) return n;
        if (r[0] === "#") {
          var s =
            r[1] === "x" || r[1] === "X"
              ? parseInt(r.slice(2), 16)
              : parseInt(r.slice(1), 10);
          return s === 0 || (s >= 55296 && s <= 57343) || s > 1114111
            ? "�"
            : s <= 65535
              ? String.fromCharCode(s)
              : String.fromCharCode(
                  55296 + ((s - 65536) >> 10),
                  56320 + ((s - 65536) & 1023),
                );
        }
        return t;
      });
}
var fl = /(javascript|vbscript|data(?!:image)):/i;
function yo(e) {
  if (fl.test(e)) return null;
  if (e.indexOf("%") === -1) return e;
  try {
    let t = decodeURIComponent(e).replace(/[^A-Za-z0-9/:]/g, "");
    if (fl.test(t)) return null;
  } catch {
    return null;
  }
  return e;
}
var bt = {},
  St,
  at;
for (
  St = [192, 193, 194, 195, 196, 197, 224, 225, 226, 227, 228, 229, 230, 198],
    at = 0;
  at < St.length;
  at++
)
  bt[St[at]] = "a";
for (
  bt[231] = bt[199] = "c",
    bt[240] = bt[208] = "d",
    St = [200, 201, 202, 203, 233, 232, 234, 235],
    at = 0;
  at < St.length;
  at++
)
  bt[St[at]] = "e";
for (
  St = [207, 239, 206, 238, 205, 237, 204, 236], at = 0;
  at < St.length;
  at++
)
  bt[St[at]] = "i";
for (
  bt[209] = bt[241] = "n",
    St = [248, 216, 339, 338, 213, 245, 212, 244, 211, 243, 210, 242],
    at = 0;
  at < St.length;
  at++
)
  bt[St[at]] = "o";
for (
  St = [220, 252, 219, 251, 218, 250, 217, 249], at = 0;
  at < St.length;
  at++
)
  bt[St[at]] = "u";
bt[376] = bt[255] = bt[221] = bt[253] = "y";
function Ht(e) {
  for (var t = "", r = -1, n = e.length, s = 0; s < n; s++) {
    var a = e.charCodeAt(s);
    if ((a >= _e && a <= Ie) || (a >= ue && a <= he)) {
      r < 0 && (r = s);
      continue;
    }
    if (a >= ae && a <= de) {
      (r >= 0 && ((t += e.slice(r, s)), (r = -1)),
        (t += String.fromCharCode(a + Zt)));
      continue;
    }
    if (a === P || a === fe) {
      (r >= 0 && ((t += e.slice(r, s)), (r = -1)), (t += "-"));
      continue;
    }
    r >= 0 && ((t += e.slice(r, s)), (r = -1));
    var i = bt[a];
    i && (t += i);
  }
  return (r >= 0 && (t += e.slice(r)), t);
}
function dl(e, t, r) {
  return e.startsWith(t, r);
}
var ul = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
  "circle",
  "ellipse",
  "line",
  "path",
  "polygon",
  "polyline",
  "rect",
  "use",
  "stop",
  "animate",
  "set",
]);
function fs(e) {
  let t = e.toLowerCase();
  if (ul.has(t)) return !0;
  let r = t.indexOf(":");
  return r !== -1 ? ((t = t.slice(r + 1)), ul.has(t)) : !1;
}
var Ir = 1,
  hl = 2,
  dn = 4,
  pl = 8,
  Gp = 16,
  Xt = 32,
  vr = 64,
  Jp = (function () {
    var e = new Uint8Array(128),
      t;
    for (
      e[M] = Ir, e[J] = Ir | hl, e[Bp] = Ir, e[Wr] = Ir | hl, e[P] = Ir, t = Tt;
      t <= Je;
      t++
    )
      e[t] = dn;
    for (t = At; t <= bf; t++) e[t] = dn;
    for (t = He; t <= Ee; t++) e[t] = dn;
    for (t = Cn; t <= st; t++) e[t] = dn;
    for (t = ue; t <= he; t++) e[t] = Gp;
    for (t = ae; t <= de; t++) e[t] = pl;
    for (t = _e; t <= Ie; t++) e[t] = pl;
    return e;
  })(),
  Vp = /[\p{P}\p{S}]/u,
  Yp = new RegExp("\\p{Zs}", "u"),
  Lr = [];
function Xp(e) {
  var t = e.indexOf("\r"),
    r = e.indexOf("\0");
  if (t === -1 && r === -1) return e;
  var n = e.length;
  Lr.length = 0;
  var s = 0,
    a = 0;
  for (
    t === -1 ? (a = r) : r === -1 ? (a = t) : (a = t < r ? t : r);
    a < n;
    a++
  ) {
    var i = e.charCodeAt(a);
    i === Wr
      ? (s < a && Lr.push(e.slice(s, a)),
        a + 1 < n && e.charCodeAt(a + 1) === J && a++,
        Lr.push(`
`),
        (s = a + 1))
      : i === 0 && (s < a && Lr.push(e.slice(s, a)), Lr.push("�"), (s = a + 1));
  }
  return (s < n && Lr.push(e.slice(s)), Lr.join(""));
}
function Zp(e, t, r) {
  let n = r ?? e.length;
  for (; t < n && (e[t] === " " || e[t] === "	");) t++;
  return t;
}
function vf(e) {
  if (!e) return !1;
  for (var t in e) return !0;
  return !1;
}
function Qp(e) {
  return {
    attrs: {},
    children: [{ type: O.text, text: e }],
    d: !0,
    type: O.htmlBlock,
    tag: "header",
  };
}
var $p = /^\n+/;
function em(e) {
  for (
    var t = e.length;
    t > 0 &&
    (e[t - 1] ===
      `
` ||
      e[t - 1] === "\r");
  )
    t--;
  return (
    e.slice(0, t).replace($p, "") +
    `

`
  );
}
function un(e) {
  var r, n;
  if ((e.type === O.htmlSelfClosing || e.type === O.htmlBlock) && e.b)
    return [];
  if (e.type === O.paragraph) {
    var t = e.children;
    return t ? t.flatMap(un) : [];
  }
  return e.type === O.text
    ? (r = e.text) != null && r.trim()
      ? [e]
      : []
    : e.type === O.htmlBlock && e.children
      ? [{ ...e, children: (n = e.children) == null ? void 0 : n.flatMap(un) }]
      : [e];
}
function wf(e) {
  for (var t = 0; t < e.length; t++) {
    if (e[t].type === O.htmlBlock) {
      var r = e[t],
        n = !1;
      if (r.d && r.a && t === e.length - 1) {
        var s = "</" + String(r.tag).toLowerCase() + ">",
          a = r.a.toLowerCase().indexOf(s);
        if (a !== -1) {
          var i = r.a
            .slice(a + s.length)
            .replace(/<\/[a-z][a-z0-9-]*\s*>/gi, "");
          i.trim() && (n = !0);
        }
      }
      n || (r.d = !1);
    }
    "children" in e[t] && e[t].children && wf(e[t].children);
  }
}
function tm(e, t) {
  for (var r = 0; r < e.length; r++) {
    var n = e[r];
    if (n.type === O.paragraph && n.children)
      for (var s = n.children, a = 0; a < s.length; a++) {
        var i = s[a];
        if (i.type === O.htmlSelfClosing && i.b && i.tag.toLowerCase() === t) {
          var o = e.slice(0, r);
          a > 0 && o.push({ type: O.paragraph, children: s.slice(0, a) });
          var l = [];
          if (a + 1 < s.length) {
            var c = s.slice(a + 1).filter(function (u) {
              return !(u.type === O.htmlSelfClosing && u.b);
            });
            c.length > 0 && (l = c);
          }
          return (
            (l = l.concat(e.slice(r + 1))),
            { found: !0, beforeClose: o, afterClose: l }
          );
        }
      }
    if (
      (n.type === O.htmlSelfClosing || n.type === O.htmlBlock) &&
      n.b &&
      n.tag.toLowerCase() === t
    )
      return {
        found: !0,
        beforeClose: e.slice(0, r),
        afterClose: e.slice(r + 1),
      };
  }
  return { found: !1, beforeClose: e, afterClose: [] };
}
function rm(e, t, r) {
  var n = e.replace(new RegExp("\\s*</" + t + ">\\s*$", "i"), "");
  return r ? Af(n) : n;
}
function ml(e) {
  var t = "";
  for (var r in e) {
    var n = e[r];
    n === !0
      ? (t += " " + r)
      : n != null && n !== !1 && (t += " " + r + '="' + String(n) + '"');
  }
  return t;
}
function nm(e) {
  var t = [];
  if (!e) return t;
  for (var r in e)
    r.charCodeAt(0) === 94 && t.push({ identifier: r, footnote: e[r].target });
  return t;
}
function Oi(e, t, r) {
  if (t.indexOf(".") === -1) return (e == null ? void 0 : e[t]) || r;
  for (
    var n = e, s = t.split("."), a = 0;
    a < s.length && ((n = n == null ? void 0 : n[s[a]]), n !== void 0);
  )
    a++;
  return n || r;
}
function sm(e) {
  for (var t = !1, r = 0; r < e.length; r++) {
    var n = e.charCodeAt(r);
    if (
      n <= P ||
      n === Vr ||
      n === Ni ||
      n === Te ||
      n === pe ||
      n === He ||
      n === ot ||
      n === er ||
      n === br ||
      n === Ee ||
      n >= 123
    ) {
      t = !0;
      break;
    }
  }
  if (!t) return e;
  for (var s = "", r = 0; r < e.length; r++) {
    var n = e.charCodeAt(r);
    if (n === Ni && r + 2 < e.length) {
      var a = e.charCodeAt(r + 1),
        i = e.charCodeAt(r + 2);
      if (
        ((a >= ue && a <= he) ||
          (a >= ae && a <= ki) ||
          (a >= _e && a <= Gr)) &&
        ((i >= ue && i <= he) || (i >= ae && i <= ki) || (i >= _e && i <= Gr))
      ) {
        ((s += e[r] + e[r + 1] + e[r + 2]), (r += 2));
        continue;
      }
    }
    s += encodeURI(e[r]);
  }
  return s;
}
function am(...e) {
  return e.filter(Boolean).join(" ");
}
var im = new Set([
    "title",
    "textarea",
    "style",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
    "script",
    "plaintext",
  ]),
  Qs =
    /<(\/?)(title|textarea|style|xmp|iframe|noembed|noframes|script|plaintext)(\s|>|\/)/gi;
function gl(e) {
  return im.has(e.toLowerCase());
}
function om(e) {
  return ((Qs.lastIndex = 0), Qs.test(e));
}
function Af(e) {
  return (
    (Qs.lastIndex = 0),
    e.replace(Qs, function (t, r, n, s) {
      return "&lt;" + r + n + s;
    })
  );
}
var lm = /^<([a-zA-Z][a-zA-Z0-9-]*)\s[^>]*>/,
  cm = /^<[A-Z]/,
  Ti = ["script", "pre", "style", "textarea"],
  ds = new Set(Ti),
  fm = /<(?:pre|script|style|textarea)\b/i,
  yl = /<(?:pre|script|style|textarea)\b/iy,
  Wa = /^(\s{0,3}#[#\s]|\s{0,3}[-*+]\s|\s{0,3}\d+\.\s|\s{0,3}>\s|\s{0,3}```)/m,
  bl = /^<([a-z][^ >/\n\r]*) ?([^>]*?)>/im,
  Cf = new Uint8Array(128);
(function () {
  for (
    var e = [Ee, Ve, qe, st, qt, He, Tt, Te, ot, wa, J, Xs, qr, Gr], t = 0;
    t < e.length;
    t++
  )
    Cf[e[t]] = 1;
})();
var xl = /([a-zA-Z_][a-zA-Z0-9_-]*)=(?:"([^"]*)"|'([^']*)')/g;
function dm(e) {
  return ds.has(e);
}
function um(e) {
  return fm.test(e);
}
function Sf(e, t, r) {
  for (
    var n = t, s = r;
    n < s && (e.charCodeAt(n) === P || e.charCodeAt(n) === M);
  )
    n++;
  if (n >= s) return !1;
  e.charCodeAt(n) === nt && n++;
  for (var a = 0; n < s;) {
    for (; n < s && (e.charCodeAt(n) === P || e.charCodeAt(n) === M);) n++;
    if (n >= s) break;
    if (e.charCodeAt(n) === nt && a > 0) {
      for (
        var i = n + 1;
        i < s && (e.charCodeAt(i) === P || e.charCodeAt(i) === M);
      )
        i++;
      if (i >= s) return !0;
    }
    if ((e.charCodeAt(n) === At && n++, n >= s || e.charCodeAt(n) !== fe))
      return !1;
    for (; n < s && e.charCodeAt(n) === fe;) n++;
    for (
      n < s && e.charCodeAt(n) === At && n++, a++;
      n < s && (e.charCodeAt(n) === P || e.charCodeAt(n) === M);
    )
      n++;
    if (n < s)
      if (e.charCodeAt(n) === nt) n++;
      else return !1;
  }
  return a > 0;
}
function mr(e, t) {
  if (e.charCodeAt(t) !== Te) return null;
  let r = t + 1,
    n = e.length,
    s = !1;
  e.charCodeAt(r) === Je && (r++, (s = !0));
  let a = r,
    i = e.charCodeAt(r);
  if (!((i >= _e && i <= Ie) || (i >= ae && i <= de))) return null;
  for (
    ;
    r < n &&
    ((e.charCodeAt(r) >= _e && e.charCodeAt(r) <= Ie) ||
      (e.charCodeAt(r) >= ae && e.charCodeAt(r) <= de) ||
      (e.charCodeAt(r) >= ue && e.charCodeAt(r) <= he) ||
      e.charCodeAt(r) === fe);
  )
    r++;
  let o = e.slice(a, r);
  if (!o) return null;
  let l = r;
  for (
    ;
    r < n &&
    (e.charCodeAt(r) === P || e.charCodeAt(r) === M || e.charCodeAt(r) === J);
  )
    r++;
  let c = e.slice(l, r);
  if (r === l && r < n) {
    var u = e.charCodeAt(r);
    if (u !== pe && u !== Je) return null;
  }
  let h = r,
    p = {},
    d = !1;
  for (; r < n;) {
    let k = e.charCodeAt(r);
    if (k === pe) {
      let N = e.slice(h, r);
      return {
        tag: o,
        attrs: p,
        selfClosing: !1,
        end: r + 1,
        rawAttrs: N,
        whitespaceBeforeAttrs: c,
        isClosing: s,
        hasSpaceBeforeSlash: d,
      };
    }
    if (k === P || k === M || k === J) {
      r++;
      continue;
    }
    if (k === Je && r + 1 < n && e.charCodeAt(r + 1) === pe) {
      let N = e.slice(h, r);
      return (
        (d = r > h && e.charCodeAt(r - 1) === P),
        {
          tag: o,
          attrs: p,
          selfClosing: !0,
          end: r + 2,
          rawAttrs: N,
          whitespaceBeforeAttrs: c,
          isClosing: s,
          hasSpaceBeforeSlash: d,
        }
      );
    }
    var b = r,
      m = e.charCodeAt(r);
    if (!((m >= _e && m <= Ie) || (m >= ae && m <= de) || m === qe || m === At))
      return null;
    for (r++; r < n;) {
      var y = e.charCodeAt(r);
      if (
        (y >= _e && y <= Ie) ||
        (y >= ae && y <= de) ||
        (y >= ue && y <= he) ||
        y === qe ||
        y === Kt ||
        y === At ||
        y === fe
      )
        r++;
      else break;
    }
    for (
      var g = e.slice(b, r);
      r < n && (e.charCodeAt(r) === P || e.charCodeAt(r) === M);
    )
      r++;
    if (e.charCodeAt(r) !== qt) {
      p[g] = "";
      continue;
    }
    for (r++; r < n && (e.charCodeAt(r) === P || e.charCodeAt(r) === M);) r++;
    var x = e.charCodeAt(r);
    if (x === Vr || x === Jr) {
      r++;
      for (var v = r; r < n && e.charCodeAt(r) !== x;) r++;
      if (r >= n) return null;
      if (((p[g] = e.slice(v, r)), r++, r < n)) {
        var A = e.charCodeAt(r);
        if (A !== P && A !== M && A !== J && A !== pe && A !== Je) return null;
      }
    } else if (x === Cn) {
      var S = 1,
        v = r;
      for (r++; r < n && S > 0;) {
        var y = e.charCodeAt(r);
        (y === Cn ? S++ : y === go && S--, r++);
      }
      p[g] = e.slice(v, r);
    } else {
      for (var v = r; r < n;) {
        var w = e.charCodeAt(r);
        if (
          w === P ||
          w === M ||
          w === pe ||
          w === J ||
          w === Vr ||
          w === Jr ||
          w === qt ||
          w === Te ||
          w === Ee
        )
          break;
        r++;
      }
      if (r === v) return null;
      p[g] = e.slice(v, r);
    }
  }
  return null;
}
function hm(e, t, r) {
  if (!r.optimizeForStreaming && e.indexOf("[") === -1) return !1;
  for (var n = 0, s = e.length, a = !1, i = !1; n < s;) {
    for (
      var o = e.indexOf(
          `
`,
          n,
        ),
        l = o < 0 ? s : o,
        c = n,
        u = 0;
      c < l && u < 4;
    )
      if (e.charCodeAt(c) === P) (u++, c++);
      else if (e.charCodeAt(c) === M) ((u += 4), c++);
      else break;
    if (c >= l) {
      ((a = !1), (n = o < 0 ? s : o + 1));
      continue;
    }
    if (u < 4) {
      var h = e.charCodeAt(c);
      if (h === Ee || h === st) {
        for (var p = h, d = 0, b = c; b < l && e.charCodeAt(b) === p;)
          (d++, b++);
        if (d >= 3) {
          var m = !0;
          if (p === Ee) {
            for (var y = b; y < l; y++)
              if (e.charCodeAt(y) === Ee) {
                m = !1;
                break;
              }
          }
          if (m) {
            a = !1;
            for (var g = o < 0 ? s : o + 1; g < s;) {
              for (var x = g, v = 0; x < s && v < 4;) {
                var A = e.charCodeAt(x);
                if (A === P) (v++, x++);
                else if (A === M) ((v += 4), x++);
                else break;
              }
              if (v < 4 && x < s && e.charCodeAt(x) === p) {
                for (var S = 0; x < s && e.charCodeAt(x) === p;) (S++, x++);
                if (S >= d) {
                  for (
                    ;
                    x < s && (e.charCodeAt(x) === P || e.charCodeAt(x) === M);
                  )
                    x++;
                  if (x >= s || e.charCodeAt(x) === J) {
                    n = x >= s ? s : x + 1;
                    break;
                  }
                }
              }
              for (; g < s && e.charCodeAt(g) !== J;) g++;
              g < s && g++;
            }
            g >= s && ((n = s), (i = !0));
            continue;
          }
        }
      }
    }
    for (var w = c; w < l && e.charCodeAt(w) === pe;) {
      (w++, w < l && e.charCodeAt(w) === P && w++);
      for (var k = 0; w < l && k < 4;)
        if (e.charCodeAt(w) === P) (k++, w++);
        else if (e.charCodeAt(w) === M) ((k += 4), w++);
        else break;
      if (k >= 4) break;
      a = !1;
    }
    if (
      !a &&
      u < 4 &&
      w < l &&
      e.charCodeAt(w) === He &&
      !(w + 1 < s && e.charCodeAt(w + 1) === br)
    ) {
      var N = Nf(e, w, t);
      if (N) {
        ((n = N), (a = !1));
        continue;
      }
    }
    var j = e.charCodeAt(c);
    if (j === Gt && u < 4) a = !1;
    else if (u < 4 && (j === fe || j === Ve || j === qe)) {
      for (var E = c, L = 0; E < l;) {
        var T = e.charCodeAt(E);
        if (T === j) L++;
        else if (T !== P && T !== M) break;
        E++;
      }
      a = !(L >= 3 && E >= l);
    } else a = !0;
    n = o < 0 ? s : o + 1;
  }
  return i;
}
function Nf(e, t, r) {
  let n = e.length;
  if (e.charCodeAt(t) !== He) return null;
  let s = t + 1 < n && e.charCodeAt(t + 1) === br,
    a = t + 1;
  for (; a < n;) {
    var i = e.charCodeAt(a);
    if (i === er) {
      a++;
      break;
    }
    if (i === He) return null;
    (i === ot && a + 1 < n && a++, a++);
  }
  if (a > n || e.charCodeAt(a - 1) !== er) return null;
  let o = e.slice(t + 1, a - 1);
  if (o.length > 999) return null;
  let l = Ds(o);
  if (!l || a >= n || e.charCodeAt(a) !== At) return null;
  a++;
  let c = !1;
  for (; a < n;) {
    let q = e.charCodeAt(a);
    if (q === P || q === M) a++;
    else if (q === J && !c) ((c = !0), a++);
    else break;
  }
  if (s) {
    let q = e.indexOf(
        `
`,
        a,
      ),
      _ = q < 0 ? n : q,
      I = e.slice(a, _).trim();
    return ((r[l] = { target: I, title: void 0 }), q < 0 ? n : q + 1);
  }
  var u;
  if (a < n && e.charCodeAt(a) === Te) {
    a++;
    for (var h = a; a < n && e.charCodeAt(a) !== pe && e.charCodeAt(a) !== J;)
      (e.charCodeAt(a) === ot && a + 1 < n && a++, a++);
    if (a >= n || e.charCodeAt(a) !== pe) return null;
    ((u = e.slice(h, a)), a++);
    for (
      var p = e.indexOf(
          `
`,
          a,
        ),
        d = p < 0 ? n : p,
        b = a;
      b < d && (e.charCodeAt(b) === P || e.charCodeAt(b) === M);
    )
      b++;
    if (b < d) {
      if (b === a) return null;
      var m = e.charCodeAt(b);
      if (m !== Vr && m !== Jr && m !== Qt) return null;
    }
  } else {
    for (var h = a, y = 0; a < n;) {
      var i = e.charCodeAt(a);
      if (i === Qt) y++;
      else if (i === $t) {
        if (y === 0) break;
        y--;
      } else {
        if (i === P || i === M || i === J) break;
        i === ot && a + 1 < n && a++;
      }
      a++;
    }
    if (((u = e.slice(h, a)), !u)) return null;
  }
  for (; a < n && (e.charCodeAt(a) === P || e.charCodeAt(a) === M);) a++;
  var g = e.indexOf(
      `
`,
      a,
    ),
    x = g < 0 ? n : g,
    v,
    A = !1,
    S = a,
    w = a;
  if (a === x && a < n)
    for (w = a + 1; w < n && (e.charCodeAt(w) === P || e.charCodeAt(w) === M);)
      w++;
  if (w < n) {
    var k = e.charCodeAt(w);
    if (k === Vr || k === Jr || k === Qt) {
      for (var N = k === Qt ? 41 : k, j = w + 1, E = j; j < n;) {
        var L = e.charCodeAt(j);
        if (L === N) {
          for (
            var T = j + 1;
            T < n && (e.charCodeAt(T) === P || e.charCodeAt(T) === M);
          )
            T++;
          (T >= n || e.charCodeAt(T) === J) &&
            ((v = e.slice(E, j)), (A = !0), (S = T < n ? T + 1 : n));
          break;
        }
        if (L === ot && j + 1 < n) {
          j += 2;
          continue;
        }
        if (L === J && j + 1 < n && e.charCodeAt(j + 1) === J) break;
        j++;
      }
      if (!A && w === a) return null;
    }
  }
  if (A)
    return (
      r[l] || (r[l] = { target: yn(u), title: v !== void 0 ? Ca(yn(v)) : v }),
      S
    );
  for (; a < x && (e.charCodeAt(a) === P || e.charCodeAt(a) === M);) a++;
  return a < x
    ? null
    : (r[l] || (r[l] = { target: yn(u), title: v }), g < 0 ? n : g + 1);
}
var kt = new Uint8Array(Jp);
for (
  kt[Gt] |= Xt,
    kt[pe] |= Xt,
    kt[fe] |= Xt | vr,
    kt[Or] |= Xt,
    kt[Ve] |= Xt | vr,
    kt[qe] |= Xt | vr,
    kt[Ee] |= Xt | vr,
    kt[st] |= Xt | vr,
    kt[Te] |= Xt | vr,
    kt[He] |= vr,
    kt[Tt] |= vr,
    kt[nt] |= Xt,
    Ts = ue;
  Ts <= he;
  Ts++
)
  kt[Ts] |= Xt;
var Ts;
function vl(e) {
  if (e.indexOf("[") < 0 && e.indexOf("]") < 0) return !1;
  for (var t = 0; t < e.length; t++) {
    if (e.charCodeAt(t) === ot) {
      t++;
      continue;
    }
    if (e.charCodeAt(t) === He || e.charCodeAt(t) === er) return !0;
  }
  return !1;
}
function Ds(e) {
  for (var t = e.length, r = !0, n = t > 0, s = 0; s < t; s++) {
    var a = e.charCodeAt(s);
    if (a === P) {
      if (r) {
        n = !1;
        break;
      }
      r = !0;
    } else if (a < 33 || a > 126 || (a >= ae && a <= de)) {
      n = !1;
      break;
    } else r = !1;
  }
  if (n && !r) return e;
  var i = e.replace(/\s+/g, " ").trim();
  return i.indexOf("ẞ") !== -1
    ? i.replace(/\u1E9E/g, "ss").toLowerCase()
    : i.toLowerCase();
}
function bo(e) {
  return e < Aa ? kt[e] : e === Ip ? Ir : 0;
}
function yn(e) {
  return e.indexOf("\\") === -1
    ? e
    : e.replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, "$1");
}
var _i = null,
  Li = -1,
  Ms = -1;
function je(e, t) {
  if (t >= Li && t <= Ms && e === _i) return Ms;
  var r = e.indexOf(
      `
`,
      t,
    ),
    n = r < 0 ? e.length : r;
  return ((_i = e), (Li = t), (Ms = n), n);
}
function ve(e, t) {
  let r = je(e, t);
  return r < e.length ? r + 1 : r;
}
function rs(e, t, r) {
  for (; t < r;) {
    let n = e.charCodeAt(t);
    if (n !== P && n !== M) break;
    t++;
  }
  return t;
}
function wl(e, t) {
  let r = ve(e, t);
  for (; r < e.length;) {
    let n = je(e, r);
    if (jt(e, r, n)) return r;
    r = ve(e, r);
  }
  return e.length;
}
function Tr(e, t, r, n) {
  let s = 0;
  for (; t + s < r && e.charCodeAt(t + s) === n;) s++;
  return s;
}
var ke = 0,
  Ne = 0;
function Xe(e, t, r) {
  for (ke = 0, Ne = 0; t + Ne < r;) {
    let n = e.charCodeAt(t + Ne);
    if (n === M) ke += 4 - (ke % 4);
    else if (n === P) ke++;
    else break;
    Ne++;
  }
}
function jt(e, t, r) {
  return rs(e, t, r) >= r;
}
function pm(e, t, r, n) {
  let s = je(e, t);
  if ((Xe(e, t, s), ke > 3)) return null;
  let a = t + Ne;
  if (e.charCodeAt(a) !== Gt) return null;
  let i = Tr(e, a, s, 35);
  if (
    i < 1 ||
    i > 6 ||
    ((a += i), a < s && e.charCodeAt(a) !== P && e.charCodeAt(a) !== M)
  )
    return null;
  a = rs(e, a, s);
  for (var o = s; o > a && e.charCodeAt(o - 1) === P;) o--;
  for (var l = o; o > a && e.charCodeAt(o - 1) === Gt;) o--;
  if (o < l)
    if (o === a || e.charCodeAt(o - 1) === P)
      for (; o > a && e.charCodeAt(o - 1) === P;) o--;
    else o = l;
  let c = e.slice(a, o),
    u = bn(c, !1, r, n),
    h = ((n == null ? void 0 : n.slugify) || Ht)(c);
  return {
    node: { type: O.heading, level: i, children: u, id: h },
    end: ve(e, s),
  };
}
function mm(e, t, r) {
  var n = e.charCodeAt(t);
  if (n !== qt && n !== fe) return !1;
  for (var s = t; s < r && e.charCodeAt(s) === n;) s++;
  for (; s < r && (e.charCodeAt(s) === P || e.charCodeAt(s) === M);) s++;
  return s >= r;
}
function Er(e, t) {
  let r = je(e, t);
  if ((Xe(e, t, r), ke > 3)) return null;
  let n = t + Ne,
    s = e.charCodeAt(n);
  if (s !== fe && s !== Ve && s !== qe) return null;
  let a = 0;
  for (; n < r;) {
    let i = e.charCodeAt(n);
    if (i === s) a++;
    else if (i !== P && i !== M) return null;
    n++;
  }
  return a < 3 ? null : { node: { type: O.breakThematic }, end: ve(e, r) };
}
function gm(e, t, r) {
  let n = je(e, t);
  if ((Xe(e, t, n), ke > 3)) return null;
  let s = ke,
    a = t + Ne,
    i = e.charCodeAt(a);
  if (i !== Ee && i !== st) return null;
  let o = Tr(e, a, n, i);
  if (o < 3) return null;
  a += o;
  let l = rs(e, a, n),
    c = n;
  if (i === Ee) {
    for (let _ = l; _ < n; _++) if (e.charCodeAt(_) === Ee) return null;
  }
  for (; c > l && (e.charCodeAt(c - 1) === P || e.charCodeAt(c - 1) === M);)
    c--;
  let u = e.slice(l, c),
    h = "",
    p = "",
    d = u.indexOf(" ");
  (d === -1 ? (h = u) : ((h = u.slice(0, d)), (p = u.slice(d + 1).trim())),
    (h = yn(h)));
  var b = void 0;
  if (p) {
    xl.lastIndex = 0;
    for (var m; (m = xl.exec(p)) !== null;)
      (b || (b = {}), (b[m[1]] = m[2] !== void 0 ? m[2] : m[3]));
  }
  let y = ve(e, n),
    g = e.length,
    x = e.length;
  for (var v = String.fromCharCode(i).repeat(o), A = y; A < e.length;) {
    var S = e.indexOf(v, A);
    if (S === -1) break;
    for (var w = S, k = 0; w > 0 && k < 4 && e.charCodeAt(w - 1) === P;)
      (w--, k++);
    if (k <= 3 && (w === 0 || e.charCodeAt(w - 1) === J)) {
      for (var N = S + o; N < e.length && e.charCodeAt(N) === i;) N++;
      var j = je(e, N);
      if (jt(e, N, j)) {
        ((g = w), (x = ve(e, j)));
        break;
      }
    }
    A = S + 1;
  }
  var E;
  if (s === 0)
    E = g > y && e.charCodeAt(g - 1) === J ? e.slice(y, g - 1) : e.slice(y, g);
  else {
    E = "";
    for (var L = y; L < g;) {
      var T = je(e, L);
      Xe(e, L, T);
      var q = Math.min(Ne, s);
      ((E +=
        e.slice(L + q, T) +
        `
`),
        (L = ve(e, T)));
    }
    E.length > 0 && E.charCodeAt(E.length - 1) === J && (E = E.slice(0, -1));
  }
  return {
    node: {
      type: O.codeBlock,
      lang: h || void 0,
      text: E,
      infoString: p || void 0,
      attrs: b,
    },
    end: x,
  };
}
function ym(e, t) {
  let r = je(e, t);
  if ((Xe(e, t, r), ke < 4)) return null;
  let n = "",
    s = t;
  for (; s < e.length;) {
    let d = je(e, s);
    if ((Xe(e, s, d), jt(e, s, d))) {
      for (var a = 0, i = ve(e, d); i < e.length;) {
        var o = je(e, i);
        if (jt(e, i, o)) {
          (a++, (i = ve(e, o)));
          continue;
        }
        if ((Xe(e, i, o), ke >= 4)) {
          for (var l = 0; l <= a; l++)
            n += `
`;
          s = i;
          break;
        }
        break;
      }
      if (s !== i) break;
      continue;
    }
    if (ke < 4) break;
    let b = 0,
      m = 0;
    var c = 0;
    for (let y = s; y < d && m < 4; y++) {
      if (e.charCodeAt(y) === M) {
        var u = 4 - (m % 4);
        (m + u > 4 && (c = m + u - 4), (m += u));
      } else m++;
      b++;
    }
    var h = "";
    if (c > 0) for (var p = 0; p < c; p++) h += " ";
    ((h += e.slice(s + b, d)),
      (n +=
        h +
        `
`),
      (s = ve(e, d)));
  }
  for (; n.length > 0 && n.charCodeAt(n.length - 1) === J;) n = n.slice(0, -1);
  return n
    ? {
        node: {
          type: O.codeBlock,
          lang: void 0,
          text: n,
          infoString: void 0,
          attrs: void 0,
        },
        end: s,
      }
    : null;
}
function bm(e, t, r, n) {
  let s = je(e, t);
  if ((Xe(e, t, s), ke > 3)) return null;
  let a = t + Ne;
  if (e.charCodeAt(a) !== pe) return null;
  let i = "",
    o = t,
    l,
    c = !1,
    u = !1,
    h = !1;
  for (; o < e.length;) {
    let I = je(e, o);
    Xe(e, o, I);
    let B = o + Ne;
    if (e.charCodeAt(B) === pe) {
      let D = B + 1;
      var p = ke + 1,
        d = !1;
      if (D < I) {
        var b = e.charCodeAt(D);
        b === P ? (D++, p++, (d = !0)) : b === M && (d = !0);
      }
      for (var m = "", y = !1, g = D; g < I; g++)
        if (e.charCodeAt(g) === M) {
          y = !0;
          break;
        }
      if (y) {
        var x = p;
        if (d && D < I && e.charCodeAt(D) === M) {
          for (var v = 4 - (x % 4), A = 0; A < v - 1; A++) m += " ";
          ((x += v), D++);
        }
        for (var S = D; S < I; S++)
          if (e.charCodeAt(S) === M) {
            for (var w = 4 - (x % 4), k = 0; k < w; k++) m += " ";
            x += w;
          } else ((m += e[S]), x++);
      } else m = e.slice(D, I);
      if (!i && !l) {
        let we = m.match(/^\[!([A-Za-z]+)\]\s*$/);
        if (we) {
          ((l = we[1].toUpperCase()), (o = ve(e, I)));
          continue;
        }
      }
      i +=
        m +
        `
`;
      var N = m.trimStart();
      (N.startsWith("```") || N.startsWith("~~~")
        ? (h = !h)
        : (m.startsWith("    ") || m.startsWith("	")) && (h = !0),
        (u = N.length > 0),
        (o = ve(e, I)));
    } else if (i && !jt(e, o, I) && u) {
      if (ke < 4) {
        var j = o + Ne,
          E = j < I ? e.charCodeAt(j) : 0;
        if (
          E === Gt ||
          E === pe ||
          E === Ee ||
          E === st ||
          E === Te ||
          ((E === fe || E === Ve || E === qe) && Er(e, o)) ||
          ((E === fe || E === Ve || E === Or) &&
            j + 1 < I &&
            (e.charCodeAt(j + 1) === P || e.charCodeAt(j + 1) === M))
        )
          break;
        if (E >= ue && E <= he) {
          for (
            var L = j;
            L < I && e.charCodeAt(L) >= ue && e.charCodeAt(L) <= he;
          )
            L++;
          if (L < I && (e.charCodeAt(L) === Kt || e.charCodeAt(L) === $t))
            break;
        }
      }
      if (h) break;
      ((i +=
        e.slice(o, I) +
        `
`),
        (c = !0),
        (o = ve(e, I)));
    } else break;
  }
  if (!i && !l) return null;
  var { inBlockQuote: T, f: q } = r;
  ((r.inBlockQuote = !0), c && (r.f = !0));
  let _ = jr(i || "", r, n);
  return (
    (r.inBlockQuote = T),
    (r.f = q),
    { node: { type: O.blockQuote, children: _, alert: l || void 0 }, end: o }
  );
}
function kf(e, t, r) {
  for (var n = 0, s = t; s < r; s++)
    e.charCodeAt(s) === M ? (n += 4 - (n % 4)) : n++;
  return n;
}
function wr(e, t, r) {
  if ((Xe(e, t, r), ke > 3)) return null;
  var n = t + Ne;
  if (n >= r) return null;
  var s = e.charCodeAt(n),
    a = ke,
    i = n;
  if (s === fe || s === Ve || s === Or) {
    if (
      ((i = n + 1),
      i < r &&
        e.charCodeAt(i) !== P &&
        e.charCodeAt(i) !== M &&
        e.charCodeAt(i) !== J)
    )
      return null;
  } else if (s >= ue && s <= he) {
    for (var o = n; o < r && o - n < 9;) {
      var l = e.charCodeAt(o);
      if (l < ue || l > he) break;
      o++;
    }
    if (o > n && o < r) {
      var c = e.charCodeAt(o);
      if (c === Kt || c === $t) {
        if (
          ((i = o + 1),
          i < r &&
            e.charCodeAt(i) !== P &&
            e.charCodeAt(i) !== M &&
            e.charCodeAt(i) !== J)
        )
          return null;
      } else return null;
    } else return null;
  } else return null;
  var u = i,
    h = kf(e, t, i),
    p = 0,
    d = u,
    b = h;
  if (u >= r)
    return {
      ordered: s >= ue && s <= he,
      marker: s >= ue && s <= he ? e[o] : e[n],
      start: s >= ue && s <= he ? parseInt(e.slice(n, o), 10) : void 0,
      contentStart: u,
      contentCol: h + 1,
      markerCol: a,
      isEmpty: !0,
    };
  for (; d < r && (e.charCodeAt(d) === P || e.charCodeAt(d) === M);) {
    if (e.charCodeAt(d) === M) {
      var m = 4 - (b % 4);
      b += m;
    } else b++;
    (d++, p++);
  }
  var y = d >= r,
    g = b - h;
  return (
    y || g > 4
      ? ((b = h + 1), (d = u + 1), (p = 1))
      : p === 0 && ((b = h + 1), (d = u), (p = 1)),
    {
      ordered: s >= ue && s <= he,
      marker: s >= ue && s <= he ? e[o] : e[n],
      start: s >= ue && s <= he ? parseInt(e.slice(n, o), 10) : void 0,
      contentStart: d,
      contentCol: b,
      markerCol: a,
      isEmpty: y,
    }
  );
}
var $s = 0;
function xm(e, t, r, n) {
  var s = 0,
    a = t;
  for ($s = 0; a < r && s < n;) {
    var i = e.charCodeAt(a);
    if (i === M) {
      var o = 4 - (s % 4);
      if (s + o > n) {
        (($s = s + o - n), a++, (s = n));
        break;
      }
      s += o;
    } else if (i === P) s++;
    else break;
    a++;
  }
  return a;
}
function Al(e, t, r, n) {
  var s = je(e, t),
    a = wr(e, t, s);
  if (!a) return null;
  var i = [],
    o = t,
    l = a.contentCol,
    c = "",
    u = a.isEmpty,
    h = !1,
    p = !1;
  if (!a.isEmpty) {
    for (var d = !1, b = a.contentStart; b < s; b++)
      if (e.charCodeAt(b) === M) {
        d = !0;
        break;
      }
    if (d) {
      var m = "",
        y = kf(e, t, a.contentStart),
        g = y - a.contentCol;
      if (g > 0) for (var x = 0; x < g; x++) m += " ";
      for (var v = a.contentStart; v < s; v++)
        if (e.charCodeAt(v) === M) {
          for (var A = 4 - (y % 4), S = 0; S < A; S++) m += " ";
          y += A;
        } else ((m += e[v]), y++);
      c =
        m +
        `
`;
    } else
      c =
        e.slice(a.contentStart, s) +
        `
`;
  }
  for (o = ve(e, s); o < e.length;) {
    var w = je(e, o);
    Xe(e, o, w);
    var k = e.charCodeAt(o + Ne);
    if (ke < l && (k === fe || k === Ve || k === qe) && ke <= 3 && Er(e, o))
      break;
    var N = wr(e, o, w);
    if (
      N &&
      N.ordered === a.ordered &&
      N.marker === a.marker &&
      N.markerCol < l
    ) {
      (i.push({ contentCol: l, raw: c, hasBlankAfter: h, isEmpty: u }),
        h && (p = !0),
        (l = N.contentCol),
        (u = N.isEmpty),
        (h = !1),
        (c = N.isEmpty
          ? ""
          : e.slice(N.contentStart, w) +
            `
`),
        (o = ve(e, w)));
      continue;
    }
    if (jt(e, o, w)) {
      ((c += `
`),
        (o = ve(e, w)));
      for (var j = !1, E = 0; E < c.length; E++) {
        var L = c.charCodeAt(E);
        if (L !== J && L !== Wr && L !== P && L !== M) {
          j = !0;
          break;
        }
      }
      if (u && !j)
        if (o < e.length) {
          var T = je(e, o),
            q = wr(e, o, T);
          if (!q || q.ordered !== a.ordered || q.marker !== a.marker) break;
          h = !0;
        } else break;
      if (o < e.length) {
        var _ = je(e, o);
        Xe(e, o, _);
        var I = e.charCodeAt(o + Ne);
        if ((I === fe || I === Ve || I === qe) && ke <= 3 && Er(e, o)) break;
        var B = wr(e, o, _);
        if (
          B &&
          B.ordered === a.ordered &&
          B.marker === a.marker &&
          B.markerCol < l
        ) {
          h = !0;
          continue;
        }
        if (!jt(e, o, _) && ke < l) break;
      }
      continue;
    }
    if (ke >= l) {
      var D = xm(e, o, w, l);
      if ($s > 0) {
        for (var we = "", R = l, K = 0; K < $s; K++) ((we += " "), R++);
        for (var te = D; te < w; te++)
          if (e.charCodeAt(te) === M) {
            for (var X = 4 - (R % 4), Y = 0; Y < X; Y++) we += " ";
            R += X;
          } else ((we += e[te]), R++);
        c +=
          we +
          `
`;
      } else
        c +=
          e.slice(D, w) +
          `
`;
      o = ve(e, w);
      continue;
    }
    for (var Z = !1, Q = 0; Q < c.length; Q++) {
      var F = c.charCodeAt(Q);
      if (F !== J && F !== Wr && F !== P && F !== M) {
        Z = !0;
        break;
      }
    }
    if (!h && Z && !u) {
      var $ = o + Ne,
        ee = e.charCodeAt($),
        ge =
          ee === Gt ||
          ee === pe ||
          ee === Te ||
          ee === Ee ||
          ee === st ||
          ((ee === fe || ee === Ve || ee === qe || ee === Or) &&
            (Er(e, o) !== null || wr(e, o, w) !== null)) ||
          (ee >= ue && ee <= he && wr(e, o, w) !== null);
      if (!ge) {
        ((c +=
          "" +
          e.slice($, w) +
          `
`),
          (o = ve(e, w)));
        continue;
      }
    }
    break;
  }
  if (
    (i.push({ contentCol: l, raw: c, hasBlankAfter: h, isEmpty: u }),
    i.length === 0)
  )
    return null;
  var ie = p;
  if (!ie)
    for (var Le = 0; Le < i.length; Le++) {
      if (i[Le].hasBlankAfter && Le < i.length - 1) {
        ie = !0;
        break;
      }
      if (!i[Le].isEmpty) {
        for (
          var ne = i[Le].raw,
            ye = ne.length,
            V = 0,
            me = !1,
            G = !1,
            be = !1,
            Re = !1,
            ze = 0,
            Ze = 0,
            Ue = -1;
          V < ye;
        ) {
          var W = ne.indexOf(
            `
`,
            V,
          );
          if ((W < 0 && (W = ye), Re)) {
            Xe(ne, V, W);
            for (
              var rt = ne.slice(V + Ne, W), Be = 0;
              Be < rt.length && rt.charCodeAt(Be) === ze;
            )
              Be++;
            (Be >= Ze && rt.slice(Be).trim() === "" && (Re = !1),
              (V = W < ye ? W + 1 : ye));
            continue;
          }
          if (jt(ne, V, W)) {
            (Ue >= 0 ? (be = !0) : me && (G = !0), (V = W < ye ? W + 1 : ye));
            continue;
          }
          if ((Xe(ne, V, W), Ue >= 0)) {
            if (ke >= Ue) {
              V = W < ye ? W + 1 : ye;
              continue;
            }
            var Nt = wr(ne, V, W);
            if (Nt && Nt.markerCol < Ue && Nt.contentCol <= Ue) {
              V = W < ye ? W + 1 : ye;
              continue;
            }
            if (Nt) {
              V = W < ye ? W + 1 : ye;
              continue;
            }
            ((Ue = -1), be && ((G = !0), (be = !1)));
          }
          var Ye = ne.slice(V + Ne, W),
            ce = Ye.charCodeAt(0);
          if ((ce === Ee || ce === st) && ke <= 3) {
            for (var H = 0; H < Ye.length && Ye.charCodeAt(H) === ce;) H++;
            if (H >= 3) {
              if (G && me) {
                ie = !0;
                break;
              }
              ((Re = !0),
                (ze = ce),
                (Ze = H),
                (me = !0),
                (V = W < ye ? W + 1 : ye));
              continue;
            }
          }
          var mt = ke <= 3 ? wr(ne, V, W) : null;
          if (mt && me) {
            if (G) {
              ie = !0;
              break;
            }
            ((Ue = mt.contentCol),
              (be = !1),
              (V = W < ye ? W + 1 : ye),
              (me = !0));
            continue;
          }
          if (G) {
            ie = !0;
            break;
          }
          ((me = !0), (V = W < ye ? W + 1 : ye));
        }
        if (ie) break;
      }
    }
  for (var ut = [], It = 0; It < i.length; It++) {
    for (
      var lt = i[It], Oe = lt.raw, Pe = Oe.length;
      Pe > 0 && Oe.charCodeAt(Pe - 1) === J;
    )
      Pe--;
    var Ke = Pe < Oe.length ? Oe.slice(0, Pe) : Oe,
      We = null;
    if (Ke.length >= 3 && Ke.charCodeAt(0) === He) {
      var vt = Ke[1];
      (vt === " " || vt === "x" || vt === "X") &&
        Ke.charCodeAt(2) === er &&
        ((We = { type: O.gfmTask, completed: vt === "x" || vt === "X" }),
        (Ke = Ke.slice(3)));
    }
    var De;
    if (lt.isEmpty && Ke.trim() === "") De = [];
    else if (ie) {
      var Jt = r.inList;
      ((r.inList = !0), (De = jr(Ke, r, n)), (r.inList = Jt));
    } else {
      var _t = r.inList;
      if (
        ((r.inList = !0),
        (De = jr(Ke, r, n)),
        (r.inList = _t),
        De.length === 1 && De[0].type === O.paragraph)
      )
        De = De[0].children;
      else if (r.h) {
        var Bt = [];
        (r.h.push({ src: De, dest: Bt, unwrap: !0 }), (De = Bt));
      } else {
        for (var nr = [], ct = 0; ct < De.length; ct++)
          if (De[ct].type === O.paragraph)
            for (var Dt = De[ct].children, re = 0; re < Dt.length; re++)
              nr.push(Dt[re]);
          else nr.push(De[ct]);
        De = nr;
      }
    }
    if (We) {
      var Se = [We, { type: O.text, text: " " }];
      if (r.h) r.h.push({ src: De, dest: Se, unwrap: !1 });
      else for (var Ce = 0; Ce < De.length; Ce++) Se.push(De[Ce]);
      ut.push(Se);
    } else ut.push(De);
  }
  return {
    node: {
      type: a.ordered ? O.orderedList : O.unorderedList,
      start: a.ordered ? a.start : void 0,
      items: ut,
    },
    end: o,
  };
}
var ea = new Set([
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul",
]);
function pr(e, t, r) {
  let n = {};
  for (let [i, o] of Object.entries(e)) {
    let l = i.toLowerCase();
    if (l === "style" && typeof o == "string") {
      let c = {},
        u = [],
        h = 0,
        p = 0;
      for (let b = 0; b < o.length; b++) {
        let m = o.charCodeAt(b);
        m === Qt
          ? h++
          : m === $t
            ? h--
            : m === Zs && h === 0 && (u.push(o.slice(p, b)), (p = b + 1));
      }
      p < o.length && u.push(o.slice(p));
      let d = !1;
      (u.forEach((b) => {
        let m = b.indexOf(":");
        if (m === -1) return;
        let y = b.slice(0, m).trim(),
          g = b.slice(m + 1).trim();
        if (y && g) {
          if (/url\s*\(\s*(javascript|vbscript|data:(?!image\/))/i.test(g)) {
            d = !0;
            return;
          }
          let x =
            y.indexOf("-") !== -1
              ? y.replace(/-([a-z])/g, (v, A) => A.toUpperCase())
              : y;
          c[x] = g;
        }
      }),
        !d && Object.keys(c).length > 0 && (n[i] = c));
    } else if ((l === "href" || l === "src") && r != null && r.sanitizer) {
      let c = r.sanitizer(o, t, l);
      c !== null && (n[i] = c);
    } else if (o === "") n[i] = !0;
    else if (
      o.length >= 2 &&
      o.charCodeAt(0) === Cn &&
      o.charCodeAt(o.length - 1) === go
    ) {
      var s = o.slice(1, -1);
      if (s.length > 0) {
        var a = s.charCodeAt(0);
        if (a === He || a === Cn)
          try {
            n[i] = JSON.parse(s);
            continue;
          } catch {}
      }
      if (s === "true") {
        n[i] = !0;
        continue;
      }
      if (s === "false") {
        n[i] = !1;
        continue;
      }
      if (r != null && r.evalUnserializableExpressions)
        try {
          n[i] = (0, eval)("(" + s + ")");
          continue;
        } catch {}
      n[i] = s;
    } else n[i] = o;
  }
  return n;
}
function Cr(e, t, r) {
  let n = t.length;
  if (n === 0) return r;
  var s = t.charCodeAt(0),
    a = (s >= ae && s <= de) || (s >= _e && s <= Ie);
  if (!a) {
    for (var i = String.fromCharCode(s), o = e.length - n, l = r; l <= o;) {
      var c = e.indexOf(i, l);
      if (c === -1 || c > o) return -1;
      for (var u = !0, h = 1; h < n; h++) {
        var p = e.charCodeAt(c + h),
          d = t.charCodeAt(h);
        if (
          (p >= ae && p <= de && (p += Zt),
          d >= ae && d <= de && (d += Zt),
          p !== d)
        ) {
          u = !1;
          break;
        }
      }
      if (u) return c;
      l = c + 1;
    }
    return -1;
  }
  s >= ae && s <= de && (s += Zt);
  for (let m = r; m <= e.length - n; m++) {
    var b = e.charCodeAt(m);
    if ((b >= ae && b <= de && (b += Zt), b !== s)) continue;
    let y = !0;
    for (let g = 1; g < n; g++) {
      let x = e.charCodeAt(m + g),
        v = t.charCodeAt(g);
      if (
        (x >= ae && x <= de && (x += Zt),
        v >= ae && v <= de && (v += Zt),
        x !== v)
      ) {
        y = !1;
        break;
      }
    }
    if (y) return m;
  }
  return -1;
}
function vm(e, t, r) {
  let n = t.length;
  var s = t.charCodeAt(0);
  s >= ae && s <= de && (s += Zt);
  for (let i = Math.min(r, e.length - n); i >= 0; i--) {
    var a = e.charCodeAt(i);
    if ((a >= ae && a <= de && (a += Zt), a !== s)) continue;
    let o = !0;
    for (let l = 1; l < n; l++) {
      let c = e.charCodeAt(i + l),
        u = t.charCodeAt(l);
      if (
        (c >= ae && c <= de && (c += Zt),
        u >= ae && u <= de && (u += Zt),
        c !== u)
      ) {
        o = !1;
        break;
      }
    }
    if (o) return i;
  }
  return -1;
}
var ta = -1;
function Ri(e, t, r) {
  let n = r.toLowerCase(),
    s = "<" + n,
    a = "</" + n,
    i = 1,
    o = t,
    l = e.length;
  for (ta = -1; o < l && i > 0;) {
    let h = Cr(e, s, o),
      p = Cr(e, a, o);
    if (p === -1) return -1;
    if (h !== -1 && h < p) {
      let d = mr(e, h);
      d
        ? (d.tag.toLowerCase() === n &&
            !d.isClosing &&
            !d.selfClosing &&
            !fs(d.tag) &&
            i++,
          (o = d.end))
        : (o = h + 1);
    } else {
      var c = p + a.length,
        u = c < l ? e.charCodeAt(c) : 62;
      if ((u === pe || u === P || u === M || u === J) && (i--, i === 0)) {
        ta = p;
        let d = p + a.length;
        for (; d < l && e.charCodeAt(d) !== pe;) d++;
        return d + 1;
      }
      o = p + 1;
    }
  }
  return -1;
}
function Ef(e, t, r, n) {
  if (n.ignoreHTMLBlocks || n.disableParsingRawHTML) return null;
  var s = je(e, t);
  if ((Xe(e, t, s), ke > 3 && !r.inHTML)) return null;
  var a = t + Ne;
  if (e.charCodeAt(a) !== Te) return null;
  var i = e.indexOf(">", a + 1);
  if (i !== -1 && i < s) {
    var o = e.slice(a + 1, i);
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(o) || /^[^\s@]+@[^\s@]+$/.test(o))
      return null;
  }
  var l = wm(e, a);
  if (l >= 1 && l <= 5) {
    var c = e.length;
    if (l === 1) {
      for (var u = e.length, h = 0; h < Ti.length; h++) {
        var p = Cr(e, "</" + Ti[h] + ">", a);
        p >= 0 && p < u && (u = p);
      }
      if (u < e.length) {
        var d = e.indexOf(">", u);
        c = d >= 0 ? ve(e, d + 1) : e.length;
      }
    } else {
      var b = l === 2 ? "-->" : l === 3 ? "?>" : l === 4 ? ">" : "]]>",
        m = e.indexOf(b, a);
      m >= 0 && (c = ve(e, m + b.length));
    }
    var y = e.slice(a, c);
    if (l >= 2)
      return { node: { type: O.htmlComment, text: y, l: !1, raw: !0 }, end: c };
    var g = "div",
      x = y.match(/^<\/?([a-zA-Z][a-zA-Z0-9-]*)/);
    x && (g = x[1]);
    var v = mr(e, a),
      A = {},
      S;
    v &&
      !v.isClosing &&
      ((A = pr(v.attrs, g, n)), (S = v.whitespaceBeforeAttrs + v.rawAttrs));
    var w = [],
      k = g.toLowerCase(),
      N = "</" + k,
      j = Cr(y, N, 0),
      E = y,
      L = "";
    if (v && v.isClosing)
      for (
        E = y.slice(v.end - a);
        E.length > 0 && E.charCodeAt(E.length - 1) === J;
      )
        E = E.slice(0, -1);
    else if (v && !v.isClosing) {
      var T = v.end - a;
      if (j !== -1)
        for (
          E = y.slice(T), E.charCodeAt(0) === J && (E = E.slice(1));
          E.length > 0 && E.charCodeAt(E.length - 1) === J;
        )
          E = E.slice(0, -1);
      else
        for (E = y; E.length > 0 && E.charCodeAt(E.length - 1) === J;)
          E = E.slice(0, -1);
      if (j !== -1) {
        var q = y.slice(T, j);
        L = q.trim();
      }
    }
    var _ = v ? v.isClosing : !1;
    return {
      node: {
        type: O.htmlBlock,
        tag: g,
        attrs: A,
        i: S,
        children: w,
        a: E,
        text: L,
        d: !0,
        b: _,
      },
      end: c,
    };
  }
  if (l === 6 || l === 7) {
    var I = wl(e, t),
      B = I < e.length ? I : e.length,
      D = e.slice(a, B),
      we = I < e.length ? ve(e, I) : e.length,
      R = mr(e, a);
    if (R) {
      var K = R.tag,
        te = K.toLowerCase(),
        X = R.isClosing;
      if (X) {
        var Y = e.slice(R.end, B);
        return {
          node: {
            type: O.htmlBlock,
            tag: K,
            attrs: {},
            children: [],
            a: Y,
            text: Y,
            d: !0,
            b: !0,
          },
          end: we,
        };
      }
      if (R.selfClosing || fs(K))
        return {
          node: {
            type: O.htmlBlock,
            tag: K,
            attrs: pr(R.attrs, K, n),
            i: R.whitespaceBeforeAttrs + R.rawAttrs,
            children: [],
            a: "",
            text: "",
            d: !1,
            b: !1,
          },
          end:
            R.end < e.length && e.charCodeAt(R.end) === J ? R.end + 1 : R.end,
        };
      var Z = r.c || 0,
        Q = e.slice(a, B),
        F = -1,
        $ = -1;
      if (Z < 10) {
        for (
          var ee = "</" + te, ge = R.end - a, ie = 1, Le = ge;
          Le < Q.length && ie > 0;
        ) {
          var ne = Cr(Q, "<" + te, Le),
            ye = Cr(Q, ee, Le);
          if (ye === -1) break;
          if (ne !== -1 && ne < ye) {
            var V = ne + te.length + 1;
            if (V < Q.length) {
              var me = Q.charCodeAt(V);
              (me === P || me === M || me === J || me === pe || me === Je) &&
                ie++;
            }
            Le = ne + 1;
          } else {
            var G = ye + ee.length;
            if (G < Q.length) {
              var be = Q.charCodeAt(G);
              if (
                (be === pe || be === P || be === M || be === J) &&
                (ie--, ie === 0)
              ) {
                F = ye;
                for (var Re = G; Re < Q.length && Q.charCodeAt(Re) !== pe;)
                  Re++;
                $ = Re + 1;
                break;
              }
            } else if ((ie--, ie === 0)) {
              ((F = ye), ($ = Q.length));
              break;
            }
            Le = ye + 1;
          }
        }
        var ze = !1;
        if (F === -1 && l === 6 && !R.isClosing) {
          var Ze = Ri(e, R.end, te);
          if (Ze !== -1) {
            for (
              var Ue = ta,
                W = R.end,
                rt = !1,
                Be = !1,
                Nt = !1,
                Ye = 0,
                ce = !1,
                H = !1,
                mt = W;
              mt < Ue;
            ) {
              var ut = e.charCodeAt(mt);
              if (ut === J) (H && (rt = !0), ce || Ye++, (H = !0), mt++);
              else if (ut === P || ut === M) mt++;
              else {
                if (!ce && ((ce = !0), Ye >= 2 && ut === Te)) {
                  Nt = !0;
                  break;
                }
                if (((H = !1), ut === Te)) {
                  var It = e.charCodeAt(mt + 1) | 32;
                  if (
                    (It === Ei || It === xf || It === gn) &&
                    ((yl.lastIndex = mt), yl.test(e))
                  ) {
                    Be = !0;
                    break;
                  }
                }
                mt++;
              }
            }
            if (rt && !Nt && !Be) {
              var lt = je(e, Ze);
              ((B = lt),
                (we = ve(e, lt)),
                (Q = e.slice(a, B)),
                (D = e.slice(a, B)),
                (F = Ue - a),
                ($ = Ze - a),
                (ze = !0));
            }
          }
        }
      }
      var Oe =
          R.rawAttrs.indexOf(`
`) !== -1 ||
          R.whitespaceBeforeAttrs.indexOf(`
`) !== -1,
        Pe = !1;
      if (F !== -1) {
        var Ke = Q.slice($).trim();
        Pe = Ke.length === 0;
      }
      var We = !1,
        vt = B,
        De = we;
      if (F !== -1) {
        var Jt = a + $,
          _t = je(e, Jt - 1);
        if (Jt < _t) {
          for (
            var Bt = Jt;
            Bt < _t && (e.charCodeAt(Bt) === P || e.charCodeAt(Bt) === M);
          )
            Bt++;
          if (Bt < _t && e.charCodeAt(Bt) === Te) {
            var nr = mr(e, Bt);
            nr && !nr.isClosing && ((We = !0), (vt = Jt), (De = Jt), (Pe = !0));
          }
        }
        if (!We) {
          var ct = ve(e, _t);
          if (ct < B) {
            for (
              var Dt = ct;
              Dt < B && (e.charCodeAt(Dt) === P || e.charCodeAt(Dt) === M);
            )
              Dt++;
            if (Dt < B && e.charCodeAt(Dt) === Te) {
              var re = mr(e, Dt);
              re && ((We = !0), (vt = _t), (De = ct), (Pe = !0));
            }
          }
        }
        if (!We && r.inHTML) {
          ((We = !0), (vt = _t), (De = ve(e, _t)));
          var Se = e.slice(Jt, _t).trim();
          Pe = Se.length === 0;
        }
      }
      var Ce = [],
        Me = "";
      if (F !== -1) {
        Me = Q.slice(R.end - a, F);
        var ft = Me.trim();
        if (ft) {
          var { inline: sr, inHTML: ur, c: Lt } = r;
          ((r.inHTML = !0), (r.c = Z + 1));
          var ar = te === "p";
          if (ar) ((r.inline = !0), (Ce = bn(ft, !1, r, n)));
          else {
            var Bo =
                Me.indexOf(`

`) !== -1,
              Do = Wa.test(ft),
              Ra = bl.test(ft),
              Ud = Bo || Do || (r.inHTML && Ra),
              qd =
                Me.length >= 2 &&
                Me.charCodeAt(0) === J &&
                Me.charCodeAt(Me.length - 1) === J &&
                !Bo;
            qd && !Do && !Ra
              ? (Ce = [{ type: O.text, text: ft }])
              : Ud || Ra
                ? ((r.inline = !1), (Ce = jr(Me, r, n)))
                : ((r.inline = !0), (Ce = bn(ft, !1, r, n)));
          }
          ((r.inline = sr), (r.inHTML = ur), (r.c = Lt));
        }
      }
      var Mo = !1;
      if (l === 6 && F !== -1 && !r.inHTML && !Oe) {
        var Hd = /<[a-zA-Z][^>]*>/.test(Me),
          zd =
            Me.indexOf(`

`) !== -1 || Wa.test(Me);
        Hd && !zd && (Mo = !0);
      }
      var Kd = !ze && (r.inHTML || l === 7 || Oe || !Pe || Mo);
      if (Kd) {
        var Rt,
          Fo = !1;
        if (F !== -1 && We) {
          var Uo = !1;
          if (r.inHTML && $ < Q.length) {
            for (var xs = $; xs < Q.length && Q.charCodeAt(xs) !== J;) xs++;
            var Pa = Q.slice($, xs).trim();
            Uo =
              Pa.length > 1 &&
              Pa.charCodeAt(0) === Te &&
              Pa.charCodeAt(1) !== Je;
          }
          ((Rt = Uo ? Q.slice(R.end - a) : Me), (Fo = !0));
        } else
          (l === 7 || r.inHTML) && F !== -1
            ? ((Rt = Q.slice(R.end - a)),
              Rt.charCodeAt(0) === J && (Rt = Rt.slice(1)))
            : We
              ? (Rt = e.slice(a, vt))
              : Oe
                ? (Rt = D)
                : ((Rt = Q.slice(R.end - a)),
                  Rt.charCodeAt(0) === J && (Rt = Rt.slice(1)));
        var qo = {
          type: O.htmlBlock,
          tag: K,
          attrs: pr(R.attrs, K, n),
          i: R.whitespaceBeforeAttrs + R.rawAttrs,
          children: Ce,
          a: Rt,
          text: Rt,
          d: !0,
          b: !1,
        };
        return (Fo && (qo.n = !0), { node: qo, end: De });
      }
      return {
        node: {
          type: O.htmlBlock,
          tag: K,
          attrs: pr(R.attrs, K, n),
          i: R.whitespaceBeforeAttrs + R.rawAttrs,
          children: Ce,
          a: ze ? "" : Me,
          text: Me,
          d: !1,
          b: !1,
        },
        end: De,
      };
    }
    var vs = D.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/),
      Wd = vs ? vs[2] : "div",
      Ho = vs ? vs[1] === "/" : !1,
      Ia = D;
    if (Ho) {
      var zo = D.indexOf(">");
      zo !== -1 && (Ia = D.slice(zo + 1));
    }
    return {
      node: {
        type: O.htmlBlock,
        tag: Wd,
        attrs: {},
        children: [],
        a: Ia,
        text: Ia,
        d: !0,
        b: Ho,
      },
      end: we,
    };
  }
  var gt = mr(e, a);
  if (!gt) return null;
  var xr = gt.tag,
    Ba = xr.toLowerCase(),
    Ko = xr.charCodeAt(0),
    Da = Ko >= ae && Ko <= de;
  if (!Da && !ea.has(Ba) && !ds.has(Ba) && !Ba.includes("-")) return null;
  if (gt.isClosing)
    return {
      node: {
        type: O.htmlSelfClosing,
        tag: xr,
        attrs: {},
        a: e.slice(a, gt.end),
        b: !0,
      },
      end: gt.end,
    };
  var $r = Ri(e, gt.end, xr),
    Dn = [];
  if ($r !== -1) {
    var Gd = ta,
      ws = e.slice(gt.end, Gd),
      As = ws.trim();
    if (As) {
      var Jd =
          ws.indexOf(`

`) !== -1,
        Vd = Wa.test(As),
        Yd = bl.test(As),
        Xd = r.inline,
        Zd = r.inHTML,
        Qd = r.c;
      ((r.inHTML = !0),
        (r.c = (r.c || 0) + 1),
        Jd || Vd || Yd
          ? ((r.inline = !1), (Dn = jr(ws, r, n)))
          : ((r.inline = !0), (Dn = bn(As, !1, r, n))),
        (r.inline = Xd),
        (r.inHTML = Zd),
        (r.c = Qd));
    }
    var $d = je(e, $r),
      eu = e.slice($r, $d).trim(),
      Wo = eu ? $r : ve(e, $r),
      Go = Da ? e.slice(a, $r) : e.slice(a, Wo);
    return {
      node: {
        type: O.htmlBlock,
        tag: xr,
        attrs: pr(gt.attrs, xr, n),
        i: gt.whitespaceBeforeAttrs + gt.rawAttrs,
        children: Dn,
        a: Go,
        text: Da ? ws : Go,
        d: !0,
        b: !1,
      },
      end: Wo,
    };
  }
  var Mn = wl(e, gt.end),
    tu = Mn < e.length ? ve(e, Mn) : Mn,
    Ma = e.slice(gt.end, Mn);
  if (Ma.trim()) {
    var { inline: ru, inHTML: nu, c: su } = r;
    ((r.inline = !1),
      (r.inHTML = !0),
      (r.c = (r.c || 0) + 1),
      (Dn = jr(Ma, r, n)),
      (r.inline = ru),
      (r.inHTML = nu),
      (r.c = su));
  }
  var au = e.slice(gt.end, Mn);
  return {
    node: {
      type: O.htmlBlock,
      tag: xr,
      attrs: pr(gt.attrs, xr, n),
      i: gt.whitespaceBeforeAttrs + gt.rawAttrs,
      children: Dn,
      a: au,
      text: Ma,
      d: !0,
      b: !1,
    },
    end: tu,
  };
}
function wm(e, t) {
  if (e.charCodeAt(t) !== Te) return 0;
  var r = t + 1,
    n = e.length;
  if (
    e.charCodeAt(r) === Tt &&
    e.charCodeAt(r + 1) === fe &&
    e.charCodeAt(r + 2) === fe
  )
    return 2;
  if (e.charCodeAt(r) === cs) return 3;
  if (e.charCodeAt(r) === Tt) {
    var s = e.charCodeAt(r + 1);
    if (s >= ae && s <= de) return 4;
    if (e.slice(r + 1, r + 8) === "[CDATA[") return 5;
  }
  for (var a = e.charCodeAt(r) === Je, i = a ? r + 1 : r, o = i; o < n;) {
    var l = e.charCodeAt(o);
    if (
      (l >= ae && l <= de) ||
      (l >= _e && l <= Ie) ||
      (l >= ue && l <= he) ||
      l === fe
    )
      o++;
    else break;
  }
  if (o === i) return 0;
  var c = e.slice(i, o);
  if (ds.has(c.toLowerCase())) {
    if (a) return 0;
    var u = e.charCodeAt(o);
    return u === P || u === M || u === pe || u === J || o >= n ? 1 : 0;
  }
  if (ea.has(c.toLowerCase())) {
    if (a) {
      for (
        var h = o;
        h < n && (e.charCodeAt(h) === P || e.charCodeAt(h) === M);
      )
        h++;
      return h < n && e.charCodeAt(h) === pe ? 6 : 0;
    }
    var p = o < n ? e.charCodeAt(o) : -1;
    return p === P || p === M || p === pe || p === J || p === Je || p === -1
      ? 6
      : 0;
  }
  if (a) {
    for (var d = o; d < n && (e.charCodeAt(d) === P || e.charCodeAt(d) === M);)
      d++;
    if (d < n && e.charCodeAt(d) === pe) {
      var b = je(e, t),
        m = e.slice(d + 1, b).trim();
      if (m === "") return 7;
    }
  } else {
    var y = je(e, t),
      g = mr(e, t);
    if (g && g.end <= y) {
      var x = e.slice(g.end, y).trim();
      if (x === "") return 7;
    }
  }
  return 0;
}
function Cl(e, t, r) {
  for (
    var n = 0, s = e.length;
    n < s && (e.charCodeAt(n) === P || e.charCodeAt(n) === M);
  )
    n++;
  for (; s > n && (e.charCodeAt(s - 1) === P || e.charCodeAt(s - 1) === M);)
    s--;
  (n < s && e.charCodeAt(n) === nt && n++,
    s > n &&
      e.charCodeAt(s - 1) === nt &&
      (s - 2 < n || e.charCodeAt(s - 2) !== ot) &&
      s--);
  for (var a = [], i = n, o = !1, l = [], c = n; c < s;) {
    var u = e.charCodeAt(c);
    if (u === ot && c + 1 < s) {
      e.charCodeAt(c + 1) === nt
        ? (o || ((o = !0), (l = [])),
          l.push(e.slice(i, c)),
          l.push("|"),
          (c += 2),
          (i = c))
        : (c += 2);
      continue;
    }
    if (u === Ee) {
      for (var h = 0; c < s && e.charCodeAt(c) === Ee;) (h++, c++);
      for (var p = !1; c < s && !p;) {
        for (var d = 0; c < s && e.charCodeAt(c) === Ee;) (d++, c++);
        d === h ? (p = !0) : d === 0 && c++;
      }
      continue;
    }
    if (u === nt) {
      var b = o ? (l.push(e.slice(i, c)), l.join("")) : e.slice(i, c);
      (a.push(b.trim()), c++, (i = c), (o = !1), (l = []));
      continue;
    }
    c++;
  }
  var m = o ? (l.push(e.slice(i, s)), l.join("")) : e.slice(i, s);
  return (
    a.push(m.trim()),
    a.map(function (y) {
      var g = y.indexOf("\\|") !== -1 ? y.replace(/\\\|/g, "|") : y;
      return g ? bn(g, !1, t, r) : [];
    })
  );
}
function Sl(e, t, r, n) {
  let s = je(e, t);
  var a = e.indexOf("|", t);
  if (a < 0 || a >= s) return null;
  let i = ve(e, s);
  if (i >= e.length) return null;
  let o = je(e, i);
  if (!Sf(e, i, o)) return null;
  let l = e.slice(t, s),
    c = e.slice(i, o);
  for (
    var u = [], h = 0, p = c.length;
    h < p && (c.charCodeAt(h) === P || c.charCodeAt(h) === M);
  )
    h++;
  for (h < p && c.charCodeAt(h) === nt && h++; h < p;) {
    for (; h < p && (c.charCodeAt(h) === P || c.charCodeAt(h) === M);) h++;
    if (h >= p || c.charCodeAt(h) === nt) break;
    var d = c.charCodeAt(h) === At;
    for (d && h++; h < p && c.charCodeAt(h) === fe;) h++;
    var b = h < p && c.charCodeAt(h) === At;
    for (
      b && h++, u.push(d && b ? "center" : b ? "right" : d ? "left" : null);
      h < p && (c.charCodeAt(h) === P || c.charCodeAt(h) === M);
    )
      h++;
    h < p && c.charCodeAt(h) === nt && h++;
  }
  let m = Cl(l, r, n);
  if (u.length !== m.length) return null;
  let y = [],
    g = ve(e, o);
  for (; g < e.length;) {
    let k = je(e, g),
      N = e.slice(g, k);
    if (jt(e, g, k)) break;
    if ((Xe(e, g, k), ke < 4)) {
      var x = e.charCodeAt(g + Ne);
      if (
        x === pe ||
        x === Gt ||
        ((x === fe || x === Ve || x === qe) && Er(e, g))
      )
        break;
      if (x === Ee || x === st) {
        for (var v = g + Ne, A = 0; v < k && e.charCodeAt(v) === x;) (A++, v++);
        if (A >= 3) break;
      }
    }
    (y.push(Cl(N, r, n)), (g = ve(e, k)));
  }
  if (n.optimizeForStreaming && y.length === 0) return null;
  for (var S = m.length, w = 0; w < y.length; w++)
    if (y[w].length < S) for (; y[w].length < S;) y[w].push([]);
    else y[w].length > S && (y[w].length = S);
  return { node: { type: O.table, header: m, cells: y, align: u }, end: g };
}
function Am(e, t, r) {
  var n = je(e, t);
  if ((Xe(e, t, n), ke > 3)) return null;
  var s = t + Ne;
  if (e.charCodeAt(s) !== He) return null;
  if (s + 1 < e.length && e.charCodeAt(s + 1) === br) {
    var a = Cm(e, s, r);
    return a || null;
  }
  r.refs || (r.refs = {});
  var i = Nf(e, s, r.refs);
  return i === null ? null : { node: { type: O.refCollection }, end: i };
}
function Cm(e, t, r) {
  var n = e.length;
  if (e.charCodeAt(t) !== He || t + 1 >= n || e.charCodeAt(t + 1) !== br)
    return null;
  for (var s = t + 2, a = s; s < n && e.charCodeAt(s) !== er;) {
    if (e.charCodeAt(s) === J) return null;
    s++;
  }
  if (s >= n) return null;
  var i = ("^" + e.slice(a, s)).toLowerCase();
  if ((s++, s >= n || e.charCodeAt(s) !== At)) return null;
  for (s++; s < n && (e.charCodeAt(s) === P || e.charCodeAt(s) === M);) s++;
  if (s < n && e.charCodeAt(s) === J)
    for (s++; s < n && (e.charCodeAt(s) === P || e.charCodeAt(s) === M);) s++;
  var o = e.indexOf(
    `
`,
    s,
  );
  o < 0 && (o = n);
  for (var l = e.slice(s, o).trim(), c = o < n ? o + 1 : n; c < n;) {
    var u = je(e, c);
    if ((Xe(e, c, u), ke >= 2 && !jt(e, c, u)))
      ((l +=
        `
` + e.slice(c, u)),
        (c = ve(e, u)));
    else if (jt(e, c, u)) {
      var h = ve(e, u);
      if (h < n) {
        var p = je(e, h);
        if ((Xe(e, h, p), ke >= 2)) {
          ((l += `
`),
            (c = ve(e, u)));
          continue;
        }
      }
      break;
    } else break;
  }
  return (
    r.refs[i] || (r.refs[i] = { target: l, title: void 0 }),
    { node: { type: O.footnote }, end: c }
  );
}
function Sm(e, t, r, n) {
  let s = t,
    a = 0,
    i = 0,
    o = -1;
  for (; s < e.length;) {
    let q = o >= 0 ? o : je(e, s);
    if (((o = -1), jt(e, s, q))) break;
    if ((Xe(e, s, q), ke < 4 && i > 0 && !r.f)) {
      let I = e.charCodeAt(s + Ne);
      if (I === qt || I === fe) {
        let B = s + Ne;
        for (; B < q && e.charCodeAt(B) === I;) B++;
        for (; B < q && (e.charCodeAt(B) === P || e.charCodeAt(B) === M);) B++;
        if (B >= q) {
          ((a = I === qt ? 1 : 2), (s = ve(e, q)));
          break;
        }
      }
    }
    i = q;
    let _ = ve(e, q);
    if (_ < e.length) {
      if (e.charCodeAt(_) === ji) {
        var l = je(e, _);
        ((s = ve(e, l)), (i = l));
        continue;
      }
      let I = je(e, _);
      if (((o = I), Xe(e, _, I), ke < 4)) {
        let B = e.charCodeAt(_ + Ne);
        if (B === pe) {
          s = _;
          break;
        }
        if (B === Gt) {
          for (
            var c = _ + Ne, u = 0;
            c < I && e.charCodeAt(c) === Gt && u <= 6;
          )
            (u++, c++);
          if (
            u >= 1 &&
            u <= 6 &&
            (c >= I || e.charCodeAt(c) === P || e.charCodeAt(c) === M)
          ) {
            s = _;
            break;
          }
        }
        if (B === Ee || B === st) {
          for (var h = _ + Ne, p = 0; h < I && e.charCodeAt(h) === B;)
            (p++, h++);
          if (p >= 3) {
            s = _;
            break;
          }
        }
        if (B === Te) {
          var d = _ + Ne + 1,
            b = d < I ? e.charCodeAt(d) : 0,
            m = b === Tt || b === cs;
          if (!m && b === Je) {
            for (
              var y = d + 1, g = y;
              g < I &&
              ((e.charCodeAt(g) >= ae && e.charCodeAt(g) <= de) ||
                (e.charCodeAt(g) >= _e && e.charCodeAt(g) <= Ie) ||
                (e.charCodeAt(g) >= ue && e.charCodeAt(g) <= he) ||
                e.charCodeAt(g) === fe);
            )
              g++;
            g > y && (m = ea.has(e.slice(y, g).toLowerCase()));
          } else if (!m) {
            for (
              var x = d;
              x < I &&
              ((e.charCodeAt(x) >= ae && e.charCodeAt(x) <= de) ||
                (e.charCodeAt(x) >= _e && e.charCodeAt(x) <= Ie) ||
                (e.charCodeAt(x) >= ue && e.charCodeAt(x) <= he) ||
                e.charCodeAt(x) === fe);
            )
              x++;
            if (x > d) {
              var v = e.slice(d, x).toLowerCase();
              m = ea.has(v) || ds.has(v);
            }
          }
          if (m && Ef(e, _, r, n)) {
            s = _;
            break;
          }
        }
        if (B === fe || B === Ve || B === Or) {
          let D = _ + Ne + 1;
          if (D < I && (e.charCodeAt(D) === P || e.charCodeAt(D) === M)) {
            var A = rs(e, D, I);
            if (A < I && !Er(e, _)) {
              s = _;
              break;
            }
          }
        }
        if (B >= ue && B <= he) {
          let D = _ + Ne;
          for (; D < I && e.charCodeAt(D) >= ue && e.charCodeAt(D) <= he;) D++;
          if (
            D < I &&
            (e.charCodeAt(D) === Kt || e.charCodeAt(D) === $t) &&
            D - (_ + Ne) === 1 &&
            e.charCodeAt(_ + Ne) === 49
          ) {
            var S = D + 1;
            if (S < I && (e.charCodeAt(S) === P || e.charCodeAt(S) === M)) {
              var w = rs(e, S, I);
              if (w < I) {
                s = _;
                break;
              }
            }
          }
        }
        if (B === nt) {
          let D = ve(e, I);
          if (D < e.length) {
            let we = je(e, D);
            if (Sf(e, D, we)) {
              s = _;
              break;
            }
          }
        }
        if ((B === fe || B === Ve || B === qe) && Er(e, _)) {
          if (B !== fe) {
            s = _;
            break;
          }
          let D = _ + Ne;
          for (; D < I && e.charCodeAt(D) === fe;) D++;
          for (; D < I && (e.charCodeAt(D) === P || e.charCodeAt(D) === M);)
            D++;
          if (D < I) {
            s = _;
            break;
          }
        }
      }
    }
    s = ve(e, q);
  }
  for (
    var k = a ? i : s;
    k > t &&
    (e.charCodeAt(k - 1) === J ||
      e.charCodeAt(k - 1) === Wr ||
      e.charCodeAt(k - 1) === P ||
      e.charCodeAt(k - 1) === M);
  )
    k--;
  for (var N = t; N < k && (e.charCodeAt(N) === P || e.charCodeAt(N) === M);)
    N++;
  if (N >= k) return null;
  for (var j = !1, E = N; E < k; E++)
    if (e.charCodeAt(E) === ji) {
      j = !0;
      break;
    }
  var L = j ? e.slice(N, k).replace(/\u001E/g, "") : e.slice(N, k);
  if (!L) return null;
  let T = bn(L, !0, r, n);
  if (a) {
    let q = ((n == null ? void 0 : n.slugify) || Ht)(L);
    return { node: { type: O.heading, level: a, children: T, id: q }, end: s };
  }
  return { node: { type: O.paragraph, children: T }, end: s };
}
function bn(e, t, r, n) {
  var s = r.k;
  if (!s) {
    var a = r.e;
    r.e = t;
    var i = cr(e, 0, e.length, r, n);
    return ((r.e = a), i);
  }
  var o = [];
  return (
    s.push({
      dest: o,
      text: e,
      breaks: t,
      inline: r.inline,
      inAnchor: r.inAnchor,
      inHTML: r.inHTML,
      htmlDepth: r.c,
      inList: r.inList,
      inBlockQuote: r.inBlockQuote,
      noSetext: r.f,
      depth: r.j,
    }),
    o
  );
}
function Nm(e, t, r) {
  if (e.charCodeAt(t) !== Ee) return null;
  let n = Tr(e, t, r, 96),
    s = t + n;
  for (; s < r;) {
    let a = e.indexOf("`", s);
    if (a < 0 || a >= r) return null;
    let i = Tr(e, a, r, 96);
    if (i === n) {
      let o = e.slice(t + n, a);
      return (
        o.indexOf(`
`) !== -1 && (o = o.replace(/\n/g, " ")),
        o.length > 0 &&
          o[0] === " " &&
          o[o.length - 1] === " " &&
          o.trim().length > 0 &&
          (o = o.slice(1, -1)),
        { node: { type: O.codeInline, text: o }, end: a + i }
      );
    }
    s = a + i;
  }
  return null;
}
function xo(e, t, r) {
  if (e.charCodeAt(t) !== Ee) return t;
  let n = Tr(e, t, r, 96),
    s = t + n;
  for (; s < r;) {
    let a = e.indexOf("`", s);
    if (a < 0 || a >= r) return t;
    let i = Tr(e, a, r, 96);
    if (i === n) return a + i;
    s = a + i;
  }
  return t;
}
function km(e, t, r) {
  if (e.charCodeAt(t) !== Te) return t;
  if (t + 1 < r && e.charCodeAt(t + 1) === Je) {
    let c = t + 2;
    for (; c < r && e.charCodeAt(c) !== pe;) c++;
    return c < r ? c + 1 : t;
  }
  if (
    t + 3 < r &&
    e.charCodeAt(t + 1) === Tt &&
    e.charCodeAt(t + 2) === fe &&
    e.charCodeAt(t + 3) === fe
  ) {
    let c = e.indexOf("-->", t + 4);
    return c >= 0 ? c + 3 : t;
  }
  let n = t + 1,
    s = n;
  for (; n < r;) {
    let c = e.charCodeAt(n);
    if (
      (c >= ae && c <= de) ||
      (c >= _e && c <= Ie) ||
      (c >= ue && c <= he) ||
      c === fe
    )
      n++;
    else break;
  }
  if (n === s) return t;
  let a = e.slice(s, n).toLowerCase(),
    i = !1;
  for (; n < r;) {
    let c = e.charCodeAt(n);
    if (c === pe) {
      n++;
      break;
    }
    if (c === Je && n + 1 < r && e.charCodeAt(n + 1) === pe) {
      ((n += 2), (i = !0));
      break;
    }
    if (c === Vr || c === Jr) {
      var o = c;
      for (n++; n < r && e.charCodeAt(n) !== o;) n++;
      n < r && n++;
      continue;
    }
    if (c === J) return t;
    n++;
  }
  if (i || fs(a)) return n;
  let l = 1;
  for (; n < r && l > 0;)
    if (e.charCodeAt(n) === Te)
      if (n + 1 < r && e.charCodeAt(n + 1) === Je) {
        let c = n + 2,
          u = c;
        for (
          ;
          u < r &&
          ((e.charCodeAt(u) >= ae && e.charCodeAt(u) <= de) ||
            (e.charCodeAt(u) >= _e && e.charCodeAt(u) <= Ie));
        )
          u++;
        if (e.slice(c, u).toLowerCase() === a) {
          for (; u < r && e.charCodeAt(u) !== pe;) u++;
          if ((u < r && u++, l--, l === 0)) return u;
        }
        n = u;
      } else {
        let c = n + 1,
          u = c;
        for (
          ;
          u < r &&
          ((e.charCodeAt(u) >= ae && e.charCodeAt(u) <= de) ||
            (e.charCodeAt(u) >= _e && e.charCodeAt(u) <= Ie));
        )
          u++;
        (e.slice(c, u).toLowerCase() === a && l++, n++);
      }
    else n++;
  return n;
}
function Em(e, t, r, n, s) {
  if (e.charCodeAt(t) !== st || t + 1 >= r || e.charCodeAt(t + 1) !== st)
    return null;
  let a = t + 2;
  for (; a + 1 < r;) {
    let i = e.charCodeAt(a);
    if (i === Ee) {
      let o = xo(e, a, r);
      if (o > a) {
        a = o;
        continue;
      }
    }
    if (i === st && e.charCodeAt(a + 1) === st) {
      let o = e.slice(t + 2, a),
        l = cr(o, 0, o.length, n, s);
      return {
        node: { type: O.textFormatted, tag: "del", children: l },
        end: a + 2,
      };
    }
    (i === ot && a + 1 < r && a++, a++);
  }
  return null;
}
function jm(e, t, r, n, s) {
  if (e.charCodeAt(t) !== qt || t + 1 >= r || e.charCodeAt(t + 1) !== qt)
    return null;
  let a = t + 2;
  for (; a + 1 < r;) {
    let i = e.charCodeAt(a);
    if (i === Ee) {
      let o = xo(e, a, r);
      if (o > a) {
        a = o;
        continue;
      }
    }
    if (i === qt && e.charCodeAt(a + 1) === qt && a > t + 2) {
      let o = e.slice(t + 2, a),
        l = cr(o, 0, o.length, n, s);
      return {
        node: { type: O.textFormatted, tag: "mark", children: l },
        end: a + 2,
      };
    }
    (i === ot && a + 1 < r && a++, a++);
  }
  return null;
}
function Nl(e, t, r) {
  return e < Aa ? !!(bo(e) & dn) : Vp.test(t[r]);
}
function kl(e, t, r) {
  return e < Aa ? !!(bo(e) & Ir) : Yp.test(t[r]);
}
function Om(e, t, r) {
  var n = e.charCodeAt(t);
  if (n !== Ve && n !== qe) return null;
  var s = Tr(e, t, r, n);
  if (s === 0) return null;
  var a = t > 0 ? e.charCodeAt(t - 1) : 32,
    i = t + s < r ? e.charCodeAt(t + s) : 32,
    o = kl(a, e, t - 1),
    l = kl(i, e, t + s),
    c = t > 0 ? Nl(a, e, t - 1) : !1,
    u = t + s < r ? Nl(i, e, t + s) : !1,
    h = !l && (!u || o || c),
    p = !o && (!c || l || u),
    d,
    b;
  return (
    n === Ve
      ? ((d = h), (b = p))
      : ((d = h && (!p || c)), (b = p && (!h || u))),
    { len: s, canOpen: d, canClose: b }
  );
}
function Tm(e, t, r, n) {
  if (t.length !== 0) {
    for (
      var s = e.length, a = Array(s), i = null, o = null, l = 0;
      l < s;
      l++
    ) {
      var c = { node: e[l], prev: o, next: null };
      (o ? (o.next = c) : (i = c), (a[l] = c), (o = c));
    }
    for (var u = Array(t.length), h = 0; h < t.length; h++) u[h] = a[t[h].idx];
    for (var p = [], d = 0; d < 12; d++) p[d] = -1;
    for (var b = 0; b < t.length;) {
      var m = t[b];
      if (!m.active || !m.canClose) {
        b++;
        continue;
      }
      for (
        var y = m.ch === Ve ? 0 : 1,
          g = y * 6 + (m.len % 3) * 2 + (m.canOpen ? 1 : 0),
          x = p[g] !== void 0 ? p[g] : -1,
          v = -1,
          A = b - 1;
        A > x;
        A--
      ) {
        var S = t[A];
        if (
          !(!S.active || S.ch !== m.ch || !S.canOpen) &&
          !(
            (m.canOpen || S.canClose) &&
            (S.len + m.len) % 3 === 0 &&
            S.len % 3 !== 0
          )
        ) {
          v = A;
          break;
        }
      }
      if (v < 0) {
        ((p[g] = b - 1), !m.canOpen && (m.active = !1), b++);
        continue;
      }
      var w = t[v],
        k = w.len >= 2 && m.len >= 2,
        N = k ? 2 : 1;
      ((w.len -= N), (m.len -= N));
      var j = u[v],
        E = u[b],
        L = j.node,
        T = E.node;
      ((L.text = L.text.slice(0, L.text.length - N)),
        (T.text = T.text.slice(N)));
      for (var q = [], _ = j.next; _ && _ !== E;)
        (q.push(_.node), (_ = _.next));
      var I = { type: O.textFormatted, tag: k ? "strong" : "em", children: q },
        B = { node: I, prev: j, next: E };
      ((j.next = B), (E.prev = B));
      for (var D = v + 1; D < b; D++) t[D].active = !1;
      if (w.len === 0 && ((w.active = !1), L.text === "")) {
        var we = j.prev;
        ((B.prev = we), we ? (we.next = B) : (i = B));
      }
      if (m.len === 0) {
        if (((m.active = !1), T.text === "")) {
          var R = E.next;
          ((B.next = R), R && (R.prev = B));
        }
      } else continue;
      b++;
    }
    for (var K = 0, te = i; te;) {
      var X = te.node;
      if (X.type === O.text) {
        var Y = X;
        if (Y.text === "") {
          te = te.next;
          continue;
        }
        if (K > 0 && e[K - 1].type === O.text) {
          ((e[K - 1].text += Y.text), (te = te.next));
          continue;
        }
      }
      ((e[K++] = X), (te = te.next));
    }
    e.length = K;
  }
}
function El(e, t, r, n, s) {
  let a = e.charCodeAt(t) === Tt,
    i = a ? t + 1 : t;
  if (e.charCodeAt(i) !== He) return null;
  var o = e.indexOf("]", i + 1);
  if (o < 0 || o >= r) return null;
  for (var l = i + 1, c = -1, u = 1; l < r && u > 0;) {
    var h = e.charCodeAt(l);
    if (h === ot && l + 1 < r) {
      l += 2;
      continue;
    }
    if (h === Ee) {
      var p = xo(e, l, r);
      if (p > l) {
        l = p;
        continue;
      }
    }
    if (h === Te) {
      var d = jf(e, l, r);
      if (d) {
        l = d.end;
        continue;
      }
      var b = km(e, l, r);
      if (b > l) {
        l = b;
        continue;
      }
    }
    (h === He ? u++ : h === er && u--, l++);
  }
  if (u !== 0) return null;
  var m = l - 1,
    y = e.slice(i + 1, m),
    g = l < r ? e.charCodeAt(l) : 0,
    x = !1;
  if (g === Qt) {
    var v = !0;
    for (l++; l < r && (e.charCodeAt(l) === P || e.charCodeAt(l) === J);) l++;
    var A = "",
      S = l;
    if (l < r && e.charCodeAt(l) === Te) {
      for (l++, S = l; S < r && e.charCodeAt(S) !== pe;) {
        if (e.charCodeAt(S) === ot && S + 1 < r) {
          S += 2;
          continue;
        }
        if (e.charCodeAt(S) === J) {
          v = !1;
          break;
        }
        S++;
      }
      (v && (S >= r || e.charCodeAt(S) !== pe) && (v = !1),
        v && ((A = e.slice(l, S)), S++));
    } else if (v)
      if (n.g !== void 0 && l >= n.g) v = !1;
      else {
        for (var w = 0, k = !1; S < r;) {
          var N = e.charCodeAt(S);
          if (N === ot && S + 1 < r) {
            S += 2;
            continue;
          }
          if (N === Qt) w++;
          else if (N === $t) {
            if (((k = !0), w === 0)) break;
            w--;
          } else if (N === P || N === J) break;
          S++;
        }
        (S >= r && !k && (n.g === void 0 || l < n.g) && (n.g = l),
          (A = e.slice(l, S)));
      }
    if (v) {
      for (l = S; l < r && (e.charCodeAt(l) === P || e.charCodeAt(l) === J);)
        l++;
      var j;
      if (l < r) {
        var E = e.charCodeAt(l);
        if (E === Vr || E === Jr || E === Qt) {
          var L = E === Qt ? 41 : E;
          l++;
          for (var T = l; l < r && e.charCodeAt(l) !== L;)
            (e.charCodeAt(l) === ot && l + 1 < r && l++, l++);
          l >= r ? (v = !1) : ((j = e.slice(T, l)), l++);
        }
      }
      if (v) {
        for (; l < r && (e.charCodeAt(l) === P || e.charCodeAt(l) === J);) l++;
        (l >= r || e.charCodeAt(l) !== $t) && (v = !1);
      }
    }
    if (v) {
      (l++, (A = yn(A)), j !== void 0 && (j = Ca(yn(j))));
      var q = (s == null ? void 0 : s.sanitizer) || yo,
        _ = q(A, a ? "img" : "a", a ? "src" : "href"),
        I = _ === null ? null : A;
      if (a) {
        var B = cr(y, 0, y.length, n, s),
          D = Ii(B);
        return { node: { type: O.image, target: I, alt: D, title: j }, end: l };
      } else {
        var we = n.inAnchor;
        n.inAnchor = !0;
        var F = we ? [{ type: O.text, text: y }] : cr(y, 0, y.length, n, s);
        return (
          (n.inAnchor = we),
          !n.inAnchor && Pi(F)
            ? null
            : {
                node: { type: O.link, target: I, title: j, children: F },
                end: l,
              }
        );
      }
    } else ((l = m + 1), (x = !0));
  }
  var R = "",
    K = l;
  if (!x && g === He) {
    var te = l + 1;
    K = te;
    for (var X = !1; K < r && e.charCodeAt(K) !== er;) {
      if (e.charCodeAt(K) === ot && K + 1 < r) {
        K += 2;
        continue;
      }
      if (e.charCodeAt(K) === He) {
        X = !0;
        break;
      }
      K++;
    }
    if (X || K >= r) return null;
    var Y = e.slice(te, K);
    if (Y.trim()) R = Ds(Y);
    else {
      if (vl(y)) return null;
      R = Ds(y);
    }
    K = K + 1;
  } else {
    if (vl(y)) return null;
    R = Ds(y);
  }
  var Z = n.refs[R];
  if (!Z) return null;
  if (a)
    return {
      node: {
        type: O.image,
        target: Z.target,
        alt: Ii(cr(y, 0, y.length, n, s)),
        title: Z.title,
      },
      end: K,
    };
  var Q = n.inAnchor;
  n.inAnchor = !0;
  var F = Q ? [{ type: O.text, text: y }] : cr(y, 0, y.length, n, s);
  return (
    (n.inAnchor = Q),
    !n.inAnchor && Pi(F)
      ? null
      : {
          node: { type: O.link, target: Z.target, title: Z.title, children: F },
          end: K,
        }
  );
}
function jf(e, t, r) {
  if (e.charCodeAt(t) !== Te) return null;
  for (var n = t + 1; n < r;) {
    var s = e.charCodeAt(n);
    if (s === pe) break;
    if (s === P || s === J || s === Wr || s === Te) return null;
    n++;
  }
  if (n >= r || e.charCodeAt(n) !== pe) return null;
  var a = e.slice(t + 1, n),
    i = a.match(/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^\x00-\x20]*)$/);
  return i
    ? {
        node: {
          type: O.link,
          target: a,
          title: void 0,
          children: [{ type: O.text, text: a }],
        },
        end: n + 1,
      }
    : a.indexOf("@") !== -1 &&
        /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(
          a,
        )
      ? {
          node: {
            type: O.link,
            target: "mailto:" + a,
            title: void 0,
            children: [{ type: O.text, text: a }],
          },
          end: n + 1,
        }
      : null;
}
function _m(e, t, r, n) {
  if (e.charCodeAt(t) !== He || t + 1 >= r || e.charCodeAt(t + 1) !== br)
    return null;
  let s = t + 2;
  for (; s < r && e.charCodeAt(s) !== er && e.charCodeAt(s) !== J;) s++;
  if (s >= r || e.charCodeAt(s) !== er) return null;
  let a = e.slice(t + 2, s);
  return a
    ? {
        node: { type: O.footnoteReference, target: "#" + Ht(a), text: a },
        end: s + 1,
      }
    : null;
}
function Lm(e, t, r, n) {
  if (n.disableBareUrls) return null;
  var s = "",
    a = !1,
    i = e.charCodeAt(t);
  if (
    (i === Xs || i === 72
      ? t + 8 <= r &&
        e.charCodeAt(t + 1) === gn &&
        e.charCodeAt(t + 2) === gn &&
        e.charCodeAt(t + 3) === Ei &&
        (e.charCodeAt(t + 4) === xf &&
        e.charCodeAt(t + 5) === At &&
        e.charCodeAt(t + 6) === Je &&
        e.charCodeAt(t + 7) === Je
          ? (s = "https://")
          : e.charCodeAt(t + 4) === At &&
            e.charCodeAt(t + 5) === Je &&
            e.charCodeAt(t + 6) === Je &&
            (s = "http://"))
      : i === Gr || i === 70
        ? t + 6 <= r &&
          e.charCodeAt(t + 1) === gn &&
          e.charCodeAt(t + 2) === Ei &&
          e.charCodeAt(t + 3) === At &&
          e.charCodeAt(t + 4) === Je &&
          e.charCodeAt(t + 5) === Je &&
          (s = "ftp://")
        : (i === qr || i === 87) &&
          t + 4 <= r &&
          e.charCodeAt(t + 1) === qr &&
          e.charCodeAt(t + 2) === qr &&
          e.charCodeAt(t + 3) === Kt &&
          ((s = "www."), (a = !0)),
    !s)
  )
    return null;
  let o = t + s.length;
  for (; o < r;) {
    let w = e.charCodeAt(o);
    if (w === P || w === J || w === M || w === Wr || w === Te || w === pe)
      break;
    o++;
  }
  for (var l = 0, c = 0, u = t; u < o; u++) {
    var h = e.charCodeAt(u);
    h === Qt ? l++ : h === $t && c++;
  }
  let p = o;
  for (; p > t + s.length;) {
    let w = e.charCodeAt(p - 1);
    if (
      w === Kt ||
      w === Dp ||
      w === At ||
      w === Tt ||
      w === cs ||
      w === $t ||
      w === Ve ||
      w === qe ||
      w === st
    ) {
      if (w === $t) {
        if (l >= c) break;
        c--;
      }
      p--;
    } else if (w === Zs) {
      for (
        var d = p - 2;
        d > t &&
        ((e.charCodeAt(d) >= ae && e.charCodeAt(d) <= de) ||
          (e.charCodeAt(d) >= _e && e.charCodeAt(d) <= Ie) ||
          (e.charCodeAt(d) >= ue && e.charCodeAt(d) <= he));
      )
        d--;
      d >= t && e.charCodeAt(d) === wa ? (p = d) : p--;
    } else break;
  }
  if (p <= t + s.length) return null;
  var b = t + (a ? 4 : s.length),
    m = e.indexOf("/", b);
  if (((m < 0 || m > p) && (m = p), a && e.indexOf(".", b) === -1)) return null;
  for (var y = -1, g = -1, x = m - 1; x >= b; x--)
    if (e.charCodeAt(x) === Kt)
      if (y < 0) y = x;
      else {
        g = x;
        break;
      }
  for (var v = g >= 0 ? g + 1 : b, x = v; x < m; x++)
    if (e.charCodeAt(x) === qe) return null;
  var A = e.slice(t, p),
    S = a ? "http://" + A : A;
  return {
    node: {
      type: O.link,
      target: S,
      title: void 0,
      children: [{ type: O.text, text: A }],
    },
    end: p,
  };
}
function Rm(e, t, r, n) {
  if (n.disableBareUrls) return null;
  for (var s = t, a = s; s < r;) {
    var i = e.charCodeAt(s);
    if (
      (i >= ae && i <= de) ||
      (i >= _e && i <= Ie) ||
      (i >= ue && i <= he) ||
      i === Kt ||
      i === Tt ||
      i === Gt ||
      i === 36 ||
      i === Ni ||
      i === wa ||
      i === Jr ||
      i === Ve ||
      i === Or ||
      i === Je ||
      i === qt ||
      i === cs ||
      i === br ||
      i === qe ||
      i === Ee ||
      i === Cn ||
      i === nt ||
      i === go ||
      i === st ||
      i === fe
    )
      s++;
    else break;
  }
  if (s === a || s >= r || e.charCodeAt(s) !== bf) return null;
  s++;
  for (var o = s, l = -1, c = s; s < r;) {
    var i = e.charCodeAt(s);
    if ((i >= ae && i <= de) || (i >= _e && i <= Ie) || (i >= ue && i <= he))
      s++;
    else if ((i === fe || i === qe) && s > o) s++;
    else if (i === Kt) {
      if (s === o) break;
      var u = e.charCodeAt(s - 1);
      if (u === fe || u === qe || s - c > 63) break;
      if (s + 1 < r) {
        var h = e.charCodeAt(s + 1);
        if (
          (h >= ae && h <= de) ||
          (h >= _e && h <= Ie) ||
          (h >= ue && h <= he)
        )
          ((l = s), (c = s + 1), s++);
        else break;
      } else break;
    } else break;
  }
  if (s - c > 63 || l < 0) return null;
  var p = e.charCodeAt(s - 1);
  if (
    !((p >= ae && p <= de) || (p >= _e && p <= Ie) || (p >= ue && p <= he)) ||
    s <= l + 1
  )
    return null;
  for (var d = -1, b = l - 1; b >= o; b--)
    if (e.charCodeAt(b) === Kt) {
      d = b;
      break;
    }
  for (var m = d >= 0 ? d + 1 : o, b = m; b < s; b++)
    if (e.charCodeAt(b) === qe) return null;
  var y = e.slice(t, s);
  return {
    node: {
      type: O.link,
      target: "mailto:" + y,
      title: void 0,
      children: [{ type: O.text, text: y }],
    },
    end: s,
  };
}
function Pi(e) {
  for (var t = 0; t < e.length; t++)
    if (
      e[t].type === O.link ||
      ("children" in e[t] && Array.isArray(e[t].children) && Pi(e[t].children))
    )
      return !0;
  return !1;
}
function Ii(e) {
  for (var t = "", r = 0; r < e.length; r++) {
    var n = e[r];
    n.type === O.text
      ? (t += n.text)
      : n.type === O.breakLine
        ? (t += " ")
        : n.type === O.codeInline
          ? (t += n.text)
          : "children" in n && Array.isArray(n.children)
            ? (t += Ii(n.children))
            : n.type === O.image && (t += n.alt || "");
  }
  return t;
}
function Rr(e) {
  return { type: O.text, text: e };
}
function Pm(e, t, r) {
  var n = t + 1;
  if (n >= r) return -1;
  if (e.charCodeAt(n) === Gt) {
    n++;
    var s = n < r && (e.charCodeAt(n) === Mp || e.charCodeAt(n) === Fp);
    s && n++;
    for (var a = n, i = s ? 6 : 7; n < r && n - a <= i;) {
      var o = e.charCodeAt(n),
        l =
          (o >= ue && o <= he) ||
          (s && ((o >= ae && o <= ki) || (o >= _e && o <= Gr)));
      if (!l) break;
      n++;
    }
    return n === a || n - a > i
      ? -1
      : n < r && e.charCodeAt(n) === Zs
        ? n + 1
        : -1;
  }
  for (var c = n; n < r && n - c < 48;) {
    var u = e.charCodeAt(n);
    if ((u >= ae && u <= de) || (u >= _e && u <= Ie) || (u >= ue && u <= he)) {
      n++;
      continue;
    }
    break;
  }
  return n === c ? -1 : n < r && e.charCodeAt(n) === Zs ? n + 1 : -1;
}
function Im(e, t, r, n, s) {
  if (e.charCodeAt(t) !== Te) return null;
  var a = t + 1;
  if (a >= r) return null;
  var i = e.charCodeAt(a);
  if (
    i === Tt &&
    a + 1 < r &&
    e.charCodeAt(a + 1) === fe &&
    a + 2 < r &&
    e.charCodeAt(a + 2) === fe
  ) {
    var o = a + 3;
    if (o < r && e.charCodeAt(o) === pe)
      return { node: { type: O.htmlComment, text: "", l: !0 }, end: o + 1 };
    if (o + 1 < r && e.charCodeAt(o) === fe && e.charCodeAt(o + 1) === pe)
      return { node: { type: O.htmlComment, text: "-", l: !0 }, end: o + 2 };
    var l = e.indexOf("-->", o);
    return l !== -1 && l <= r - 3
      ? {
          node: { type: O.htmlComment, text: e.slice(t + 4, l), l: !1 },
          end: l + 3,
        }
      : null;
  }
  if (i === cs) {
    var c = e.indexOf("?>", a + 1);
    return c !== -1 && c < r
      ? {
          node: {
            type: O.htmlSelfClosing,
            tag: "?",
            attrs: {},
            a: e.slice(t, c + 2),
            b: !1,
          },
          end: c + 2,
        }
      : null;
  }
  if (i === Tt && a + 1 < r) {
    var u = e.charCodeAt(a + 1);
    if (u === He && e.slice(a + 1, a + 8) === "[CDATA[") {
      var h = e.indexOf("]]>", a + 8);
      return h !== -1 && h < r
        ? {
            node: {
              type: O.htmlSelfClosing,
              tag: "![CDATA[",
              attrs: {},
              a: e.slice(t, h + 3),
              b: !1,
            },
            end: h + 3,
          }
        : null;
    }
    if (u >= ae && u <= de) {
      var p = e.indexOf(">", a + 2);
      return p !== -1 && p < r
        ? {
            node: {
              type: O.htmlSelfClosing,
              tag: "!" + e.slice(a + 1, p),
              attrs: {},
              a: e.slice(t, p + 1),
              b: !1,
            },
            end: p + 1,
          }
        : null;
    }
  }
  if (i === Je) {
    var d = a + 1;
    if (d >= r) return null;
    var b = e.charCodeAt(d);
    if (!((b >= ae && b <= de) || (b >= _e && b <= Ie))) return null;
    for (d++; d < r;) {
      var m = e.charCodeAt(d);
      if (
        (m >= ae && m <= de) ||
        (m >= _e && m <= Ie) ||
        (m >= ue && m <= he) ||
        m === fe
      )
        d++;
      else break;
    }
    for (
      ;
      d < r &&
      (e.charCodeAt(d) === P || e.charCodeAt(d) === M || e.charCodeAt(d) === J);
    )
      d++;
    if (d < r && e.charCodeAt(d) === pe) {
      var y = e.slice(a + 1, d).trim();
      return {
        node: {
          type: O.htmlSelfClosing,
          tag: y,
          attrs: {},
          a: e.slice(t, d + 1),
          b: !0,
        },
        end: d + 1,
      };
    }
    return null;
  }
  if (!((i >= ae && i <= de) || (i >= _e && i <= Ie))) return null;
  var g = mr(e, t);
  if (!g) return null;
  var x = g.tag,
    v = x.toLowerCase(),
    A = g.selfClosing;
  if (A || fs(x))
    return {
      node: {
        type: O.htmlSelfClosing,
        tag: x,
        attrs: pr(g.attrs, x, s),
        a: e.slice(t, g.end),
        b: !1,
      },
      end: g.end,
    };
  var S = ds.has(v),
    w = Ri(e.slice(0, r), g.end, x);
  if (w === -1)
    return {
      node: {
        type: O.htmlSelfClosing,
        tag: x,
        attrs: pr(g.attrs, x, s),
        a: e.slice(t, g.end),
        b: !1,
      },
      end: g.end,
    };
  var k = vm(e, "</" + v, w),
    N = e.slice(g.end, k),
    j = [];
  if (S) N.trim() && (j = [{ type: O.text, text: N }]);
  else {
    var E = N.trim();
    if (E) {
      var { inAnchor: L, inline: T, e: q } = n;
      (v === "a" && (n.inAnchor = !0), (n.e = !1));
      var _ =
        E.indexOf(`

`) !== -1 || /^#{1,6}\s/.test(E);
      (_
        ? ((n.inline = !1), (j = jr(E, n, s)))
        : (j = cr(E, 0, E.length, n, s)),
        (n.inAnchor = L),
        (n.inline = T),
        (n.e = q));
    }
  }
  return {
    node: {
      type: O.htmlBlock,
      tag: x,
      attrs: pr(g.attrs, x, s),
      i: g.rawAttrs,
      children: j,
      a: void 0,
      text: N,
      d: !1,
      b: !1,
    },
    end: w,
  };
}
var Bm = 200,
  Kn = 0;
function cr(e, t, r, n, s) {
  if ((Kn++, Kn > Bm)) return (Kn--, [{ type: O.text, text: e.slice(t, r) }]);
  var a = n.g;
  n.g = void 0;
  let i = n;
  if (s.optimizeForStreaming) {
    let ce = function (Oe, Pe) {
        for (var Ke = 1, We = Pe + 1; We < Oe.length; We++) {
          var vt = Oe.charCodeAt(We);
          if (vt === He) Ke++;
          else if (vt === er && (Ke--, Ke === 0)) return We;
        }
        return -1;
      },
      H = e.slice(t, r),
      mt = H;
    for (
      var o = 0,
        l = 0,
        c = 0,
        u = 0,
        h = 0,
        p = -1,
        d = -1,
        b = -1,
        m = -1,
        y = -1,
        g = 0;
      g < H.length;
      g++
    ) {
      var x = H.charCodeAt(g);
      x === Ve
        ? g + 1 < H.length && H.charCodeAt(g + 1) === Ve
          ? (o++, (p = g), g++)
          : (l++, (d = g))
        : x === qe
          ? g + 1 < H.length && H.charCodeAt(g + 1) === qe
            ? (c++, (b = g), g++)
            : (u++, (m = g))
          : x === st &&
            g + 1 < H.length &&
            H.charCodeAt(g + 1) === st &&
            (h++, (y = g), g++);
    }
    var v = [];
    (h % 2 === 1 && y >= 0 && v.push([y, 2]),
      c % 2 === 1 && b >= 0 && v.push([b, 2]),
      u % 2 === 1 && m >= 0 && v.push([m, 1]),
      o % 2 === 1 && p >= 0 && v.push([p, 2]),
      l % 2 === 1 && d >= 0 && v.push([d, 1]),
      v.sort(function (Oe, Pe) {
        return Pe[0] - Oe[0];
      }));
    for (var A = 0; A < v.length; A++) {
      var S = v[A][0],
        w = v[A][1];
      H = H.slice(0, S) + H.slice(S + w);
    }
    let ut = 0,
      It = -1;
    for (let Oe = 0; Oe < H.length; Oe++)
      H.charCodeAt(Oe) === Ee && (ut++, (It = Oe));
    if (ut % 2 === 1 && It !== -1) {
      let Oe = !1,
        Pe = -1,
        Ke = 0;
      for (; Ke < H.length;)
        (H.charCodeAt(Ke) === Ee &&
          (Oe ? ((Oe = !1), (Pe = -1)) : ((Pe = Ke), (Oe = !0))),
          Ke++);
      Oe && Pe !== -1 && (H = H.slice(0, Pe));
    }
    for (var k = !0; k;) {
      k = !1;
      for (var N = -1, j = -1, E = -1, L = !1, T = 0; T < H.length; T++) {
        var q = H.charCodeAt(T);
        if (q === He && (T === 0 || H.charCodeAt(T - 1) !== ot)) {
          var _ = T > 0 && H.charCodeAt(T - 1) === Tt,
            I = _ ? T - 1 : T,
            B = ce(H, T);
          if (B === -1) ((N = I), (L = _), (j = T + 1), (E = H.length));
          else {
            var D = B + 1;
            if (D >= H.length) ((N = I), (L = _), (j = T + 1), (E = B));
            else if (H.charCodeAt(D) === Qt) {
              var we = H.indexOf(")", D + 1);
              we === -1
                ? ((N = I), (L = _), (j = T + 1), (E = B), (T = H.length))
                : (T = we);
            } else if (H.charCodeAt(D) === He) {
              var R = H.indexOf("]", D + 1);
              R === -1
                ? ((N = I), (L = _), (j = T + 1), (E = B), (T = H.length))
                : (T = R);
            } else T = B;
          }
        }
      }
      if (N >= 0) {
        var K = L ? "" : H.slice(j, E);
        ((H = H.slice(0, N) + K), (k = !0));
      }
    }
    let lt = H.match(/<([A-Z][A-Za-z0-9]*)(?:\s[^>]*)?>([^<]*)$/);
    if (lt && lt.index !== void 0) {
      var te = lt[0].length - lt[2].length,
        X = te >= 2 && lt[0].charCodeAt(te - 2) === Je;
      if (!X) {
        for (var Y = !1, Z = 0, Q = 0; Q < lt.index; Q++)
          H.charCodeAt(Q) === Ee && Z++;
        if (((Y = Z % 2 === 1), !Y)) {
          let Oe = lt[1];
          Cr(H, "</" + Oe, 0) === -1 && (H = H.slice(0, lt.index) + lt[2]);
        }
      }
    }
    H !== mt && ((e = e.slice(0, t) + H), (r = t + H.length));
  }
  let F = [];
  var $ = [];
  let ee = t;
  var ge = "",
    ie =
      s.disableAutoLink || s.disableBareUrls || i.inAnchor
        ? -1
        : e.indexOf("@", t);
  for (ie >= r && (ie = -1); t < r;) {
    let ce = e.charCodeAt(t),
      H = null;
    if (ce === Ee) {
      if (((H = Nm(e, t, r)), !H)) {
        var Le = Tr(e, t, r, Ee);
        t += Le - 1;
      }
    } else if (ce === Ve || ce === qe) {
      var ne = Om(e, t, r);
      if (ne) {
        if (ne.canOpen || ne.canClose) {
          (ge || t > ee) && (F.push(Rr(ge + e.slice(ee, t))), (ge = ""));
          var ye = e.slice(t, t + ne.len),
            V = Rr(ye);
          ($.push({
            idx: F.length,
            ch: ce,
            len: ne.len,
            canOpen: ne.canOpen,
            canClose: ne.canClose,
            active: !0,
          }),
            F.push(V),
            (t += ne.len),
            (ee = t));
          continue;
        }
        t += ne.len - 1;
      }
    } else if (ce === st) H = Em(e, t, r, i, s);
    else if (ce === qt) H = jm(e, t, r, i, s);
    else if (ce === He)
      (t + 1 < r && e.charCodeAt(t + 1) === br && (H = _m(e, t, r)),
        H || (H = El(e, t, r, i, s)));
    else if (ce === Tt && t + 1 < r && e.charCodeAt(t + 1) === He)
      H = El(e, t, r, i, s);
    else if (ce === Te)
      ((H = jf(e, t, r)),
        !H &&
          !s.disableParsingRawHTML &&
          !s.ignoreHTMLBlocks &&
          (H = Im(e, t, r, i, s)));
    else if (ce === wa) {
      var me = Pm(e, t, r);
      if (me !== -1) {
        var G = e.slice(t, me),
          be = Ca(G);
        if (be !== G) {
          ((ge = ge + e.slice(ee, t) + be), (t = me), (ee = me));
          continue;
        }
      }
    } else if (
      (ce === Xs || ce === qr || ce === Gr) &&
      !i.inAnchor &&
      !s.disableAutoLink &&
      (t === 0 || e.charCodeAt(t - 1) !== Te)
    ) {
      var Re = t + 1 < r ? e.charCodeAt(t + 1) : 0;
      ((ce === Xs && Re === gn) ||
        (ce === Gr && Re === gn) ||
        (ce === qr && Re === qr)) &&
        (H = Lm(e, t, r, s));
    }
    if (
      (!H &&
        ie >= 0 &&
        ie - t <= 64 &&
        !i.inAnchor &&
        !s.disableAutoLink &&
        !s.disableBareUrls &&
        ((ce >= ae && ce <= de) ||
          (ce >= _e && ce <= Ie) ||
          (ce >= ue && ce <= he)) &&
        ((H = Rm(e, t, r, s)),
        !H && t >= ie && ((ie = e.indexOf("@", t + 1)), ie >= r && (ie = -1))),
      ce === J && i.e)
    ) {
      var ze = !1,
        Ze = 0;
      if (t > ee && e.charCodeAt(t - 1) === ot) ((ze = !0), (Ze = 1));
      else {
        for (var Ue = 0, W = t - 1; W >= ee && e.charCodeAt(W) === P;)
          (Ue++, W--);
        Ue >= 2 && ((ze = !0), (Ze = Ue));
      }
      if (ze) {
        for (
          (ge || t - Ze > ee) &&
            (F.push(Rr(ge + e.slice(ee, t - Ze))), (ge = "")),
            F.push({ type: O.breakLine }),
            t++;
          t < r && e.charCodeAt(t) === P;
        )
          t++;
        ee = t;
        continue;
      }
      var rt = t > ee && e.charCodeAt(t - 1) === P,
        Be = t + 1 < r && e.charCodeAt(t + 1) === P;
      if (rt || Be) {
        for (var Nt = t; Nt > ee && e.charCodeAt(Nt - 1) === P;) Nt--;
        for (
          ge +=
            e.slice(ee, Nt) +
            `
`,
            t++;
          t < r && e.charCodeAt(t) === P;
        )
          t++;
        ee = t;
        continue;
      }
    }
    if (H)
      ((ge || t > ee) && (F.push(Rr(ge + e.slice(ee, t))), (ge = "")),
        F.push(H.node),
        (t = H.end),
        (ee = t));
    else {
      if (ce === ot && t + 1 < r) {
        let mt = e.charCodeAt(t + 1);
        if (bo(mt) & dn) {
          ((ge || t > ee) && (F.push(Rr(ge + e.slice(ee, t))), (ge = "")),
            F.push(Rr(e[t + 1])),
            (t += 2),
            (ee = t));
          continue;
        }
      }
      if ((t++, ie < 0 || ie - t > 64))
        for (; t < r && !(ie >= 0 && ie - t <= 64);) {
          var Ye = e.charCodeAt(t);
          if (Ye < Aa && !Cf[Ye]) t++;
          else break;
        }
    }
  }
  return (
    (ge || r > ee) && (F.push(Rr(ge + e.slice(ee, r))), (ge = "")),
    $.length > 0 && Tm(F, $),
    (n.g = a),
    Kn--,
    F
  );
}
var Dm = 500;
function jr(e, t, r) {
  var n = t.j || 0;
  if (n > Dm) return [{ type: O.text, text: e }];
  if (((t.j = n + 1), r.optimizeForStreaming && !t.m)) {
    var s = e.length;
    s > 0 && e.charCodeAt(s - 1) === J && s--;
    for (var a = s; a > 0 && e.charCodeAt(a - 1) !== J;) a--;
    if (a > 0 && e.charCodeAt(a) === nt) {
      for (var i = !0, o = a; o < s; o++) {
        var l = e.charCodeAt(o);
        if (l !== P && l !== M && l !== fe && l !== At && l !== nt) {
          i = !1;
          break;
        }
      }
      if (i) {
        for (var c = a - 1; c > 0 && e.charCodeAt(c - 1) !== J;) c--;
        e.charCodeAt(c) === nt && (e = e.slice(0, c).trimEnd());
      }
    }
    var u = e.trim(),
      h = u.lastIndexOf(`
`),
      p = h === -1 ? u : u.slice(h + 1);
    if (p.length > 0 && p.charCodeAt(0) === nt) {
      for (var d = !1, b = !1, m = 1; m < p.length; m++) {
        var y = p.charCodeAt(m);
        (y === nt && (d = !0), y === fe && (b = !0));
      }
      d && b && (e = h === -1 ? "" : e.slice(0, e.lastIndexOf(p)).trimEnd());
    }
    for (var g = -1, x = -1, v = -1, A = e.length - 1; A >= 0; A--)
      if (e.charCodeAt(A) === Te) {
        var S = A + 1 < e.length ? e.charCodeAt(A + 1) : 0;
        if ((S >= ae && S <= de) || (S >= _e && S <= Ie)) {
          for (var w = A + 2; w < e.length;) {
            var k = e.charCodeAt(w);
            if (
              (k >= ae && k <= de) ||
              (k >= _e && k <= Ie) ||
              (k >= ue && k <= he)
            )
              w++;
            else break;
          }
          for (var N = w; N < e.length && e.charCodeAt(N) !== pe;) N++;
          if (N < e.length && e.charCodeAt(N - 1) !== Je) {
            for (var j = !1, E = N + 1; E < e.length; E++)
              if (e.charCodeAt(E) === Te) {
                j = !0;
                break;
              }
            j || ((g = A), (x = w), (v = N + 1));
          }
        }
        break;
      }
    if (g >= 0) {
      for (var L = 0, T = 0; T < g; T++) e.charCodeAt(T) === Ee && L++;
      if (L % 2 === 0) {
        var q = e.slice(g + 1, x);
        Cr(e, "</" + q, 0) === -1 && (e = e.slice(0, g) + e.slice(v));
      }
    }
    for (var _ = e.length; _ > 0 && e.charCodeAt(_ - 1) === J;) _--;
    if (_ > 0) {
      for (var I = _; I > 0 && e.charCodeAt(I - 1) !== J;) I--;
      for (var B = I, D = 0; B < _ && e.charCodeAt(B) === P && D < 3;)
        (B++, D++);
      if (I > 0 && B < _ && mm(e, B, _)) {
        for (var we = I - 1, R = we; R > 0 && e.charCodeAt(R - 1) !== J;) R--;
        jt(e, R, we) || (e = e.slice(0, I).trimEnd());
      }
    }
    var K = e.length;
    if (K > 0) {
      for (
        var te = e.lastIndexOf(`
`),
          X = te === -1 ? 0 : te + 1,
          Y = K,
          Z = X,
          Q = 0;
        Z < Y && e.charCodeAt(Z) === P && Q < 3;
      )
        (Z++, Q++);
      if (Z < Y) {
        var F = e.charCodeAt(Z),
          $ = !1;
        if (F === Ve || F === fe || F === Or) {
          var ee = Z + 1;
          if (ee >= Y || e.charCodeAt(ee) === P || e.charCodeAt(ee) === M) {
            for (
              var ge = ee;
              ge < Y && (e.charCodeAt(ge) === P || e.charCodeAt(ge) === M);
            )
              ge++;
            ge >= Y && ($ = !0);
          }
        } else if (F >= ue && F <= he) {
          for (
            var ie = Z;
            ie < Y && e.charCodeAt(ie) >= ue && e.charCodeAt(ie) <= he;
          )
            ie++;
          if (ie < Y && (e.charCodeAt(ie) === Kt || e.charCodeAt(ie) === $t)) {
            var Le = ie + 1;
            if (Le >= Y || e.charCodeAt(Le) === P || e.charCodeAt(Le) === M) {
              for (
                var ne = Le;
                ne < Y && (e.charCodeAt(ne) === P || e.charCodeAt(ne) === M);
              )
                ne++;
              ne >= Y && ($ = !0);
            }
          }
        }
        $ && (e = e.slice(0, X).trimEnd());
      }
    }
  }
  if (t.inline) return cr(e, 0, e.length, t, r);
  let ye = [],
    V = 0,
    me = e.length;
  if (V === 0 && !r.disableFrontmatter && e.startsWith("---")) {
    let W = qp(e);
    if (W && W.hasValidYaml) {
      if (r.preserveFrontmatter !== !1) {
        let rt = e.slice(0, W.endPos).trimEnd();
        ye.push({ type: O.frontmatter, text: rt });
      }
      V = W.endPos;
    }
  }
  for (; V < me;) {
    for (
      var G = e.indexOf(
          `
`,
          V,
        ),
        be = G < 0 ? me : G;
      V < me && jt(e, V, be);
    )
      ((V = be < me ? be + 1 : be),
        V < me &&
          ((G = e.indexOf(
            `
`,
            V,
          )),
          (be = G < 0 ? me : G)));
    if (V >= me) break;
    var Re = e.charCodeAt(V) === ji;
    Xe(e, V, be);
    let W = null;
    if (((_i = e), (Li = V), (Ms = be), !Re && ke >= 4 && !t.inHTML))
      W = ym(e, V);
    else if (!Re) {
      let rt = V + Ne,
        Be = e.charCodeAt(rt);
      Be === Gt
        ? (W = pm(e, V, t, r))
        : Be === pe
          ? (W = bm(e, V, t, r))
          : Be === Ee || Be === st
            ? (W = gm(e, V))
            : Be === fe || Be === Ve || Be === qe
              ? ((W = Er(e, V)), !W && (W = Al(e, V, t, r)))
              : Be === Or || (Be >= ue && Be <= he)
                ? (W = Al(e, V, t, r))
                : Be === Te
                  ? (W = Ef(e, V, t, r))
                  : Be === nt
                    ? (W = Sl(e, V, t, r))
                    : Be === He && (W = Am(e, V, t));
    }
    if (!W) {
      for (var ze = !1, Ze = V; Ze < be; Ze++)
        if (e.charCodeAt(Ze) === nt) {
          ze = !0;
          break;
        }
      ze && (W = Sl(e, V, t, r));
    }
    if ((W || (W = Sm(e, V, t, r)), W))
      (W.node.type !== O.refCollection && ye.push(W.node), (V = W.end));
    else {
      var Ue = e.indexOf(
        `
`,
        V,
      );
      V = Ue < 0 ? me : Ue + 1;
    }
  }
  return ((t.j = n), ye);
}
function Mm(e, t, r, n) {
  var s = mr(e, t);
  return s
    ? {
        tagName: s.tag,
        tagLower: s.tag.toLowerCase(),
        attrs: s.rawAttrs,
        whitespaceBeforeAttrs: s.whitespaceBeforeAttrs,
        isSelfClosing: s.selfClosing,
        hasSpaceBeforeSlash: s.hasSpaceBeforeSlash,
        isClosing: s.isClosing,
        hasNewline:
          s.whitespaceBeforeAttrs.includes(`
`) ||
          s.rawAttrs.includes(`
`),
        endPos: s.end,
      }
    : null;
}
function vo(e, t, r) {
  ((Kn = 0),
    (e = Xp(e)),
    !t.refs && (t.refs = {}),
    (r.optimizeForStreaming || t.inline) && (t.m = hm(e, t.refs, r)));
  var n = !t.k;
  n && ((t.k = []), (t.h = []));
  let s = jr(e, t, r);
  if (n) {
    for (
      var a = t.k,
        i = {
          inline: t.inline,
          inAnchor: t.inAnchor,
          inHTML: t.inHTML,
          htmlDepth: t.c,
          inList: t.inList,
          inBlockQuote: t.inBlockQuote,
          noSetext: t.f,
          depth: t.j,
        },
        o = 0;
      o < a.length;
      o++
    ) {
      var l = a[o];
      ((t.inline = l.inline),
        (t.inAnchor = l.inAnchor),
        (t.inHTML = l.inHTML),
        (t.c = l.htmlDepth),
        (t.inList = l.inList),
        (t.inBlockQuote = l.inBlockQuote),
        (t.f = l.noSetext),
        (t.j = l.depth),
        (t.e = l.breaks));
      var c = cr(l.text, 0, l.text.length, t, r);
      t.e = !1;
      for (var u = 0; u < c.length; u++) l.dest.push(c[u]);
    }
    ((t.inline = i.inline),
      (t.inAnchor = i.inAnchor),
      (t.inHTML = i.inHTML),
      (t.c = i.htmlDepth),
      (t.inList = i.inList),
      (t.inBlockQuote = i.inBlockQuote),
      (t.f = i.noSetext),
      (t.j = i.depth));
    for (var h = t.h, p = 0; p < h.length; p++)
      for (var d = h[p], b = 0; b < d.src.length; b++) {
        var m = d.src[b];
        if (d.unwrap && m.type === O.paragraph)
          for (var y = m.children, g = 0; g < y.length; g++) d.dest.push(y[g]);
        else d.dest.push(m);
      }
    ((t.k = void 0), (t.h = void 0));
  }
  return vf(t.refs) ? [{ type: O.refCollection, refs: t.refs }, ...s] : s;
}
var Bi;
try {
  Bi = le.createElement("div").$$typeof;
} catch {
  Bi = Symbol.for("react.transitional.element");
}
function Di(e, t, r) {
  return {
    $$typeof: Bi,
    type: e,
    key: r != null ? "" + r : null,
    ref: null,
    props: t,
    _owner: null,
    _store: {},
    _debugStack: null,
    _debugTask: null,
  };
}
var Fm = typeof le.createContext < "u" ? le.createContext(void 0) : void 0;
function jl(e, t, r, n, s, a, i, o, l) {
  switch (e.type) {
    case O.blockQuote: {
      let d = { key: r.key };
      return (
        e.alert &&
          ((d.className = "markdown-alert-" + a(e.alert.toLowerCase(), Ht)),
          e.children.unshift(Qp(e.alert))),
        n("blockquote", d, t(e.children, r))
      );
    }
    case O.breakLine:
      return n("br", { key: r.key });
    case O.breakThematic:
      return n("hr", { key: r.key });
    case O.frontmatter:
      return o.preserveFrontmatter ? n("pre", { key: r.key }, e.text) : null;
    case O.codeBlock:
      let p = e.lang ? Ca(e.lang) : "";
      return n(
        "pre",
        { key: r.key },
        n(
          "code",
          { ...Pt(e.attrs), className: p ? `language-${p} lang-${p}` : "" },
          e.text,
        ),
      );
    case O.codeInline:
      return n("code", { key: r.key }, e.text);
    case O.footnoteReference:
      return n(
        "a",
        { key: r.key, href: s(e.target, "a", "href") || void 0 },
        n("sup", null, e.text),
      );
    case O.gfmTask:
      return n("input", {
        checked: e.completed,
        key: r.key,
        readOnly: !0,
        type: "checkbox",
      });
    case O.heading:
      return n(`h${e.level}`, { id: e.id, key: r.key }, t(e.children, r));
    case O.htmlBlock: {
      let d = e;
      if (o.tagfilter && gl(d.tag))
        return n("span", { key: r.key }, "<" + d.tag + ml(d.attrs) + ">");
      if (d.a && d.d) {
        let b = d.tag.toLowerCase(),
          m = dm(b),
          y = d.children && d.children.length > 0;
        if (m) {
          let E = rm(d.a, b, o.tagfilter);
          return /<[a-z][^>]{0,100}>/i.test(d.a)
            ? l(e.tag, {
                key: r.key,
                ...Pt(e.attrs),
                dangerouslySetInnerHTML: { __html: E },
              })
            : l(e.tag, { key: r.key, ...Pt(e.attrs) }, E);
        }
        let g = new RegExp(`^<${d.tag}(\\s|>)`, "i");
        if (y && !g.test(d.a) && o.tagfilter && om(d.a))
          return l(e.tag, { key: r.key, ...Pt(e.attrs) }, t(d.children, r));
        if (um(d.a)) {
          let E = o.tagfilter ? Af(d.a) : d.a;
          return l(e.tag, {
            key: r.key,
            ...Pt(e.attrs),
            dangerouslySetInnerHTML: { __html: E },
          });
        }
        let x = { slugify: (E) => a(E, Ht), sanitizer: s, tagfilter: !0 },
          v = d.a.replace(/>\s+</g, "><").replace(/\n+/g, " ").trim();
        if (
          new RegExp(`^<${d.tag}(\\s[^>]*)?>(\\s*</${d.tag}>)?$`, "i").test(v)
        )
          return d.children && d.children.length > 0
            ? l(e.tag, { key: r.key, ...Pt(e.attrs) }, t(d.children, r))
            : l(e.tag, { key: r.key, ...Pt(e.attrs) });
        let A = vo(v, { inline: !1, refs: i, inHTML: !1 }, x);
        wf(A);
        let S = d.tag.toLowerCase(),
          w = "</" + S + ">",
          k = g.test(v),
          N = v.toLowerCase().trimEnd().endsWith(w),
          j = k && N;
        if (j && y)
          return l(e.tag, { key: r.key, ...Pt(e.attrs) }, t(d.children, r));
        if (j) return t(A.flatMap(un), r);
        var c = tm(A, S);
        if (c.found && c.afterClose.length > 0) {
          var u = c.beforeClose.flatMap(un),
            h = c.afterClose.flatMap(un);
          return Di(
            le.Fragment,
            {
              children: [
                l(e.tag, { key: r.key, ...Pt(e.attrs) }, t(u, r)),
                t(h, r),
              ],
            },
            r.key,
          );
        }
        return l(e.tag, { key: r.key, ...Pt(e.attrs) }, t(A.flatMap(un), r));
      }
      return fs(e.tag)
        ? l(e.tag, { key: r.key, ...Pt(e.attrs) })
        : l(
            e.tag,
            { key: r.key, ...Pt(e.attrs) },
            e.children ? t(e.children, r) : "",
          );
    }
    case O.htmlSelfClosing: {
      let d = e;
      return o.tagfilter && gl(d.tag)
        ? n("span", { key: r.key }, "<" + d.tag + ml(d.attrs) + " />")
        : l(e.tag, { key: r.key, ...Pt(e.attrs) });
    }
    case O.image: {
      let d = e.target != null ? s(e.target, "img", "src") : null;
      return n("img", {
        key: r.key,
        alt: e.alt && e.alt.length > 0 ? e.alt : void 0,
        title: e.title || void 0,
        src: d || void 0,
      });
    }
    case O.link: {
      let d = { key: r.key };
      return (
        e.target != null && (d.href = sm(e.target)),
        e.title && (d.title = e.title),
        n("a", d, t(e.children, r))
      );
    }
    case O.table: {
      let d = e;
      return n(
        "table",
        { key: r.key },
        n(
          "thead",
          { key: "thead" },
          n(
            "tr",
            null,
            d.header.map(function (b, m) {
              return n(
                "th",
                {
                  key: m,
                  style: d.align[m] == null ? {} : { textAlign: d.align[m] },
                },
                t(b, r),
              );
            }),
          ),
        ),
        d.cells.length > 0 &&
          n(
            "tbody",
            { key: "tbody" },
            d.cells.map(function (b, m) {
              return n(
                "tr",
                { key: m },
                b.map(function (y, g) {
                  return n(
                    "td",
                    {
                      key: g,
                      style:
                        d.align[g] == null ? {} : { textAlign: d.align[g] },
                    },
                    t(y, r),
                  );
                }),
              );
            }),
          ),
      );
    }
    case O.text:
      return e.text;
    case O.textFormatted:
      return n(e.tag, { key: r.key }, t(e.children, r));
    case O.orderedList:
    case O.unorderedList: {
      let d = e.type === O.orderedList ? "ol" : "ul";
      return n(
        d,
        { key: r.key, start: e.type === O.orderedList ? e.start : void 0 },
        e.items.map(function (b, m) {
          return n("li", { key: m }, t(b, r));
        }),
      );
    }
    case O.paragraph:
      return n("p", { key: r.key }, t(e.children, r));
    case O.ref:
      return null;
    default:
      return null;
  }
}
var Um = (e, t, r, n, s, a, i) => {
    var o = (c) =>
        c.map(function (u) {
          return "text" in u ? u.text : "";
        }),
      l = (c, u = {}) => {
        var h = (u.renderDepth || 0) + 1;
        if (h > 2500) return o(c);
        u.renderDepth = h;
        for (var p = u.key, d = [], b = !1, m = 0; m < c.length; m++) {
          u.key = m;
          var y;
          if (e) {
            var g = jl.bind(null, c[m], l, u, t, r, n, s, a, i);
            y = e(g, c[m], l, u);
          } else y = jl(c[m], l, u, t, r, n, s, a, i);
          var x = typeof y == "string";
          if (x && b) d[d.length - 1] += y;
          else if (y !== null)
            if (Array.isArray(y))
              for (var v = 0; v < y.length; v++) d.push(y[v]);
            else d.push(y);
          b = x;
        }
        return ((u.key = p), (u.renderDepth = h - 1), d);
      };
    return l;
  },
  qm = (e, t) => {
    let r = Oi(t, e, void 0);
    return r
      ? typeof r == "function" || (typeof r == "object" && "render" in r)
        ? r
        : Oi(t, `${e}.component`, e)
      : e;
  };
function Hm(e, t) {
  let r = { ...(t || {}) };
  r.overrides = r.overrides || {};
  let n = r.slugify || Ht,
    s = r.sanitizer || yo,
    a = r.createElement,
    i = vf(r.overrides),
    o = (v) => Mi(v, { ...r, wrapper: null });
  function l(v) {
    for (var A in v) {
      var S = v[A];
      if (
        typeof S == "string" &&
        S.length > 0 &&
        S.charCodeAt(0) === Te &&
        (lm.test(S) || cm.test(S) || Mm(S, 0))
      ) {
        var w = o(S.trim());
        v[A] = A === "innerHTML" && Array.isArray(w) ? w[0] : w;
      }
    }
  }
  function c(v, A, ...S) {
    var w = A || {},
      k = v;
    if (i) {
      var N = Oi(r.overrides, v + ".props", {});
      ((k = qm(v, r.overrides)),
        (w = {
          ...w,
          ...N,
          className: am(w.className, N.className) || void 0,
        }));
    }
    if (!a) {
      var j = w.key;
      return (
        j != null && delete w.key,
        S.length === 1 ? (w.children = S[0]) : S.length > 1 && (w.children = S),
        Di(k, w, j)
      );
    }
    return a(k, w, ...S);
  }
  function u(v, A, ...S) {
    return (A && l(A), c(v, A, ...S));
  }
  let h = {
      ...r,
      slugify: r.slugify ? (v) => r.slugify(v, Ht) : Ht,
      sanitizer: s,
      tagfilter: r.tagfilter !== !1,
    },
    p = e[0] && e[0].type === O.refCollection ? e[0].refs : {},
    d = Um(r.renderRule, c, s, n, p, r, u),
    b = d(e, { inline: r.forceInline, refs: p }),
    m = nm(p);
  if (
    (m.length &&
      b.push(
        c(
          "footer",
          { key: "footer" },
          m.map(function (v) {
            let A =
                v.identifier.charCodeAt(0) === br
                  ? v.identifier.slice(1)
                  : v.identifier,
              S = vo(v.footnote, { inline: !0, refs: p }, h);
            return c(
              "div",
              { id: n(A, Ht), key: v.identifier },
              A + ": ",
              d(S, { inline: !0, refs: p }),
            );
          }),
        ),
      ),
    r.wrapper === null)
  )
    return b;
  let y = r.wrapper || (r.forceInline ? "span" : "div"),
    g;
  if (b.length > 1 || r.forceWrapper) g = b;
  else return b.length === 1 ? b[0] : null;
  var x = r.wrapperProps ? { ...r.wrapperProps } : {};
  return ((x.children = g), Di(y, x, "outer"));
}
function Mi(e = "", t = {}) {
  let r = { ...(t || {}) };
  ((r.overrides = r.overrides || {}), r.slugify);
  let n = r.sanitizer || yo;
  function s(i) {
    let o = r.forceInline || (!r.forceBlock && !Wp.test(i)),
      l = {
        ...r,
        slugify: r.slugify ? (p) => r.slugify(p, Ht) : Ht,
        sanitizer: n,
        tagfilter: r.tagfilter !== !1,
      },
      c = o ? i : em(i);
    if (r.optimizeForStreaming) {
      var u = c.lastIndexOf("<");
      u !== -1 && c.indexOf(">", u) === -1 && (c = c.slice(0, u));
    }
    let h = vo(c, { inline: o, refs: a }, l);
    return Hm(h, { ...l, forceInline: o });
  }
  let a = {};
  return s(e);
}
function zm(e) {
  let t = le.useRef(e),
    r = t.current;
  if (r !== e) {
    var n = !0,
      s = 0;
    for (var a in e)
      if ((s++, !Object.is(r[a], e[a]))) {
        n = !1;
        break;
      }
    if (n) {
      var i = 0;
      for (var o in r) i++;
      n = i === s;
    }
    n || (t.current = e);
  }
  return t.current;
}
var Km = ({ children: e, options: t, ...r }) => {
    if (!(typeof le.useContext < "u")) {
      let o = {
        ...t,
        overrides: { ...(t == null ? void 0 : t.overrides) },
        wrapperProps: { ...(t == null ? void 0 : t.wrapperProps), ...r },
      };
      return Mi(e ?? "", o);
    }
    let n = le.useContext(Fm),
      s = zm(r),
      a = le.useMemo(
        () => ({
          ...n,
          ...t,
          overrides: {
            ...(n == null ? void 0 : n.overrides),
            ...(t == null ? void 0 : t.overrides),
          },
          wrapperProps: {
            ...(n == null ? void 0 : n.wrapperProps),
            ...(t == null ? void 0 : t.wrapperProps),
            ...s,
          },
        }),
        [n, t, s],
      ),
      i = e ?? "";
    return le.useMemo(() => Mi(i, a), [i, a]);
  },
  Wm = Km,
  Gm = Wm;
const Jm = ({ markdown: e }) =>
  f.jsx("div", {
    className:
      "prose prose-slate prose-lg max-w-none prose-headings:font-serif prose-headings:text-slate-950 prose-h1:mt-0 prose-h1:text-4xl prose-h1:leading-tight prose-h2:mt-12 prose-h2:border-t prose-h2:border-slate-200 prose-h2:pt-8 prose-h2:text-3xl prose-h2:leading-snug prose-h3:mt-10 prose-h3:text-2xl prose-h3:leading-snug prose-p:text-[1.06rem] prose-p:leading-8 prose-li:leading-8 prose-strong:text-slate-950 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.9em] prose-code:font-medium prose-pre:rounded-3xl prose-pre:bg-slate-950 prose-pre:p-5 prose-pre:text-slate-50 prose-a:text-sky-700 prose-a:decoration-sky-300 prose-a:underline-offset-4 hover:prose-a:text-sky-800",
    children: f.jsx(Gm, {
      options: {
        forceBlock: !0,
        overrides: {
          a: { props: { className: "font-medium" } },
          code: { props: { className: "" } },
          pre: { props: { className: "overflow-x-auto" } },
        },
      },
      children: e,
    }),
  });
function Vm(e) {
  return e
    .replace(/^\/blog\/?/, "")
    .replace(/\/+$/, "")
    .replace(/^\/+/, "");
}
function Ym(e, t) {
  let r = document.head.querySelector(`meta[${e}="${t}"]`);
  return (
    r ||
      ((r = document.createElement("meta")),
      r.setAttribute(e, t),
      document.head.appendChild(r)),
    r
  );
}
function Xm(e) {
  if (!(typeof window > "u")) return `${window.location.origin}${siteBase}${e}`;
}
const Zm = () => {
    const e = $i(),
      t = Vm(e.pathname),
      r = t === "*" ? null : Ep(t);
    return (
      le.useEffect(() => {
        if (!r) return;
        const n = _p(r),
          s = n.url ?? Xm(e.pathname),
          a = document.title,
          i = document.documentElement.lang,
          l = [
            { attribute: "name", key: "description", value: n.description },
            { attribute: "name", key: "keywords", value: n.keywords },
            { attribute: "property", key: "og:url", value: s },
            { attribute: "property", key: "og:site_name", value: n.siteName },
            { attribute: "property", key: "og:title", value: n.ogTitle },
            {
              attribute: "property",
              key: "og:description",
              value: n.ogDescription,
            },
            { attribute: "property", key: "og:image", value: n.ogImage },
            { attribute: "property", key: "og:image:alt", value: n.ogImageAlt },
            { attribute: "property", key: "og:type", value: n.ogType },
            {
              attribute: "property",
              key: "article:published_time",
              value: n.publishedTime,
            },
            { attribute: "name", key: "twitter:card", value: n.twitterCard },
            { attribute: "name", key: "twitter:site", value: n.twitterSite },
            {
              attribute: "name",
              key: "twitter:creator",
              value: n.twitterCreator,
            },
            { attribute: "name", key: "twitter:title", value: n.twitterTitle },
            {
              attribute: "name",
              key: "twitter:description",
              value: n.twitterDescription,
            },
            { attribute: "name", key: "twitter:image", value: n.twitterImage },
            {
              attribute: "name",
              key: "twitter:image:alt",
              value: n.twitterImageAlt,
            },
          ].map(({ attribute: u, key: h, value: p }) => {
            if (!p) return null;
            const d = Ym(u, h),
              b = d.content;
            return ((d.content = p), { tag: d, previousContent: b });
          });
        ((document.title = n.title),
          n.lang && (document.documentElement.lang = n.lang));
        const c = (n.tags ?? []).map((u) => {
          const h = document.createElement("meta");
          return (
            h.setAttribute("property", "article:tag"),
            (h.content = u),
            document.head.appendChild(h),
            h
          );
        });
        return () => {
          ((document.title = a),
            (document.documentElement.lang = i),
            c.forEach((u) => u.remove()),
            l.forEach((u) => {
              u && (u.tag.content = u.previousContent);
            }));
        };
      }, [r, e.pathname]),
      t === "*"
        ? f.jsx(jc, { to: "/blog/", replace: !0 })
        : r
          ? f.jsx(Rp, {
              title: r.title,
              description: r.description,
              children: f.jsx(Jm, { markdown: r.markdown }),
            })
          : f.jsx("div", {
              className:
                "min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-6 text-center",
              children: f.jsx("div", {
                className: "space-y-6 max-w-md",
                children: f.jsxs("div", {
                  className: "space-y-4",
                  children: [
                    f.jsx("h1", {
                      className: "text-7xl font-bold text-gray-300",
                      children: "404",
                    }),
                    f.jsx("h2", {
                      className: "text-2xl font-bold text-gray-800",
                      children: "Page Not Found",
                    }),
                    f.jsx("p", {
                      className: "text-base text-muted-foreground",
                      children:
                        "Sorry, the blog post you are looking for does not exist or has been removed.",
                    }),
                  ],
                }),
              }),
            })
    );
  },
  Qm = () =>
    f.jsxs(Oc, {
      children: [
        f.jsx(Mt, { index: !0, element: f.jsx(Lp, {}) }),
        f.jsx(Mt, { path: ":slug", element: f.jsx(Zm, {}) }),
        f.jsx(Mt, {
          path: "*",
          element: f.jsx(jc, { to: "/blog/", replace: !0 }),
        }),
      ],
    });
function Ga({
  eyebrow: e,
  title: t,
  description: r,
  tone: n = "light",
  action: s,
  className: a,
}) {
  const i = n === "light";
  return f.jsxs("div", {
    className: Ae(
      "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
      a,
    ),
    children: [
      f.jsxs("div", {
        className: "max-w-[680px]",
        children: [
          f.jsx("p", {
            className: Ae(
              "eyebrow",
              i ? "text-brand-teal" : "text-brand-teal-soft/80",
            ),
            children: e,
          }),
          f.jsx("h2", {
            className: Ae(
              "mt-4 font-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] sm:text-[34px] sm:leading-[40px] lg:text-[38px] lg:leading-[44px]",
              i ? "text-brand-navy" : "text-white",
            ),
            children: t,
          }),
          r
            ? f.jsx("p", {
                className: Ae(
                  "mt-4 text-[15.5px] leading-[26px] sm:text-[16px]",
                  i ? "text-ink-muted" : "text-white/70",
                ),
                children: r,
              })
            : null,
        ],
      }),
      s ? f.jsx("div", { className: "shrink-0", children: s }) : null,
    ],
  });
}
function ServiceScene({ service }) {
  const ref = le.useRef(null);
  le.useEffect(() => {
    const el = ref.current;
    const target = el.closest('a') || el;
    const svg = el.querySelector('svg');
    let timer;
    function stop() {
      clearTimeout(timer);
      svg.classList.remove('run');
    }
    function play() {
      stop();
      svg.getBoundingClientRect();
      svg.classList.add('run');
      timer = setTimeout(stop, 3200);
    }
    function hover(event) {
      if (event.pointerType === 'mouse') play();
    }
    const events = {pointerenter:hover, pointerdown:play, focus:play};
    for (const [event, handler] of Object.entries(events)) target.addEventListener(event, handler);
    return () => {
      stop();
      for (const [event, handler] of Object.entries(events)) target.removeEventListener(event, handler);
    };
  }, [service.slug]);
  return f.jsx("span", {
    ref,
    className: "service-scene scene-" + service.index,
    role: "img",
    "aria-label": service.title,
    dangerouslySetInnerHTML: { __html: artwork[service.slug] },
  });
}

function WagonSelector() {
  const [selected, select] = le.useState(Ft[0].id);
  const [preview, showPreview] = le.useState(null);
  const wagon = Ft.find(item => item.id === (preview || selected));
  const [measure, capacity, payload, cargo, note] = specifications[wagon.id];
  function choose(id) {
    showPreview(null);
    select(id);
  }
  return f.jsxs("div", {
    className: "fleet",
    children: [
      f.jsxs("div", {
        className: "fleet-layout",
        children: [
          f.jsx(If, { value: selected, onChange: choose, onPreview: showPreview, preview }),
          f.jsxs("article", {
            className: "fleet-info",
            "aria-live": "polite",
            children: [
              f.jsx("h3", { children: wagon.name }),
              f.jsx(WagonIcon, { variant: wagon.id }),
              f.jsx("dl", {
                children: [[measure, capacity], ["Грузоподъёмность", payload]].map(([term, value]) =>
                  f.jsxs("div", { children: [
                    f.jsx("dt", { children: term }),
                    f.jsx("dd", { children: value }),
                  ] }, term)
                ),
              }),
              f.jsx("p", { children: cargo }),
              f.jsx("p", { className: "fleet-note", children: note }),
            ],
          }),
        ],
      }),
      f.jsx("p", { className: "fleet-caption", children: "Характеристики приведены для примера. Точные параметры и наличие вагонов уточняем по модели, станции и дате погрузки." }),
    ],
  });
}

function ServiceGuide({ service }) {
  return f.jsx("div", {
    className: "service-guide",
    children: guides[service.slug].map(([title, text]) =>
      f.jsxs("section", {
        children: [f.jsx("h3", { children: title }), f.jsx("p", { children: text })],
      }, title)
    ),
  });
}

function wo({ service: e }) {
  return f.jsxs(se, {
    to: `/services/${e.slug}`,
    className:
      "group relative flex h-full flex-col border border-line bg-white p-6 transition-all duration-200 hover:border-[#9AAEB6] hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 lg:p-7",
    children: [
      f.jsx(ServiceScene, { service: e }),
      f.jsx("h3", {
        className:
          "mt-5 font-display text-[19px] font-semibold leading-[26px] tracking-[-0.01em] text-brand-navy transition-colors group-hover:text-brand-teal",
        children: e.title,
      }),
      f.jsx("p", {
        className: "mt-3 flex-1 text-[14px] leading-[23px] text-ink-muted",
        children: e.card,
      }),
      f.jsxs("span", {
        className:
          "mt-6 flex items-center justify-between border-t border-line pt-4",
        children: [
          f.jsx("span", {
            className: "font-display text-[13px] font-medium text-brand-navy",
            children: copyRu.common_001,
          }),
          f.jsx(Sc, {
            className:
              "h-4 w-4 text-brand-navy transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-teal",
          }),
        ],
      }),
    ],
  });
}
// Данные компании
const $m = [
    { value: "12", label: copyRu.services_001 },
    { value: "8", label: copyRu.services_002 },
    { value: "14", label: copyRu.services_003 },
    { value: "4", label: copyRu.services_004 },
  ],
  Zr = [
    {
      slug: "railway-freight",
      index: "01",
      title: copyRu.services_005,
      card: copyRu.services_006,
      lead: copyRu.services_007,
      paragraphs: [copyRu.services_008, copyRu.services_009,
        "В запросе на расчёт укажите станции отправления и назначения, груз, вес партии и дату погрузки. Если у отправителя есть свои вагоны, укажите их количество и тип.",
      ],
      scope: [
        {
          title: copyRu.services_010,
          text: copyRu.services_011,
        },
        {
          title: copyRu.services_012,
          text: copyRu.services_013,
        },
        {
          title: copyRu.services_014,
          text: copyRu.services_015,
        },
        {
          title: copyRu.services_016,
          text: copyRu.services_017,
        },
        {
          title: copyRu.services_018,
          text: copyRu.services_019,
        },
      ],
    },
    {
      slug: "rolling-stock",
      index: "02",
      title: copyRu.services_020,
      card: copyRu.services_021,
      lead: copyRu.services_022,
      paragraphs: [copyRu.services_023, copyRu.services_024],
      scope: [
        {
          title: copyRu.services_025,
          text: copyRu.services_026,
        },
        {
          title: copyRu.services_027,
          text: copyRu.services_028,
        },
        {
          title: copyRu.services_029,
          text: copyRu.services_030,
        },
        {
          title: copyRu.services_031,
          text: copyRu.services_032,
        },
        {
          title: copyRu.services_033,
          text: copyRu.services_034,
        },
      ],
      image: "rolling-stock",
    },
    {
      slug: "freight-forwarding",
      index: "03",
      title: copyRu.services_035,
      card: copyRu.services_036,
      lead: copyRu.services_037,
      paragraphs: [copyRu.services_038, copyRu.services_039],
      scope: [
        {
          title: copyRu.services_040,
          text: copyRu.services_041,
        },
        {
          title: copyRu.services_042,
          text: copyRu.services_043,
        },
        {
          title: copyRu.services_044,
          text: copyRu.services_045,
        },
        {
          title: copyRu.services_046,
          text: copyRu.services_047,
        },
        {
          title: copyRu.services_048,
          text: copyRu.services_049,
        },
        {
          title: copyRu.services_050,
          text: copyRu.services_051,
        },
        {
          title: copyRu.services_052,
          text: copyRu.services_053,
        },
      ],
      image: "forwarding-desk",
    },
    {
      slug: "tariff-payment",
      index: "04",
      title: copyRu.services_054,
      card: copyRu.services_055,
      lead: copyRu.services_056,
      paragraphs: [copyRu.services_057, copyRu.services_058],
      scope: [
        {
          title: copyRu.services_059,
          text: copyRu.services_060,
        },
        {
          title: copyRu.services_061,
          text: copyRu.services_062,
        },
        {
          title: copyRu.services_063,
          text: copyRu.services_064,
        },
        {
          title: copyRu.services_065,
          text: copyRu.services_066,
        },
        {
          title: copyRu.services_067,
          text: copyRu.services_068,
        },
      ],
    },
    {
      slug: "transit",
      index: "05",
      title: copyRu.services_069,
      card: copyRu.services_070,
      lead: copyRu.services_071,
      paragraphs: [copyRu.services_072, copyRu.services_073,
        "Для расчёта транзита через Казахстан сообщите станции отправления и назначения, наименование груза, вес и тип вагона или контейнера. Если пограничные переходы уже согласованы, укажите их в запросе. По этим данным мы уточним маршрут и необходимость перегруза.",
      ],
      scope: [
        {
          title: copyRu.services_074,
          text: copyRu.services_075,
        },
        {
          title: copyRu.services_076,
          text: copyRu.services_077,
        },
        {
          title: copyRu.services_078,
          text: copyRu.services_079,
        },
        {
          title: copyRu.services_080,
          text: copyRu.services_081,
        },
        {
          title: copyRu.services_082,
          text: copyRu.services_083,
        },
      ],
    },
    {
      slug: "containers-multimodal",
      index: "06",
      title: copyRu.services_084,
      card: copyRu.services_085,
      lead: copyRu.services_086,
      paragraphs: [copyRu.services_087, copyRu.services_088],
      scope: [
        {
          title: copyRu.services_089,
          text: copyRu.services_090,
        },
        {
          title: copyRu.services_091,
          text: copyRu.services_092,
        },
        {
          title: copyRu.services_093,
          text: copyRu.services_094,
        },
        {
          title: copyRu.services_095,
          text: copyRu.services_096,
        },
        {
          title: copyRu.services_097,
          text: copyRu.services_098,
        },
        {
          title: copyRu.services_099,
          text: copyRu.services_100,
        },
      ],
      image: "container-terminal",
    },
  ],
  eg = (e) => Zr.find((t) => t.slug === e),
  Ft = [
    {
      id: "grain-hopper",
      name: copyRu.wagons_001,
      cargo: copyRu.wagons_002,
      detail: copyRu.wagons_003,
    },
    {
      id: "gondola",
      name: copyRu.wagons_004,
      cargo: copyRu.wagons_005,
      detail: copyRu.wagons_006,
    },
    {
      id: "boxcar",
      name: copyRu.wagons_007,
      cargo: copyRu.wagons_008,
      detail: copyRu.wagons_009,
    },
    {
      id: "tank",
      name: copyRu.wagons_010,
      cargo: copyRu.wagons_011,
      detail: copyRu.wagons_012,
    },
    {
      id: "flat",
      name: copyRu.wagons_013,
      cargo: copyRu.wagons_014,
      detail: copyRu.wagons_015,
    },
    {
      id: "container-flat",
      name: copyRu.wagons_016,
      cargo: copyRu.wagons_017,
      detail: copyRu.wagons_018,
    },
    {
      id: "mineral-hopper",
      name: copyRu.wagons_019,
      cargo: copyRu.wagons_020,
      detail: copyRu.wagons_021,
    },
    {
      id: "cement-hopper",
      name: copyRu.wagons_022,
      cargo: copyRu.wagons_023,
      detail: copyRu.wagons_024,
    },
  ],
  Fi = [
    { name: copyRu.routes_001, x: 665, y: 74, align: "center" },
    { name: copyRu.routes_002, x: 303, y: 83, align: "center" },
    { name: copyRu.routes_003, x: 186, y: 137, align: "right" },
    { name: copyRu.routes_004, x: 869, y: 294, align: "left" },
    { name: copyRu.routes_005, x: 781, y: 432, align: "left" },
    { name: copyRu.routes_006, x: 710, y: 512, align: "left" },
    { name: copyRu.routes_007, x: 556, y: 493, align: "center" },
    { name: copyRu.routes_008, x: 352, y: 514, align: "center" },
    { name: copyRu.routes_009, x: 478, y: 565, align: "center" },
    { name: copyRu.routes_010, x: 244, y: 534, align: "right" },
    { name: copyRu.routes_011, x: 177, y: 410, align: "right" },
    { name: copyRu.routes_012, x: 150, y: 292, align: "right" },
    { name: copyRu.routes_013, x: 138, y: 471, align: "right" },
    { name: copyRu.routes_014, x: 505, y: 283, align: "center" },
  ],
  tg = [
    copyRu.routes_015,
    copyRu.routes_016,
    copyRu.routes_017,
    copyRu.routes_018,
    copyRu.routes_019,
    copyRu.routes_020,
    copyRu.routes_021,
    copyRu.routes_022,
    copyRu.routes_023,
    copyRu.routes_024,
    copyRu.routes_025,
  ],
  rg = [
    {
      num: "01",
      title: copyRu.routes_026,
      text: copyRu.routes_027,
      slug: "railway-freight",
    },
    {
      num: "02",
      title: copyRu.routes_028,
      text: copyRu.routes_029,
      slug: "rolling-stock",
    },
    {
      num: "03",
      title: copyRu.routes_030,
      text: copyRu.routes_031,
      slug: "freight-forwarding",
    },
    {
      num: "04",
      title: copyRu.routes_032,
      text: copyRu.routes_033,
      slug: "tariff-payment",
    },
    {
      num: "05",
      title: copyRu.routes_034,
      text: copyRu.routes_035,
      slug: "tariff-payment",
    },
    {
      num: "06",
      title: copyRu.routes_036,
      text: copyRu.routes_037,
      slug: "transit",
    },
    {
      num: "07",
      title: copyRu.routes_038,
      text: copyRu.routes_039,
      slug: "railway-freight",
    },
    {
      num: "08",
      title: copyRu.routes_040,
      text: copyRu.routes_041,
      slug: "freight-forwarding",
    },
    {
      num: "09",
      title: copyRu.routes_042,
      text: copyRu.routes_043,
      slug: "freight-forwarding",
    },
    {
      num: "10",
      title: copyRu.routes_044,
      text: copyRu.routes_045,
      slug: "railway-freight",
    },
    {
      num: "11",
      title: copyRu.routes_046,
      text: copyRu.routes_047,
      slug: "rolling-stock",
    },
    {
      num: "12",
      title: copyRu.routes_048,
      text: copyRu.routes_049,
      slug: "railway-freight",
    },
  ],
  Of = [
    {
      title: copyRu.routes_050,
      text: copyRu.routes_051,
    },
    {
      title: copyRu.routes_052,
      text: copyRu.routes_053,
    },
    {
      title: copyRu.routes_054,
      text: copyRu.routes_055,
    },
    {
      title: copyRu.routes_056,
      text: copyRu.routes_057,
    },
    {
      title: copyRu.routes_058,
      text: copyRu.routes_059,
    },
    {
      title: copyRu.routes_060,
      text: copyRu.routes_061,
    },
    {
      title: copyRu.routes_062,
      text: copyRu.routes_063,
    },
    {
      title: copyRu.routes_064,
      text: copyRu.routes_065,
    },
    {
      title: copyRu.routes_066,
      text: copyRu.routes_067,
    },
    {
      title: copyRu.routes_068,
      text: copyRu.routes_069,
    },
  ],
  Tf = [
    {
      slug: "news",
      title: copyRu.pages_001,
      eyebrow: copyRu.pages_002,
      description: copyRu.pages_003,
      items: [copyRu.pages_004, copyRu.pages_005, copyRu.pages_006],
      note: copyRu.pages_007,
    },
    {
      slug: "vacancies",
      title: copyRu.pages_008,
      eyebrow: copyRu.pages_009,
      description: copyRu.pages_010,
      items: [copyRu.pages_011, copyRu.pages_012, copyRu.pages_013],
      note: copyRu.pages_014,
    },
    {
      slug: "documents",
      title: copyRu.pages_015,
      eyebrow: copyRu.pages_016,
      description: copyRu.pages_017,
      items: [copyRu.pages_018, copyRu.pages_019, copyRu.pages_020],
      note: copyRu.pages_021,
    },
    {
      slug: "contacts",
      title: copyRu.pages_029,
      eyebrow: copyRu.pages_030,
      description: copyRu.pages_031,
      items: [copyRu.pages_032, copyRu.pages_033, copyRu.pages_034],
      note: copyRu.pages_035,
    },
  ],
  ng = (e) => Tf.find((t) => t.slug === e),
  Ol = [
    { label: copyRu.pages_036, to: "/" },
    { label: copyRu.pages_037, to: "/#services" },
    { label: copyRu.pages_038, to: "/#rolling-stock" },
    { label: copyRu.pages_039, to: "/#geography" },
    { label: copyRu.pages_040, to: "/#about" },
  ],
  Ui = Tf.map((e) => ({ label: e.title, to: `/${e.slug}` })),
  sg = () => {
    const e = new Date(),
      t = `${String(e.getDate()).padStart(2, "0")}${String(e.getMonth() + 1).padStart(2, "0")}`,
      r = String(Math.floor(1e3 + Math.random() * 9e3));
    return `RG-${t}-${r}`;
  },
  fg = /^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/,
  dg = /^(?=(?:\D*\d){9,15}\D*$)\+?[\d ()-]+$/,
  _l = {
    from: "",
    to: "",
    cargo: "",
    wagon: "",
    volume: "",
    name: "",
    phone: "",
    email: "",
  },
  ug = (e) => {
    const t = {};
    return (
      e.from.trim().length < 2 && (t.from = copyRu.form_001),
      e.to.trim().length < 2 && (t.to = copyRu.form_002),
      e.from.trim().length >= 2 &&
        e.to.trim().length >= 2 &&
        e.from.trim().toLowerCase() === e.to.trim().toLowerCase() &&
        (t.to = copyRu.form_003),
      e.cargo || (t.cargo = copyRu.form_004),
      e.wagon || (t.wagon = copyRu.form_005),
      e.volume.trim()
        ? (/[1-9]/.test(e.volume) && !/^[-−]/.test(e.volume.trim())) ||
          (t.volume = copyRu.form_006)
        : (t.volume = copyRu.form_007),
      e.name.trim().length < 2 && (t.name = copyRu.form_008),
      !e.phone.trim() && !e.email.trim()
        ? (t.phone = copyRu.form_009)
        : e.phone.trim() &&
          !dg.test(e.phone.trim()) &&
          (t.phone = copyRu.form_010),
      e.email.trim() && !fg.test(e.email.trim()) && (t.email = copyRu.form_011),
      t
    );
  };
function hg({ compact: e = !1 }) {
  const draft = $i().state?.railDraft;
  const [t, r] = le.useState(() => {
      const values = {..._l};
      for (const field of ["from","to","volume"]) {
        if (typeof draft?.[field] === "string") values[field] = draft[field].slice(0,100);
      }
      if (tg.includes(draft?.cargo)) values.cargo = draft.cargo;
      if (Ft.some(item => item.id === draft?.wagon)) values.wagon = draft.wagon;
      return values;
    }),
    [n, s] = le.useState(""),
    [a, i] = le.useState(() => typeof draft?.comment === "string" ? draft.comment.slice(0,400) : ""),
    [o, l] = le.useState({}),
    [c, u] = le.useState("idle"),
    [h, p] = le.useState(null),
    d = (x, v) => {
      (r((A) => ({ ...A, [x]: v })), o[x] && l((A) => ({ ...A, [x]: void 0 })));
    },
    b = async (x) => {
      var A;
      x.preventDefault();
      const v = ug(t);
      if ((l(v), Object.keys(v).length > 0)) {
        const S = document.querySelector('[data-invalid="true"]');
        S == null || S.focus();
        return;
      }
      u("submitting");
      try {
        const S = {
          number: sg(),
          from: t.from.trim(),
          to: t.to.trim(),
          cargo: t.cargo,
          wagon:
            ((A = Ft.find((w) => w.id === t.wagon)) == null
              ? void 0
              : A.name) ?? t.wagon,
          volume: t.volume.trim(),
          name: t.name.trim(),
          company: n.trim() || void 0,
          phone: t.phone.trim(),
          email: t.email.trim(),
          comment: a.trim() || void 0,
        };
        (p(S), u("success"));
      } catch {
        (u("idle"),
          l({
            form: copyRu.form_012,
          }));
      }
    },
    m = () => {
      (r(_l), s(""), i(""), l({}), p(null), u("idle"));
    },
    y = (x) => ({
      "data-invalid": o[x] ? "true" : void 0,
      "aria-invalid": !!o[x],
      "aria-describedby": o[x] ? `request-${x}-error` : void 0,
    }),
    g = (x) =>
      o[x]
        ? f.jsx("p", {
            id: `request-${x}-error`,
            className: "field-error",
            role: "alert",
            children: o[x],
          })
        : null;
  return c === "success" && h
    ? f.jsxs("div", {
        className: "border border-line bg-white",
        children: [
          f.jsxs("div", {
            className:
              "flex items-start gap-4 border-b border-line bg-brand-teal-soft/60 px-6 py-6 sm:px-8",
            children: [
              f.jsx("span", {
                className:
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white",
                children: f.jsx(Nc, { className: "h-5 w-5" }),
              }),
              f.jsxs("div", {
                children: [
                  f.jsxs("p", {
                    className:
                      "font-mono text-[12px] uppercase tracking-[0.16em] text-brand-navy/60",
                    children: [copyRu.form_013, h.number],
                  }),
                  f.jsx("h3", {
                    className:
                      "mt-1.5 font-display text-[21px] font-semibold leading-7 text-brand-navy",
                    children: copyRu.form_014,
                  }),
                  f.jsx("p", {
                    className: "mt-1.5 text-[14px] leading-6 text-ink-muted",
                    children: copyRu.form_015,
                  }),
                ],
              }),
            ],
          }),
          f.jsx("dl", {
            className: "divide-y divide-line px-6 sm:px-8",
            children: [
              [copyRu.form_016, h.from],
              [copyRu.form_017, h.to],
              [copyRu.form_018, h.cargo],
              [copyRu.form_019, h.wagon],
              [copyRu.form_020, h.volume],
              [
                copyRu.form_021,
                [h.name, h.phone, h.email].filter(Boolean).join(" · "),
              ],
            ].map(([x, v]) =>
              f.jsxs(
                "div",
                {
                  className:
                    "grid gap-1 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4",
                  children: [
                    f.jsx("dt", {
                      className: "text-[12.5px] leading-5 text-ink-muted",
                      children: x,
                    }),
                    f.jsx("dd", {
                      className: "text-[14px] leading-5 text-ink",
                      children: v,
                    }),
                  ],
                },
                x,
              ),
            ),
          }),
          f.jsxs("div", {
            className:
              "flex flex-col gap-3 border-t border-line px-6 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8",
            children: [
              f.jsx("p", {
                className: "text-[12.5px] leading-5 text-ink-muted",
                children: copyRu.form_022,
              }),
              f.jsx(MailDraft, { data: h }),
              f.jsxs("button", {
                type: "button",
                onClick: m,
                className: "btn btn-outline h-10 px-4 text-[13px]",
                children: [
                  f.jsx(pu, { className: "h-3.5 w-3.5" }),
                  copyRu.form_023,
                ],
              }),
            ],
          }),
        ],
      })
    : f.jsxs("form", {
        onSubmit: b,
        noValidate: !0,
        className: "border border-line bg-white",
        children: [
          f.jsxs("fieldset", {
            className: "border-b border-line px-5 py-6 sm:px-8 sm:py-7",
            children: [
              f.jsxs("legend", {
                className:
                  "mb-5 flex items-center gap-3 px-0 font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-navy",
                children: [
                  f.jsx("span", {
                    className:
                      "font-mono text-[12px] font-medium text-brand-ochre",
                    children: "01",
                  }),
                  copyRu.form_024,
                ],
              }),
              f.jsxs("div", {
                className: "grid gap-4 sm:grid-cols-2",
                children: [
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-from",
                        children: [
                          copyRu.form_025,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsx("input", {
                        id: "request-from",
                        name: "from",
                        className: Ae("field", o.from && "field-invalid"),
                        placeholder: copyRu.form_026,
                        value: t.from,
                        onChange: (x) => d("from", x.target.value),
                        autoComplete: "off",
                        ...y("from"),
                      }),
                      g("from"),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-to",
                        children: [
                          copyRu.form_027,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsx("input", {
                        id: "request-to",
                        name: "to",
                        className: Ae("field", o.to && "field-invalid"),
                        placeholder: copyRu.form_028,
                        value: t.to,
                        onChange: (x) => d("to", x.target.value),
                        autoComplete: "off",
                        ...y("to"),
                      }),
                      g("to"),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-cargo",
                        children: [
                          copyRu.form_029,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsxs("select", {
                        id: "request-cargo",
                        name: "cargo",
                        className: Ae(
                          "field appearance-none bg-white pr-9",
                          o.cargo && "field-invalid",
                        ),
                        value: t.cargo,
                        onChange: (x) => d("cargo", x.target.value),
                        ...y("cargo"),
                        children: [
                          f.jsx("option", {
                            value: "",
                            children: copyRu.form_030,
                          }),
                          tg.map((x) =>
                            f.jsx("option", { value: x, children: x }, x),
                          ),
                        ],
                      }),
                      g("cargo"),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-wagon",
                        children: [
                          copyRu.form_031,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsxs("select", {
                        id: "request-wagon",
                        name: "wagon",
                        className: Ae(
                          "field appearance-none bg-white pr-9",
                          o.wagon && "field-invalid",
                        ),
                        value: t.wagon,
                        onChange: (x) => d("wagon", x.target.value),
                        ...y("wagon"),
                        children: [
                          f.jsx("option", {
                            value: "",
                            children: copyRu.form_032,
                          }),
                          Ft.map((x) =>
                            f.jsx(
                              "option",
                              { value: x.id, children: x.name },
                              x.id,
                            ),
                          ),
                        ],
                      }),
                      g("wagon"),
                    ],
                  }),
                  f.jsxs("div", {
                    className: e ? "" : "sm:col-span-2",
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-volume",
                        children: [
                          copyRu.form_033,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsx("input", {
                        id: "request-volume",
                        name: "volume",
                        className: Ae("field", o.volume && "field-invalid"),
                        placeholder: copyRu.form_034,
                        value: t.volume,
                        onChange: (x) => d("volume", x.target.value),
                        ...y("volume"),
                      }),
                      g("volume"),
                    ],
                  }),
                ],
              }),
            ],
          }),
          f.jsxs("fieldset", {
            className: Ae("border-b border-line px-5 py-6 sm:px-8 sm:py-7"),
            children: [
              f.jsxs("legend", {
                className:
                  "mb-5 flex items-center gap-3 px-0 font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-navy",
                children: [
                  f.jsx("span", {
                    className:
                      "font-mono text-[12px] font-medium text-brand-ochre",
                    children: "02",
                  }),
                  copyRu.form_035,
                ],
              }),
              f.jsxs("div", {
                className: "grid gap-4 sm:grid-cols-2",
                children: [
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-name",
                        children: [
                          copyRu.form_036,
                          f.jsx("span", {
                            className: "text-brand-ochre",
                            children: "*",
                          }),
                        ],
                      }),
                      f.jsx("input", {
                        id: "request-name",
                        name: "name",
                        className: Ae("field", o.name && "field-invalid"),
                        placeholder: copyRu.form_037,
                        value: t.name,
                        onChange: (x) => d("name", x.target.value),
                        autoComplete: "name",
                        ...y("name"),
                      }),
                      g("name"),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsx("label", {
                        className: "field-label",
                        htmlFor: "request-company",
                        children: copyRu.form_038,
                      }),
                      f.jsx("input", {
                        id: "request-company",
                        name: "company",
                        className: "field",
                        placeholder: copyRu.form_039,
                        value: n,
                        onChange: (x) => s(x.target.value),
                        autoComplete: "organization",
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsxs("label", {
                        className: "field-label",
                        htmlFor: "request-phone",
                        children: [
                          copyRu.form_040,
                          f.jsx("span", {
                            className: "text-ink-muted",
                            children: copyRu.form_041,
                          }),
                        ],
                      }),
                      f.jsx("input", {
                        id: "request-phone",
                        name: "phone",
                        type: "tel",
                        className: Ae("field", o.phone && "field-invalid"),
                        placeholder: "+7 (___) ___-__-__",
                        value: t.phone,
                        onChange: (x) => d("phone", x.target.value),
                        autoComplete: "tel",
                        ...y("phone"),
                      }),
                      g("phone"),
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsx("label", {
                        className: "field-label",
                        htmlFor: "request-email",
                        children: "E-mail",
                      }),
                      f.jsx("input", {
                        id: "request-email",
                        name: "email",
                        type: "email",
                        className: Ae("field", o.email && "field-invalid"),
                        placeholder: "name@company.kz",
                        value: t.email,
                        onChange: (x) => d("email", x.target.value),
                        autoComplete: "email",
                        ...y("email"),
                      }),
                      g("email"),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "sm:col-span-2",
                    children: [
                      f.jsx("label", {
                        className: "field-label",
                        htmlFor: "request-comment",
                        children: copyRu.form_042,
                      }),
                      f.jsx("textarea", {
                        id: "request-comment",
                        name: "comment",
                        className: "field field-textarea",
                        placeholder: copyRu.form_043,
                        value: a,
                        onChange: (x) => i(x.target.value),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          f.jsxs("div", {
            className: "px-5 py-5 sm:px-8",
            children: [
              o.form
                ? f.jsx("p", {
                    className:
                      "mb-4 border border-[#B42318]/25 bg-[#FDECEA] px-3 py-2 text-[13px] leading-5 text-[#B42318]",
                    role: "alert",
                    children: o.form,
                  })
                : null,
              f.jsxs("div", {
                className:
                  "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
                children: [
                  f.jsx("p", {
                    className:
                      "max-w-[360px] text-[12px] leading-[19px] text-ink-muted",
                    children: copyRu.form_044,
                  }),
                  f.jsx("button", {
                    type: "submit",
                    disabled: c === "submitting",
                    "aria-busy": c === "submitting",
                    className:
                      "btn btn-navy w-full shrink-0 sm:w-auto rg-prepare",
                    children:
                      c === "submitting"
                        ? f.jsxs(f.Fragment, {
                            children: [
                              f.jsx(kc, { className: "h-4 w-4 animate-spin" }),
                              copyRu.form_045,
                            ],
                          })
                        : f.jsxs(f.Fragment, {
                            children: [
                              copyRu.form_046,
                              f.jsx(Nr, { className: "h-4 w-4" }),
                            ],
                          }),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
}
const rn = { x: 505, y: 283 },
  pg =
    "M807,225.2L805.1,225.1L804.4,225L803.7,225L801.9,226.4L801.4,226.5L800.5,226.4L800.1,226.5L799.9,226.9L799.7,227.7L799.6,228.2L799.1,228.8L799,229.2L798.8,229.6L798.7,230.1L798.8,230.5L798.9,230.9L799.2,231.4L799.7,232.1L800.3,232.4L800.6,232.8L800.5,233.6L800.3,234L800.2,234.2L800.3,234.4L800.7,235.3L800.8,235.6L800.8,235.9L800.1,237.8L799.6,238.7L799.4,239L799.3,239.4L799.2,240.2L799.1,240.6L798.9,240.9L797.4,242L796,242.3L795.6,242.5L795.4,242.9L795,243.8L794.2,244.4L791.4,244.9L788.2,246.2L787.8,246.7L787.6,247.5L786.8,252.9L787,255.5L787,256.4L786.9,257L786.8,257.6L787,258.1L789.8,264.4L790,265.2L790.1,266.7L790.3,267.4L790.7,268L792.3,269.5L792.5,270L792.5,270.4L792.5,270.8L792.7,271.2L792.9,271.6L793,271.9L793,272.7L793,273.2L793.1,273.5L792.9,273.8L792.2,274L791.9,274.2L791.6,274.5L791.6,275L791.7,275.4L791.6,275.7L791.6,276.1L791.5,276.5L791.5,276.9L791.5,277.3L791.5,277.6L790.4,277.8L788.6,278.6L787.7,278.7L787.3,278.9L787,279.1L786.9,279.4L786.7,280.1L786.5,280.6L785.6,281.6L785.3,282.2L785.1,282.4L784.5,282.7L784.3,282.9L784.1,283.2L783.9,284L783.6,284.3L782.5,284.8L781.5,285.5L781.1,285.7L780.8,285.6L780.6,285.4L780.7,285L780.8,284.6L780.9,284.2L780.7,283.4L780.3,282.8L779.7,282.4L779.1,282.2L778.3,282.3L776.9,283L776.2,283.1L775.3,282.8L775,282.9L774.8,282.9L772.8,283.2L771.3,283.8L771.2,283.8L770.4,284.6L770,284.7L768.9,284.7L767.4,285.1L761.2,284.3L758.1,283.1L757.5,282.9L756,282.9L755.7,282.8L754.7,282.2L754.3,282.2L753.9,282.2L753.5,282.3L753.1,282.5L752.8,282.8L752.7,283.1L752.9,284L752.9,284.3L752.8,284.8L752.8,285L752.9,285.2L753.2,285.7L753.1,285.9L753.1,286.8L753.1,287.3L753.3,287.7L753.4,288.1L753.5,288.5L753.5,288.8L752.2,294.1L751.9,299.8L751.6,301.2L751.5,301.7L751.6,302.9L751.5,303.7L750.8,305.6L750.5,307L750.4,308.6L750.6,311.8L750.6,314L750.5,314.7L750.3,315.8L749.5,318.1L749.4,320.5L749.2,321.8L749.2,322.4L749.2,322.9L749.9,323.7L750.6,323.9L753,323.8L754.8,324.1L755.1,324.5L755.4,325.3L755.5,326.2L755.6,328.3L755.5,330.1L755,331.4L754,331.8L753.2,331.4L751.5,330.2L750.6,329.9L749.8,329.9L749,330.3L746.2,332.5L745.5,332.8L744.8,332.6L744.4,332.4L744.1,332.2L743,332.3L742.8,332.2L742.6,331.9L742.5,331.3L742.2,330.6L741.8,329.7L741.3,329.1L740.7,329.1L740,329.1L739.4,329.6L738.3,330.7L732.3,333.9L731.2,334.9L730.5,335.3L729.9,335.4L728,336.6L727.6,336.6L726.2,336.5L725.4,336.6L723.1,338.1L721.9,338.1L721.5,338.2L721.3,338.6L721.1,339.4L720.9,339.7L720.5,339.8L719.3,340L718.2,340.6L717,340.7L716.3,340.9L715.7,341.2L715.2,342L713.9,343.6L713.2,344.1L712.9,344.4L712.8,345.2L713.3,345.6L715.5,346.6L716.2,346.5L719,345.4L719.4,345.4L719.8,345.5L720.8,346L723.5,346.5L723.8,346.7L724,346.9L723.9,347.2L723.7,347.5L722.7,347.9L722.2,348.3L721.9,348.8L721.9,349L722,349.2L722.4,349.5L722.6,349.8L722.6,350.1L722.4,350.6L722.2,352.4L722.3,353.4L722.5,354.2L723.7,357.4L723.9,358.3L723.8,360L723.8,360.9L723.9,361.3L724.2,361.6L724.8,362L725.1,362.4L725.3,362.7L725.4,363.2L725.5,363.6L725.7,364L726.1,364.5L726.9,365.3L729.7,370.1L732.6,374.9L732.7,375.7L732.5,376.4L732,378.1L732.3,378.4L733,378.5L733.7,378.7L733.9,379L734.1,379.4L734.2,379.8L734.4,380.2L734.5,380.7L735,381.3L735.2,381.7L735.2,382.2L735,382.6L734.7,382.8L734.4,383L734,383L733,382.5L732.3,382.6L731.7,383L730.6,384.3L729.2,385.1L728.6,385.7L728.5,386.4L728.9,386.9L729.6,387.3L730.8,387.6L731.6,387.6L731.9,387.7L732.3,388.1L732.2,388.6L731.9,388.9L731.1,389.2L729.9,389.9L729.6,390.2L728.9,390.6L728.6,390.7L728,390.7L727.7,390.7L727.4,390.9L727.2,391.6L727.1,393L726.9,393.7L726.5,394.7L726.3,395.1L726.4,395.6L726.6,396L726.7,396.3L727.1,397.2L727.3,397.5L727.9,398.1L728.1,398.5L728.2,398.7L728.1,399L728,399.5L728.1,399.8L728.8,401.5L729,401.9L729.2,402.2L729.5,402.5L730.1,404L730,404.6L729.9,404.9L729.3,405.3L728.5,405L727.8,404.4L727.3,403.7L726.6,403.1L725.3,402.2L724.5,401.4L724.2,401.2L723.5,400.8L719.6,400.6L718.8,400.7L717.5,401.2L715.9,401.4L715,401.2L714.4,400.6L713.3,398.9L712.7,398.4L711.3,398L710.6,397.5L710.3,397.1L710,396.7L709.9,396.3L709.7,395.7L709.7,394.8L709.6,394.6L709.1,394.6L708.5,394.8L707.2,395.7L706.6,395.8L705.9,395.6L704.8,395.7L703.4,395.4L701.3,395.5L701,395.4L700.3,394.9L699.6,394.7L697.9,394.3L696.7,394.4L696,394.5L695.7,394.7L695.1,395.2L694.8,395.4L694.5,395.4L693.8,395.3L693.4,395.2L692.7,395.5L691.9,395.5L690.1,395.9L689.3,395.9L688.3,395.5L687.9,395.4L687.5,395.4L687.1,395.5L687,395.6L686.7,395.8L686.3,396.1L686.1,396L686,395.9L685.9,395.7L685.8,395.6L684.6,395.5L683.5,395.6L683.1,395.7L682.4,396.3L682.1,396.3L681.7,396.2L681.4,396L681,395.8L680.3,395.9L679.9,395.8L679.6,395.8L679.4,396L678.7,396.4L678.2,396.6L676.5,396.6L676.2,396.6L675.9,396.6L675.6,396.6L675.4,396.4L674.8,395.8L674.6,395.6L673.9,395.5L672,395.5L671.6,395.4L671.3,395.4L670.7,395.8L669.9,395.9L669.6,396L669.4,396.3L669.1,396.8L668.9,396.9L668.8,396.9L668.5,396.8L668.4,396.9L668.3,397L668.4,397.1L668.3,397.2L667.7,397.6L667.4,397.7L666.6,397.8L666,398.2L665.7,398.3L665.2,398.3L664.3,398L663.9,398L663.6,398.2L663.1,398.7L662.8,398.9L662.7,398.8L662.4,398.5L662.2,398.4L662,398.4L661.7,398.6L661.5,398.6L660,398.4L658.5,398.6L657.3,398.4L656.8,398.5L655.7,399L655.4,399L654,398.8L653.3,398.8L652.5,398.9L652.3,398.9L652.1,399.1L651.9,399.2L651.5,400.8L651.4,401.1L651,401.5L650.5,401.9L650.1,402.2L649.7,402.3L648.5,402L648.2,402L647.5,402.1L643.7,402L642.5,402.2L642.1,402.1L641,401.6L640.6,401.3L640.1,401.1L639,400.9L638.5,400.7L638,400.3L636.5,399.7L634.5,399.6L633.9,399.4L632.1,398.3L631.8,398L631.3,397.3L631,397.1L630.7,396.9L629.9,396.8L629.3,396.4L628.6,396.4L628.3,396.3L627.3,395.6L626.8,395.5L626.3,395.4L625.8,395.2L624.8,394.5L624.3,394.3L624.8,394.9L625,395.3L625,395.6L624.8,395.8L622.2,396.3L621.8,396.3L621.2,395.7L620.8,395.7L620.4,396.1L620,397.7L619.3,398.1L618.7,398.2L618.4,398.2L615.6,399.7L614.8,400.2L614.6,400.5L614.4,400.9L613.9,402.8L613.6,403.4L613.5,403.8L613.5,404.2L613.6,404.5L613.8,405.3L613.9,405.7L613.9,406.1L613.5,407.1L612.8,409.2L612.7,410.1L612.7,410.9L612.9,411.7L613.2,412.4L614.6,414.7L614.7,415.1L614.2,415.2L613.2,414.9L611.6,414.7L611.3,414.5L611.3,414L611.3,413.3L611,413L610.6,412.9L609.4,412.9L609.1,412.8L608.8,412.7L608.4,412.5L607.8,412.2L607,412.3L604.8,412.8L604.3,412.8L603.7,412.7L603.1,412.5L602.6,412.1L601.9,411.1L601.5,410.6L601,410.4L598.5,410L597.2,410.1L596.7,410L594.6,408.8L593.4,408.4L591.2,408.5L591,408.6L590.5,408.8L590.2,408.9L589.7,408.8L587.6,407.8L586.6,407.6L586.3,407.5L586,407.3L585.8,407.2L585.5,407.3L584.9,407.5L583.7,407.7L583.2,407.9L581.4,409.2L581.1,409.3L580.9,409.2L580.2,408.7L580,408.6L579.8,408.6L579.5,408.8L578.7,408.5L578.3,408.6L578,408.9L577.9,409.2L577.6,409.6L577.4,409.8L577.1,410L576.7,409.9L576.4,409.8L575.9,409.7L575.7,409.8L575.4,410.5L575.1,410.9L574.9,411L574.2,411.3L574.1,411.5L574.1,412L574.2,412.9L574.1,413.3L573.9,413.6L572.4,413.9L571.7,414.3L572,415.2L572.2,415.4L572.8,415.9L573,416.1L572.9,416.4L572.8,416.7L572.6,416.8L572.2,416.8L571.4,416.3L571.2,416.6L571,417L570.8,417.4L570.7,417.9L570.8,418.1L570.8,418.3L570.9,418.4L570.8,418.7L570.3,419.4L570.1,419.6L569.7,420L569.5,420.4L569.6,420.7L570.3,421.4L570.7,421.6L571.2,421.6L570.7,422.2L570.1,422.7L569.8,422.9L569.5,423L569.1,423.1L568.8,423.2L568.4,423.1L568,423L567.8,423L567.6,423L567.5,423.2L567.4,423.4L567.3,423.6L567.2,423.8L567.2,424L567.1,424.1L566.9,424.4L566.6,424.7L566.4,425.1L566.3,425.5L566.1,425.9L566,426.4L565.8,426.7L565.6,427.1L565.4,427.2L565.2,427.3L564.9,427.3L564.7,427.3L564.5,427.2L564.3,427.2L564.2,427L564.1,426.9L564,426.7L563.9,426.5L563.9,426.4L563.8,426.2L563.7,426L563.5,425.9L563.3,425.8L563.2,425.7L563,425.6L562.9,425.6L562.1,426L561.3,426.4L560.9,426.8L560.6,427.1L560.4,427.6L560.2,428.1L560.1,428.3L560.1,428.5L560,428.6L559.9,428.8L559.8,428.8L559.6,428.9L559.5,429L559.3,429L559.1,429.1L559,429.2L558.8,429.4L558.7,429.5L558.2,430.5L557.7,431.6L557.5,431.8L557.3,432.1L556.6,432.7L555.9,433.2L555.4,433.4L554.9,433.6L554.8,433.7L554.7,433.8L554.6,434L554.4,434.2L554.2,434.5L553.9,434.8L553.6,435L553.2,435.2L552.2,435.3L551.3,435.3L550.1,435.7L548.9,436.1L548.8,436.2L548.7,436.3L548.5,436.6L548.2,436.9L547.4,437.6L546.5,438.4L546,438.5L545.5,438.7L545.3,438.9L545,439.1L545,439.4L544.9,439.7L544.9,439.8L544.9,439.9L545.1,440.2L545.2,440.4L545.3,440.6L545.3,440.7L545.2,440.8L545,440.8L544.5,440.7L544,440.6L543.9,440.7L543.8,440.7L543.4,441L543.1,441.2L543,441.2L542.9,441.2L542.6,441.1L542.4,441.1L542.2,441.1L542,441.1L541.6,441.4L541.1,441.7L540.9,442L540.7,442.2L540.6,442.4L540.6,442.7L540.4,442.6L540.2,442.5L540.1,442.6L539.9,442.7L539.5,442.9L539.1,443.1L539,443.1L539,443.2L538.9,443.3L538.9,443.4L538.9,443.5L538.9,443.6L539,443.7L539.1,443.7L539.2,443.8L539.2,443.8L539.2,443.9L539.2,443.9L539.3,444L539.3,444.2L539.3,444.4L539.3,444.6L539.2,445.7L539.1,446.8L539.1,446.9L539,447L538.8,447.2L538.7,447.3L538.4,447.6L538.1,447.8L537.8,447.9L537.5,448.1L537.1,448.2L536.7,448.2L536.6,448.3L536.4,448.3L536.3,448.5L536.1,448.6L536,449L535.7,449.4L535.2,449.7L534.5,450L534.3,450.3L534,450.5L533.8,451.5L533.5,452.4L533.3,452.6L533.1,452.8L532.6,453.1L532.5,453.2L532.1,453.3L531.8,453.5L531.6,453.7L531.5,454L531.4,454.2L531.3,454.2L531.2,454.2L531.2,454.1L531.1,454.1L531.1,454.2L531.1,454.3L531.1,454.6L531.1,454.9L531.1,455L531.1,455.1L531.1,455.2L531,455.4L530.9,455.4L530.9,455.4L530.9,455.5L530.8,455.6L530.7,455.8L530.7,455.9L530.8,456.9L531,457.9L531,458.1L531.1,458.3L531.2,458.4L531.2,458.5L531.3,458.5L531.4,458.6L531.6,458.6L531.8,458.7L531.8,458.8L531.8,459L531.9,459.1L531.9,459.3L532,459.4L532,459.5L532.1,459.7L532.2,459.8L532.2,459.9L532.2,460L532,460.3L531.7,460.7L531.9,460.8L532.1,460.8L532.1,461L532,461.1L531.8,461.3L531.6,461.4L531.4,461.4L531.1,461.3L530.8,461.1L530.4,461L530.3,461L530.2,460.9L530.2,461L530.1,461.1L530,461.2L530,461.3L529.9,461.3L529.8,461.4L529.7,461.4L529.6,461.4L529.5,461.6L529.3,461.7L529.3,461.7L529.3,461.8L527.2,460.7L525.8,460L525.1,459.7L524.5,459.2L523.9,458.7L523.1,457.9L522.3,457.2L522,457L521.7,456.8L521.4,456.8L521.1,456.7L521,456.7L520.9,456.6L520.9,456.5L521,456.5L521.1,456.4L521.1,456.3L521.4,456.2L521.8,456L521.9,455.9L522,455.8L522.1,455.6L522.3,455.5L522.4,455.3L522.5,455.2L522.6,454.9L522.8,454.6L522.9,454.2L523,453.8L523.1,453.4L523.2,453L523.2,452.7L523.2,452.4L523.1,452.2L523,452.1L523,452L522.9,452L522.8,451.9L522.8,451.9L522.8,451.9L522.9,451.8L523.1,451.7L523.3,451.5L523.3,451.5L523.2,451.5L523.1,451.4L523.1,451.3L523.1,451.2L523.1,451.2L523.1,450.9L523.1,450.7L522.9,450.7L522.7,450.7L522.6,451L522.5,451.2L522.4,451.1L522.3,451L522.1,451L522.1,451L521.9,451L521.8,451.1L521.7,451.2L521.6,451.2L521.5,451L521.4,450.9L521.3,450.4L521.2,450L521.1,449.8L521,449.6L520.7,449.1L520.3,448.5L520.2,448.4L520.1,448.3L520.1,448.3L520.1,448.3L520,447.9L519.9,447.6L519.6,447.8L519.4,447.9L518.9,448.2L518.4,448.6L518.3,448.6L518.1,448.7L517.9,448.6L517.7,448.5L517.3,448.3L517,448.1L516.7,448.1L516.6,448L514.4,448.2L512.1,448.3L510.6,448.4L508.4,448.6L506.5,448.7L504,448.8L502.3,448.9L500.3,449.1L499.6,448.9L499.2,448.8L498.8,448.7L498.4,448.2L498.1,447.7L497.3,444.3L496.6,440.9L496,438L495.5,435.1L495.2,432.2L495,429.3L494.9,429.3L494.8,429.2L494.8,429.2L494.7,429.2L494.7,429.2L494.6,429.2L494.5,429.2L494.5,429.2L492.4,429.2L490.5,429.2L488.6,429.1L486.5,429.1L486.5,429L486.4,429L486.4,428.9L486.3,428.7L486.5,424.2L486.6,420.4L486.6,419.7L486.6,419.6L486.7,419.4L486.9,419.3L487.1,419.2L487.2,419L487.3,418.8L487.3,418.2L487.4,417.6L487.8,411.9L488.3,406.1L485.8,407.4L483.4,408.7L483.2,408.7L483.1,408.7L482,406.4L480.8,403.7L479.9,401.8L478.5,398.9L478.2,398.6L477.8,398.3L476.2,397.1L474.4,396L473.6,395.1L472.8,394.2L471.1,391.8L469.3,389.4L469,389.1L468.7,388.9L468.5,388.8L468.3,388.8L468,388.9L467.7,389L466,389.8L464.3,390.7L462.6,391.6L460.9,392.5L460.6,392.5L460.4,392.6L459.4,392.5L457.1,392.2L454.8,391.9L452.5,391.6L450.2,391.3L447.6,390.9L445.1,390.6L442.5,390.2L440,389.9L438.5,390.1L436.9,390.2L435.4,390.4L433.9,390.6L432.3,390.7L430.8,390.9L429.3,391.1L427.7,391.2L426.8,391.3L425.8,391.5L424.8,391.6L423.9,391.7L423.3,391.8L422.7,391.8L422.1,391.9L421.5,392L420.1,392.1L419.7,392L419.4,391.8L418.2,390.3L417.4,389.1L416.5,388L415.6,386.9L414.7,385.7L413.9,384.5L413,383.4L412.1,382.2L411.2,381L410.2,379.6L409.4,378.5L408.5,377.5L406.8,375.3L405.9,373.6L405.8,373.1L405.8,371.9L405.7,371.3L405.5,370.7L405.1,370.2L404.1,369.4L402.7,368.3L400.9,366.9L398.7,365.1L396,363L393.2,360.8L390.2,358.4L387.2,355.9L384.1,353.4L381.1,350.9L378.3,348.6L375.7,346.4L374.8,345.6L373.4,344.5L371.5,342.9L370.1,341.7L369.2,340.9L368.8,340.6L367.7,339.6L367.3,339.4L366.9,339.3L365.6,339.5L364.5,339.7L363.5,339.9L362.5,340L361.5,340.2L360.6,340.4L359.6,340.6L358.6,340.7L357.7,340.9L355.6,341.3L353.5,341.7L351.4,342L349.4,342.4L347.7,342.7L346.2,343L344.6,343.3L343,343.6L341.5,343.9L339.9,344.2L338.3,344.4L336.7,344.7L336.4,344.8L335.1,345L333.6,345.3L332,345.6L330.4,345.8L328.8,346.1L327.3,346.4L325.7,346.7L324.1,347L324,347L324,347L324,347L323.3,352.3L322.5,357.5L321.8,362.7L321,368L320.2,373.3L319.5,378.5L318.8,383.8L318,389L317.3,394.3L316.5,399.6L315.7,404.8L315,410.1L314.2,415.3L313.5,420.6L312.7,425.9L312,431.2L310.8,430.9L310.2,430.8L308.6,431.4L306.9,431.4L305.9,431.6L303.7,431.4L303.1,431.2L302.7,430.8L302.3,430.5L302.2,430L301.8,428.8L301.7,428.4L301.4,428L300.5,427.1L300,426.5L299.6,425.8L298.8,423.6L298,421.5L297.3,420.3L295.9,417.6L295.9,417.2L295.8,416.7L295.9,416.2L296.1,415.8L296.1,415.5L296,415L295.7,414.4L293.2,411.3L291.4,409.6L290,408.2L287.4,405.8L285.1,403.6L283.9,402.9L282.6,402.5L278.5,402.6L275.8,402.6L272.7,402.6L271.6,402.6L267.6,403.5L266.5,403.9L263.7,404.3L259.5,406.7L256.8,408.5L253.8,410.6L252.9,411.2L253,410.7L253.2,410.3L254.2,408.7L254.5,407.9L254.5,407L254.5,406.4L254.3,406.1L254.2,405.8L254,405.7L253.9,405.5L253.9,405.1L254.2,404.4L254.2,404.2L254.2,403.9L253.8,403.3L254.1,403L254.3,402.6L254.5,402.1L254.6,401.7L254.8,401.4L255.1,401.2L255.4,401.2L255.7,401L256.8,399.6L258,398.5L258.1,398.4L258.2,398.1L258.3,397.9L258.4,397.4L258.5,397.2L258.6,397L259.2,396.6L259.3,396.4L259.4,396.2L259.5,395.8L259.6,395.7L260,394.8L260.4,394L260.5,393.2L260.5,392.2L260.2,391.2L260,390.6L259.4,390L259.3,389.5L259.3,389L259.5,388.8L259.6,389.1L259.7,389.6L259.8,390.1L260.1,390.4L260.2,390.5L260.7,391L260.7,391.2L260.8,391.4L260.7,391.5L260.9,391.5L260.9,392.4L261,392.8L261.1,393L261.3,392.9L261.6,392.5L261.9,391.9L262,391.5L262,390.5L261.8,389.7L261.3,389.2L260.5,389L260.5,388.5L259.8,387.7L258.2,386.8L256.5,386.3L256.3,386.3L256.1,386.3L255.8,386.4L255.6,386.5L255.5,386.6L255.2,386.9L255.2,387L254.8,386.8L253.9,385L253.4,384.4L253,384.3L251.5,384.3L250.3,384.5L249.6,384.8L249.2,384.8L248.9,384.6L248.2,383.2L248,382.9L247.8,382.1L247.6,381.6L247.5,381.2L247.5,380.3L247.4,379.9L246.8,378.8L246.7,378.3L246.5,378.2L246.3,378.1L246.2,378L246.1,377.6L246.2,377.5L246.4,377.3L246.5,377.1L246.5,376.7L246.4,376.2L246.2,375.8L245.5,376L244.6,375.8L244.3,375.8L244.1,375.9L244,376.1L243.8,376.1L243.6,376.2L243.5,376.1L243.1,375.8L242.9,375.7L241.3,375.7L239.8,375.4L239.6,375.1L239.8,374.6L240.8,372.9L241.2,372L241.9,369L241.9,368.5L241.6,367.4L241.5,367.2L241.6,366.9L241.7,366.4L241.7,366.2L241.5,365.9L240.9,365.3L240.8,364.8L240.9,364.5L240.7,364.4L240.6,364.5L240.4,364.5L240.1,364.4L240,364.3L239.8,364.1L239.5,363.4L238.7,359.9L238.7,359.4L238.7,359L238.7,358.8L238.6,358.6L238.6,358.4L238.5,358.3L238.5,358L238.7,357.6L238.7,357.3L238.6,357.1L238.2,356.5L238.1,356.3L238.1,355.8L238,355.4L237.8,354.9L237.8,354.7L237.6,354.6L237.3,354.4L237.1,354.2L237.1,353.9L237.1,353.7L237.3,353.6L237.3,353.2L237.7,351.3L237.7,350.9L237.7,350.5L237.4,349.8L236.8,349.2L235.6,348.3L230.2,346L229.5,345.5L229.2,345.2L228.9,344.8L228.7,344.3L228.7,343.7L229,342.8L229.2,342.3L229.1,341.8L229.3,341.7L229.2,341.2L229.3,340.5L229.5,339.8L229.8,339.4L229.9,340.1L230.2,339.8L230.5,339.3L230.7,338.9L230.9,338.8L230.9,338.6L231,338.3L231.1,338L231.4,337.9L231.5,338L231.6,338.2L231.8,338.4L234.2,339.4L235,339.5L235.8,339.4L236.2,339.5L236.3,339.9L236.5,340L237.9,340.3L238.1,340.6L238.2,340.8L238.5,340.7L238.7,340.5L238.7,340.3L238.8,340.2L239,340.2L239.9,340.5L240.3,340.6L240.6,340.9L241,341.5L241.4,342.3L241.5,342.4L241.9,342.4L242,342.5L242.1,342.7L242,342.8L241.9,342.9L241.8,342.9L241.9,343.4L242.3,343.7L243.5,344.6L243.9,344.8L244.4,344.9L244.9,344.9L245.3,344.8L246.3,344L246.4,344L246.5,343.9L246.5,343.8L246.6,343.8L246.7,343.8L247.1,343.9L247.4,343.9L247.9,343.8L248.1,343.9L247.8,344.6L248.3,344.8L249.4,344.8L250.4,345.6L250.8,345.6L251,345.4L251,345L250.8,344.7L250.7,344.4L249.8,343.7L249.3,343L248.9,342.8L248.1,342.9L247.3,342.9L246.9,342.4L246.7,340.6L246.5,339.8L246.1,339.2L245,338.1L244.8,337.9L244.7,337.7L244.6,337.6L244.1,337.4L243.9,337.3L243.9,337.1L243.8,336.9L242.9,336L242.8,335.6L242.9,335.1L243,334.7L243.4,334.5L243.5,334.5L243.6,334.3L243.6,334.1L243.7,333.9L243.5,333.8L243.3,333.7L243.1,333.6L243.1,333.3L243.3,333L243.7,332.9L244.1,332.8L244.5,332.8L244.9,332.9L245.1,332.9L245.3,332.8L245.5,332.7L245.7,332.4L245.9,332.3L246.7,332L247.2,331.9L247.5,331.9L247.7,332.1L247.9,332.5L248.2,332.9L248.5,333L248.7,332.8L248.7,332.3L248.6,331.8L248.4,331.5L248.4,331.2L248.5,331L248.7,330.7L248.8,330.5L248.8,330.3L248.8,330L248.7,329.8L248.9,329.6L249.1,329.2L249.8,328.6L250,328.2L250.2,327.9L251.9,326.5L252.2,326.1L252.3,325.7L252.5,325.2L252.7,325.5L253,326.3L253.5,326.7L254.3,326.9L255.1,326.9L255.7,326.6L256.3,326.1L256.5,326.1L256.9,326.2L257,326.1L257.4,325.8L257.6,325.3L257.9,325L258.3,324.8L258.4,325.1L258.5,325.4L258.6,325.8L258.6,326.1L259.9,326.6L260.1,326.7L260.5,327.3L260.7,327.4L261,327.4L261.6,327L261.9,327L262.3,327.1L262.9,327.5L263.3,327.6L268.3,327.9L269,328.2L270.1,328.3L270.9,328.6L273.3,330.3L274.9,330.9L275.6,331.4L275.9,331.6L277.5,331.7L277.8,331.9L278.7,332.4L279.1,332.5L279.4,332.4L280.2,332.2L280.6,332.1L280.7,332.1L280.9,331.9L281,331.9L281.4,332.1L281.4,332.1L281.6,332.1L281.7,332L281.8,331.8L281.8,331.6L281.6,331.3L280,330.7L279.9,330.5L279.8,330.4L279.7,330.2L279.6,330.1L279.1,330L278.4,329.6L276.6,328.2L276.2,328.1L276.1,327.9L275.9,327.5L275.8,327.3L275.6,327.2L275.1,327L274.4,326.6L274.1,326.3L274.2,326L274.2,325.8L274.1,325.6L274.2,325.4L274.4,325.2L274.4,325.1L274.4,324.9L274.4,324.7L274.5,324.1L274.7,323.7L275,323.5L275.3,323.5L275.6,323.3L275.8,323L276.3,322.2L277,321.2L277.4,320.9L277.6,320.9L278,320.8L278.1,320.7L278.8,320L279.1,319.7L279.6,318.8L279.9,318.4L280.4,318L280.7,317.9L280.7,317.7L281,317.2L281.1,316.9L281.6,316.4L281.7,316.1L281.7,315.6L281.7,315.8L281.7,315.4L281.8,315.1L282.3,314.7L282.5,314.4L282.6,314L283,312.5L283.9,310.6L284.1,309L283.9,307.7L283.4,306.7L282.8,305.7L283,305.8L283.5,306.3L283.7,306.5L283.8,306.3L283.5,306.1L283.5,305.7L283.5,305.3L283.7,304.9L283.4,305L283,305.3L282.6,305.5L282.3,305.3L282.3,304.9L282.6,304.3L283.3,303.4L283.2,303.8L283.4,304.1L283.7,304.1L283.9,304L284.1,303.7L284.3,302.8L284.6,302.5L284.6,303L284.8,302.9L285,302.6L285.1,302.3L285.3,302.3L285.6,302.4L285.8,302.4L286,302.3L286.1,302.2L286.2,302L286.4,301.1L286.2,300.5L285.7,300.2L285.3,300L285,299.9L284.9,299.5L285.1,298.8L285.1,297.2L285,296.5L284.9,296.2L284.8,296L284.1,296L283.9,295.9L283.6,295.6L283.3,294.6L283,294.3L282.3,294.2L280.8,294.3L280,294L278.3,293.6L277.9,293.4L277.7,293.2L277.2,292.5L277,292.4L276,292L275.7,292L275.5,292.2L275.4,292.4L275.3,293L275.2,293.2L274.4,294L274,294.1L272.5,294.4L272,294.3L271.6,293.9L271.4,293.9L271.2,294L271.2,294.3L271.3,294.4L271.7,294.7L271.8,294.8L271.9,294.9L271.9,295.2L271.9,295.4L271.9,295.7L271.8,295.8L269.9,295.2L269.5,295L269.4,294.8L269.4,294.7L269.3,294.6L269.4,294.2L269.3,294.2L269.1,294.1L268.7,293.4L268.6,293.3L268.5,293.1L268.5,292.9L268.6,292.7L268.9,292.6L269,292.4L269,292.2L268.7,292L268.4,292.4L267.9,293.1L267.6,293.2L267.1,293.1L266.6,292.8L266.2,292.6L266.9,292L267.1,291.9L266.8,291.7L266.3,291.8L265.6,292.1L265.3,292L265,291.8L264.7,291.5L264.5,291.2L264,290.6L263.9,290.1L264.4,289.2L264.5,288.8L264.3,288.4L263.9,288.2L263.6,288.4L263.4,288.8L263.2,289.3L262.9,289.7L262.7,289.7L262.4,289.2L262.2,288.4L261.9,288L261.6,287.7L260.7,287.3L259.8,286.9L257.9,286L257.4,285.5L257,285.5L256.2,285.8L255.6,286L253.4,286.1L253.1,286.2L252.5,286.7L252.2,286.8L252,286.7L251.7,286.2L251.5,286.2L251.4,286.2L251.3,286.3L251.2,286.5L251.3,286.6L251.1,286.7L249.5,288.6L249.1,288.8L249,288.4L249.2,288.1L249.5,287.7L249.7,287.4L249.6,287.3L249.4,287.3L248.8,287.8L248.3,288L247.8,288L247.6,287.8L247.3,287.7L247.2,288.1L246.9,289.2L246.7,289.5L246.4,289.8L246.1,289.9L245.8,289.8L246.3,289.4L246.5,289.1L246.5,288.9L246.2,288.7L245.6,288.7L245.5,288.8L245.3,288.9L245.1,288.9L245,288.7L244.6,288.1L244.5,288L244.4,288L244.3,287.9L244.2,288L244,288.2L243.2,289.6L242.9,289.8L243,289.5L243.2,288.7L243,288.8L242.8,289.1L242.7,289.3L242.5,289.5L242.4,289.6L242.1,289.5L241.9,289.6L241.8,289.7L241.7,289.7L240.8,290.8L240.4,291.1L240.1,291L240.1,290.8L240.3,290.5L240.4,290.3L240.3,290.2L240.1,290.2L239.5,290.4L237.8,291.6L237.2,292.2L236.9,292.5L236.5,292.6L236,292.4L235.8,292.4L235.6,292.5L235.3,292.8L235.1,292.9L234.5,293L234.3,293.3L234,293.3L233.6,293.1L233.3,293.2L233.2,293.6L233.1,293.9L232.7,293.6L232.6,293.3L232.5,293.1L232.3,293.2L232.2,293.7L232.1,293.9L231.9,293.7L231.7,293.2L231.6,293L231.4,293L231.3,293.2L231.2,293.8L231.2,294L230.5,292.4L230.2,292.2L230.1,292.7L230,293.7L229.7,293.4L229.5,293.5L229.3,293.8L229.1,294L229.1,293.4L229,293.1L228.2,292.5L228,292.2L227.8,291.9L228,291.4L227.8,292.1L227.8,292.5L227.9,292.8L227.9,293.4L228,293.7L227.8,293.6L227.6,293.4L227.4,293.4L227.3,293.3L227.4,293.1L227.5,292.9L227.5,292.8L227.5,292.7L227.2,292.3L227.1,292.2L227,292.2L227,292.4L226.9,292.5L226.5,292.3L226,291.9L225.5,291.5L225.4,291L225.3,291.6L226.1,293L226.2,293.8L225.9,293.6L225.3,293.4L225.3,293.4L225.1,293.1L225,292.7L224.9,292.4L224.6,292.3L224.6,292.4L224.8,292.7L224.7,293.2L224.7,293.7L225.1,294L225.5,294.8L225.5,295L225.5,295.2L225.4,295.5L225.3,295.7L224.8,295L224.6,294.7L224.4,294.3L224.3,293.9L224.1,293.6L223.9,293.4L223.5,293.3L223.7,293.5L223.7,293.7L223.8,293.9L223.7,294.3L223.7,294.5L224.2,295.3L224.1,295.3L223.9,295.4L223.7,295.1L222.6,294.4L222.4,294.4L222.3,294.5L222.3,294.7L222.4,294.9L222.5,295L222.7,295.1L222.9,295.3L222.9,295.8L222.8,296.2L222.8,296.4L222.8,296.5L220.2,294.1L219.3,292.9L218.8,292.1L218.5,291.9L218.1,291.8L217.7,291.7L217.3,291.6L216.5,290.7L216.2,290.1L215.9,289.6L215.3,289.3L213.9,289L213.5,288.6L213.9,288.2L213.8,288L213.7,287.6L213.8,287.3L213.7,287L213.2,286.5L212.9,286.3L212.7,286.2L213.2,285.8L213.8,284.8L214.8,284.3L215.8,284.3L216.6,284.9L216.8,285.2L217,285.7L217.2,286.6L217.5,286.9L220,287L220.6,286.7L221.7,285.8L218.8,277.2L217.9,270.6L218,270.1L217.9,269.7L217.6,269.5L217.1,269.2L216.6,268.9L216.3,268.4L215.8,267.2L214.2,261.6L213.5,260.6L212.6,259.8L206.6,258.4L203.8,256L203.5,255.9L203.1,256.1L203,256.4L202.6,257.7L202.3,258.7L202,259.1L201.8,259.1L199.5,256.4L199.2,255.8L199,255.4L199,255.1L199.2,254.9L199.4,254.5L199.6,254.4L199.7,254.4L199.8,254.3L199.9,254.1L199.9,254L199.6,253L198.9,251.4L198.9,251.1L199.1,251L200.5,250.6L201.2,250.2L201.5,249.8L201.4,249.4L200.6,249.2L200.4,248.8L200.6,248.4L200.8,248L200.9,247.7L200.9,247.2L200.9,247L200.6,246.6L200.6,246.4L200.8,246.3L200.9,246.1L201.1,246.1L201.4,245.7L201.4,245.5L201.3,245.1L201.1,244.8L199.7,244L196.4,241.7L193,239.4L193,239.4L196.6,234.2L200.1,229.3L200.6,228.9L201.2,228.6L202.5,228.3L202.9,228.2L203.2,228L204.2,227.2L205.1,226.3L205.7,225.2L205.8,224L205.3,222.8L203.6,220.6L202.9,220.1L205.3,214.9L207.6,209.7L208.2,208.9L208.8,208.5L212.4,207.9L213.6,207.1L214.8,206.2L215.3,205.6L215.5,204.9L215,203.6L215,202.9L215.3,202.6L215.9,202.3L216.1,202L216.2,201.6L216,201.3L216,201L216.2,200.6L216.6,200.5L217.6,200.3L217.9,200.1L218.6,199.3L218.7,199.2L219.2,198.6L220,198.2L220.7,198L221.3,198.2L221.6,198.6L222.3,200L222.8,200.5L222.9,200.8L223,201.1L223.1,201.4L223.2,201.6L223.4,201.8L223.5,201.9L224,202.9L224.2,203.4L224.6,204L225,205L225.4,205.7L225.5,206L225.4,206.3L225.5,206.6L225.6,206.9L226.1,207.7L226.3,208.3L226.3,209L226.2,209.7L226.3,210.4L226.3,210.6L226.3,211.1L226.4,211.3L226.5,211.5L226.9,212.2L227.1,212.8L227.1,213.3L227.2,213.7L227.7,213.8L228.1,213.9L228.2,213.9L228.8,214.8L229.5,215.5L229.6,215.6L229.9,215.5L230.3,215.1L230.5,215L233.8,214.6L235.5,214L236.9,213L237.2,212.7L237.4,212.5L237.4,212.2L237.5,211.3L237.4,210.9L237.3,210.6L236.4,210.1L236.5,209.5L236.8,208.7L236.7,207.8L236.4,206.4L236.4,204.7L236.8,201.4L237.2,199.9L237.4,199.2L237.1,198.6L236.4,198.3L236.1,198L236.2,197.5L236.5,197.3L236.8,197.4L238.4,199L239,199.3L239.6,199.3L242.7,198L244.4,196.6L245.1,196.2L247.2,196.2L248.6,196L249.2,195.6L249.6,194.9L249.5,194.1L249.2,193.4L249,192.8L249.3,192.2L249.8,191.7L250,191.4L250.3,190.7L250.5,190.3L250.8,190L251,189.8L251.3,189.8L252.4,190.4L255.8,191.1L256.1,191L257,190.2L259.4,188.9L260,188.7L262.7,188.8L264.5,188.3L264.8,188.1L265,187.9L265,187.7L265,187.2L265,186.8L265.2,186.6L265.5,186.5L265.7,186.3L265.7,186.2L265.6,186.1L265.5,185.9L265.7,185.8L265.9,185.8L266.7,185.9L267,185.9L267.2,185.7L267.4,185.4L267.8,185.4L268,185.4L268.2,185.2L268.4,184.7L268.5,183.3L268.6,183L268.9,182.8L269.2,182.8L269.4,182.6L269.6,182.1L269.8,181.6L270,181.6L270.5,182.2L271.1,182.4L271.2,182.5L270.9,182.8L270.6,183.1L270.7,183.4L271.1,183.5L271.4,183.5L272.1,183.4L272.5,183.1L272.7,182.5L272.5,180.4L272.6,179.7L273,179.4L273.7,179.7L273.9,179.9L274.1,180.2L274.3,180.5L274.4,180.9L274.5,181.4L274.8,181.6L278.2,182.6L278.5,182.5L278.8,182.4L279.2,182.4L279.4,182.6L279.6,183.3L279.7,183.5L280,183.7L280.6,183.9L280.8,184.1L280.9,184.5L280.8,185.1L280.6,185.4L280.3,185.6L280,185.7L278.6,185.6L278.5,185.8L278.6,186.2L278.7,186.6L278.8,186.8L278.8,186.9L279.2,187.4L280.2,187.8L281.4,187.8L282.2,187.6L282.5,187.3L282.8,186.9L283.1,186.8L283.4,186.8L283.7,187.1L283.8,187.3L283.8,187.6L283.7,188.2L283.9,188.9L284.6,188.9L285.4,188.7L286,188.3L286.2,187.5L286.1,186.7L286.2,186L287.2,185.3L287.7,184.7L288,184.5L288.4,184.4L288.8,184.5L289.2,184.8L289.5,185.1L289.8,185.3L290.3,185.4L290.7,185.5L291.1,185.4L291.4,185.2L291.9,184.6L292.1,184.3L292.5,184.2L293.3,184.4L293.7,184.4L294,184.2L294.4,183.6L294.6,183.4L295,183.7L295.1,184.5L295.1,185.5L295.1,186.2L295.7,188.2L295.8,189.7L295.9,190L296,190.3L296.1,190.6L296.4,191L296.6,191.2L296.7,191.2L297.1,191.1L298.3,191.4L298.4,191.6L298.5,191.6L298.7,191.4L298.9,191.2L299,191.1L299.2,191.1L299.6,191.1L299.7,191L299.8,190.9L299.9,190.7L300.1,190.7L300.3,190.8L300.5,191.2L300.6,191.3L301.4,191.4L301.7,191.5L301.4,191.9L301.7,192L302,192.3L302.2,192.4L302.4,192.3L302.7,192.2L302.9,192L303.1,191.9L303.7,191.8L305.4,192.2L305.4,191.7L305.4,191.6L305.6,191.6L305.8,191.6L305.9,191.7L306,191.8L306,191.9L306.1,192.1L306.2,192.1L306.3,192.1L306.4,192.1L306.5,192.1L307.5,192.4L307.8,192.4L308.1,192.3L308.4,192.6L308.4,192.6L308.9,192.9L309,193.1L309.3,193.7L309.4,194L310.8,194.8L311.3,195.3L311.4,195.5L311.4,196L311.3,196.1L310.8,196.3L311,196.7L310.9,197L310.8,197.4L310.8,197.8L311.2,198.4L311.3,198.7L311.4,199.1L311.7,199.6L314.1,200.8L314.9,200.8L315.3,201L315.7,201.5L316,201.9L316.1,202.7L316.4,202.9L317.2,203.2L317.4,203.5L317.5,203.8L317.4,204.7L317.5,205L317.6,205.3L317.6,205.5L317.5,205.9L317.8,206.5L318,206.8L318.6,207.2L318.7,207.5L318.9,207.9L319,208.2L319.4,208.5L320.5,208.9L320.6,209L320.8,209.3L320.9,209.5L321.6,209.7L321.7,209.8L321.8,210.1L321.8,210.3L321.7,210.5L321.6,210.7L320.6,211.6L320.4,212.1L320.2,213.1L320.1,213.5L319.6,214.5L319.5,215L319.4,215.4L319.6,215.9L320,216.7L320.2,217L320.5,217.3L320.8,217.4L321.5,217.4L321.6,217.4L322.2,217.2L323.1,216.6L323.7,216L323.7,215.3L323.5,213.6L323.6,213.1L323.9,212.3L324,211.8L323.9,211.6L323.7,211.4L323.7,211.2L323.8,211L324.1,210.6L324.2,210.4L324.2,209.5L323.4,208.9L322.6,208.5L322.4,208.2L322.6,208.1L322.9,207.9L323.1,207.7L322.9,206.8L323.1,206.6L323.4,206.4L324.7,206.3L325,206.3L325.4,206.4L325.6,206.7L326.1,207.3L327,207.9L327.2,208.2L327.6,208.9L328,209.5L330,210.5L330.2,211L330,211.9L330.2,212.5L333,216.1L333.3,216.3L333.6,216.5L333.8,216.5L334.6,216.4L335,216.4L335.3,216.6L335.6,216.9L335.8,217.3L335.8,217.7L336,218L336.6,218.4L336.8,218.6L337.1,219.4L337.6,219.9L338.2,219.8L339.4,218.8L342,217.8L344.4,216.3L344.8,215.9L345.7,213.2L345.9,212.6L346.1,212.4L346.4,212.3L347.5,213.1L347.9,213.2L348.4,213.2L348.6,212.9L348.8,212.6L349,211.8L349.3,211.6L350,211.6L350.3,211.3L350.3,211L350.3,210.3L350.3,210L350.5,209.7L350.8,209.5L351.3,209.2L351.7,209.4L352.7,211.5L353,211.6L354,212L354.2,212L354.3,211.7L354.3,211.3L354.1,210.5L354.1,210.1L354.4,209.8L354.7,209.6L355,209.6L355.3,209.6L355.6,209.7L356,210.2L356.4,210.4L356.8,210.4L357.1,210.4L357.5,210.2L357.9,210.2L359.1,210.5L359.8,210.4L360.8,209.9L361.1,209.8L361.2,210L361.4,210.5L361.4,211.4L361.5,211.8L361.7,212L362,212.1L362.3,212.2L362.5,212.4L362.7,212.8L362.7,213.2L362.8,214L362.9,214.4L363.1,214.8L363.3,215.1L364.2,215.8L364.5,215.9L364.9,216L365.3,215.8L365.6,215.5L365.8,215.2L366,214.9L366.3,214.8L366.9,214.9L368.2,215.5L368.7,215.2L369,214.6L369.1,213.9L369.2,212.3L369.4,211.5L369.7,211L370,210.5L370.4,210.5L371,211L371.2,211L372,211.1L372.2,211.2L372.3,211.4L372.5,211.7L372.6,211.8L373,211.6L373.3,211.6L374.4,211.5L374.5,211.6L374.5,211.7L374.5,211.8L374.5,212L374.5,212L374.8,212.3L375.1,212.6L375.5,212.7L375.9,212.5L376.1,212.1L376.3,211.6L376.6,211.2L376.9,211.1L377.2,211L377.8,210.7L378,210.9L378.4,211.4L378.5,211.8L378.6,212.1L378.5,212.4L378.6,212.7L378.9,212.9L380.6,213.1L381.2,213.4L381.6,214.1L381.6,215.1L381.5,215.5L381.3,215.8L381.1,216L380.8,216.3L380.6,216.6L380.6,217L380.8,217.4L380.9,217.7L381.1,217.8L381.9,217.8L382,218.1L381.8,218.9L381.8,219.3L382,219.6L382.4,219.6L382.8,219.6L383.3,219.6L383.5,219.9L383.7,220.7L383.8,221L384,221.3L385,222.2L385.6,222.5L389.5,223.3L389.8,223.4L390,223.8L390.1,224.1L390.3,224.3L390.5,224.5L390.7,224.5L392.2,224.3L392.9,224.4L393.5,224.8L393.8,225.2L394.5,225.6L394.7,225.7L394.5,226.3L394.2,226.4L393.3,226.2L392.9,226.5L392.8,226.9L393.1,227.2L393.8,228.1L394.3,227.9L394.8,227.5L395.4,227.1L396.1,227L396.9,227.1L397.6,227.1L398.3,226.5L399.1,225.2L399.2,224.9L399.8,224.4L399.9,224.1L400.1,223.6L400.1,222.9L400.1,222.4L400.2,222L401,220.5L401.1,220.4L401.2,220.2L401.9,220L402.8,220.1L403.6,220.4L403.7,221.3L403.7,222.1L403.9,222.8L404.3,223.4L404.8,223.8L405.6,224.3L411.7,225.5L413.1,225.4L417.2,224.4L421.4,223.3L421.9,222.9L422.3,222.2L422.5,221.2L423,219.2L423.1,218.6L424.1,214.8L424.4,213.7L425,213.1L425.7,212.8L426.4,212.6L426.1,212.5L425.4,212.1L425,211.7L424.7,211L424.2,209.2L424,208.7L423.9,208.6L423.4,208.4L422.8,207.9L422.3,207.7L422.1,207.7L421.7,207.8L421.5,207.8L421.4,207.7L420.9,207.4L420.5,207.3L419.5,207.3L419.2,207.3L418.7,207L418.4,206.9L417.9,206.9L417.8,206.9L417.7,206.8L417.6,206.7L417.5,206.6L417.5,206.6L417.4,206.5L417.3,206.4L416.9,206L416.7,205.8L416.5,205.3L416.5,205L416.5,204.8L416.5,204L416.6,203.7L416.4,203.7L410.5,203.1L410.4,203L410.4,202.9L410.3,202.6L410.3,202.4L410.2,202.3L408.6,201.9L408.4,201.7L408.4,201.2L408.7,200.9L409.4,200.6L409.6,200.4L409.7,200.3L409.7,199.9L409.8,199.7L410.1,199.5L410.3,199.4L410.4,199.2L410,198.7L407.5,197.8L406.2,196.6L405.7,196.4L405.5,196.6L405.4,196.9L405,197.1L404.6,197L404.3,196.6L403.8,195.1L403.7,194.7L403.7,194.4L404,193.8L404.4,193.9L406.8,194.1L409.1,192L410.3,191.2L411.5,190.8L412.2,190.9L413,191.1L413.8,191.2L414.6,190.6L415.2,189.7L415.5,189.5L416.9,189.1L417.2,188.8L417.9,188.1L418.2,187.9L418.9,187.6L419.3,187.2L418.6,185.9L418.3,185.5L418.3,185.1L418.3,184.2L418.2,183.7L418.2,183.5L418,183.4L416.7,182.8L416.5,182.6L416.5,182.2L416.6,181.1L416.6,180.7L416.6,180.3L416.5,180.1L416.4,180.1L415.7,180.1L415.4,180.1L415.3,180L415.2,179.8L415.2,179.6L415.1,179.5L415,179.3L414.8,179.2L414.8,179L414.8,178.7L414.9,178.5L415.2,177.6L415.9,177.2L416.6,177.1L417.2,176.9L417.4,176.6L417.8,176L418.1,175.7L420.6,173.6L419.6,172.4L420.6,172.5L421.1,172.4L421.7,172.1L422.2,171.7L422.7,171.7L423.1,171.9L423.6,172.2L424,172.4L424.4,172.5L424.8,172.5L425.2,172.3L425.9,171.8L426.2,171.7L426.7,172L427.1,172.5L427.9,173.4L428.3,173.6L428.8,173.4L429,173.1L429.3,173.1L429.9,173.2L431.4,173.1L431.8,173.3L432.7,174.1L433.2,174.2L434.3,173.9L434.8,173.5L435.2,173L435.5,171.9L435.6,171.4L435.5,170.8L435.2,170.2L434.8,169.9L431.8,169.1L430.9,168.7L430.1,167.8L429.6,166.9L429.3,166.8L427.9,167.5L427.5,167.5L427,167.3L425.7,166.1L425.2,165.9L423.9,165.8L423.3,165.6L422.8,165.1L422.5,164.5L422.4,163.9L422.5,163.3L422.8,162.8L423.5,161.9L423.7,161.6L423.7,161.3L423.8,160.6L424.1,160.4L424.5,160.4L424.8,160.5L425.1,160.7L425.3,161.2L425.6,161.8L426,162.1L426.4,162.1L426.8,161.9L427.5,161.2L427.9,160.9L428.5,160.7L428.3,159.1L428.1,158.8L428,158.7L426.4,158.6L426,158.7L425.3,159.5L424.8,159.6L422.9,158.9L422.7,158.8L422.6,158.6L422.4,158.2L422.4,158L421.7,157.8L419.8,157.5L419.5,157L419.8,156.5L421.2,157.1L421.8,156.7L421.8,156.4L421.8,156.2L421.8,155.9L421.9,155.6L422.2,155.5L422.7,155.4L422.9,155.2L423.1,154.6L423.4,154.3L423.8,153.9L424.1,153.6L424.2,153.1L423.9,152.7L423.4,152.5L423.1,152.2L422.8,151.8L422.7,151.7L422.5,151.6L421.6,151.5L421.3,151.4L421.2,151.1L421.2,150.8L421.2,150.6L421.4,150.3L421.6,150L421.9,149.9L422.5,149.8L423,149.8L423.7,150L423.7,150.1L423.8,150.3L423.9,150.5L424,150.8L424.2,151L424.5,151L424.7,150.6L424.8,150.2L424.8,149.8L424.6,149.1L424.5,148.9L424.5,148.5L425.2,148.4L425.6,148.3L425.8,147.9L426.1,147.6L426.5,147.6L427.6,147.8L427.7,148L428.1,148.9L428.3,149.1L429.3,149.4L429.3,150.1L429.3,150.4L429.6,150.5L429.9,150.4L430,150.2L430.1,149.9L430.2,149.5L431.5,149.6L431.7,149.7L431.8,149.9L432,149.8L432.4,149.5L432.6,149.4L432.7,149.5L432.9,149.7L433,150.1L433,150.4L433.1,150.6L433.3,150.9L433.8,151L435.3,151.2L435.4,149.8L435.4,149.7L435.4,149.2L441,149.4L441.3,149.4L441.4,149.7L441.4,150.2L440.8,150.6L440.6,150.9L440.6,151.3L440.8,151.7L441.4,152.2L441.7,152.5L441.9,152.7L442,152.9L442.2,153L442.3,153.1L442.6,153L442.6,152.8L442.6,152.1L442.5,151.9L442.5,151.7L442.7,151.4L443.3,150.9L443.1,150.4L443,150.3L442.9,149.5L443.4,148.9L444,148.5L444.6,148.4L445.8,148.4L446.5,148.1L446.8,148.2L447.4,148.5L447.7,148.5L448.9,148.3L450.2,148.5L450.6,148.3L450.9,148L450.8,147.6L450.7,147.3L450.7,146.9L450.9,146.5L451.3,146.4L452.1,146.5L453.7,146.9L454.2,146.9L454.6,146.8L455.3,146.2L455.7,146L456.6,146L458.9,145.1L459.4,145.1L459.7,145.4L460.8,146.3L461.2,146.4L461.4,146.5L461.6,146.2L462,146L462.5,146L462.9,145.8L463.2,145.2L462.8,144.6L462.6,144.2L462.6,144L462.7,143.9L462.8,143.8L462.9,143.6L463.2,144L463.4,144L463.5,144.1L463.7,144.1L463.8,144L464.1,143.7L464.2,143.6L464.4,143.6L464.9,143.8L465.3,143.7L466,143.4L466.4,143.3L466.7,143.2L466.8,143.2L466.9,143L467.1,143L467.4,143.3L468.8,143.1L469,143.1L469.1,142.9L469.2,142.7L469.3,142.7L469.4,142.7L469.7,142.8L469.8,142.9L470.2,142.8L470.8,142.4L470.9,142.6L471.7,143.3L472.2,143.6L472.6,143.7L473.5,143.3L474.4,142.5L475.3,142.1L476.2,142.5L477.2,144L477.4,144.2L477.6,144.4L477.8,144.5L478,144.4L478.1,144.4L478.3,144.2L478.4,144.2L478.8,144.4L478.9,144.4L479.3,143.6L478.9,141.2L479.2,140.6L479.2,140.3L479.2,140.1L479.2,139.6L479.4,139.3L481.2,138.6L481.6,138.6L482.3,138.8L482.6,138.7L482.7,138.3L482.6,137.4L482.7,137.1L483,137L484.3,137.2L486.2,137.9L486.6,137.8L487,137.4L487.4,136.7L487.8,136.1L488.2,135.8L489.2,135.5L489.4,135.7L489.5,137.2L489.7,137.6L491.4,137L496.1,135.3L496.9,135.2L498.6,135.3L499.5,135.2L499.8,135L500.3,134.4L500.6,134.3L503.2,134.1L503.6,134L504.4,133.6L504.8,133.5L505.8,133.5L506.4,133.4L506.7,133L507,132.4L507.3,132L507.7,131.9L508.5,132.1L509.4,131.9L511.8,132L512.8,131.7L513.6,131L514.1,130.1L514.4,129.7L514.8,129.4L515.2,129.3L515.7,129.3L517,129.9L519,129.6L519.3,129.3L519.4,128.7L519.6,128.5L519.8,128.3L519.8,128L519.9,127.6L520.2,127.4L520.5,127.4L520.9,127.3L520.9,126.8L519.8,126.1L519.3,125.6L519.5,124.9L519.2,124.6L519.1,124.6L520,124.1L520.2,124L520.4,124.1L520.6,124.2L520.8,124.3L521.1,124.3L521.8,123.9L522.1,123.9L523.1,124.2L524,123.9L524.3,123.9L524.6,123.9L524.8,123.9L524.9,123.7L525,123.4L524.9,123L524.9,122.8L525.1,122.5L525.7,122.1L525.8,121.7L525.7,121.2L525.8,120.8L525.9,120.4L526,120L526.3,120.2L526.4,120.2L527.6,120.4L527.9,120.5L528.2,120.8L528.7,121.6L529,121.9L529.3,122L529.6,121.9L529.7,121.5L529.7,121.1L529.7,120.2L529.3,120.1L529,119.9L528.8,119.7L528.7,118.9L528.6,118.7L528.6,118.6L528.7,118.4L528.9,118.3L529.1,118.2L531.5,119L531.9,119.5L532.1,120.2L532.4,120.7L533,120.5L534,119.3L534.3,119.2L536.3,120L538.9,120.3L540.6,121.2L541,121.5L542.1,123L542.5,123.2L543.5,123.3L544.1,123.5L545.9,124.6L546.2,124.7L546.4,124.5L546.8,123.7L547.1,123.5L548.2,123L548.4,122.8L548.4,122.7L548.4,122.5L548.4,122.3L548.6,121.9L549,121.1L549.3,120.9L549.4,121L550.3,121.3L550.7,121.3L551,121.2L551.2,121L551.5,120.7L552,120.3L552.7,120.2L553.5,120.3L554.1,120.5L553.9,120.9L553.7,121.2L553.6,121.6L553.8,122L554.7,123.2L556.1,124.8L556.4,125.5L556.4,125.8L556.4,126L556.4,126.1L556.4,126.2L556.4,126.2L556.4,126.9L556.4,127.2L556.3,127.5L556.3,127.9L556.5,128.5L556.4,128.8L556.3,129.1L556.2,129.5L556.2,129.9L556.3,130.2L556.9,130.8L557,131.1L557,131.8L557.1,132.5L557.7,133L558.4,133.4L559,133.5L559.6,133.5L559.8,133.5L560.1,133.7L560.6,134.5L560.7,134.9L560.8,135.4L560.6,135.8L560.3,136L559.7,136.2L559.3,136.6L559.2,137.3L559.4,138.9L559.4,139.1L559.4,139.2L559.4,139.3L559.7,139.6L559.8,139.9L559.8,140.7L559.8,140.8L559.9,140.9L560.1,140.9L560.2,141L560.2,141.2L560.2,141.6L560.2,141.9L560.2,142.9L559.4,143.1L559.2,143.1L558.9,143.1L558.4,142.8L558.1,142.7L557.6,142.7L557.3,142.9L557.2,143.4L557.4,144.2L558.2,144.2L558.4,144.3L558.5,144.7L558.5,145.2L558.5,145.8L558.4,146.1L558.9,146.4L559.1,146.6L559.4,146.9L559.8,147.7L560,148L560.3,148L560.8,147.6L561.2,147.1L561.8,145.9L562.1,145.6L562.5,145.6L563,145.8L563.4,145.9L563.8,145.8L563.9,145.9L564.1,146.1L564.2,146.4L564.3,147.6L564.6,147.5L565.3,147.1L565.6,147L565.8,147.1L566,147.3L566.2,147.4L566.4,147.5L566.6,147.4L567.1,147.2L567.4,146.8L567.6,146.5L567.4,145.5L567.4,145L567.5,144.6L567.7,144.3L568,144.1L570.7,144.2L571.1,144.3L571.3,144.4L571.5,144.6L572.4,146.2L572.8,146.5L573.2,146.6L573.5,146.6L573.8,146.3L574,146L573.9,145.3L573.6,144.9L573.2,144.8L572.8,144.8L572.4,144.7L572.2,144.4L572.1,144.3L572.2,144L572.1,143.8L572.2,143.5L572.3,143.3L572.5,142.6L572.5,142.3L572.4,142.1L572.1,141.9L571.6,141.6L571.4,141.4L571.4,141L571.6,140.9L573.1,141L573.6,141.2L574.1,141.7L574.6,142.4L574.8,143.1L575,143.3L575.6,143.5L575.8,143.9L575.8,144.2L575.4,145.2L576.6,145.6L577.9,146L578,146.1L577.9,146.2L577.9,146.4L577.8,146.7L577.6,146.7L577.4,146.7L577.2,146.7L577.1,146.8L577.1,147.1L577,147.2L576.9,147.2L576.5,147.1L576.3,147.2L576.3,147.4L576.4,147.7L576.4,147.9L576.7,148.3L577.1,148.6L577.3,148.9L577.2,149.4L576.9,150.3L576.8,150.8L576.8,151.2L577.1,151.4L577.5,151.5L578,151.4L578.2,151.2L578.7,150.5L579,149.8L579.2,149.6L579.4,149.7L580.8,150.2L581.2,150L581.1,149.2L580.8,148.5L580.5,148.1L580.1,147.8L579.6,147.8L578.5,148.2L578.4,148L578.4,147.6L578.5,147.1L578.6,146.8L579.2,146.2L579.9,145.9L581.7,146L583.4,146.1L584.2,145.9L584.4,146L584.6,146.3L584.7,146.7L584.8,147.6L585.5,147.9L585.7,148.2L585.8,148.8L586.1,149.1L587.9,149.3L590.2,149.7L590.4,149.6L590.4,149.4L590.5,149.2L590.5,148.9L590.6,148.8L591,148.8L591.1,148.9L591.3,149L591.7,149.4L591.9,149.4L592.2,149.3L592.3,149.1L592.4,148.8L592.3,148.3L592.4,147.8L593.1,147.6L593.4,147.2L593.3,146.9L593.1,146.7L593.1,146.5L593.2,146.4L593.9,146.1L594.1,146.2L594.2,146.3L594.3,146.7L594.4,146.8L595.2,146.5L594.9,150.2L594.7,150.8L594.5,151.1L594.1,151.3L592.1,151L591.7,151.1L591.3,151.3L591.1,151.7L590.9,152.2L591.5,152.6L590.4,153.2L590.1,153.5L590,155.6L589.4,155.8L589.1,155.9L589,156.2L588.9,156.7L589,157L589.5,157.5L589.1,158.3L591.5,159.3L591,160.8L591.9,161.4L592.1,161.3L592.4,160.9L593.3,159.8L593.6,159.5L593.7,159.3L593.8,159L593.9,158.6L593.9,158.3L594,158.2L594.2,158.1L594.3,158.1L594.7,158.1L594.8,158L594.8,157.9L594.8,157.7L594.9,157.3L594.8,157.1L594.8,157L594.9,156.9L596,156.9L596.2,156.9L596.7,157.2L596.9,157.1L597.8,156.2L598.2,156L598.7,155.9L599.2,156L600.2,156L600.4,156.1L600.5,156.5L600.5,156.9L600.5,157.3L600.7,157.5L601.2,157.4L601.3,157.3L601.5,156.7L601.7,156.6L602.6,156.5L602.7,156.6L602.9,156.9L603,157.2L603.1,157.4L603.4,157.5L603.4,158L603.5,158.4L604.1,158.8L604.9,159.4L605.3,159.4L605.5,159.1L606,156.9L605.9,156.7L605.7,156.5L605.5,156.3L605.4,156.2L605.4,155L605.5,154.5L605.7,154.2L607.9,154.1L608,153.9L608.2,152.8L608.3,152.5L608.4,152.3L608.5,152.3L609.2,152.1L609.3,152L609.4,151.6L609.5,151L609.6,150.6L609.6,150.4L610.1,150.2L611.3,150.1L611.7,150.2L612.8,150.7L613.2,150.6L614.8,149.1L616.3,147.7L618.3,145.9L617.1,144.3L618,143.5L618.4,143.2L618.8,143.1L620.3,143.1L620.8,143L621.4,142.6L622.2,142.1L623.7,141.2L625.9,139.7L627.7,138.6L627.5,138.1L627.4,137.7L627.5,137.3L627.6,136.9L627.9,136.5L628.1,136.3L630.9,136.7L631.4,136.5L632.2,135.7L632.5,135.6L632.7,135.5L633.1,135.5L633.3,135.5L633.5,135.2L633.5,134.8L633.5,134.4L633.5,133.9L633.7,133.5L634.1,133.4L634.9,133.4L635.2,133.3L636.1,132.7L636.3,132.6L636.6,132.5L636.9,132.7L636.8,133.3L636.6,133.5L635.6,133.9L635.4,134.1L635.1,134.4L635,134.8L635.2,135L635.9,135.2L636.2,135.4L636.4,135.9L636.4,136.5L636.2,136.9L636,137.4L635.8,137.8L635.7,138.5L635.6,138.8L635.5,139L635.2,139.4L635.1,139.6L634.5,140.5L633.7,140.6L631.9,140.2L631,140.2L630.8,140.3L630.6,140.5L630.5,140.7L632.3,143L632.3,143.2L632.6,144.1L633.1,144.7L634.4,145.5L636.2,146.6L639,148.4L641.8,150.1L644.6,151.8L647.4,153.5L649.5,154.7L651.4,156.3L652.2,157L653.5,158.1L655.3,160.3L656.5,161.8L658.4,164.2L660.3,166.6L662.1,169L664,171.4L666.6,174.8L669.1,178.2L671.7,181.6L674.3,185L676.2,187.6L678.2,190.2L679,191.4L680.2,192.8L682.1,195.4L683.8,197.9L685.6,200.5L687.3,203L689,205.5L689.9,206.8L691,208.3L691.6,209.4L691.8,209.8L692.2,210.2L692.7,210.6L693.3,210.9L693.7,210.8L692.7,209.7L692.4,209L692.8,208.6L693.1,208.7L693.7,209.2L694,209.3L694.3,209.2L694.4,208.9L694.5,208.1L694.6,207.7L694.8,207.6L695.3,207.2L695.4,207.1L695.6,206.8L695.7,206.6L695.9,206.5L696.4,206.5L697,206.3L697.6,205.9L698,205.2L698.1,204.4L698.1,204L698.1,203.6L698,203.2L697.9,202.9L697.7,202.6L697.2,202.2L697,201.9L696.9,201.7L696.9,201.3L696.8,200.5L696.8,200L697,199.7L697.2,199.5L697.5,199.4L698.7,199.4L699.3,199.1L699.4,198.5L699.3,198.2L699.4,197.8L699.5,197.5L699.6,197.2L699.8,196.9L700.1,196.8L702.1,197.4L702.6,197.4L702.7,197.2L702.8,196.9L703,196.7L703.3,196.6L703.5,196.9L703.7,197.7L703.9,198.1L704.1,198.3L704.7,198.5L705.4,198.7L705.8,198.8L706.1,198.8L706.5,198.2L706.7,198.1L706.9,198.1L707.3,198.2L707.4,198.5L707.4,198.8L707.4,199.4L706.9,201.9L706.7,203.4L706.8,203.7L706.9,203.9L707.2,204L707.6,204L708.4,203.8L710,202.9L711.8,202.7L711.9,203.5L712.3,204.2L712.7,204.8L713.2,205.4L713,205.9L712.9,206.5L712.9,207.1L713.1,207.6L713.6,207.7L716.7,207L716.9,206.7L717.2,206L717.4,205.7L717.7,205.7L718.3,205.9L718.6,205.9L719.6,205.5L720.4,205.5L721,205.6L721.4,205.7L722.4,206.4L722.8,206.4L723.6,206.4L723.9,206.3L724.3,206.2L724.5,205.9L724.7,205.5L724.9,205.1L725.2,205.2L725.4,205.2L725.6,205.1L725.7,204.9L725.9,204.8L726.1,204.8L726.3,204.9L726.5,204.9L727.1,204.6L727.5,204.7L728.2,205.2L729.8,203.6L730.7,202.9L731,202.4L730.6,200.8L731,200.3L731.4,200L732.7,200.1L734.6,199.9L735.2,199.6L735.6,198.9L735.8,198L736,197.1L736,197L736.2,196.9L736.4,196.9L736.7,197L737,197L737.2,196.9L737.4,196.7L739,196.2L740.6,196.1L741.1,196.6L741.4,196.8L741.7,196.9L743.4,196.9L743.8,197L744.7,197.5L745.1,197.7L745.4,197.7L746,197.5L746.4,197.6L746.7,197.7L747,197.9L747.6,198.6L747.9,198.7L748.5,198.8L749,199.2L749.3,200.6L749.8,201.3L751.7,202.1L751.9,202.1L752.5,202.7L752.7,203.1L752.8,203.4L753,203.7L753.6,204.2L753.9,204.5L754,204.9L754,206.2L754.3,206.8L754.8,207.4L755.3,208.1L755.5,208.6L755.6,209.1L755.7,209.6L755.9,210L756.1,210.1L756.6,210.1L756.8,210.2L756.9,210.3L757.2,210.6L757.3,210.7L757.9,210.7L758.3,210.1L758.7,209.7L759.3,210L759.9,210.4L760.4,210.6L760.9,210.6L761.4,210.4L761.9,210.4L762.4,210.6L762.8,211L763.3,211.2L763.6,211.1L764.1,211L764.3,211L764.5,211.2L765.1,211.9L765.3,212L765.5,211.9L765.8,211.7L765.9,211.5L766.3,211.5L767.3,211.7L767.5,211.8L768.2,212.5L768.4,212.7L768.4,213.1L768.2,213.3L767.6,213.6L767.6,213.6L767.5,213.7L767.7,215L767.9,215.6L768.3,215.7L769.1,215.8L769.6,216L769.9,216.4L770.2,217.2L770.3,217.5L770.7,217.9L771.9,218.7L772.4,219.3L772.9,221L773.5,221.6L774.1,221.8L774.6,221.4L774.9,221.2L775.1,220.9L775.5,220.7L775.7,220.6L776.1,220.6L776.9,220.9L777.3,221L777.8,220.8L778,220.7L778.2,220.4L778.6,219.9L778.8,219.7L779,219.7L779.3,219.9L779.7,220.5L780,220.7L780.2,220.8L780.4,220.7L780.9,220.3L781.2,220.2L781.5,220.3L781.8,220.5L782.1,220.8L782.3,220.8L782.6,220.7L782.9,220.2L783.2,220L783.5,219.9L784.1,219.8L784.2,220L784.3,221L784.3,221.4L784.6,221.6L784.9,221.6L785.1,221.4L785.3,221.1L785.6,220.5L786.2,220.1L786.8,220.1L787.3,220.6L788.1,221.1L788.5,220.2L788.6,218.9L788.8,218.1L789.5,217.3L790.3,216.7L791,215.6L791.2,215.4L791.3,215.2L791.2,215L791.1,214.8L790.9,214.5L791.6,213.9L791.6,213.9L791.7,213.6L791.8,213.5L791.9,213.5L792,213.5L792.1,213.4L792.3,213L792.3,212.5L792.5,212.1L792.9,212L793.6,212.2L793.9,212.1L794.2,211.9L794.5,211.8L794.7,211.9L794.8,212.1L794.7,212.4L794.7,212.7L794.6,213L794.8,213.2L795,213.4L795.4,213.7L795.2,214.1L795,214.4L794.7,214.6L794.1,214.8L793.8,215.1L793.5,216L793.4,216.4L793.4,216.8L793.6,217.1L793.9,217.3L794.4,217.5L794.7,217.4L795.3,217.1L795.7,217.1L796.8,217.5L797.2,217.7L797.3,218L797.3,218.5L797.4,219L797.7,219.3L798.1,219.5L799,219.7L799.5,219.9L799.5,220.1L799.3,220.4L799.3,220.8L799.5,221.1L799.9,221.4L801.1,221.9L801.3,222.1L801.4,222.2L801.5,222.5L801.7,222.7L801.9,222.8L802.1,222.8L802.5,222.8L803.6,222.3L804.1,222.3L804.6,222.4L805.5,222.7L805.9,223.1L806.6,224.6ZM232.3,329.9L232.5,329.4L232.7,328.9L232.9,328.6L233.1,328.5L233.3,328.5L233.4,328.5L233.5,328.5L233.8,328.6L233.9,328.5L234,328.5L234.1,328.5L234.1,328.8L233.8,329.3L233.7,329.4L233.5,329.5L233.5,329.6L233.4,330.5L233.1,331L232.7,331.2L232.3,331.2L232.1,331L232.1,330.4ZM230,333.6L229.5,333.8L229,333.6L228.5,333.2L228.3,332.9L228.3,332.7L228.3,332.5L228.3,332.1L228.2,331.7L227.7,331L227.6,330.3L227.7,329.9L229.1,328.1L229.3,327.9L229.5,327.8L230.3,327.8L230.2,328.2L229.1,328.5L228.8,329L228.7,329.3L228.3,329.8L228.2,330.2L228.1,330.5L228.2,330.9L228.4,331L228.6,331L228.5,331.6L228.4,332.1L228.6,332.6L228.9,332.8L229.1,332.9L229.2,333.1L229.3,333.2L229.6,333.3L230.2,333L230.4,333ZM239.4,334.4L239.6,334.8L239.6,334.9L239.3,334.8L239,334.8L238.8,334.9L238.5,334.9L238.5,334.7L238.7,334.5L238.7,334.3L238.5,334.3L238.6,334.1L238.7,333.9L238.6,333.6L238,333L237.8,332.5L238,332.2L238.1,332.2L238.1,332.5L238.3,332.9L238.6,333L238.9,333L239,332.8L239.2,332.7L239.3,332.8L239.2,332.9L239.3,333L239.4,333.1L239.5,333.3L239.4,333.9L239.3,334.1ZM273.1,327.6L273.1,328.1L273.1,328.5L273,328.9L272.6,329L271.9,328.6L271.3,327.9L271,327.3L271,326.8L271.3,326.5L271.6,326.4L271.8,326.2L271.9,326.1L271.8,325.9L271.9,325.8L272.5,326L272.8,326.1L273,326.6L273.1,327.3ZM232,299L232.1,299.7L232,300.2L231.5,301.2L231.2,301.3L230.9,300.9L230.8,300.3L230.5,298.1L230.6,297.6L231.1,297.8L231.7,298.3L231.9,298.7Z",
  mg = (e, t) => {
    const r = (rn.x + e) / 2 + (t - rn.y) * 0.12,
      n = (rn.y + t) / 2 - (e - rn.x) * 0.06;
    return `M${rn.x} ${rn.y} Q${r.toFixed(1)} ${n.toFixed(1)} ${e} ${t}`;
  };
// Give long labels their own rows around the map on narrow screens.
const compactRoutes = [
  [copyRu.routes_003, 165, -48], [copyRu.routes_002, 485, -48],
  [copyRu.routes_001, 825, -48], [copyRu.routes_012, 119, 114],
  [copyRu.routes_004, 887, 114], [copyRu.routes_011, 159, 375],
  [copyRu.routes_005, 850, 375], [copyRu.routes_013, 125, 510],
  [copyRu.routes_007, 500, 510], [copyRu.routes_006, 836, 510],
  [copyRu.routes_010, 114, 655], [copyRu.routes_008, 433, 655],
  [copyRu.routes_009, 817, 655],
];
function CompactMap() {
  return f.jsxs("svg", {
    className: "geo-mobile routes-compact",
    viewBox: "0 -150 1000 910",
    role: "img",
    "aria-label": copyRu.form_047,
    children: [
      f.jsx("path", {d: pg, fill: "#0B4763", stroke: "#70d3df", strokeWidth: 3}),
      ...compactRoutes.map(([name,x,y]) => f.jsx("path", {
        d: mg(x,y), fill: "none", strokeDasharray: "8 12",
      }, "route-" + name)),
      ...compactRoutes.map(([name,x,y]) => f.jsxs("g", {
        children: [
          f.jsx("circle", {cx:x, cy:y, r:7, fill:"#70d3df"}),
          f.jsx("text", {x, y:y < rn.y ? y-22 : y+51, textAnchor:"middle",
            children:name === copyRu.routes_003 ? "Страны ЕС" : name}),
        ],
      }, name)),
      f.jsx("circle", {cx:rn.x, cy:rn.y, r:11, fill:"#D4AF65"}),
      f.jsx("text", {x:rn.x, y:rn.y+58, textAnchor:"middle", fontWeight:600,
        children:copyRu.form_049}),
    ],
  });
}
function gg({ className: e }) {
  return f.jsxs("div", {
    className: Ae(
      "geo-map relative overflow-hidden border border-white/12 bg-[#04283F]",
      e,
    ),
    children: [
      f.jsx("div", {
        className: "pointer-events-none absolute inset-0 opacity-[0.16]",
        "aria-hidden": "true",
        children: f.jsxs("svg", {
          className: "h-full w-full",
          viewBox: "0 0 1000 600",
          preserveAspectRatio: "xMidYMid slice",
          children: [
            f.jsx("defs", {
              children: f.jsx("pattern", {
                id: "geo-grid",
                width: "50",
                height: "50",
                patternUnits: "userSpaceOnUse",
                children: f.jsx("path", {
                  d: "M50 0H0V50",
                  fill: "none",
                  stroke: "#7FB2C2",
                  strokeWidth: "0.6",
                }),
              }),
            }),
            f.jsx("rect", {
              width: "1000",
              height: "600",
              fill: "url(#geo-grid)",
            }),
          ],
        }),
      }),
      f.jsx("div", {
        className: "geo-canvas",
        children: [
          f.jsx(CompactMap, {}),
          f.jsxs("svg", {
            viewBox: "0 0 1000 600",
            role: "img",
            "aria-label": copyRu.form_047,
            className: "geo-world relative h-auto w-full",
            children: [
              f.jsx("defs", {
                children: f.jsxs("linearGradient", {
                  id: "geo-shape",
                  x1: "0",
                  y1: "0",
                  x2: "0",
                  y2: "1",
                  children: [
                    f.jsx("stop", { offset: "0%", stopColor: "#0B4763" }),
                    f.jsx("stop", { offset: "100%", stopColor: "#062F46" }),
                  ],
                }),
              }),
              f.jsx("path", {
                d: pg,
                fill: "url(#geo-shape)",
                stroke: "#70d3df",
                strokeLinejoin: "round",
                strokeWidth: "2.1",
              }),
              Fi.filter((t) => t.name !== copyRu.form_048).map((t) =>
                f.jsx(
                  "path",
                  {
                    d: mg(t.x, t.y),
                    fill: "none",
                    stroke: "#4FC3D6",
                    strokeWidth: "1.1",
                    strokeDasharray: "4 5",
                    opacity: "0.75",
                  },
                  `line-${t.name}`,
                ),
              ),
              Fi.map((t) => {
                const r = t.name === copyRu.form_049,
                  n =
                    t.align === "left"
                      ? "start"
                      : t.align === "right"
                        ? "end"
                        : "middle",
                  s = t.align === "left" ? 10 : t.align === "right" ? -10 : 0,
                  a = t.align === "center" ? -12 : 4;
                return f.jsxs(
                  "g",
                  {
                    children: [
                      r
                        ? f.jsxs(f.Fragment, {
                            children: [
                              f.jsx("circle", {
                                cx: t.x,
                                cy: t.y,
                                r: "14",
                                fill: "none",
                                stroke: "#C48227",
                                strokeWidth: "1",
                                opacity: "0.5",
                              }),
                              f.jsx("circle", {
                                cx: t.x,
                                cy: t.y,
                                r: "6",
                                fill: "#C48227",
                              }),
                            ],
                          })
                        : f.jsx("circle", {
                            cx: t.x,
                            cy: t.y,
                            r: "3.6",
                            fill: "#4FC3D6",
                          }),
                      f.jsx("text", {
                        x: t.x + s,
                        y: t.y + (r ? 38 : a),
                        textAnchor: r ? "middle" : n,
                        fill: r ? "#FFFFFF" : "#C3DEE7",
                        fontFamily: "'Golos Text', system-ui, sans-serif",
                        fontSize: r ? 24 : 18,
                        fontWeight: r ? 600 : 400,
                        children:
                          t.name === copyRu.routes_003 ? "Страны ЕС" : t.name,
                      }),
                    ],
                  },
                  t.name,
                );
              }),
            ],
          }),
        ],
      }),
      f.jsxs("div", {
        className:
          "geo-key flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 px-5 py-3.5",
        children: [
          f.jsxs("span", {
            className:
              "flex items-center gap-2 text-[12px] leading-4 text-white/65",
            children: [
              f.jsx("span", {
                className: "h-2 w-2 rounded-full bg-brand-ochre",
                "aria-hidden": "true",
              }),
              copyRu.form_051,
            ],
          }),
          f.jsxs("span", {
            className:
              "flex items-center gap-2 text-[12px] leading-4 text-white/65",
            children: [
              f.jsx("span", {
                className: "h-[2px] w-5 bg-brand-teal",
                "aria-hidden": "true",
              }),
              copyRu.form_052,
            ],
          }),
          f.jsx("span", {
            className:
              "font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/35",
            children: copyRu.form_053,
          }),
        ],
      }),
      f.jsx(se,{to:railPath,className:"rail-link",children:railName+" →"}),
    ],
  });
}
const wagonProfiles = {
  "grain-hopper": {
    body: "M8 11L15 7H85L92 11V19L79 31H21L8 19Z",
    details: "M8 12H92M17 7V4H83V7M17 13L26 31M29 13L34 31M42 13L44 31M58 13L56 31M71 13L66 31M83 13L74 31M35 33H43M57 33H65",
  },
  gondola: {
    body: "M6 12H94V31H6Z",
    details: "M5 11H95M6 28H94M10 13V28M20 13V28M30 13V28M40 13V28M50 13V28M60 13V28M70 13V28M80 13V28M90 13V28",
  },
  boxcar: {
    body: "M7 10Q10 6 17 6H83Q90 6 93 10V31H7Z",
    details: "M7 11H93M14 11V30M24 11V30M34 11V30M66 11V30M76 11V30M86 11V30M39 30V13H61V30M50 14V30M46 22H54M10 16H19M81 16H90",
  },
  tank: {
    body: "M18 9H82A11 11 0 0 1 82 31H18A11 11 0 0 1 18 9Z",
    details: "M17 10Q12 20 17 30M83 10Q88 20 83 30M27 10V30M73 10V30M45 9V5H55V9M38 9V3H62V9M46 10V31M54 10V31M46 15H54M46 20H54M46 25H54",
  },
  flat: {
    body: "M5 22H95V31H5Z",
    details: "M5 15V30M95 15V30M7 26H93M10 22V31M29 22V31M50 22V31M71 22V31M90 22V31M17 20V22M83 20V22",
  },
  "container-flat": {
    body: "M6 28H94V31H6ZM15 8H68V27H15Z",
    details: "M20 11V24M26 11V24M32 11V24M38 11V24M44 11V24M50 11V24M56 11V24M62 11V24M8 28V24H11M72 28V24H75M91 28V24H94",
  },
  "mineral-hopper": {
    body: "M9 12L20 6H80L91 12L81 27H19ZM26 27L32 33H40L45 27M55 27L60 33H68L74 27",
    details: "M10 12H90M22 6V3H34V6M44 6V3H56V6M66 6V3H78V6M20 12L29 27L38 12L50 27L62 12L71 27L80 12M50 12V26",
  },
  "cement-hopper": {
    body: "M15 10Q17 7 24 7H76Q83 7 85 10V19L75 32H68L60 20L54 32H46L40 20L32 32H25L15 19Z",
    details: "M15 12H85M15 19H85M40 12V20M60 12V20M23 7V4H32V7M46 7V4H54V7M68 7V4H77V7M10 10V31M10 14H15M10 19H15M10 24H19",
  },
};

function WagonIcon({ variant }) {
  const profile = wagonProfiles[variant];
  return f.jsxs("svg", {
    viewBox: "0 0 100 46",
    className: "wagon-profile",
    "aria-hidden": true,
    stroke: "currentColor",
    strokeWidth: 2.3,
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none",
    children: [
      f.jsx("path", { d: profile.body, fill: "currentColor", fillOpacity: 0.12 }),
      f.jsx("path", { d: profile.details, strokeWidth: 1.8 }),
      f.jsx("path", { d: "M5 33H95M2 35H6M94 35H98M11 35L16 39H26L31 35M69 35L74 39H84L89 35M42 36H58" }),
      [15, 27, 73, 85].map((cx) =>
        f.jsx("circle", { cx, cy: 39, r: 4.2, strokeWidth: 3 }, cx),
      ),
    ],
  });
}
function If({ value: e, onChange: t, onPreview, preview }) {
  const r = le.useId(),
    n = le.useRef([]),
    s = (a, i) => {
      var c;
      const { key: o } = a;
      if (
        ![
          "ArrowDown",
          "ArrowRight",
          "ArrowUp",
          "ArrowLeft",
          "Home",
          "End",
        ].includes(o)
      )
        return;
      a.preventDefault();
      let l = i;
      ((o === "ArrowDown" || o === "ArrowRight") && (l = (i + 1) % Ft.length),
        (o === "ArrowUp" || o === "ArrowLeft") &&
          (l = (i - 1 + Ft.length) % Ft.length),
        o === "Home" && (l = 0),
        o === "End" && (l = Ft.length - 1),
        t(Ft[l].id),
        (c = n.current[l]) == null || c.focus());
    };
  return f.jsxs("div", {
    role: "radiogroup",
    "aria-labelledby": `${r}-label`,
    className: "grid gap-px bg-line sm:grid-cols-2",
    children: [
      f.jsx("span", {
        id: `${r}-label`,
        className: "sr-only",
        children: copyRu.form_054,
      }),
      Ft.map((a, i) => {
        const o = a.id === (preview || e);
        return f.jsxs(
          "button",
          {
            ref: (l) => {
              n.current[i] = l;
            },
            type: "button",
            role: "radio",
            "aria-checked": a.id === e,
            "data-preview": o,
            tabIndex: a.id === e ? 0 : -1,
            onPointerEnter: event => {
              if (event.pointerType === "mouse") onPreview(a.id);
            },
            onPointerLeave: () => onPreview(null),
            onClick: () => t(a.id),
            onKeyDown: (l) => s(l, i),
            className: Ae(
              "flex items-center gap-3 px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-teal",
              o
                ? "bg-brand-navy text-white"
                : "bg-white text-ink hover:bg-mist",
            ),
            children: [
              f.jsx(WagonIcon, { variant: a.id }),
              f.jsx("span", {
                className: "font-display text-[14px] font-medium leading-5",
                children: a.name,
              }),
            ],
          },
          a.id,
        );
      }),
    ],
  });
}
const Vn = {
    hero: siteBase + "/assets/images/hero.webp?v=7",
    rollingStock: siteBase + "/assets/images/rolling-stock.webp",
    containerTerminal: siteBase + "/assets/images/container-terminal.webp",
    forwardingDesk: siteBase + "/assets/images/forwarding-desk.webp",
  },
  bg = {
    hero: "UklGRmgAAABXRUJQVlA4IFwAAADQAwCdASoUAA8APu1iqU2ppaOiMAgBMB2JYwCdMoACOZ9Sap2LfuAA/H5by8KmiLpuIL+0EZ89Nwf99LixneHUNNVH7FnWvGPxZxmzD6xhlrLUainA8ZJqX3YAAA==",
    rollingStock:
      "UklGRnAAAABXRUJQVlA4IGQAAAAQBACdASoUAA8APu1iqU2ppaOiMAgBMB2JZQCsMoAC+3WQR+Ky7sblwAD9eC5DikbSmt2EtxxQvuWALh7FI8af91hgPvULyt8rcpsZGMt5XMwmzRANmYZOl6rIImfY2NhCxoAA",
    containerTerminal:
      "UklGRpoAAABXRUJQVlA4II4AAABQBACdASoUAA8APu1iqU2ppaOiMAgBMB2JZACdACB/tHUWuelzn+AamEIgAP0A9ntu64MPoCNuCdV/ZTCPuMckE0YyKloX3OzWEDK9GNsyq4mcoSyZJTiUUUTbxIOi2Ey5d8D2IHoFN6324Ptvfu49950ekLMBTozkj8DtYik5mYvgKEpYro25c2wuAAAA",
    forwardingDesk:
      "UklGRowAAABXRUJQVlA4IIAAAADwAwCdASoUAA8APu1iqU2ppaOiMAgBMB2JZwDA3Bt+Jwz37km5ATGQAP7bouh4kEypl2FXWwWOchq48XwUsB9//1+6UXZ1u29oyJdGcjqie7TBWYsq0vtTd50q9Qc0d3WzLr7BhRcxs6w1E76rPkVLGzuWZsZfNRO/w0WECv8AAA==",
  },
  Bf = (e) => ({
    backgroundImage: `url("data:image/webp;base64,${bg[e]}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundColor: "#DCE3E6",
  }),
  vg = [
    { title: copyRu.form_055, text: copyRu.form_056 },
    { title: copyRu.form_057, text: copyRu.form_058 },
    { title: copyRu.form_059, text: copyRu.form_060 },
    { title: copyRu.form_061, text: copyRu.form_062 },
  ],
  wg = [
    { title: copyRu.form_063, items: [copyRu.form_064] },
    {
      title: copyRu.form_065,
      items: [
        copyRu.form_066,
        copyRu.form_067,
        copyRu.form_068,
        copyRu.form_069,
        copyRu.form_070,
        copyRu.form_071,
        copyRu.form_072,
        copyRu.form_073,
      ],
    },
    {
      title: copyRu.form_074,
      items: [
        copyRu.form_075,
        copyRu.form_076,
        copyRu.form_077,
        copyRu.form_078,
        copyRu.form_079,
      ],
    },
  ],
  Ag = [
    {
      icon: mu,
      title: copyRu.home_001,
      text: copyRu.home_002,
    },
    {
      icon: gu,
      title: copyRu.home_003,
      text: copyRu.home_004,
    },
    {
      icon: yu,
      title: copyRu.home_005,
      text: copyRu.home_006,
    },
    {
      icon: bu,
      title: copyRu.home_007,
      text: copyRu.home_008,
    },
  ],
  Cg = [copyRu.home_009, copyRu.home_010, copyRu.home_011];
function Sg() {
  return f.jsxs("div", {
    className: "bg-white",
    children: [
      f.jsxs("section", {
        className: "relative isolate overflow-hidden bg-brand-navy",
        children: [
          f.jsx("img", {
            src: Vn.hero,
            fetchPriority: "high",
            style: { objectPosition: "88% 16%" },
            alt: copyRu.home_012,
            className:
              "absolute inset-0 h-full w-full object-cover object-[62%_center]",
            loading: "eager",
          }),
          f.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/94 to-brand-navy/35",
            "aria-hidden": "true",
          }),
          f.jsx("div", {
            className:
              "absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-navy/90 to-transparent",
            "aria-hidden": "true",
          }),
          f.jsxs("div", {
            className: "shell relative pb-14 pt-14 lg:pb-16 lg:pt-20",
            children: [
              f.jsxs("div", {
                className: "grid gap-12 lg:grid-cols-12 lg:gap-8",
                children: [
                  f.jsxs("div", {
                    className: "lg:col-span-8 xl:col-span-7",
                    children: [
                      f.jsxs("p", {
                        className:
                          "eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-brand-teal-soft/85",
                        children: [
                          f.jsx("span", {
                            className: "h-px w-8 bg-brand-ochre",
                            "aria-hidden": "true",
                          }),
                          copyRu.home_013,
                        ],
                      }),
                      f.jsx("h1", {
                        className:
                          "mt-6 max-w-[720px] font-display text-[34px] font-semibold leading-[40px] tracking-[-0.022em] text-white sm:text-[44px] sm:leading-[50px] lg:text-[56px] lg:leading-[60px]",
                        children: copyRu.home_014,
                      }),
                      f.jsx("p", {
                        className:
                          "mt-6 max-w-[560px] text-[16px] leading-[27px] text-white/75 sm:text-[17px] sm:leading-[28px]",
                        children: copyRu.home_015,
                      }),
                      f.jsxs("div", {
                        className:
                          "mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",
                        children: [
                          f.jsxs(se, {
                            to: "/#request",
                            className: "btn btn-accent w-full sm:w-auto",
                            children: [
                              copyRu.home_016,
                              f.jsx(Nr, { className: "h-4 w-4" }),
                            ],
                          }),
                          f.jsx(se, {
                            to: "/#services",
                            className: "btn btn-outline-light w-full sm:w-auto",
                            children: copyRu.home_017,
                          }),
                        ],
                      }),
                    ],
                  }),
                  f.jsx("div", {
                    className:
                      "lg:col-span-4 xl:col-span-5 lg:justify-self-end lg:self-end",
                    children: f.jsxs("div", {
                      className:
                        "border border-white/15 bg-brand-navy/55 backdrop-blur-[2px]",
                      children: [
                        f.jsx("p", {
                          className:
                            "border-b border-white/12 px-5 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-white/50",
                          children: copyRu.home_018,
                        }),
                        f.jsx("ul", {
                          className: "divide-y divide-white/10",
                          children: vg.map((n) =>
                            f.jsxs(
                              "li",
                              {
                                className:
                                  "flex items-baseline justify-between gap-4 px-5 py-3",
                                children: [
                                  f.jsx("span", {
                                    className:
                                      "font-display text-[14px] font-medium leading-5 text-white",
                                    children: n.title,
                                  }),
                                  f.jsx("span", {
                                    className:
                                      "max-w-[150px] text-right text-[12px] leading-4 text-white/50",
                                    children: n.text,
                                  }),
                                ],
                              },
                              n.title,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              f.jsx("dl", {
                className:
                  "mt-12 grid grid-cols-2 gap-px border-t border-white/15 bg-white/12 sm:grid-cols-4 lg:mt-16",
                children: $m.map((n) =>
                  f.jsxs(
                    "div",
                    {
                      className: "bg-brand-navy/80 px-4 py-4 sm:px-5",
                      children: [
                        f.jsx("dt", {
                          className: "sr-only",
                          children: n.label,
                        }),
                        f.jsxs("dd", {
                          children: [
                            f.jsx("span", {
                              className:
                                "font-display text-[26px] font-semibold leading-8 text-white sm:text-[30px] sm:leading-9",
                              children: n.value,
                            }),
                            f.jsx("span", {
                              className:
                                "mt-1 block text-[12px] leading-[16px] text-white/55 sm:text-[12.5px]",
                              children: n.label,
                            }),
                          ],
                        }),
                      ],
                    },
                    n.label,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      f.jsx("section", {
        id: "services",
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsx(Ga, {
              eyebrow: copyRu.home_019,
              title: copyRu.home_020,
              description: copyRu.home_021,
              action: f.jsxs(se, {
                to: "/services",
                className: "link-underline",
                children: [
                  copyRu.home_022,
                  f.jsx(Nr, { className: "h-4 w-4" }),
                ],
              }),
            }),
            f.jsx("div", {
              className:
                "mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5",
              children: Zr.map((n) => f.jsx(wo, { service: n }, n.slug)),
            }),
          ],
        }),
      }),
      f.jsx("section", {
        id: "rolling-stock",
        className: "section-pad bg-mist",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsx(Ga, {
              eyebrow: copyRu.home_023,
              title: copyRu.home_024,
              description: copyRu.home_025,
            }),
            f.jsx(WagonSelector, {}),
                    f.jsx("div", {
                      className: "mt-4 grid gap-px bg-line sm:grid-cols-3",
                      children: [
                        [copyRu.home_029, copyRu.home_030],
                        [copyRu.home_031, copyRu.home_032],
                        [copyRu.home_033, copyRu.home_034],
                      ].map(([n, s]) =>
                        f.jsxs(
                          "div",
                          {
                            className: "bg-white p-4",
                            children: [
                              f.jsx("p", {
                                className:
                                  "font-display text-[13.5px] font-medium leading-5 text-brand-navy",
                                children: n,
                              }),
                              f.jsx("p", {
                                className:
                                  "mt-1.5 text-[12.5px] leading-[19px] text-ink-muted",
                                children: s,
                              }),
                            ],
                          },
                          n,
                        ),
                      ),
                    }),
          ],
        }),
      }),
      f.jsx("section", {
        id: "geography",
        className: "section-pad bg-brand-navy",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsx(Ga, {
              tone: "dark",
              eyebrow: copyRu.home_036,
              title: copyRu.home_037,
              description: copyRu.home_038,
            }),
            f.jsxs("div", {
              className: "mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8",
              children: [
                f.jsx("div", {
                  className: "lg:col-span-8",
                  children: f.jsx(gg, {}),
                }),
                f.jsxs("div", {
                  className: "lg:col-span-4",
                  children: [
                    f.jsx("div", {
                      className:
                        "divide-y divide-white/10 border-y border-white/12",
                      children: wg.map((n) =>
                        f.jsxs(
                          "div",
                          {
                            className: "py-5",
                            children: [
                              f.jsx("p", {
                                className:
                                  "font-mono text-[12px] uppercase tracking-[0.16em] text-brand-ochre",
                                children: n.title,
                              }),
                              f.jsx("ul", {
                                className:
                                  "mt-3 flex flex-wrap gap-x-3 gap-y-2",
                                children: n.items.map((s) =>
                                  f.jsx(
                                    "li",
                                    {
                                      className:
                                        "border border-white/15 px-2.5 py-1 text-[12.5px] leading-[18px] text-white/80",
                                      children: s,
                                    },
                                    s,
                                  ),
                                ),
                              }),
                            ],
                          },
                          n.title,
                        ),
                      ),
                    }),
                    f.jsx(se, {
                      to: "/#request",
                      className: "btn btn-accent mt-6 w-full",
                      children: copyRu.home_039,
                    }),
                    f.jsx("p", {
                      className:
                        "mt-3 text-[12px] leading-[18px] text-white/45",
                      children: copyRu.home_040,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      f.jsx("section", {
        id: "about",
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell grid gap-10 lg:grid-cols-12 lg:gap-12",
          children: [
            f.jsxs("div", {
              className: "lg:col-span-5",
              children: [
                f.jsx("p", {
                  className: "eyebrow text-brand-teal",
                  children: copyRu.home_041,
                }),
                f.jsx("h2", {
                  className:
                    "mt-4 font-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] text-brand-navy sm:text-[34px] sm:leading-[40px] lg:text-[38px] lg:leading-[44px]",
                  children: copyRu.home_042,
                }),
                f.jsxs("div", {
                  className:
                    "mt-6 space-y-4 text-[15.5px] leading-[27px] text-ink-muted",
                  children: [
                    f.jsx("p", {
                      children: copyRu.home_043,
                    }),
                    f.jsx("p", {
                      children: copyRu.home_044,
                    }),
                  ],
                }),
                f.jsxs("figure", {
                  className: "mt-8 overflow-hidden border border-line bg-mist",
                  children: [
                    f.jsx("img", {
                      src: Vn.forwardingDesk,
                      alt: copyRu.home_045,
                      className: "aspect-[16/10] w-full bg-mist object-cover",
                      style: Bf("forwardingDesk"),
                      loading: "eager",
                      decoding: "async",
                    }),
                    f.jsx("figcaption", {
                      className:
                        "border-t border-line bg-mist px-4 py-2.5 text-[12px] leading-[18px] text-ink-muted",
                      children: copyRu.home_046,
                    }),
                  ],
                }),
              ],
            }),
            f.jsxs("div", {
              className: "lg:col-span-7",
              children: [
                f.jsx("div", {
                  className: "grid gap-px bg-line sm:grid-cols-2",
                  children: Ag.map(({ icon: n, title: s, text: a }) =>
                    f.jsxs(
                      "div",
                      {
                        className: "bg-white p-6 lg:p-7",
                        children: [
                          f.jsx(n, {
                            className: "h-6 w-6 text-brand-teal",
                            strokeWidth: 1.5,
                            "aria-hidden": "true",
                          }),
                          f.jsx("h3", {
                            className:
                              "mt-4 font-display text-[16px] font-semibold leading-[23px] text-brand-navy",
                            children: s,
                          }),
                          f.jsx("p", {
                            className:
                              "mt-2 text-[13.5px] leading-[21px] text-ink-muted",
                            children: a,
                          }),
                        ],
                      },
                      s,
                    ),
                  ),
                }),
                f.jsxs("div", {
                  className:
                    "mt-6 border border-brand-navy/12 bg-mist p-6 lg:p-7",
                  children: [
                    f.jsx("p", {
                      className:
                        "font-mono text-[12px] uppercase tracking-[0.16em] text-brand-navy/60",
                      children: copyRu.home_047,
                    }),
                    f.jsx("p", {
                      className: "mt-3 text-[14px] leading-[23px] text-ink",
                      children: copyRu.home_048,
                    }),
                    f.jsxs(se, {
                      to: "/services",
                      className: "link-underline mt-4",
                      children: [
                        copyRu.home_049,
                        f.jsx(Nr, { className: "h-4 w-4" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      f.jsx("section", {
        id: "request",
        className: "section-pad border-t border-line bg-mist",
        children: f.jsxs("div", {
          className: "shell grid gap-10 lg:grid-cols-12 lg:gap-10",
          children: [
            f.jsxs("div", {
              className: "lg:col-span-4",
              children: [
                f.jsx("p", {
                  className: "eyebrow text-brand-teal",
                  children: copyRu.home_052,
                }),
                f.jsx("h2", {
                  className:
                    "mt-4 font-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] text-brand-navy sm:text-[34px] sm:leading-[40px] lg:text-[36px] lg:leading-[42px]",
                  children: copyRu.home_053,
                }),
                f.jsx("p", {
                  className: "mt-4 text-[15px] leading-[26px] text-ink-muted",
                  children: copyRu.home_054,
                }),
                f.jsx(ContactLinks, { place: "request" }),
                f.jsx("ol", {
                  className: "mt-7 space-y-4 border-t border-line pt-6",
                  children: Cg.map((n, s) =>
                    f.jsxs(
                      "li",
                      {
                        className: "flex gap-3",
                        children: [
                          f.jsxs("span", {
                            className:
                              "font-mono text-[12px] font-medium leading-5 text-brand-ochre-ink",
                            children: ["0", s + 1],
                          }),
                          f.jsx("span", {
                            className: "text-[13.5px] leading-[22px] text-ink",
                            children: n,
                          }),
                        ],
                      },
                      n,
                    ),
                  ),
                }),
                f.jsx("div", {
                  className:
                    "mt-7 border-l-2 border-brand-teal bg-white px-4 py-3.5",
                  children: f.jsx("p", {
                    className: "text-[12.5px] leading-[20px] text-ink-muted",
                    children: copyRu.home_055,
                  }),
                }),
              ],
            }),
            f.jsx("div", {
              className: "lg:col-span-8",
              children: f.jsx(hg, {}),
            }),
          ],
        }),
      }),
    ],
  });
}
const Ng = (e) => `/services/${e ?? "railway-freight"}`;
// Keep the directory, calculators and secondary service content out of the home page bundle.
function deferredPart(name, load = () => import("./freight.js?v=1")) {
  const Component = le.lazy(() => load().then(module => ({default:module[name]})));
  return function RailSection(props) {
    const initial=$i().state?.railDraft || {};
    return le.createElement(le.Suspense, {fallback:le.createElement("div",{className:"shell py-12",role:"status"},"Загрузка…")}, le.createElement(Component,{...props,initial}));
  };
}
const FreightHub = deferredPart("Hub");
const FreightRelated = deferredPart("More");
const FreightNews = deferredPart("News");
const RailExtraPage = deferredPart("RailExtra");
const StationSearch = deferredPart("StationSearch", () => import("./station-search.js?v=1"));
function kg() {
  return f.jsxs(f.Fragment, {
    children: [
      f.jsx("section", {
        className: "border-b border-line bg-brand-navy text-white",
        children: f.jsxs("div", {
          className: "shell py-12 lg:py-16",
          children: [
            f.jsxs("nav", {
              "aria-label": copyRu.details_001,
              className:
                "font-mono text-[12px] uppercase tracking-[0.14em] text-white/45",
              children: [
                f.jsx(se, {
                  to: "/",
                  className: "transition-colors hover:text-white",
                  children: copyRu.details_002,
                }),
                f.jsx("span", {
                  "aria-hidden": "true",
                  className: "mx-2 text-white/25",
                  children: "/",
                }),
                f.jsx("span", {
                  className: "text-white/70",
                  children: copyRu.details_003,
                }),
              ],
            }),
            f.jsxs("div", {
              className: "mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10",
              children: [
                f.jsxs("div", {
                  className: "lg:col-span-7",
                  children: [
                    f.jsx("p", {
                      className: "eyebrow text-brand-teal-soft/80",
                      children: copyRu.details_004,
                    }),
                    f.jsx("h1", {
                      className:
                        "mt-4 font-display text-[32px] font-semibold leading-[38px] tracking-[-0.02em] sm:text-[40px] sm:leading-[46px] lg:text-[46px] lg:leading-[52px]",
                      children: copyRu.details_005,
                    }),
                  ],
                }),
                f.jsx("div", {
                  className: "lg:col-span-5 lg:self-end",
                  children: f.jsx("p", {
                    className:
                      "max-w-[440px] text-[15px] leading-[26px] text-white/70",
                    children: copyRu.details_006,
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
      f.jsx("section", {
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsx("h2", {
              className:
                "font-display text-[22px] font-semibold leading-7 text-brand-navy lg:text-[24px]",
              children: copyRu.details_007,
            }),
            f.jsx("div", {
              className:
                "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5",
              children: Zr.map((e) => f.jsx(wo, { service: e }, e.slug)),
            }),
          ],
        }),
      }),
      f.jsx(FreightHub, {}),
      f.jsx("section", {
        className: "border-t border-line bg-mist section-pad",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsxs("div", {
              className:
                "flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
              children: [
                f.jsxs("div", {
                  children: [
                    f.jsx("p", {
                      className: "eyebrow text-brand-teal",
                      children: copyRu.details_008,
                    }),
                    f.jsx("h2", {
                      className:
                        "mt-4 font-display text-[24px] font-semibold leading-[30px] text-brand-navy lg:text-[28px]",
                      children: copyRu.details_009,
                    }),
                  ],
                }),
                f.jsx("p", {
                  className:
                    "max-w-[380px] text-[13px] leading-[21px] text-ink-muted",
                  children: copyRu.details_010,
                }),
              ],
            }),
            f.jsx("ul", {
              className:
                "mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3",
              children: rg.map((e) =>
                f.jsx(
                  "li",
                  {
                    className: "bg-white",
                    children: f.jsxs(se, {
                      to: Ng(e.slug),
                      className:
                        "group flex h-full flex-col p-5 transition-colors hover:bg-brand-teal-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-teal",
                      children: [
                        f.jsxs("span", {
                          className: "flex items-center justify-between",
                          children: [
                            f.jsx("span", {
                              className:
                                "font-mono text-[12px] font-medium tracking-[0.08em] text-brand-ochre-ink",
                              children: e.num,
                            }),
                            f.jsx(Nr, {
                              className:
                                "h-3.5 w-3.5 text-line transition-colors group-hover:text-brand-teal",
                            }),
                          ],
                        }),
                        f.jsx("span", {
                          className:
                            "mt-3 font-display text-[15px] font-medium leading-[22px] text-brand-navy",
                          children: e.title,
                        }),
                        f.jsx("span", {
                          className:
                            "mt-1.5 text-[12.5px] leading-[19px] text-ink-muted",
                          children: e.text,
                        }),
                      ],
                    }),
                  },
                  e.num,
                ),
              ),
            }),
          ],
        }),
      }),
      f.jsx("section", {
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsxs("div", {
              className:
                "flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
              children: [
                f.jsxs("div", {
                  children: [
                    f.jsx("p", {
                      className: "eyebrow text-brand-teal",
                      children: copyRu.details_011,
                    }),
                    f.jsx("h2", {
                      className:
                        "mt-4 font-display text-[24px] font-semibold leading-[30px] text-brand-navy lg:text-[28px]",
                      children: copyRu.details_012,
                    }),
                  ],
                }),
                f.jsx("p", {
                  className:
                    "max-w-[380px] text-[13px] leading-[21px] text-ink-muted",
                  children: copyRu.details_013,
                }),
              ],
            }),
            f.jsx("ul", {
              className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
              children: Of.map((e) =>
                f.jsxs(
                  "li",
                  {
                    className: "border border-line p-5",
                    children: [
                      f.jsx("p", {
                        className:
                          "font-display text-[14.5px] font-medium leading-[21px] text-brand-navy",
                        children: e.title,
                      }),
                      f.jsx("p", {
                        className:
                          "mt-1.5 text-[12.5px] leading-[19px] text-ink-muted",
                        children: e.text,
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
          ],
        }),
      }),
      f.jsx("section", {
        className: "border-t border-line bg-mist",
        children: f.jsxs("div", {
          className:
            "shell flex flex-col items-start gap-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:py-12",
          children: [
            f.jsxs("div", {
              children: [
                f.jsx("p", {
                  className:
                    "font-display text-[20px] font-semibold leading-7 text-brand-navy",
                  children: copyRu.details_014,
                }),
                f.jsx("p", {
                  className:
                    "mt-1.5 max-w-[540px] text-[13.5px] leading-[21px] text-ink-muted",
                  children: copyRu.details_015,
                }),
              ],
            }),
            f.jsx(se, {
              to: "/#request",
              className: "btn btn-navy shrink-0",
              children: copyRu.details_016,
            }),
          ],
        }),
      }),
    ],
  });
}
function Eg() {
  return f.jsx("section", {
    className: "section-pad bg-white",
    children: f.jsxs("div", {
      className: "shell max-w-[640px]",
      children: [
        f.jsx("p", {
          className: "eyebrow text-brand-teal",
          children: copyRu.details_017,
        }),
        f.jsx("h1", {
          className:
            "mt-4 font-display text-[30px] leading-[38px] font-semibold text-brand-navy",
          children: copyRu.details_018,
        }),
        f.jsx("p", {
          className: "mt-3 text-[15px] leading-[26px] text-ink-muted",
          children: copyRu.details_019,
        }),
        f.jsxs("div", {
          className: "mt-7 flex flex-wrap gap-3",
          children: [
            f.jsx(se, {
              to: "/services",
              className: "btn btn-navy",
              children: copyRu.details_020,
            }),
            f.jsx(se, {
              to: "/#request",
              className: "btn btn-outline",
              children: copyRu.details_021,
            }),
          ],
        }),
      ],
    }),
  });
}
function jg() {
  const { slug: e } = Tc(),
    t = eg(e);
  if (!t) return f.jsx(Eg, {});
  const i = pageMetadata["/services/" + t.slug].related.map(eg),
    o = t.slug === "rolling-stock";
  return f.jsxs(f.Fragment, {
    children: [
      f.jsx("section", {
        className: "bg-brand-navy text-white",
        children: f.jsxs("div", {
          className: "shell py-10 lg:py-14",
          children: [
            f.jsxs("nav", {
              "aria-label": copyRu.details_022,
              className:
                "font-mono text-[12px] uppercase tracking-[0.14em] text-white/45",
              children: [
                f.jsx(se, {
                  to: "/",
                  className: "transition-colors hover:text-white",
                  children: copyRu.details_023,
                }),
                f.jsx("span", {
                  "aria-hidden": "true",
                  className: "mx-2 text-white/25",
                  children: "/",
                }),
                f.jsx(se, {
                  to: "/services",
                  className: "transition-colors hover:text-white",
                  children: copyRu.details_024,
                }),
                f.jsx("span", {
                  "aria-hidden": "true",
                  className: "mx-2 text-white/25",
                  children: "/",
                }),
                f.jsx("span", {
                  className: "text-white/70",
                  children: t.title,
                }),
              ],
            }),
            f.jsxs("div", {
              className: "mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10",
              children: [
                f.jsxs("div", {
                  className: "lg:col-span-7",
                  children: [
                    f.jsxs("p", {
                      className:
                        "font-mono text-[12px] font-medium tracking-[0.1em] text-brand-ochre",
                      children: [copyRu.details_025, t.index],
                    }),
                    f.jsx("h1", {
                      className:
                        "mt-4 font-display text-[30px] font-semibold leading-[37px] tracking-[-0.02em] sm:text-[38px] sm:leading-[44px] lg:text-[44px] lg:leading-[50px]",
                      children: pageMetadata["/services/" + t.slug].heading || t.title,
                    }),
                    f.jsx("p", {
                      className:
                        "mt-5 max-w-[600px] text-[15.5px] leading-[27px] text-white/75",
                      children: t.lead,
                    }),
                    f.jsxs("div", {
                      className: "mt-7 flex flex-col gap-3 sm:flex-row",
                      children: [
                        f.jsxs(se, {
                          to: "/#request",
                          className: "btn btn-accent w-full sm:w-auto",
                          children: [
                            copyRu.details_026,
                            f.jsx(Nr, { className: "h-4 w-4" }),
                          ],
                        }),
                        f.jsx(se, {
                          to: "/services",
                          className: "btn btn-outline-light w-full sm:w-auto",
                          children: copyRu.details_027,
                        }),
                      ],
                    }),
                  ],
                }),
                f.jsx("div", {
                  className: "lg:col-span-5 service-cover",
                  children: f.jsx(ServiceScene, { service: t }),
                }),
              ],
            }),
          ],
        }),
      }),
      f.jsx("section", {
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell grid gap-10 lg:grid-cols-12 lg:gap-12",
          children: [
            f.jsxs("div", {
              className: "lg:col-span-7",
              children: [
                f.jsx("h2", {
                  className: "eyebrow text-brand-teal",
                  children: copyRu.details_033,
                }),
                f.jsx("div", {
                  className:
                    "mt-4 space-y-4 text-[15.5px] leading-[27px] text-ink-muted",
                  children: t.paragraphs.map((l) =>
                    f.jsx("p", { children: l }, l.slice(0, 40)),
                  ),
                }),
                f.jsx(ServiceGuide, { service: t }),
              ],
            }),
            f.jsx("aside", {
              className: "lg:col-span-5",
              children: f.jsxs("div", {
                className: "border border-line",
                children: [
                  f.jsx("div", {
                    className: "border-b border-line bg-mist px-5 py-3.5",
                    children: f.jsx("p", {
                      className:
                        "font-mono text-[12px] uppercase tracking-[0.16em] text-brand-navy/60",
                      children: copyRu.details_035,
                    }),
                  }),
                  f.jsx("ul", {
                    className: "divide-y divide-line",
                    children: t.scope.map((l) =>
                      f.jsxs(
                        "li",
                        {
                          className: "px-5 py-4",
                          children: [
                            f.jsxs("p", {
                              className:
                                "flex items-start gap-2 font-display text-[14px] font-medium leading-[21px] text-brand-navy",
                              children: [
                                f.jsx("span", {
                                  "aria-hidden": "true",
                                  className:
                                    "mt-[9px] h-px w-3 shrink-0 bg-brand-ochre",
                                }),
                                l.title,
                              ],
                            }),
                            f.jsx("p", {
                              className:
                                "mt-1.5 pl-5 text-[12.5px] leading-[19px] text-ink-muted",
                              children: l.text,
                            }),
                          ],
                        },
                        l.title,
                      ),
                    ),
                  }),
                  f.jsx("div", {
                    className: "border-t border-line px-5 py-4",
                    children: f.jsxs(se, {
                      to: "/#request",
                      className: "link-underline",
                      children: [
                        copyRu.details_036,
                        f.jsx(Nr, { className: "h-4 w-4" }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
      f.jsx(FreightRelated, {slug:t.slug}),
      o && f.jsxs("section", {
        className: "shell fleet-service",
        children: [
          f.jsx("h2", { children: "Характеристики грузовых вагонов" }),
          f.jsx(WagonSelector, {}),
        ],
      }),
      t.slug === "containers-multimodal"
        ? f.jsx("section", {
            className: "border-y border-line bg-mist",
            children: f.jsxs("div", {
              className:
                "shell grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:py-16",
              children: [
                f.jsxs("div", {
                  className: "lg:col-span-6",
                  children: [
                    f.jsx("p", {
                      className: "eyebrow text-brand-teal",
                      children: copyRu.details_037,
                    }),
                    f.jsx("h2", {
                      className:
                        "mt-4 font-display text-[24px] font-semibold leading-[31px] text-brand-navy lg:text-[30px] lg:leading-[38px]",
                      children: copyRu.details_038,
                    }),
                    f.jsx("ol", {
                      className: "mt-6 space-y-4",
                      children: [
                        copyRu.details_039,
                        copyRu.details_040,
                        copyRu.details_041,
                      ].map((l, c) =>
                        f.jsxs(
                          "li",
                          {
                            className:
                              "flex gap-3 border-b border-line pb-4 last:border-none last:pb-0",
                            children: [
                              f.jsxs("span", {
                                className:
                                  "font-mono text-[12px] font-medium leading-6 text-brand-ochre",
                                children: ["0", c + 1],
                              }),
                              f.jsx("span", {
                                className:
                                  "text-[14px] leading-[24px] text-ink",
                                children: l,
                              }),
                            ],
                          },
                          l,
                        ),
                      ),
                    }),
                  ],
                }),
                f.jsx("div", {
                  className: "lg:col-span-6",
                  children: f.jsxs("figure", {
                    className: "overflow-hidden border border-line bg-mist",
                    children: [
                      f.jsx("img", {
                        src: Vn.containerTerminal,
                        alt: copyRu.details_042,
                        className: "aspect-[16/10] w-full bg-mist object-cover",
                        style: Bf("containerTerminal"),
                        loading: "eager",
                        decoding: "async",
                      }),
                      f.jsx("figcaption", {
                        className:
                          "border-t border-line px-4 py-3 text-[12px] leading-[18px] text-ink-muted",
                        children: copyRu.details_043,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          })
        : null,
      f.jsx("section", {
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsxs("div", {
              className:
                "flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
              children: [
                f.jsxs("div", {
                  children: [
                    f.jsx("p", {
                      className: "eyebrow text-brand-teal",
                      children: copyRu.details_044,
                    }),
                    f.jsx("h2", {
                      className:
                        "mt-4 font-display text-[24px] font-semibold leading-[30px] text-brand-navy lg:text-[28px]",
                      children: copyRu.details_045,
                    }),
                  ],
                }),
                f.jsxs(se, {
                  to: "/services",
                  className: "link-underline shrink-0",
                  children: [
                    copyRu.details_046,
                    f.jsx(Sc, { className: "h-4 w-4" }),
                  ],
                }),
              ],
            }),
            f.jsx("ul", {
              className:
                "mt-7 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5",
              children: Of.map((l) =>
                f.jsx(
                  "li",
                  {
                    className: "bg-white p-4",
                    children: f.jsx("p", {
                      className:
                        "font-display text-[13px] font-medium leading-[19px] text-brand-navy",
                      children: l.title,
                    }),
                  },
                  l.title,
                ),
              ),
            }),
          ],
        }),
      }),
      f.jsx("section", {
        className: "border-t border-line bg-mist section-pad",
        children: f.jsxs("div", {
          className: "shell",
          children: [
            f.jsx("h2", {
              className:
                "font-display text-[22px] font-semibold leading-7 text-brand-navy lg:text-[26px]",
              children: copyRu.details_047,
            }),
            f.jsx("div", {
              className:
                "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5",
              children: i.map((l) => f.jsx(wo, { service: l }, l.slug)),
            }),
          ],
        }),
      }),
    ],
  });
}
const company = copyRu.contacts,
  rgElement = le.createElement;
const phoneLink = "tel:" + company.phone.replace(/[^+0-9]/g, "");
const whatsappLink = "https://wa.me/" + company.phone.replace(/\D/g, "");
const emailLink = "mailto:" + company.email;
const mapLink =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(company.street);
function ContactLinks({ place }) {
  return rgElement(
    "div",
    { className: "rg-links rg-" + place },
    (place === "top" || place === "foot")
      ? rgElement("a", { href: whatsappLink, className: "rg-whatsapp", target: "_blank",
          rel: "noopener noreferrer", "aria-label": "Написать в WhatsApp " + company.phone }, company.phone)
      : rgElement("a", { href: phoneLink }, company.phone),
    ["aside", "menu", "request"].includes(place) &&
      rgElement("a", {href: whatsappLink, className: "rg-whatsapp", target: "_blank", rel: "noopener noreferrer", "aria-label": "WhatsApp " + company.phone}, "WhatsApp"),
    rgElement("a", { href: emailLink }, company.email),
    place === "foot" &&
      rgElement(
        "a",
        {
          href: "https://www.instagram.com/razon_group/",
          className: "rg-instagram",
          "aria-label": "Instagram @razon_group",
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "@razon_group",
      ),
  );
}
function MailDraft({ data }) {
  const [state, setState] = le.useState("");
  const subject = data.from
    ? "Расчёт ставки " + data.number + " — " + data.from + " → " + data.to
    : "Обращение с сайта Razon Group";
  const body = data.from
    ? [
        "Станция отправления — " + data.from,
        "Станция назначения — " + data.to,
        "Груз — " + data.cargo,
        "Вагон — " + data.wagon,
        "Объём — " + data.volume,
        "Имя — " + data.name,
        data.company,
        data.phone,
        data.email,
        data.comment,
      ]
        .filter(Boolean)
        .join("\n")
    : [data.name, data.contact, "", data.message].join("\n");
  const url =
    emailLink +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setState("Текст скопирован");
    } catch {
      setState("Выделите и скопируйте текст ниже");
    }
  }
  const [result, setResult] = le.useState("ready");
  async function send(event) {
    event.preventDefault();
    if (result === "sending") return;
    const form = new FormData(event.currentTarget);
    setResult("sending");
    try {
      const response = await fetch(siteBase + "/send.php", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({...data, consent:form.has("consent"), website:form.get("website")}),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).accepted) throw Error();
      setResult("sent");
      window.dispatchEvent(new CustomEvent('rg-accepted',{detail:data.from?'request':'message'}));
    } catch {
      setResult("failed");
    }
  }
  if (result === "sent") return rgElement("p", {role:"status"}, "Обращение принято к отправке на info@razongroup.kz.");
  return rgElement(
    "form",
    {className:"rg-draft", onSubmit:send},
    rgElement("input", {type:"text",name:"website",hidden:true, tabIndex:-1, autoComplete:"off"}),
    rgElement("label", {style:{fontSize:13, lineHeight:1.5, width:"100%"}},
      rgElement("input",{type:"checkbox",name:"consent",required:true}),
      " Согласен на обработку указанных данных ТОО «Razon Group» для ответа на обращение. ",
      rgElement("a",{href:"/privacy.html",target:"_blank",rel:"noopener",style:{textDecoration:"underline"}},"Условия обработки данных")),
    rgElement("button",{type:"submit",className:"btn btn-accent",disabled:result==="sending"},
      result==="sending" ? "Отправляем…" : "Отправить"),
    result==="failed" && rgElement("p",{role:"alert"},"Отправку подтвердить не удалось. Используйте почту или WhatsApp."),
    rgElement(
      "a",
      { className: "btn btn-accent", href: url },
      "Открыть в почте ↗",
    ),
    rgElement("button", { type: "button", onClick: copy }, "Скопировать текст"),
    rgElement("small", { "aria-live": "polite" }, state),
    state.startsWith("Выделите") &&
      rgElement("textarea", {
        readOnly: true,
        value: body,
        onFocus: (e) => e.target.select(),
      }),
  );
}
function CompanyPage({ page }) {
  const contacts = page.slug === "contacts";
  const label = {
    news: "Уточнить информацию",
    vacancies: "Отправить резюме",
    documents: "Запросить документы",
  }[page.slug];
  const title = {
    news: "Обновления",
    vacancies: "Специализации",
    documents: "Документы по запросу",
  }[page.slug];
  return rgElement(
    "div",
    { className: "rg-page" },
    rgElement(
      "section",
      { className: "bg-brand-navy text-white" },
      rgElement(
        "div",
        { className: "shell rg-intro" },
        rgElement(
          "nav",
          { "aria-label": "Хлебные крошки" },
          rgElement(se, { to: "/" }, "Главная"),
          "  /  ",
          page.title,
        ),
        rgElement("h1", null, page.title),
        rgElement("p", null, page.description),
      ),
    ),
    rgElement(
      "section",
      { className: "shell rg-body" },
      contacts
        ? rgElement(
            "div",
            { className: "rg-data" },
            rgElement("h2", null, company.name),
            ...[
              ["Номер", company.phone, whatsappLink],
              ["Электронная почта", company.email, emailLink],
              ["Офис", company.street, null],
              ["БИН", company.bin, null],
            ].map(([name, value, href]) =>
              rgElement(
                "div",
                { className: href === whatsappLink ? "rg-row rg-number" : "rg-row", key: name },
                rgElement("span", null, name),
                rgElement(
                  "div",
                  null,
                  href ? rgElement("a", href === whatsappLink
                    ? {href, className:"rg-whatsapp", target:"_blank", rel:"noopener noreferrer", "aria-label":"WhatsApp " + value}
                    : {href}, value) : value,
                  name === "Офис" &&
                    rgElement(
                      "div",
                      null,
                      company.office,
                      rgElement("br"),
                      rgElement(
                        "a",
                        {
                          className: "rg-map",
                          href: mapLink,
                          target: "_blank",
                          rel: "noopener noreferrer",
                        },
                        "Открыть на карте ↗",
                      ),
                    ),
                ),
              ),
            ),
            rgElement(
              se,
              { to: "/#request", className: "btn btn-navy" },
              "Запросить расчёт ставки →",
            ),
          )
        : rgElement(
            "div",
            { className: "rg-data" },
            rgElement("h2", null, title),
            page.slug === "news" ? rgElement(FreightNews) : rgElement("p", null, page.note),
            page.slug === "documents" && rgElement(se,{to:railPath,className:"rail-link"},railName+" →"),
            page.slug !== "news" &&
              page.items.map((item) =>
                rgElement("div", { className: "rg-item", key: item }, item),
              ),
            rgElement(
              "a",
              {
                className: "btn btn-navy",
                href: emailLink + "?subject=" + encodeURIComponent(page.title),
              },
              label + " ↗",
            ),
          ),
      rgElement(
        "aside",
        { className: "rg-aside" },
        rgElement("h2", null, contacts ? "Написать нам" : "Контакты"),
        contacts
          ? rgElement(
              le.Fragment,
              null,
              rgElement("p", null, copyRu.footer_026),
              rgElement(Bg, { tone: "light" }),
            )
          : rgElement(
              le.Fragment,
              null,
              rgElement(ContactLinks, { place: "aside" }),
              rgElement(se, { to: "/contacts" }, "Адрес и контакты →"),
            ),
      ),
    ),
  );
}
const railPath = "/karta-zheleznyh-dorog-kazahstana/";
const railName = "Карта железных дорог Казахстана";
function RailMap() {
  const h = rgElement, area = le.useRef(), sheet = le.useRef(), drag = le.useRef();
  const [full,setFull] = le.useState(false);
  const [level,setLevel] = le.useState(0);
  const [tiles,setTiles] = le.useState([]);
  const [pin,setPin] = le.useState(null);
  function markStation(row) {
    setPin(row);
    if (!row?.[3]) return;
    const [x,y] = row[3];
    setLevel(Math.max(1,Math.ceil(Math.log2(2300/area.current.clientWidth))));
    requestAnimationFrame(()=>{
      const v=area.current, s=sheet.current;
      if (!v || !s) return;
      v.scrollTo(s.clientWidth*x/1600-v.clientWidth/2,s.clientHeight*y/1132-v.clientHeight/2);
      v.scrollIntoView({block:"center"});
      refresh();
    });
  }
  const dir = siteBase + "/assets/rail/";
  function refresh() {
    const v = area.current, s = sheet.current;
    if (!v || !s) return;
    const ids = [];
    if (s.clientWidth > 1500 || level) {
      for (let i=0;i<16;i++) {
        const x=i%4, y=Math.floor(i/4), w=s.clientWidth/4, k=s.clientHeight/4;
        if (x*w<v.scrollLeft+v.clientWidth && (x+1)*w>v.scrollLeft &&
            y*k<v.scrollTop+v.clientHeight && (y+1)*k>v.scrollTop) ids.push(i);
      }
    }
    setTiles(prev=>prev.join()===ids.join()?prev:ids);
  }
  le.useEffect(()=>{
    const ro=new ResizeObserver(refresh);
    ro.observe(area.current);
    ro.observe(sheet.current);
    function close(e){if(e.key==="Escape")setFull(false)}
    document.addEventListener("keydown",close);
    const old=document.body.style.overflow;
    if(full)document.body.style.overflow="hidden";
    return ()=>{ro.disconnect();document.removeEventListener("keydown",close);document.body.style.overflow=old};
  },[full,level]);
  function zoom(next) {
    const v=area.current, s=sheet.current;
    const cx=v.clientWidth>=s.clientWidth ? .5 : (v.scrollLeft+v.clientWidth/2)/s.clientWidth;
    const cy=v.clientHeight>=s.clientHeight ? .5 : (v.scrollTop+v.clientHeight/2)/s.clientHeight;
    setLevel(next);
    requestAnimationFrame(()=>{
      v.scrollLeft=cx*s.clientWidth-v.clientWidth/2;
      v.scrollTop=cy*s.clientHeight-v.clientHeight/2;
      refresh();
    });
  }
  function control(label,fn,disabled=false,title=label) {
    return h("button",{type:"button",onClick:fn,disabled,title,"aria-label":title},label);
  }
  return h("div",{className:"rg-page"},
    h("section",{className:"bg-brand-navy text-white"},
      h("div",{className:"shell rg-intro"},
        h("nav",{"aria-label":"Хлебные крошки"},h(se,{to:"/"},"Главная")," / ",h(se,{to:"/#geography"},"География")," / Карта ЖД"),
        h("h1",null,railName+" со станциями"),
        h("p",null,"Схема на 1 января 2024 года. Увеличьте карту, чтобы прочитать названия станций и расстояния между ними."))),
    h("div",{className:"shell rail-wrap"},
      h(StationSearch,{onPin:markStation}),
      h("figure",{className:"rail-frame"+(full?" rail-full":"")},
        h("div",{className:"rail-controls"},
          control("−",()=>zoom(level-1),!level,"Уменьшить"),
          control("+",()=>zoom(level+1),level>=Math.ceil(Math.log2(12288/(area.current?.clientWidth||320))),"Увеличить"),
          control("Вся карта",()=>{setPin(null);zoom(0)}),
          control(full?"Свернуть":"На весь экран",()=>setFull(!full))),
        h("div",{className:"rail-area"+(level?"":" rail-fit"),ref:area,tabIndex:0,onScroll:refresh,
          "aria-label":"Карта с прокруткой",role:"region",
          onPointerDown:e=>{
            if(e.pointerType!=="mouse"||e.button!==0)return;
            const v=e.currentTarget;
            v.setPointerCapture(e.pointerId);
            drag.current=[e.clientX+v.scrollLeft,e.clientY+v.scrollTop];
          },
          onPointerMove:e=>{
            if(!drag.current)return;
            e.currentTarget.scrollTo(drag.current[0]-e.clientX,drag.current[1]-e.clientY);
          },onLostPointerCapture:()=>{drag.current=null},
          onDoubleClick:e=>{
            const b=sheet.current.getBoundingClientRect();
            const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
            if(b.width>=12288)return;
            setLevel(level+1);
            requestAnimationFrame(()=>{
              const v=area.current,s=sheet.current;
              v.scrollTo(s.clientWidth*x-v.clientWidth/2,s.clientHeight*y-v.clientHeight/2);
            });
          }},
          h("div",{className:"rail-sheet",ref:sheet,style:{width:100*2**level+"%"}},
            h("img",{src:dir+"karta-zheleznyh-dorog-kazahstana.webp",alt:"Железные дороги Казахстана, узловые станции и пограничные переходы на 01.01.2024",draggable:false}),
            ...tiles.map(i=>h("img",{key:i,alt:"",draggable:false,src:dir+i+".webp",style:{left:i%4*25+"%",top:Math.floor(i/4)*25+"%"}})),
            pin && h("div",{className:"fr-pin",style:{left:pin[3][0]/16+"%",top:pin[3][1]/1132*100+"%"}},h("span",null,pin[1]))))),
      h("div",{className:"rail-caption"},
        h("span",null,"Масштаб оригинала 1 : 2 000 000 · Технический центр, А. Ж. Мурзагалиев"),
        h("a",{className:"btn btn-navy",href:siteBase+"/rail-map.php",download:"karta-zheleznyh-dorog-kazahstana-2024.pdf"},"Скачать PDF · 15,5 МБ ↓")),
      h("div",{className:"rail-notes"},
        h("section",null,h("h2",null,"Как читать схему"),
          h("p",null,"Треугольник обозначает узловую станцию, квадрат — внеклассную, круг — другие станции. Цифры в кружках показывают число путей. Жёлтым выделены электрифицированные участки, чёрным пунктиром — проектируемые линии.")),
        h("section",null,h("h2",null,"Где искать пограничные станции"),
          h("p",null,"На востоке, у границы с Китаем, найдите Достык и Алтынколь. На юге, в направлении Узбекистана, — Сарыагаш. Для ориентира в центре страны используйте Астану и Караганду, на западе — Актобе и Атырау."))),
      h("div",{className:"rail-quote"},h("p",null,"Планируете отправку груза? Укажите станции отправления и назначения, груз и вес. Проверим маршрут и рассчитаем ставку."),h(se,{to:"/#request",className:"btn btn-accent"},"Рассчитать перевозку →"))));
}

function Og() {
  const { section: e } = Tc(),
    t = ng(e);
  return t
    ? f.jsx(CompanyPage, { page: t }, t.slug)
    : f.jsx("section", {
        className: "section-pad bg-white",
        children: f.jsxs("div", {
          className: "shell max-w-[640px]",
          children: [
            f.jsx("p", {
              className: "eyebrow text-brand-teal",
              children: copyRu.company_009,
            }),
            f.jsx("h1", {
              className:
                "mt-4 font-display text-[30px] font-semibold leading-[38px] text-brand-navy",
              children: copyRu.company_010,
            }),
            f.jsx("p", {
              className: "mt-3 text-[15px] leading-[26px] text-ink-muted",
              children: copyRu.company_011,
            }),
            f.jsxs("div", {
              className: "mt-7 flex flex-wrap gap-3",
              children: [
                f.jsx(se, {
                  to: "/",
                  className: "btn btn-navy",
                  children: copyRu.company_012,
                }),
                f.jsx(se, {
                  to: "/services",
                  className: "btn btn-outline",
                  children: copyRu.company_013,
                }),
              ],
            }),
          ],
        }),
      });
}
const Tg = siteBase + "/assets/images/logo-razon-group.png",
  _g = 2036 / 677,
  Lg = { header: 40, menu: 32, footer: 48 },
  Rg = "h-[32px] w-auto lg:h-[40px]";
function qi({ variant: e = "light", size: t = "header", className: r }) {
  const n = Lg[t],
    s = f.jsx("img", {
      src: Tg,
      alt: "Razon Group",
      width: Math.round(n * _g),
      height: n,
      className: Ae("block w-auto max-w-none", t === "header" ? Rg : void 0),
      style: t === "header" ? void 0 : { height: n },
      decoding: "async",
    });
  return e === "dark"
    ? f.jsx("span", {
        className: Ae("inline-flex items-center bg-white px-3 py-2", r),
        children: s,
      })
    : f.jsx("span", {
        className: Ae("inline-flex items-center", r),
        children: s,
      });
}
function Pg() {
  const { pathname: e } = $i(),
    [t, r] = le.useState(!1),
    n = le.useRef(null);
  return (
    le.useEffect(() => {
      r(!1);
    }, [e]),
    le.useEffect(() => {
      var i;
      if (!t) return;
      const s = document.body.style.overflow;
      ((document.body.style.overflow = "hidden"),
        (i = n.current) == null || i.focus());
      const a = (o) => {
        o.key === "Escape" && r(!1);
      };
      return (
        window.addEventListener("keydown", a),
        () => {
          ((document.body.style.overflow = s),
            window.removeEventListener("keydown", a));
        }
      );
    }, [t]),
    f.jsxs("header", {
      className: "sticky top-0 z-40",
      children: [
        f.jsx("div", {
          className: "hidden bg-brand-navy text-white/70 lg:block",
          children: f.jsxs("div", {
            className: "shell flex h-9 items-center justify-between",
            children: [
              f.jsx(ContactLinks, { place: "top" }),
              f.jsx("nav", {
                "aria-label": copyRu.header_002,
                className: "flex items-center gap-6",
                children: Ui.map((s) =>
                  f.jsx(
                    se,
                    {
                      to: s.to,
                      className: Ae(
                        "font-sans text-[13px] leading-none transition-colors hover:text-white",
                        e === s.to ? "text-white" : "text-white/60",
                      ),
                      children: s.label,
                    },
                    s.to,
                  ),
                ),
              }),
            ],
          }),
        }),
        f.jsx("div", {
          className:
            "border-b border-line bg-white/95 backdrop-blur-sm supports-[backdrop-filter]:bg-white/90",
          children: f.jsxs("div", {
            className:
              "shell flex h-[68px] items-center justify-between gap-6 lg:h-[76px]",
            children: [
              f.jsx(se, {
                to: "/",
                "aria-label": copyRu.header_003,
                className:
                  "shrink-0 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-4",
                children: f.jsx(qi, { size: "header" }),
              }),
              f.jsxs("nav", {
                "aria-label": copyRu.header_004,
                className: "hidden items-center gap-1 lg:flex",
                children: [
                  Ol.map((s) =>
                    s.label === copyRu.header_005
                      ? f.jsxs(
                          "div",
                          {
                            className: "group relative",
                            children: [
                              f.jsxs(se, {
                                to: s.to,
                                className:
                                  "flex h-10 items-center gap-1.5 px-3 font-display text-[14px] font-medium text-brand-navy transition-colors hover:text-brand-teal",
                                children: [
                                  copyRu.header_006,
                                  f.jsx(vu, {
                                    className:
                                      "h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180",
                                  }),
                                ],
                              }),
                              f.jsxs("div", {
                                className:
                                  "invisible absolute left-0 top-full w-[440px] translate-y-1 border border-line bg-white p-2 opacity-0 shadow-lift transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                                children: [
                                  f.jsx("p", {
                                    className:
                                      "px-3 pb-2 pt-1 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink-muted",
                                    children: copyRu.header_007,
                                  }),
                                  Zr.map((a) =>
                                    f.jsxs(
                                      se,
                                      {
                                        to: `/services/${a.slug}`,
                                        className:
                                          "flex items-start gap-3 px-3 py-2.5 transition-colors hover:bg-mist",
                                        children: [
                                          f.jsx("span", {
                                            className:
                                              "mt-0.5 font-mono text-[12px] text-brand-ochre-ink",
                                            children: a.index,
                                          }),
                                          f.jsx("span", {
                                            className:
                                              "font-sans text-[13.5px] leading-5 text-ink",
                                            children: a.title,
                                          }),
                                        ],
                                      },
                                      a.slug,
                                    ),
                                  ),
                                  f.jsxs(se, {
                                    to: "/services",
                                    className:
                                      "mt-1 flex items-center justify-between border-t border-line px-3 py-2.5 font-display text-[13px] font-medium text-brand-navy transition-colors hover:text-brand-teal",
                                    children: [
                                      copyRu.header_008,
                                      f.jsx("span", {
                                        "aria-hidden": "true",
                                        children: "→",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          },
                          s.to,
                        )
                      : f.jsx(
                          se,
                          {
                            to: s.to,
                            className: Ae(
                              "flex h-10 items-center px-3 font-display text-[14px] font-medium transition-colors hover:text-brand-teal",
                              s.to === "/"
                                ? e === "/"
                                  ? "text-brand-navy"
                                  : "text-ink-muted"
                                : "text-brand-navy",
                            ),
                            children: s.label,
                          },
                          s.to,
                        ),
                  ),
                  f.jsx(se, {
                    to: "/#request",
                    className: "btn btn-accent ml-3 h-11 px-5 text-[14px]",
                    children: copyRu.header_009,
                  }),
                ],
              }),
              f.jsxs("div", {
                className: "flex items-center gap-2 lg:hidden rg-mobile",
                children: [
                  rgElement(
                    "a",
                    {
                      href: phoneLink,
                      "aria-label": "Позвонить " + company.phone,
                      className: "rg-call",
                    },
                    rgElement(
                      "svg",
                      {
                        viewBox: "0 0 24 24",
                        width: 19,
                        height: 19,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.8,
                        strokeLinejoin: "round",
                        "aria-hidden": true,
                      },
                      rgElement("path", {
                        d: "M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 2 5a2 2 0 0 1 2-2Z",
                      }),
                    ),
                  ),
                  f.jsx(se, {
                    to: "/#request",
                    className: "btn btn-accent h-10 px-4 text-[13px]",
                    children: copyRu.header_010,
                  }),
                  f.jsx("button", {
                    type: "button",
                    onClick: () => r(!0),
                    "aria-label": copyRu.header_011,
                    "aria-expanded": t,
                    className:
                      "flex h-10 w-10 items-center justify-center rounded-[2px] border border-line text-brand-navy transition-colors hover:bg-mist",
                    children: f.jsx(wu, { className: "h-5 w-5" }),
                  }),
                ],
              }),
            ],
          }),
        }),
        t
          ? f.jsxs("div", {
              className:
                "fixed inset-0 z-50 flex flex-col bg-brand-navy text-white lg:hidden",
              children: [
                f.jsxs("div", {
                  className:
                    "flex h-[68px] items-center justify-between border-b border-white/12 px-5",
                  children: [
                    f.jsx(qi, { variant: "dark", size: "menu" }),
                    f.jsx("button", {
                      ref: n,
                      type: "button",
                      onClick: () => r(!1),
                      "aria-label": copyRu.header_012,
                      className:
                        "flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/20 text-white transition-colors hover:bg-white/10",
                      children: f.jsx(Au, { className: "h-5 w-5" }),
                    }),
                  ],
                }),
                f.jsxs("div", {
                  className: "flex-1 overflow-y-auto px-5 py-6",
                  children: [
                    f.jsx(ContactLinks, { place: "menu" }),
                    f.jsx("nav", {
                      "aria-label": copyRu.header_013,
                      children: f.jsxs("ul", {
                        className: "space-y-1",
                        children: [
                          Ol.map((s) =>
                            f.jsx(
                              "li",
                              {
                                children: f.jsxs(se, {
                                  to: s.to,
                                  onClick: () => r(!1),
                                  className:
                                    "flex items-center justify-between border-b border-white/10 py-3.5 font-display text-[19px] font-medium text-white",
                                  children: [
                                    s.label,
                                    f.jsx("span", {
                                      "aria-hidden": "true",
                                      className:
                                        "font-mono text-[13px] text-white/35",
                                      children: "→",
                                    }),
                                  ],
                                }),
                              },
                              s.to,
                            ),
                          ),
                          f.jsx("li", {
                            children: f.jsxs(se, {
                              to: "/services",
                              onClick: () => r(!1),
                              className:
                                "flex items-center justify-between border-b border-white/10 py-3.5 font-display text-[19px] font-medium text-white",
                              children: [
                                copyRu.header_014,
                                f.jsx("span", {
                                  "aria-hidden": "true",
                                  className:
                                    "font-mono text-[13px] text-white/35",
                                  children: "→",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                    f.jsx("p", {
                      className:
                        "mt-8 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/50",
                      children: copyRu.header_015,
                    }),
                    f.jsx("div", {
                      className: "mt-3 flex flex-wrap gap-2",
                      children: Ui.map((s) =>
                        f.jsx(
                          se,
                          {
                            to: s.to,
                            onClick: () => r(!1),
                            className:
                              "border border-white/20 px-3 py-2 font-sans text-[13px] text-white/80 transition-colors hover:bg-white/10 hover:text-white",
                            children: s.label,
                          },
                          s.to,
                        ),
                      ),
                    }),
                    f.jsx(se, {
                      to: "/#request",
                      onClick: () => r(!1),
                      className: "btn btn-accent mt-8 w-full",
                      children: copyRu.header_016,
                    }),
                    f.jsx("p", {
                      className: "mt-4 text-[12.5px] leading-5 text-white/50",
                      children: copyRu.header_017,
                    }),
                  ],
                }),
              ],
            })
          : null,
      ],
    })
  );
}
const Ig = /^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/;
function Bg({ tone: e = "dark" }) {
  const t = e === "dark",
    [r, n] = le.useState(""),
    [s, a] = le.useState(""),
    [i, o] = le.useState(""),
    [l, c] = le.useState({}),
    [u, h] = le.useState("idle"),
    p = () => {
      const g = {};
      return (
        r.trim().length < 2 && (g.name = copyRu.footer_001),
        s.trim()
          ? !/^(?=(?:\D*\d){9,15}\D*$)\+?[\d ()-]+$/.test(s.trim()) &&
            !Ig.test(s.trim()) &&
            (g.contact = copyRu.footer_002)
          : (g.contact = copyRu.footer_003),
        i.trim().length < 10 && (g.message = copyRu.footer_004),
        g
      );
    },
    d = async (g) => {
      g.preventDefault();
      const x = p();
      if ((c(x), !(Object.keys(x).length > 0))) {
        h("success");
      }
    },
    b = Ae(
      "field h-11 px-3 text-[14px]",
      t &&
        "border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:border-brand-teal",
    ),
    m = Ae(
      "mb-1.5 block font-display text-[12px] font-medium leading-4",
      t ? "text-white/60" : "text-ink",
    ),
    y = Ae(
      "mt-1 text-[12px] leading-4",
      t ? "text-[#F3A9A2]" : "text-[#B42318]",
    );
  return u === "success"
    ? f.jsxs("div", {
        className: Ae(
          "mt-5 flex items-start gap-3 border p-4",
          t
            ? "border-brand-teal/40 bg-white/5"
            : "border-brand-teal/30 bg-brand-teal-soft",
        ),
        role: "status",
        children: [
          f.jsx(Nc, {
            className: Ae(
              "mt-0.5 h-4 w-4 shrink-0",
              t ? "text-brand-teal" : "text-brand-navy",
            ),
          }),
          f.jsxs("div", {
            children: [
              f.jsx("p", {
                className: Ae(
                  "text-[13.5px] font-medium leading-5",
                  t ? "text-white" : "text-brand-navy",
                ),
                children: copyRu.footer_006,
              }),
              f.jsx("p", {
                className: Ae(
                  "mt-1 text-[12.5px] leading-5",
                  t ? "text-white/60" : "text-ink-muted",
                ),
                children: copyRu.footer_007,
              }),
              f.jsx(MailDraft, { data: { name: r, contact: s, message: i } }),
              f.jsx("button", {
                type: "button",
                onClick: () => h("idle"),
                className: Ae(
                  "mt-2 font-display text-[12.5px] font-medium underline decoration-1 underline-offset-4",
                  t
                    ? "text-white/70 hover:text-white"
                    : "text-brand-navy hover:text-brand-teal",
                ),
                children: copyRu.footer_008,
              }),
            ],
          }),
        ],
      })
    : f.jsxs("form", {
        className: "mt-5 space-y-3",
        onSubmit: d,
        noValidate: !0,
        children: [
          f.jsxs("div", {
            children: [
              f.jsx("label", {
                className: m,
                htmlFor: "feedback-name",
                children: copyRu.footer_009,
              }),
              f.jsx("input", {
                id: "feedback-name",
                name: "name",
                value: r,
                onChange: (g) => n(g.target.value),
                className: Ae(b, l.name && "border-[#F3A9A2]"),
                placeholder: copyRu.footer_010,
                "aria-invalid": !!l.name,
                "aria-describedby": l.name ? "feedback-name-error" : void 0,
              }),
              l.name
                ? f.jsx("p", {
                    id: "feedback-name-error",
                    className: y,
                    role: "alert",
                    children: l.name,
                  })
                : null,
            ],
          }),
          f.jsxs("div", {
            children: [
              f.jsx("label", {
                className: m,
                htmlFor: "feedback-contact",
                children: copyRu.footer_011,
              }),
              f.jsx("input", {
                id: "feedback-contact",
                name: "contact",
                value: s,
                onChange: (g) => a(g.target.value),
                className: Ae(b, l.contact && "border-[#F3A9A2]"),
                placeholder: copyRu.footer_012,
                "aria-invalid": !!l.contact,
                "aria-describedby": l.contact
                  ? "feedback-contact-error"
                  : void 0,
              }),
              l.contact
                ? f.jsx("p", {
                    id: "feedback-contact-error",
                    className: y,
                    role: "alert",
                    children: l.contact,
                  })
                : null,
            ],
          }),
          f.jsxs("div", {
            children: [
              f.jsx("label", {
                className: m,
                htmlFor: "feedback-message",
                children: copyRu.footer_013,
              }),
              f.jsx("textarea", {
                id: "feedback-message",
                name: "message",
                value: i,
                onChange: (g) => o(g.target.value),
                className: Ae(
                  b,
                  "min-h-[92px] resize-y py-2.5",
                  l.message && "border-[#F3A9A2]",
                ),
                placeholder: copyRu.footer_014,
                "aria-invalid": !!l.message,
                "aria-describedby": l.message
                  ? "feedback-message-error"
                  : void 0,
              }),
              l.message
                ? f.jsx("p", {
                    id: "feedback-message-error",
                    className: y,
                    role: "alert",
                    children: l.message,
                  })
                : null,
            ],
          }),
          l.form
            ? f.jsx("p", { className: y, role: "alert", children: l.form })
            : null,
          f.jsx("button", {
            type: "submit",
            disabled: u === "submitting",
            "aria-busy": u === "submitting",
            className: Ae(
              "btn h-11 w-full text-[13.5px]",
              t ? "bg-white text-brand-navy hover:bg-white/90" : "btn-navy",
            ),
            children:
              u === "submitting"
                ? f.jsxs(f.Fragment, {
                    children: [
                      f.jsx(kc, { className: "h-4 w-4 animate-spin" }),
                      copyRu.footer_015,
                    ],
                  })
                : copyRu.footer_016,
          }),
          f.jsx("p", {
            className: Ae(
              "text-[12px] leading-4",
              t ? "text-white/35" : "text-ink-muted",
            ),
            children: copyRu.footer_017,
          }),
        ],
      });
}
function Dg() {
  const isContacts = $i().pathname.replace(/\/$/, "") === "/contacts";
  return f.jsxs("footer", {
    className: "bg-brand-navy-deep text-white",
    children: [
      f.jsxs("div", {
        className: "shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-16",
        children: [
          f.jsxs("div", {
            className: "lg:col-span-4",
            children: [
              f.jsx(qi, { variant: "dark", size: "footer" }),
              f.jsx(ContactLinks, { place: "foot" }),
              f.jsx("p", {
                className:
                  "mt-5 max-w-[300px] text-[14px] leading-[23px] text-white/65",
                children: copyRu.footer_018,
              }),
              f.jsx(se, {
                to: "/#request",
                className: "btn btn-accent mt-6 h-11 px-5 text-[13.5px]",
                children: copyRu.footer_019,
              }),
            ],
          }),
          f.jsxs("nav", {
            "aria-label": copyRu.footer_020,
            className: "lg:col-span-3",
            children: [
              f.jsx("p", {
                className:
                  "font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/50",
                children: copyRu.footer_021,
              }),
              f.jsx("ul", {
                className: "mt-4 space-y-2.5",
                children: Zr.map((e) =>
                  f.jsx(
                    "li",
                    {
                      children: f.jsx(se, {
                        to: `/services/${e.slug}`,
                        className:
                          "text-[13.5px] leading-5 text-white/70 transition-colors hover:text-white",
                        children: e.title,
                      }),
                    },
                    e.slug,
                  ),
                ),
              }),
            ],
          }),
          f.jsxs("nav", {
            "aria-label": copyRu.footer_022,
            className: "lg:col-span-2",
            children: [
              f.jsx("p", {
                className:
                  "font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/50",
                children: copyRu.footer_023,
              }),
              f.jsxs("ul", {
                className: "mt-4 space-y-2.5",
                children: [
                  f.jsx("li", {
                    children: f.jsx(se, {
                      to: "/#about",
                      className:
                        "text-[13.5px] leading-5 text-white/70 transition-colors hover:text-white",
                      children: copyRu.footer_024,
                    }),
                  }),
                  f.jsx("li",{children:f.jsx(se,{to:railPath,className:"text-[13.5px] leading-5 text-white/70 transition-colors hover:text-white",children:railName})}),
                  Ui.map((e) =>
                    f.jsx(
                      "li",
                      {
                        children: f.jsx(se, {
                          to: e.to,
                          className:
                            "text-[13.5px] leading-5 text-white/70 transition-colors hover:text-white",
                          children: e.label,
                        }),
                      },
                      e.to,
                    ),
                  ),
                ],
              }),
            ],
          }),
          isContacts
            ? rgElement(
                "div",
                { className: "lg:col-span-3 rg-foot-info" },
                rgElement("p", null, "Как найти офис"),
                rgElement("p", null, company.street + ", " + company.office),
                rgElement(
                  "a",
                  {
                    href: mapLink,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                  "Открыть на карте ↗",
                ),
              )
            : f.jsxs("div", {
                className: "lg:col-span-3",
                children: [
                  f.jsx("p", {
                    className:
                      "font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/50",
                    children: copyRu.footer_025,
                  }),
                  f.jsx("p", {
                    className: "mt-4 text-[13px] leading-5 text-white/60",
                    children: copyRu.footer_026,
                  }),
                  f.jsx(Bg, {}),
                  rgElement("p", {className: "mt-5 text-[13px] leading-5 text-white/70 rg-foot-info"},
                    rgElement("a", {href: mapLink, target:"_blank", rel:"noopener noreferrer"},
                      company.street + ", " + company.office)),

                ],
              }),
        ],
      }),
      f.jsx("div", {
        className: "border-t border-white/10",
        children: f.jsxs("div", {
          className:
            "shell flex flex-col gap-3 py-5 text-[12px] leading-5 text-white/45 sm:flex-row sm:items-center sm:justify-between",
          children: [
            f.jsxs("p", {
              children: [
                "© ", 2025, copyRu.footer_027,
                f.jsx("a", {
                  href: siteBase + "/privacy.html#analytics",
                  style: {display: "block", textDecoration: "underline", color: "#bccad6"},
                  children: "Настройки статистики",
                }),
              ],
            }),
            f.jsx("p", {
              className: "max-w-[560px] sm:text-right",
              children: copyRu.footer_028,
            }),
          ],
        }),
      }),
    ],
  });
}
const Mg = () => {
  const { pathname: e, hash: t } = $i();
  return (
    le.useEffect(() => {
      const path = e.replace(/\/$/, "") || "/";
      const page = pageMetadata[path];
      if (page) {
        document.title = page.title;
        document.querySelector('meta[name="description"]').content = page.description;
        const canonical = document.querySelector('link[rel="canonical"]');
        const base = new URL("../", import.meta.url);
        updateSearchData(path, page, base, company, path.startsWith("/services/") ? eg(path.split("/")[2]) || {title:page.heading,lead:page.description} : null);
        if (canonical) canonical.href = new URL(path === "/" ? "" : path.slice(1) + "/", base).href;
      }
      if (t) {
        const r = document.getElementById(t.slice(1));
        if (r) {
          r.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }, [e, t]),
    null
  );
};
function Fg() {
  return f.jsxs("div", {
    className: "flex min-h-screen flex-col bg-white",
    children: [
      f.jsx(Mg, {}),
      f.jsx(Pg, {}),
      f.jsx("main", { className: "flex-1", children: f.jsx(Eu, {}) }),
      f.jsx(Dg, {}),
    ],
  });
}
const dw = new Nu();
function uw() {
  return f.jsx("section", {
    className: "py-20",
    children: f.jsxs("div", {
      className: "shell max-w-[640px]",
      children: [
        f.jsx("p", {
          className: "eyebrow text-brand-teal",
          children: copyRu.footer_029,
        }),
        f.jsx("h1", {
          className:
            "mt-4 font-display text-[32px] font-semibold leading-[40px] text-brand-navy",
          children: copyRu.footer_030,
        }),
        f.jsx("p", {
          className: "mt-3 text-[15px] leading-[26px] text-ink-muted",
          children: copyRu.footer_031,
        }),
        f.jsxs("div", {
          className: "mt-7 flex flex-wrap gap-3",
          children: [
            f.jsx(se, {
              to: "/",
              className: "btn btn-navy",
              children: copyRu.footer_032,
            }),
            f.jsx(se, {
              to: "/services",
              className: "btn btn-outline",
              children: copyRu.footer_033,
            }),
          ],
        }),
      ],
    }),
  });
}
const hw = () =>
    f.jsxs(Oc, {
      children: [
        f.jsxs(Mt, {
          element: f.jsx(Fg, {}),
          children: [
            f.jsx(Mt, { path: "/", element: f.jsx(Sg, {}) }),
            f.jsx(Mt, { path: "/services", element: f.jsx(kg, {}) }),
            ...Object.entries(pageMetadata).filter(([,page])=>page.extra).map(([path,page])=>
              f.jsx(Mt,{path,element:f.jsx(RailExtraPage,{kind:page.extra,slug:path.split("/").pop()},path)},path)),
            f.jsx(Mt, { path: "/services/:slug", element: f.jsx(jg, {}) }),
            f.jsx(Mt, { path: railPath, element: f.jsx(RailMap, {}) }),
            f.jsx(Mt, { path: "/:section", element: f.jsx(Og, {}) }),
            f.jsx(Mt, { path: "*", element: f.jsx(uw, {}) }),
          ],
        }),
      ],
    }),
  pw = () =>
    f.jsx(ku, {
      client: dw,
      children: f.jsxs(lh, {
        children: [f.jsx(oh, {}), f.jsx(Ou, { basename: siteBase || "/", children: f.jsx(hw, {}) })],
      }),
    });

_c(document.getElementById("root")).render(f.jsx(pw, {}));
