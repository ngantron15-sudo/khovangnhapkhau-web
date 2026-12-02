/* Mentra Theme Standard v1.2.1 — Runtime & Core Contract Adapter */
(function(g){"use strict";
var THEMES=["apple-daylight","apple-obsidian","kdan-industrial","spa-serenity","finance-trust","catppuccin-studio","flexoki-paper","nord-arctic","monochrome-pro"];
var MODES=["light","dark","system"];
var DENSITIES=["standard","compact","dense"];
var ALLOWED_TENANT_VARS=Object.freeze(["--thm-brand-accent"]);
var STORE="thm.presentation.v1";
var CUSTOM_RE=/^custom-[a-z0-9-]{2,40}$/;
var HEX_RE=/^#[0-9A-Fa-f]{6}$/;
var OKLCH_RE=/^oklch\(\s*0?(?:\.\d+|1(?:\.0+)?)\s+0?\.\d+\s+\d+(?:\.\d+)?\s*\)$/;
function has(a,v){return a.indexOf(v)>=0;}
function hasTheme(t){return typeof t==="string"&&(has(THEMES,t)||CUSTOM_RE.test(t));}
function resolveMode(m){if(m==="system"){try{return g.matchMedia&&g.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}catch(_){return"light";}}return m==="dark"?"dark":"light";}
function readPreHydratedAttributes(){
  var d=g.document&&g.document.documentElement,ds=(d&&d.dataset)||{};
  var t=hasTheme(ds.thmTheme)?ds.thmTheme:"",m=(ds.thmMode==="light"||ds.thmMode==="dark")?ds.thmMode:"",n=has(DENSITIES,ds.thmDensity)?ds.thmDensity:"";
  if(t&&m&&n)return{theme:t,mode:m,density:n,source:"dom-prehydrated"};
  try{var p=JSON.parse((g.localStorage&&g.localStorage.getItem(STORE))||"{}");if(!t&&hasTheme(p.theme))t=p.theme;if(!m&&has(MODES,p.mode))m=resolveMode(p.mode);if(!n&&has(DENSITIES,p.density))n=p.density;}catch(_){}
  return{theme:t||"apple-daylight",mode:m||"light",density:n||"standard",source:(t||m||n)?"hybrid":"default"};
}
function isSafeColor(v){if(typeof v!=="string")return false;var s=v.trim();return HEX_RE.test(s)||OKLCH_RE.test(s);}
function setTenantOverrides(vars){
  var d=g.document&&g.document.documentElement,ok=[],bad=[];
  if(!vars||typeof vars!=="object")return{applied:ok,rejected:bad};
  Object.keys(vars).forEach(function(k){
    if(!has(ALLOWED_TENANT_VARS,k)||!isSafeColor(vars[k])){bad.push(k);return;}
    if(d&&d.style)d.style.setProperty(k,String(vars[k]).trim());
    ok.push(k);
  });
  return{applied:ok,rejected:bad};
}
function apply(opts){
  var c=(opts&&typeof opts==="object")?opts:{},cur=readPreHydratedAttributes();
  var t=hasTheme(c.theme)?c.theme:cur.theme,mi=has(MODES,c.mode)?c.mode:cur.mode,m=resolveMode(mi),n=has(DENSITIES,c.density)?c.density:cur.density;
  var d=g.document&&g.document.documentElement;
  if(d){d.setAttribute("data-thm-theme",t);d.setAttribute("data-thm-mode",m);d.setAttribute("data-thm-density",n);if(c.transparency==="reduced"||c.transparency==="normal")d.setAttribute("data-thm-transparency",c.transparency);}
  var ov=c.brandAccent?setTenantOverrides({"--thm-brand-accent":c.brandAccent}):{applied:[],rejected:[]};
  if(c.persist!==false&&g.localStorage){try{g.localStorage.setItem(STORE,JSON.stringify({theme:t,mode:mi,density:n}));}catch(_){}}
  return{theme:t,mode:m,density:n,tenantOverrides:ov};
}
function bindScroll(){
  if(!g.document||typeof g.WeakMap==="undefined")return;
  var tm=new g.WeakMap();
  g.document.addEventListener("scroll",function(ev){
    var el=ev.target;if(!el||!el.classList||!el.classList.contains("thm-scroll-region"))return;
    el.classList.add("is-scrolling");var p=tm.get(el);if(p)g.clearTimeout(p);
    tm.set(el,g.setTimeout(function(){el.classList.remove("is-scrolling");},800));
  },{passive:true,capture:true});
}
var api={version:"1.0.0",THEMES:THEMES.slice(),MODES:MODES.slice(),DENSITIES:DENSITIES.slice(),ALLOWED_TENANT_VARS:ALLOWED_TENANT_VARS,hasTheme:hasTheme,readPreHydratedAttributes:readPreHydratedAttributes,setTenantOverrides:setTenantOverrides,apply:apply};
if(g.document&&g.document.documentElement){var b=readPreHydratedAttributes();apply({theme:b.theme,mode:b.mode,density:b.density,persist:false});bindScroll();}
g.MentraThemeRuntime=api;
})(typeof window!=="undefined"?window:globalThis);

