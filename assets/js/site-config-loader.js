(function (root) {
  "use strict";

  var FALLBACK_UNSET = "The next class date will appear here as soon as it is set. Sign up on the waitlist and we will email you the class link.";

  function isScheduled(cfg) {
    if (!cfg || !cfg.class) return false;
    var c = cfg.class;
    var url = c.teams && c.teams.join_url ? String(c.teams.join_url).trim() : "";
    return c.status === "scheduled" && String(c.date_display || "").trim() && String(c.time_display || "").trim() && url;
  }

  function bannerText(cfg) {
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
    var teams = (cfg && cfg.class && cfg.class.teams) || {};
    var url = String(teams.join_url || "").trim();
    if (url) {
      var p = document.createElement("p");
      var a = document.createElement("a");
      a.href = url;
      a.className = "btn btn-primary";
      a.rel = "noopener noreferrer";
      a.textContent = "Join the class";
      p.appendChild(a);
      mount.appendChild(p);
    } else {
      var note = document.createElement("p");
      note.className = "pending-note";
      note.textContent = "The class join link will appear here as soon as it is set. Sign up on the waitlist and we will email you the class link.";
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
      setText(when, "Our next free class is online: " + cfg.class.date_display + ", " + cfg.class.time_display + ".");
    } else {
      setText(when, FALLBACK_UNSET);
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
    return fetch("site-config.json", { cache: "no-store" })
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
