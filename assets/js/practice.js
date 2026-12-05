(function () {
  "use strict";

  var buttons = document.querySelectorAll("[data-station-tab]");
  var stations = {
    prompt: document.getElementById("station-prompt"),
    facts: document.getElementById("station-facts"),
    privacy: document.getElementById("station-privacy")
  };
  if (!buttons.length || !stations.prompt) return;

  function openStation(name) {
    Object.keys(stations).forEach(function (key) {
      if (!stations[key]) return;
      stations[key].hidden = key !== name;
    });
    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-station-tab") === name;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var heading = stations[name] && stations[name].querySelector("h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openStation(btn.getAttribute("data-station-tab"));
    });
  });

  var samples = {
    everyday: {
      goal: "Draft a short reminder for a fictional community AI workshop.",
      context: "The example workshop is at Maple Learning Room next Friday at 2 PM; these details are fictional.",
      limits: "Use welcoming plain language, avoid promises and personal information, and mark the date for confirmation.",
      format: "Write an accessible reminder in four short sentences."
    },
    workplace: {
      goal: "Create an introductory training plan for an imaginary office team.",
      context: "Five fictional employees have 30 minutes to learn safe uses of AI in workplace writing.",
      limits: "Include a verification step. Do not ask for customer data or confidential documents.",
      format: "Make a three-part plan with an estimated number of minutes for each part."
    },
    veterans: {
      goal: "Draft a general checklist for researching veteran education benefits.",
      context: "This is for a fictional learner who wants to identify trustworthy official resources.",
      limits: "Do not invent benefit eligibility, promise approval, or request service records. Ask the learner to verify with the official agency.",
      format: "Provide five plain-language research questions and a reminder to confirm answers with official sources."
    }
  };

  var keys = ["goal", "context", "limits", "format"];
  var boxes = {};
  keys.forEach(function (key) { boxes[key] = document.getElementById("prompt-" + key); });
  var output = document.getElementById("prompt-output");
  var feedback = document.getElementById("prompt-feedback");
  var copyBtn = document.getElementById("copy-prompt");
  var resultRegion = document.getElementById("prompt-result") || output;
  if (!output || !feedback || !copyBtn) return;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function revealResult() {
    if (!resultRegion) return;
    resultRegion.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
    if (typeof resultRegion.focus === "function") {
      try {
        resultRegion.focus({ preventScroll: true });
      } catch (err) {
        resultRegion.focus();
      }
    }
  }

  function resetOutput() {
    output.textContent = "Your practice prompt will appear here.";
    copyBtn.disabled = true;
    copyBtn.setAttribute("aria-disabled", "true");
  }

  function sayBuildFirst() {
    if (copyBtn.disabled) feedback.textContent = "Build a prompt first.";
  }

  document.getElementById("load-example").addEventListener("click", function () {
    var key = document.getElementById("practice-scenario").value;
    var example = samples[key];
    if (!example) return;
    keys.forEach(function (item) { boxes[item].value = example[item]; });
    resetOutput();
    feedback.textContent = "Example loaded. Review it, change any part, then build your prompt.";
  });

  document.getElementById("build-prompt").addEventListener("click", function () {
    var entries = keys.map(function (key) { return boxes[key].value.trim(); });
    var missing = keys.filter(function (key, i) { return !entries[i]; });
    if (missing.length) {
      resetOutput();
      feedback.textContent = "Add the missing parts before building your practice prompt.";
      boxes[missing[0]].focus();
      return;
    }
    var headings = ["My goal", "Useful context", "Limits", "The kind of answer I want"];
    output.textContent = entries.map(function (entry, i) { return headings[i] + ":\n" + entry; }).join("\n\n");
    copyBtn.disabled = false;
    copyBtn.removeAttribute("aria-disabled");
    feedback.textContent = "Your practice prompt is ready. You still need to verify any facts when using a real AI tool.";
    revealResult();
  });

  document.getElementById("reset-prompt").addEventListener("click", function () {
    keys.forEach(function (key) { boxes[key].value = ""; });
    resetOutput();
    feedback.textContent = "The boxes are cleared. Nothing was sent or saved.";
    boxes.goal.focus();
  });

  copyBtn.addEventListener("click", function () {
    if (copyBtn.disabled) {
      sayBuildFirst();
      return;
    }
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      feedback.textContent = "Clipboard access is unavailable. Select the assembled prompt and copy it manually.";
      resultRegion.focus();
      return;
    }
    navigator.clipboard.writeText(output.textContent).then(function () {
      feedback.textContent = "Practice prompt copied. Share it only with a tool you trust, and never add private information.";
    }).catch(function () {
      feedback.textContent = "Clipboard access is unavailable. Select the assembled prompt and copy it manually.";
    });
  });

  document.getElementById("check-facts").addEventListener("click", function () {
    var timeChecked = document.getElementById("verify-time").checked;
    var placeChecked = document.getElementById("verify-place").checked;
    var costChecked = document.getElementById("verify-cost").checked;
    var status = document.getElementById("verify-feedback");
    var correct = timeChecked && !placeChecked && costChecked;
    status.dataset.state = correct ? "ok" : "err";
    status.textContent = correct
      ? "Correct. The example changed Friday at 2 PM to Thursday at 3 PM and changed free admission to a fee. East Hall was accurate. Always compare claims with the original source."
      : "Not quite. Check the day and time and the fee against the original notice. The location matches. This is only a made-up example.";
  });

  document.getElementById("check-privacy").addEventListener("click", function () {
    var fictional = document.getElementById("privacy-fictional").checked;
    var password = document.getElementById("privacy-password").checked;
    var medical = document.getElementById("privacy-medical").checked;
    var goal = document.getElementById("privacy-goal").checked;
    var status = document.getElementById("privacy-feedback");
    var correct = fictional && goal && !password && !medical;
    status.dataset.state = correct ? "ok" : "err";
    status.textContent = correct
      ? "Correct. Made-up names and general learning goals are suitable for practice. Never share a real password or private medical record."
      : "Not quite. Choose only made-up details and general learning goals. Leave out actual passwords and private documents.";
  });

  openStation("prompt");
  resetOutput();
})();
