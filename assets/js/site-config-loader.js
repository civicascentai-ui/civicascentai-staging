(function (root) {
  "use strict";

  // Root-absolute path: Vercel staging and the future civicascentai.com
  // both serve the site from the domain root. A relative "site-config.json"
  // fetch from pages under /es/ requested /es/site-config.json and 404ed.
  var CONFIG_URL = "/site-config.json";

  var FALLBACK_UNSET = "The next class date will appear here as soon as it is set. Sign up on the waitlist and we will email you the class link.";
  var FALLBACK_UNSET_ES = "La fecha de la próxima clase aparecerá aquí tan pronto como se fije. Regístrate en la lista de espera y te enviaremos el enlace de la clase por correo electrónico.";
  var JOIN_LABEL = "Join the class";
  var JOIN_LABEL_ES = "Únete a la clase";
  var PENDING_JOIN = "The class join link will appear here as soon as it is set. Sign up on the waitlist and we will email you the class link.";
  var PENDING_JOIN_ES = "El enlace para unirte a la clase aparecerá aquí tan pronto como se fije. Regístrate en la lista de espera y te enviaremos el enlace de la clase por correo electrónico.";
  var BANNER_SCHEDULED_ES = "Nuestra próxima clase gratuita es en línea: {{CLASS_DATE}}, {{CLASS_TIME}}. Regístrate en la lista de espera, o abre la página de la Clase para unirte con el único enlace de la clase.";
  var WHEN_SCHEDULED_ES_PREFIX = "Nuestra próxima clase gratuita es en línea: ";

  function isSpanishPage() {
    var lang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    return lang === "es" || lang.indexOf("es-") === 0;
  }

  function isScheduled(cfg) {
    if (!cfg || !cfg.class) return false;
    var c = cfg.class;
    var url = c.teams && c.teams.join_url ? String(c.teams.join_url).trim() : "";
    return c.status === "scheduled" && String(c.date_display || "").trim() && String(c.time_display || "").trim() && url;
  }

  function bannerText(cfg) {
    if (isSpanishPage()) {
      if (isScheduled(cfg)) {
        return BANNER_SCHEDULED_ES
          .replace("{{CLASS_DATE}}", cfg.class.date_display)
          .replace("{{CLASS_TIME}}", cfg.class.time_display);
      }
      return FALLBACK_UNSET_ES;
    }
    if (!cfg || !cfg.class) return FALLBACK_UNSET;
    var c = cfg.class;
    if (isScheduled(cfg)) {
      return String(c.banner_scheduled || "")
        .replace("{{CLASS_DATE}}", c.date_display)
        .replace("{{CLASS_TIME}}", c.time_display);
    }
    return c.banner_unset || FALLBACK_UNSET;
  }

  function setText(el, text) {
    if (el) el.textContent = text;
  }

  function applyClassJoin(cfg) {
    var mount = document.querySelector("[data-class-join]");
    if (!mount) return;
    mount.replaceChildren();
    // Join link, meeting ID and passcode are only rendered when a class is scheduled.
    var teams = isScheduled(cfg) ? ((cfg && cfg.class && cfg.class.teams) || {}) : {};
    var url = String(teams.join_url || "").trim();
    if (url) {
      var p = document.createElement("p");
      var a = document.createElement("a");
      a.href = url;
      a.className = "btn btn-primary";
      a.rel = "noopener noreferrer";
      a.textContent = isSpanishPage() ? JOIN_LABEL_ES : JOIN_LABEL;
      p.appendChild(a);
      mount.appendChild(p);
    } else if (!mount.hasAttribute("data-hide-when-unset")) {
      var note = document.createElement("p");
      note.className = "pending-note";
      note.textContent = isSpanishPage() ? PENDING_JOIN_ES : PENDING_JOIN;
      mount.appendChild(note);
    }
    var idLine = document.querySelector("[data-meeting-id-line]");
    var passLine = document.querySelector("[data-passcode-line]");
    var idVal = String(teams.meeting_id || "").trim();
    var passVal = String(teams.passcode || "").trim();
    if (idLine) {
      if (idVal) {
        idLine.hidden = false;
        var idSpan = idLine.querySelector("[data-meeting-id]");
        setText(idSpan, idVal);
      } else {
        idLine.hidden = true;
      }
    }
    if (passLine) {
      if (passVal) {
        passLine.hidden = false;
        var passSpan = passLine.querySelector("[data-passcode]");
        setText(passSpan, passVal);
      } else {
        passLine.hidden = true;
      }
    }
  }

  function applyWhenBlock(cfg) {
    var when = document.querySelector("[data-class-when]");
    if (!when) return;
    if (isScheduled(cfg)) {
      if (isSpanishPage()) {
        setText(when, WHEN_SCHEDULED_ES_PREFIX + cfg.class.date_display + ", " + cfg.class.time_display + ".");
      } else {
        setText(when, "Our next free class is online: " + cfg.class.date_display + ", " + cfg.class.time_display + ".");
      }
    } else {
      setText(when, isSpanishPage() ? FALLBACK_UNSET_ES : FALLBACK_UNSET);
    }
  }

  function apply(cfg) {
    var text = bannerText(cfg);
    document.querySelectorAll("[data-class-banner]").forEach(function (el) {
      setText(el, text);
    });
    applyWhenBlock(cfg);
    applyClassJoin(cfg);
  }

  function load() {
    return fetch(CONFIG_URL, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("config-unavailable");
        return res.json();
      })
      .then(function (cfg) {
        apply(cfg);
        return cfg;
      })
      .catch(function () {
        apply(null);
        return null;
      });
  }

  root.CAISiteConfig = { load: load, apply: apply, bannerText: bannerText, isScheduled: isScheduled };
})(window);