(function (g) {
  "use strict";

  var THEMES = Object.freeze([
    "apple-daylight",
    "apple-obsidian",
    "kdan-industrial",
    "spa-serenity",
    "finance-trust",
    "catppuccin-studio",
    "flexoki-paper",
    "nord-arctic",
    "monochrome-pro"
  ]);

  var WHITE_LABEL_THEMES = Object.freeze([
    "kdan-industrial",
    "spa-serenity",
    "finance-trust"
  ]);

  var THEME_DEFAULT_MODES = Object.freeze({
    "apple-daylight": "light",
    "apple-obsidian": "dark",
    "kdan-industrial": "dark",
    "spa-serenity": "light",
    "finance-trust": "light",
    "catppuccin-studio": "dark",
    "flexoki-paper": "light",
    "nord-arctic": "dark",
    "monochrome-pro": "light"
  });

  var MODES = Object.freeze(["light", "dark", "system"]);
  var DENSITIES = Object.freeze(["standard", "compact", "dense"]);
  var SURFACE_CLASSES = Object.freeze(["SMART_UI", "MOBILE_UI", "WEB_UI", "APP_UI"]);
  var VIEWPORT_PROFILES = Object.freeze([
    "MOBILE_390x844",
    "TABLET_768x1024",
    "DESKTOP_1440x900",
    "PC_APP_430x920",
    "MONITOR2_APP_1350x980"
  ]);
  var SIGNAL_CLASSES = Object.freeze(["EXPLICIT", "OBSERVED", "INFERRED", "UNKNOWN"]);
  var CUSTOM_THEME_RE = /^custom-[a-z0-9-]{2,40}$/;
  var HEX_RE = /^#[0-9A-Fa-f]{6}$/;

  var SIGNAL_TIER_MAP = Object.freeze({
    EXPLICIT: "EXPLICIT",
    CURRENT_EXPLICIT_SIGNAL: "EXPLICIT",
    RECENT_EXPLICIT_PREFERENCE: "EXPLICIT",
    OBSERVED: "OBSERVED",
    CURRENT_OBSERVED_CONSTRAINT: "OBSERVED",
    INFERRED: "INFERRED",
    BOUNDED_INFERENCE: "INFERRED",
    UNKNOWN: "UNKNOWN",
    HISTORICAL_PATTERN: "UNKNOWN"
  });

  var SURFACE_ALIAS_MAP = Object.freeze({
    SMART_UI: ["SMART_UI"],
    MOBILE_UI: ["MOBILE_UI"],
    WEB_UI: ["WEB_UI"],
    APP_UI: ["APP_UI"],
    MOBILE_PWA: ["MOBILE_UI"],
    APP_SHELL: ["MOBILE_UI", "APP_UI"],
    TABLET_PORTRAIT: ["WEB_UI"],
    WEB_COMPACT: ["WEB_UI"],
    WEB_DESKTOP: ["WEB_UI"],
    APP_MONITOR2: ["APP_UI"]
  });

  var VIEWPORT_WIDTHS = Object.freeze({
    MOBILE_390x844: 390,
    PC_APP_430x920: 430,
    TABLET_768x1024: 768,
    LAPTOP_1280x780: 1280,
    MONITOR2_APP_1350x980: 1350,
    DESKTOP_1440x900: 1440
  });

  function has(arr, val) {
    return arr.indexOf(val) >= 0;
  }

  function validateThemeId(themeId) {
    var t = String(themeId || "").trim();
    if (!has(THEMES, t) && !CUSTOM_THEME_RE.test(t)) {
      throw new Error("THM_INVALID_THEME: Unsupported theme_id `" + t + "`");
    }
    return t;
  }

  function normalizeViewport(rawViewport) {
    if (typeof rawViewport === "number" && Number.isFinite(rawViewport) && rawViewport > 0) {
      var w = Math.round(rawViewport);
      if (w <= 415) return { profile: "MOBILE_390x844", sdkProfile: "MOBILE_390x844", width: w };
      if (w <= 560) return { profile: "PC_APP_430x920", sdkProfile: "PC_APP_430x920", width: w };
      if (w <= 1024) return { profile: "TABLET_768x1024", sdkProfile: "TABLET_768x1024", width: w };
      if (w <= 1315) return { profile: "DESKTOP_1440x900", sdkProfile: "LAPTOP_1280x780", width: w };
      if (w <= 1390) return { profile: "MONITOR2_APP_1350x980", sdkProfile: "MONITOR2_APP_1350x980", width: w };
      return { profile: "DESKTOP_1440x900", sdkProfile: "DESKTOP_1440x900", width: w };
    }
    var key = String(rawViewport || "").trim();
    if (!key) {
      return { profile: "DESKTOP_1440x900", sdkProfile: "DESKTOP_1440x900", width: 1440 };
    }
    if (key === "LAPTOP_1280x780") {
      return { profile: "DESKTOP_1440x900", sdkProfile: "LAPTOP_1280x780", width: 1280 };
    }
    if (!has(VIEWPORT_PROFILES, key)) {
      throw new Error("THM_INVALID_VIEWPORT: Unsupported ViewportProfile `" + key + "`");
    }
    return { profile: key, sdkProfile: key, width: VIEWPORT_WIDTHS[key] || 1440 };
  }

  function normalizeSignalClass(rawSignal) {
    if (rawSignal === undefined || rawSignal === null || String(rawSignal).trim() === "") {
      return "UNKNOWN";
    }
    var key = String(rawSignal).trim().toUpperCase();
    var mapped = SIGNAL_TIER_MAP[key];
    if (!mapped) {
      throw new Error("THM_INVALID_SIGNAL_CLASS: Unsupported SignalClass `" + key + "`");
    }
    return mapped;
  }

  function normalizeSurfaceToken(rawToken, utterance) {
    var key = String(rawToken || "").trim().toUpperCase();
    var mapped = SURFACE_ALIAS_MAP[key];
    if (!mapped) {
      throw new Error("THM_INVALID_SURFACE_CLASS: Unsupported SurfaceClass `" + key + "`");
    }
    var out = mapped.slice();
    if ((key === "TABLET_PORTRAIT" || key === "WEB_COMPACT" || key === "WEB_DESKTOP") && utterance) {
      var low = String(utterance).toLowerCase();
      if (/(smart|copilot|guided|thông minh|gợi ý|tự động)/.test(low) && out.indexOf("SMART_UI") < 0) {
        out.unshift("SMART_UI");
      }
    }
    return out;
  }

  function normalizeTargetSurfaces(decision, vpMeta) {
    var out = [];
    var utt = String(decision.utterance || "");
    var rawList = decision.target_surfaces;
    if (!Array.isArray(rawList) && decision.targetSurfaces) rawList = decision.targetSurfaces;
    if (Array.isArray(rawList) && rawList.length > 0) {
      rawList.forEach(function (item) {
        normalizeSurfaceToken(item, utt).forEach(function (s) {
          if (out.indexOf(s) < 0) out.push(s);
        });
      });
      return out;
    }
    var sdkSurface = decision.viewport && typeof decision.viewport === "object" ? decision.viewport.surface : "";
    if (sdkSurface) {
      return normalizeSurfaceToken(sdkSurface, utt);
    }
    if (vpMeta.profile === "MOBILE_390x844") return ["MOBILE_UI"];
    if (vpMeta.profile === "PC_APP_430x920") return ["MOBILE_UI", "APP_UI"];
    if (vpMeta.profile === "MONITOR2_APP_1350x980") return ["APP_UI"];
    if (/(smart|copilot|guided|thông minh|gợi ý|tự động)/.test(utt.toLowerCase())) {
      return ["SMART_UI", "WEB_UI"];
    }
    return ["WEB_UI"];
  }

  function resolveLayoutDensity(vpProfile, requestedDensity) {
    var compact = vpProfile === "MOBILE_390x844" || vpProfile === "PC_APP_430x920";
    var coreDensity = compact ? "COMPACT_SINGLE_COLUMN_BOTTOM_SHEET" : "MULTI_PANE_CANVAS_FIRST";
    var sdkDensity = vpProfile === "TABLET_768x1024" ? "RESPONSIVE_TWO_PANE" : coreDensity;
    var themeDensity = requestedDensity ? String(requestedDensity).trim().toLowerCase() : (compact ? "compact" : "standard");
    if (!has(DENSITIES, themeDensity)) {
      throw new Error("THM_INVALID_DENSITY: Unsupported density `" + themeDensity + "`");
    }
    return {
      layout_density: coreDensity,
      sdk_layout_density: sdkDensity,
      theme_density: themeDensity
    };
  }

  function normalizeContradictions(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList.map(function (c) {
      var o = c && typeof c === "object" ? c : {};
      return {
        conflict_id: String(o.conflict_id || o.conflictId || "CONFLICT_UNKNOWN"),
        violated_constraint: String(o.violated_constraint || o.violatedConstraint || "UNKNOWN"),
        explanation: String(o.explanation || o.message || "")
      };
    });
  }

  function resolveMode(themeId, rawMode) {
    if (rawMode !== undefined && rawMode !== null && String(rawMode).trim() !== "") {
      var m = String(rawMode).trim().toLowerCase();
      if (!has(MODES, m)) {
        throw new Error("THM_INVALID_MODE: Unsupported mode `" + m + "`");
      }
      if (m === "system") {
        try {
          if (g.matchMedia && g.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
        } catch (_) {}
        return "light";
      }
      return m;
    }
    return THEME_DEFAULT_MODES[themeId] || "light";
  }

  function assertAuthorityInvariant(raw) {
    if (raw.personalization_grants_external_send_authority === true || raw.externalSendAuthority === true) {
      throw new Error("PERSONALIZATION_NE_AUTHORITY_VIOLATION: Adaptive UX cannot grant external send authority.");
    }
    if (raw.personalizationInvariant === false) {
      throw new Error("PERSONALIZATION_NE_AUTHORITY_VIOLATION: personalizationInvariant must remain true.");
    }
  }

  function adaptDecision(decision, opts) {
    if (!decision || typeof decision !== "object" || Array.isArray(decision)) {
      throw new Error("THM_INVALID_DECISION: AdaptiveUxDecision object is required.");
    }
    assertAuthorityInvariant(decision);
    var o = opts && typeof opts === "object" ? opts : {};

    var rawVp = decision.viewport;
    if (rawVp && typeof rawVp === "object") {
      rawVp = rawVp.id || rawVp.profile || rawVp.width || decision.viewport_width;
    }
    if (!rawVp && decision.viewport_width) rawVp = decision.viewport_width;
    var vpMeta = normalizeViewport(rawVp);

    var rawSignal = decision.certainty;
    if (!rawSignal && decision.precedence && typeof decision.precedence === "object") {
      rawSignal = decision.precedence.winningTier || decision.precedence.signalClass;
    }
    if (!rawSignal && decision.utterance && String(decision.utterance).trim()) {
      rawSignal = "EXPLICIT";
    }
    var certainty = normalizeSignalClass(rawSignal);

    var targetSurfaces = normalizeTargetSurfaces(decision, vpMeta);
    var contradictions = normalizeContradictions(decision.contradictions);
    var rawQs = decision.discriminating_questions || decision.discriminatingQuestions || [];
    var questions = Array.isArray(rawQs) ? rawQs.slice(0, 1).map(String) : [];

    var densityInfo = resolveLayoutDensity(vpMeta.profile, o.density || decision.theme_density || decision.density);
    var themeId = o.themeId ? validateThemeId(o.themeId) : (decision.theme_id ? validateThemeId(decision.theme_id) : "apple-daylight");
    var mode = resolveMode(themeId, o.mode || decision.mode);

    var rawActions = decision.allowed_reversible_actions || decision.reversibleAdaptations || [
      "progressive_disclosure",
      "highlight_likely_next_action",
      "preserve_recent_context",
      "choose_mobile_or_desktop_layout_density"
    ];

    return {
      utterance: String(decision.utterance || ""),
      viewport: vpMeta.profile,
      sdk_viewport_profile: vpMeta.sdkProfile,
      viewport_width: Number(decision.viewport_width || vpMeta.width || 1440),
      certainty: certainty,
      target_surfaces: targetSurfaces,
      primary_surface: targetSurfaces[0],
      contradiction_count: contradictions.length,
      contradictions: contradictions,
      discriminating_questions: questions,
      can_proceed_autonomously: contradictions.length === 0 && questions.length === 0,
      allowed_reversible_actions: Array.isArray(rawActions) ? rawActions.map(String) : [],
      layout_density: String(decision.layout_density || densityInfo.layout_density),
      sdk_layout_density: densityInfo.sdk_layout_density,
      primary_next_action_hint: String(
        decision.primary_next_action_hint ||
        (has(targetSurfaces, "WEB_UI") ? "OPEN_CANVAS_SMART_WORKSPACE" : "OPEN_UNIFIED_SHELL")
      ),
      personalization_grants_external_send_authority: false,
      external_send_authority: false,
      theme_id: themeId,
      mode: mode,
      density: densityInfo.theme_density,
      white_label_theme: has(WHITE_LABEL_THEMES, themeId)
    };
  }

  function applyToDocument(decision, themeId, opts) {
    var o = opts && typeof opts === "object" ? opts : {};
    var adapted = adaptDecision(decision || { viewport: "DESKTOP_1440x900", certainty: "EXPLICIT" }, {
      themeId: themeId || (decision && decision.theme_id) || "apple-daylight",
      mode: o.mode,
      density: o.density
    });

    var root = o.root || (g.document && g.document.documentElement);
    var coreOverride = o.coreOverride !== false;

    if (g.MentraThemeRuntime && typeof g.MentraThemeRuntime.apply === "function" && (!o.root || o.root === (g.document && g.document.documentElement))) {
      g.MentraThemeRuntime.apply({
        theme: adapted.theme_id,
        mode: adapted.mode,
        density: adapted.density,
        brandAccent: o.brandAccent && HEX_RE.test(String(o.brandAccent).trim()) ? String(o.brandAccent).trim() : undefined,
        persist: Boolean(o.persist)
      });
    }

    if (root && typeof root.setAttribute === "function") {
      root.setAttribute("data-thm-theme", adapted.theme_id);
      root.setAttribute("data-thm-mode", adapted.mode);
      root.setAttribute("data-thm-density", adapted.density);
      root.setAttribute("data-thm-viewport", adapted.viewport);
      root.setAttribute("data-thm-surface", adapted.primary_surface);
      root.setAttribute("data-thm-layout-density", adapted.layout_density);
      root.setAttribute("data-thm-core-override", coreOverride ? "true" : "false");
      if (adapted.viewport === "MONITOR2_APP_1350x980") {
        root.setAttribute("data-app-shell", "monitor2-1350");
      } else if (typeof root.removeAttribute === "function") {
        root.removeAttribute("data-app-shell");
      }
      if (o.brandAccent && HEX_RE.test(String(o.brandAccent).trim()) && root.style && typeof root.style.setProperty === "function") {
        root.style.setProperty("--thm-brand-accent", String(o.brandAccent).trim());
      }
    }

    return {
      ok: true,
      applied: {
        theme_id: adapted.theme_id,
        mode: adapted.mode,
        density: adapted.density,
        viewport: adapted.viewport,
        target_surfaces: adapted.target_surfaces.slice(),
        layout_density: adapted.layout_density,
        core_override: coreOverride,
        personalization_grants_external_send_authority: false
      },
      decision: adapted
    };
  }

  function readComputedCoreTokens(rootEl) {
    var root = rootEl || (g.document && g.document.documentElement);
    if (!root || typeof g.getComputedStyle !== "function") return {};
    var cs = g.getComputedStyle(root);
    var keys = [
      "--bg-main",
      "--text-main",
      "--color-primary",
      "--omni-bg-panel",
      "--duration-fast",
      "--thm-surface-canvas",
      "--thm-brand-accent"
    ];
    var out = {};
    keys.forEach(function (k) {
      out[k] = String(cs.getPropertyValue(k) || "").trim();
    });
    return out;
  }

  var api = Object.freeze({
    version: "1.0.0",
    THEMES: THEMES,
    WHITE_LABEL_THEMES: WHITE_LABEL_THEMES,
    SURFACE_CLASSES: SURFACE_CLASSES,
    VIEWPORT_PROFILES: VIEWPORT_PROFILES,
    SIGNAL_CLASSES: SIGNAL_CLASSES,
    validateThemeId: validateThemeId,
    normalizeViewport: normalizeViewport,
    normalizeSignalClass: normalizeSignalClass,
    normalizeTargetSurfaces: normalizeTargetSurfaces,
    resolveLayoutDensity: resolveLayoutDensity,
    adaptDecision: adaptDecision,
    applyToDocument: applyToDocument,
    readComputedCoreTokens: readComputedCoreTokens
  });

  g.MentraCoreThemeAdapter = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
