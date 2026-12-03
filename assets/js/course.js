(function () {
  "use strict";

  var cards = document.querySelectorAll("[data-lesson-card]");
  var audio = document.getElementById("lesson-audio");
  var title = document.getElementById("lesson-title");
  var transcript = document.getElementById("lesson-transcript");
  var state = document.getElementById("lesson-audio-state");
  var speedButtons = document.querySelectorAll("[data-speed]");
  if (!cards.length || !audio || !title || !transcript || !state) return;

  var lessons = {};
  document.querySelectorAll("[data-lesson-source]").forEach(function (el) {
    lessons[el.getAttribute("data-lesson-source")] = {
      title: el.getAttribute("data-lesson-title") || "",
      src: el.getAttribute("data-lesson-src") || "",
      text: el.textContent
    };
  });

  function setState(text) {
    state.textContent = text;
  }

  function markCard(id) {
    cards.forEach(function (card) {
      var on = card.getAttribute("data-lesson-card") === id;
      card.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function openLesson(id, fromHash) {
    var lesson = lessons[id];
    if (!lesson) return;
    markCard(id);
    title.textContent = lesson.title;
    transcript.textContent = lesson.text;
    audio.pause();
    audio.removeAttribute("src");
    if (lesson.src) {
      audio.src = lesson.src;
      audio.load();
      setState("Audio: ready");
      audio.hidden = false;
    } else {
      audio.removeAttribute("src");
      audio.load();
      audio.hidden = true;
      setState("Audio is not available for this lesson yet.");
    }
    if (!fromHash) {
      if (history.replaceState) history.replaceState(null, "", "#listen");
      var player = document.getElementById("listen");
      if (player) player.scrollIntoView({ block: "start" });
    }
  }

  audio.addEventListener("error", function () {
    if (!audio.getAttribute("src")) return;
    setState("Audio is not available for this lesson yet.");
  });
  audio.addEventListener("play", function () { setState("Audio: playing"); });
  audio.addEventListener("pause", function () {
    if (audio.currentTime && audio.duration && audio.currentTime < audio.duration) setState("Audio: stopped");
    else setState("Audio: ready");
  });
  audio.addEventListener("ended", function () { setState("Audio: ready"); });

  speedButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var rate = parseFloat(btn.getAttribute("data-speed"), 10);
      if (!rate) return;
      audio.playbackRate = rate;
      speedButtons.forEach(function (item) {
        item.setAttribute("aria-pressed", item === btn ? "true" : "false");
      });
    });
  });

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      openLesson(card.getAttribute("data-lesson-card"), false);
    });
  });

  var initial = "1";
  var hash = (location.hash || "").replace("#", "");
  if (hash && lessons[hash]) initial = hash;
  openLesson(initial, true);
})();
