(function () {
  "use strict";

  // Analytics choice banner, option B: nothing is requested from Google until
  // the visitor accepts. The page's inline snippet only sets every consent type
  // to denied; it has no Google script. This file loads the Google tag
  // (gtag.js) only when a stored "accept" exists or the visitor taps Accept,
  // loads it once, then grants analytics_storage and configures G-W9V85T7HPK.
  // It also shows the choice banner and records the choice.
  // First-party only: no cookie of our own.
  var KEY = "civicascent_analytics_choice";

  var lang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
  var ES = lang === "es" || lang.indexOf("es-") === 0;
  var TEXT = ES
    ? {
        label: "Elección sobre las cookies",
        message: "Usamos Google Analytics para contar las visitas. Solo guarda cookies si tocas Aceptar.",
        accept: "Aceptar",
        decline: "No, gracias"
      }
    : {
        label: "Cookie choice",
        message: "We use Google Analytics to count visits. It only sets cookies if you tap Accept.",
        accept: "Accept",
        decline: "No thanks"
      };

  var GA_ID = "G-W9V85T7HPK";
  var gaStarted = false;
  // True only while analytics is allowed on this page view: set when the tag is
  // loaded after an Accept (stored or just made), cleared on No thanks.
  var analyticsAllowed = false;

  var banner = null;
  var acceptBtn = null;
  var opener = null;

  function readChoice() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) { /* storage blocked: the choice still applies to this page */ }
  }

  // Loads the Google tag once. Called only after an Accept (stored or just made).
  function loadAnalytics() {
    // Called only after an Accept, so analytics is allowed from here on, even if
    // the tag was already loaded earlier in this page view (Accept, No thanks, Accept).
    analyticsAllowed = true;
    if (gaStarted) return;
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) { gaStarted = true; return; }
    gaStarted = true;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    sendConsent("granted");
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    s.setAttribute("data-consent-ga", "");
    document.head.appendChild(s);
  }

  function sendConsent(state) {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: state });
    }
  }

  // Best effort: remove Google Analytics cookies when someone says no.
  function clearAnalyticsCookies() {
    var names = document.cookie.split(";").map(function (c) { return c.split("=")[0].trim(); }).filter(function (n) {
      return n === "_ga" || n.indexOf("_ga_") === 0 || n === "_gid";
    });
    if (!names.length) return;
    var parts = location.hostname.split(".");
    var domains = [""];
    for (var i = 0; i < parts.length - 1; i++) domains.push("; domain=" + parts.slice(i).join("."));
    names.forEach(function (n) {
      domains.forEach(function (d) {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }

  function injectStyle() {
    var css = [
      ".cai-consent{box-sizing:border-box;margin:0;padding:1rem 1.25rem;background:var(--bg-elev,#fffdf8);color:var(--ink,#14232b);border-bottom:3px solid var(--brand,#0a4452);font-family:inherit;font-size:1.125rem;line-height:1.5}",
      ".cai-consent[hidden]{display:none}",
      ".cai-consent__inner{max-width:62rem;margin:0 auto}",
      ".cai-consent__text{margin:0 0 .75rem;max-width:46rem}",
      ".cai-consent__row{display:flex;flex-wrap:wrap;gap:.75rem}",
      ".cai-consent__btn{flex:1 1 9rem;box-sizing:border-box;min-height:48px;padding:.6rem 1.25rem;font-family:inherit;font-size:1.125rem;font-weight:700;line-height:1.3;border-radius:10px;border:2px solid var(--brand,#0a4452);background:var(--bg-elev,#fffdf8);color:var(--brand,#0a4452);cursor:pointer}",
      ".cai-consent__btn:hover{background:var(--brand,#0a4452);color:var(--bg-elev,#fffdf8)}",
      ".cai-consent__btn:focus-visible{outline:3px solid var(--focus,#0a4452);outline-offset:3px}"
    ].join("\n");
    var style = document.createElement("style");
    style.setAttribute("data-consent-style", "");
    style.textContent = css;
    document.head.appendChild(style);
  }

  function build() {
    injectStyle();
    banner = document.createElement("div");
    banner.className = "cai-consent";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", TEXT.label);
    banner.setAttribute("data-consent-banner", "");
    banner.hidden = true;

    var inner = document.createElement("div");
    inner.className = "cai-consent__inner";
    var p = document.createElement("p");
    p.className = "cai-consent__text";
    p.textContent = TEXT.message;
    var row = document.createElement("div");
    row.className = "cai-consent__row";

    acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = "cai-consent__btn";
    acceptBtn.setAttribute("data-consent-accept", "");
    acceptBtn.textContent = TEXT.accept;
    acceptBtn.addEventListener("click", function () { choose("accept"); });

    var declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.className = "cai-consent__btn";
    declineBtn.setAttribute("data-consent-decline", "");
    declineBtn.textContent = TEXT.decline;
    declineBtn.addEventListener("click", function () { choose("decline"); });

    row.appendChild(acceptBtn);
    row.appendChild(declineBtn);
    inner.appendChild(p);
    inner.appendChild(row);
    banner.appendChild(inner);

    // Right after the skip link, so it sits in the page flow and never covers page controls.
    var skip = document.querySelector("body > a.skip, body > a.skip-link");
    if (skip && skip.parentNode) skip.parentNode.insertBefore(banner, skip.nextSibling);
    else document.body.insertBefore(banner, document.body.firstChild);
  }

  function hide() {
    var hadFocus = banner.contains(document.activeElement);
    banner.hidden = true;
    var target = opener;
    opener = null;
    if (!target && hadFocus) target = document.querySelector("main");
    if (target) {
      if (target.tagName === "MAIN" && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    }
  }

  function choose(value) {
    var previous = readChoice();
    saveChoice(value);
    if (value === "accept") {
      loadAnalytics();
    } else {
      // Nothing is granted. If the tag was loaded in this page view (accepted earlier), switch it off again.
      analyticsAllowed = false;
      if (gaStarted || previous === "accept") sendConsent("denied");
      clearAnalyticsCookies();
    }
    hide();
  }

  function show(fromControl) {
    if (!banner) return;
    opener = fromControl || null;
    banner.hidden = false;
    if (fromControl) {
      try { banner.scrollIntoView({ block: "start" }); } catch (e) { /* older browser */ }
      try { acceptBtn.focus(); } catch (e) { /* ignore */ }
    }
  }

  // Read-only consent check for other site scripts (used by the waitlist lead event).
  // Returns true only if the visitor accepted and has not said No thanks since.
  window.CAIConsent = {
    analyticsAllowed: function () { return analyticsAllowed === true; }
  };

  function start() {
    build();
    if (readChoice() === "accept") loadAnalytics();
    if (!readChoice()) show(null);
    document.querySelectorAll("[data-consent-change]").forEach(function (btn) {
      btn.addEventListener("click", function () { show(btn); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
