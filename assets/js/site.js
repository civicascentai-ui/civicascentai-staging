(function () {
  "use strict";

  var SIZES = [
    { id: "90", label: "Text size: 90%" },
    { id: "100", label: "Text size: Standard (100%)" },
    { id: "110", label: "Text size: Larger (110%)" },
    { id: "125", label: "Text size: Largest (125%)" }
  ];

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (err) { /* preference only */ }
  }

  function currentSize() {
    var size = document.documentElement.getAttribute("data-text-size") || "100";
    if (size === "90" || size === "100" || size === "110" || size === "125") return size;
    return "100";
  }

  function setSize(size) {
    if (size !== "90" && size !== "100" && size !== "110" && size !== "125") size = "100";
    document.documentElement.setAttribute("data-text-size", size);
    save("cai-text-size", size);
    updateSizeUI(size);
  }

  function updateSizeUI(size) {
    var label = document.querySelector("[data-text-state]");
    var found = SIZES.filter(function (item) { return item.id === size; })[0];
    if (label) label.textContent = found ? found.label : "Text size: Standard (100%)";
    document.querySelectorAll("button[data-set-text-size]").forEach(function (btn) {
      var on = btn.getAttribute("data-set-text-size") === size;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (btn.getAttribute("data-set-text-size") === "90" && size === "90") {
        btn.setAttribute("aria-disabled", "true");
        btn.title = "Text size is already at 90 percent, the smallest size.";
      } else {
        btn.removeAttribute("aria-disabled");
        btn.removeAttribute("title");
      }
    });
  }

  function setTheme(theme) {
    if (theme !== "dark") theme = "light";
    document.documentElement.setAttribute("data-theme", theme);
    save("cai-theme", theme);
    updateThemeUI(theme);
  }

  function updateThemeUI(theme) {
    var label = document.querySelector("[data-theme-state]");
    if (label) label.textContent = theme === "dark" ? "Appearance: Dark" : "Appearance: Light";
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-set") === theme ? "true" : "false");
    });
  }

  function bindTextSize() {
    document.querySelectorAll("button[data-set-text-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-set-text-size");
        if (next === "90" && currentSize() === "90") return;
        setSize(next);
      });
    });
    updateSizeUI(currentSize());
  }

  function bindTheme() {
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTheme(btn.getAttribute("data-theme-set"));
      });
    });
    var theme = document.documentElement.getAttribute("data-theme") || "light";
    updateThemeUI(theme === "dark" ? "dark" : "light");
  }

  function setAudioState(text, playing) {
    var label = document.querySelector("[data-audio-state]");
    if (label) label.textContent = text;
    var play = document.querySelector("[data-audio-play]");
    if (play) play.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function bindPageAudio() {
    var audio = document.getElementById("page-audio");
    var play = document.querySelector("[data-audio-play]");
    var stop = document.querySelector("[data-audio-stop]");
    var label = document.querySelector("[data-audio-state]");
    if (!audio || !play || !stop || !label) return;

    function markUnavailable() {
      setAudioState("Audio is not available for this page yet", false);
      play.setAttribute("aria-disabled", "true");
      play.disabled = true;
      stop.disabled = true;
    }

    var src = audio.getAttribute("src") || (audio.querySelector("source") && audio.querySelector("source").src);
    if (!src) {
      markUnavailable();
      return;
    }

    audio.addEventListener("error", markUnavailable);
    audio.addEventListener("play", function () { setAudioState("Audio: playing", true); });
    audio.addEventListener("pause", function () {
      if (audio.currentTime && audio.currentTime < audio.duration) setAudioState("Audio: stopped", false);
      else setAudioState("Audio: ready", false);
    });
    audio.addEventListener("ended", function () {
      setAudioState("Audio: ready", false);
    });
    audio.addEventListener("loadedmetadata", function () {
      if (audio.duration && audio.duration > 0) {
        play.disabled = false;
        stop.disabled = false;
        play.removeAttribute("aria-disabled");
        if (audio.paused) setAudioState("Audio: ready", false);
      }
    });

    play.addEventListener("click", function () {
      if (play.disabled) return;
      var playPromise = audio.play();
      if (playPromise && playPromise.catch) playPromise.catch(function () { setAudioState("Audio: ready", false); });
    });
    stop.addEventListener("click", function () {
      audio.pause();
      audio.currentTime = 0;
      setAudioState("Audio: stopped", false);
    });
  }

  function bindPrint() {
    document.querySelectorAll("[data-print]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });
  }

  function honeypotFilled(form) {
    var trap = form.querySelector("[data-honeypot]");
    return !!(trap && String(trap.value || "").trim());
  }

  // Seat count cap: keeps the value inside the field's own min/max even if the
  // browser's validation was bypassed (the HTML limits alone are not enforced).
  function clampSeatCount(form) {
    var seat = form.querySelector('input[name="seat_count"]');
    if (!seat || String(seat.value).trim() === "") return;
    var min = parseInt(seat.getAttribute("min"), 10);
    var max = parseInt(seat.getAttribute("max"), 10);
    if (isNaN(min)) min = 1;
    if (isNaN(max)) max = 99;
    var n = Math.floor(Number(seat.value));
    if (!isFinite(n)) {
      seat.value = "";
      return;
    }
    seat.value = String(Math.min(max, Math.max(min, n)));
  }

  // GA4 lead event for the waitlist forms only. Called by a handler only after
  // Formspree has answered OK. Sends nothing unless the visitor accepted
  // analytics (consent.js) and the Google tag was actually loaded on this page.
  // It never queues anything in dataLayer for later, never loads gtag itself,
  // and never reads the form, so no form value can reach Google Analytics.
  var leadSent = false;
  function trackWaitlistLead(formId, language) {
    try {
      if (leadSent) return false;
      if (formId !== "waitlist_en" && formId !== "waitlist_es") return false;
      if (language !== "en" && language !== "es") return false;
      var c = window.CAIConsent;
      if (!c || typeof c.analyticsAllowed !== "function" || c.analyticsAllowed() !== true) return false;
      if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return false;
      if (typeof window.gtag !== "function") return false;
      leadSent = true;
      window.gtag("event", "generate_lead", { form_id: formId, language: language });
      return true;
    } catch (e) {
      return false;
    }
  }

  // Shared by the English forms (bindForm below) and the Spanish waitlist handler.
  window.CAIForms = { honeypotFilled: honeypotFilled, clampSeatCount: clampSeatCount, trackWaitlistLead: trackWaitlistLead };

  function bindForm(form) {
    var status = form.querySelector("[data-form-status]");
    var sending = false;
    // Only the English waitlist form counts as a lead; the contact form never does.
    var isWaitlist = /(^|\/)waitlist\.html$/.test(location.pathname) && !/(^|\/)es\/waitlist\.html$/.test(location.pathname);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!status) return;
      // A second submit while the first is still being sent is ignored.
      if (sending) return;
      if (honeypotFilled(form)) {
        status.dataset.state = "ok";
        status.textContent = "Thank you. Your message has been sent.";
        form.reset();
        return;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      clampSeatCount(form);
      var action = form.getAttribute("action");
      // The trap field (_gotcha) is sent through to Formspree, which ignores any submission where it is filled in.
      var data = new FormData(form);
      status.dataset.state = "";
      status.textContent = "Sending...";
      sending = true;
      fetch(action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("send-failed");
          status.dataset.state = "ok";
          status.textContent = "Thank you. Your message has been sent.";
          form.reset();
          if (isWaitlist) trackWaitlistLead("waitlist_en", "en");
        })
        .catch(function () {
          status.dataset.state = "err";
          status.textContent = "The form could not be sent just now. You can try again, or email info@civicascentai.com.";
        })
        .then(function () { sending = false; });
    });
  }

  function bindModulePractice() {
    var choices = document.querySelectorAll(".practice button.choice");
    var feedback = document.getElementById("practice-feedback");
    var verdict = document.getElementById("practice-verdict");
    if (!choices.length || !feedback || !verdict) return;
    choices.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var correct = btn.getAttribute("data-correct") === "true";
        choices.forEach(function (item) {
          item.setAttribute("aria-pressed", "false");
          item.classList.remove("correct", "wrong");
        });
        btn.setAttribute("aria-pressed", "true");
        btn.classList.add(correct ? "correct" : "wrong");
        if (!correct) {
          choices.forEach(function (item) {
            if (item.getAttribute("data-correct") === "true") item.classList.add("correct");
          });
        }
        verdict.textContent = correct
          ? "Yes: that is the best first choice."
          : "Not quite. Look at the highlighted answer below.";
        feedback.classList.add("show");
      });
    });
  }

  bindTextSize();
  bindTheme();
  bindPageAudio();
  bindPrint();
  document.querySelectorAll("form[data-cai-form]").forEach(bindForm);
  bindModulePractice();
  if (window.CAISiteConfig && window.CAISiteConfig.load) {
    window.CAISiteConfig.load();
  }
})();
