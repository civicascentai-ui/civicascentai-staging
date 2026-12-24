/* CivicAscent AI prototypes — shared behavior. No tracking, no network calls. */
(function () {
  "use strict";
  var root = document.documentElement;
  var T = window.PROTO_TEXT || {};

  /* Preferences: text size + dark mode, kept on this device only. */
  function readPref(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function writePref(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  function applyPrefs() {
    var t = readPref("ca_text") || "100";
    if (t === "125" || t === "150") root.setAttribute("data-text", t); else root.removeAttribute("data-text");
    var m = readPref("ca_mode");
    if (m === "dark") root.setAttribute("data-mode", "dark"); else root.removeAttribute("data-mode");
    var tb = document.querySelectorAll("[data-text-btn]");
    for (var i = 0; i < tb.length; i++) tb[i].setAttribute("aria-pressed", tb[i].getAttribute("data-text-btn") === t ? "true" : "false");
    var db = document.querySelector("[data-mode-btn]");
    if (db) db.setAttribute("aria-pressed", m === "dark" ? "true" : "false");
  }
  var textBtns = document.querySelectorAll("[data-text-btn]");
  for (var i = 0; i < textBtns.length; i++) {
    textBtns[i].addEventListener("click", function () { writePref("ca_text", this.getAttribute("data-text-btn")); applyPrefs(); });
  }
  var modeBtn = document.querySelector("[data-mode-btn]");
  if (modeBtn) modeBtn.addEventListener("click", function () { writePref("ca_mode", readPref("ca_mode") === "dark" ? null : "dark"); applyPrefs(); });
  var printBtn = document.querySelector("[data-print-btn]");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  applyPrefs();

  /* Flyer check: reveal MATCH / CHANGED one detail at a time. */
  var stage = document.querySelector("[data-flyer]");
  if (stage) {
    var choices = stage.querySelectorAll("[data-choice]");
    var reveal = stage.querySelector("[data-reveal]");
    var status = stage.querySelector("[data-status]");
    var steps = stage.querySelector("[data-steps]");
    var nextBtn = stage.querySelector("[data-next]");
    var allBtn = stage.querySelector("[data-all]");
    var win = stage.querySelector("[data-win]");
    var resetBtn = stage.querySelector("[data-reset]");
    var shareBtn = stage.querySelector("[data-share]");
    var shareNote = stage.querySelector("[data-share-note]");
    var order = [1, 2, 3];
    var shown = 0;

    function rowsFor(step) { return stage.querySelectorAll('[data-step="' + step + '"]'); }
    function showStep(step) {
      var rows = rowsFor(step);
      for (var j = 0; j < rows.length; j++) rows[j].classList.add("shown");
    }
    function hideAll() {
      var rows = stage.querySelectorAll("[data-step]");
      for (var j = 0; j < rows.length; j++) rows[j].classList.remove("shown");
    }
    function announce() {
      if (shown >= 1 && shown <= 3) status.textContent = T.steps[shown - 1] + (shown < 3 ? " " + T.more : "");
    }
    function finish() {
      steps.hidden = true;
      win.hidden = false;
      status.textContent = T.steps[0] + " " + T.steps[1] + " " + T.steps[2] + " " + T.done;
    }
    function advance(n) {
      while (n-- > 0 && shown < 3) { shown++; showStep(order[shown - 1]); }
      if (shown >= 3) finish(); else announce();
    }
    function start(btn) {
      for (var j = 0; j < choices.length; j++) choices[j].setAttribute("aria-pressed", choices[j] === btn ? "true" : "false");
      if (shown > 0) return;
      reveal.hidden = false;
      steps.hidden = false;
      win.hidden = true;
      var lead = btn.getAttribute("data-choice") === "send" ? T.leadSend : T.leadChange;
      advance(1);
      status.textContent = lead + " " + status.textContent;
      if (nextBtn) nextBtn.focus({ preventScroll: true });
    }
    for (var c = 0; c < choices.length; c++) {
      choices[c].addEventListener("click", function () { start(this); });
    }
    if (nextBtn) nextBtn.addEventListener("click", function () {
      advance(1);
      if (shown >= 3) { var p = win.querySelector("a,button"); if (p) p.focus({ preventScroll: true }); }
    });
    if (allBtn) allBtn.addEventListener("click", function () {
      advance(3);
      var p = win.querySelector("a,button"); if (p) p.focus({ preventScroll: true });
    });
    if (resetBtn) resetBtn.addEventListener("click", function () {
      shown = 0; hideAll();
      reveal.hidden = true; win.hidden = true; steps.hidden = false;
      status.textContent = "";
      if (shareNote) shareNote.textContent = "";
      for (var j = 0; j < choices.length; j++) choices[j].setAttribute("aria-pressed", "false");
      choices[0].focus({ preventScroll: true });
      stage.scrollIntoView({ block: "start" });
    });
    if (shareBtn) shareBtn.addEventListener("click", function () {
      var url = location.href.split("#")[0];
      var data = { title: document.title, text: T.shareText, url: url };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(T.shareText + " " + url).then(function () { shareNote.textContent = T.copied; }, function () { shareNote.textContent = url; });
      } else {
        shareNote.textContent = url;
      }
    });
  }

  /* Ask chips: only one open at a time. */
  var chips = document.querySelectorAll(".chips details");
  for (var k = 0; k < chips.length; k++) {
    chips[k].addEventListener("toggle", function () {
      if (!this.open) return;
      for (var m = 0; m < chips.length; m++) if (chips[m] !== this) chips[m].open = false;
    });
  }

  /* Path progress marks, kept on this device only. */
  var marks = document.querySelectorAll("[data-done]");
  var prog = readPref("ca_path_done");
  var doneList = prog ? prog.split(",") : [];
  for (var d = 0; d < marks.length; d++) marks[d].hidden = doneList.indexOf(marks[d].getAttribute("data-done")) === -1;
  var resetProg = document.querySelector("[data-reset-progress]");
  if (resetProg) resetProg.addEventListener("click", function () {
    writePref("ca_path_done", null);
    for (var d2 = 0; d2 < marks.length; d2++) marks[d2].hidden = true;
  });

  /* Close the menu when a link inside is chosen or Escape is pressed. */
  var menu = document.querySelector(".menu");
  if (menu) {
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) menu.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.open = false; });
  }
})();
