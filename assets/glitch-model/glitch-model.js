/*
 * CivicAscent AI — Multi-Instructor Class Engine ($0 static vanilla JS)
 * Reads instructors from window.CIVIC_INSTRUCTORS and curriculum from window.CIVIC_CLASSES.
 * Progress is stored in localStorage only (no account, no server).
 */
(function () {
  'use strict';

  var D = window.GLITCH_MODEL || {};
  var lang = D.lang === 'es' ? 'es' : 'en';
  var assetBase = D.assetBase || '';
  var INSTRUCTORS = window.CIVIC_INSTRUCTORS || {};
  var CLASSES = window.CIVIC_CLASSES || {};
  var course = CLASSES[lang] || { id: 'ai-essentials-1', instructorId: 'joseph', title: '', passPercent: 80, lessons: [] };
  var lessons = course.lessons || [];
  var synth = window.speechSynthesis || null;
  var STORAGE_KEY = 'civicascent_ai_class_v1';
  // HOLD: Keep certificates hidden and disabled until Kim gives explicit approval.
  var CERTIFICATE_ENABLED = false;

  var UI = lang === 'es' ? {
    play: 'Reproducir',
    pause: 'Pausar',
    replay: 'Repetir',
    mute: 'Silenciar',
    unmute: 'Activar voz',
    speedNormal: 'Velocidad: Normal',
    speedSlow: 'Velocidad: Lenta',
    voiceEn: 'Voz: EN',
    voiceEs: 'Voz: ES',
    help: 'Ayúdame',
    playStep: 'Escuchar paso',
    stepTeaching: 'Paso {n} de {t}',
    stepCheck: 'Comprobación {n} de {t}',
    stepQuiz: 'Prueba ({n} de {t})',
    stepResult: 'Resultado de la prueba',
    toCheck: 'Comprobar comprensión →',
    nextChunk: 'Siguiente paso →',
    startQuiz: 'Iniciar prueba de 5 preguntas (80% para aprobar) →',
    nextQuestion: 'Siguiente pregunta →',
    seeResult: 'Ver resultado de la prueba →',
    nextLesson: 'Siguiente lección →',
    goCert: 'Desbloquear mi certificado →',
    reviewLesson: 'Repasar lección',
    retakeQuiz: 'Repetir prueba',
    lessonOf: 'Lección {n} de {t}',
    passedCount: '{p} de {t} lecciones aprobadas',
    passedBadge: 'Aprobada ✓',
    quizPassMark: 'Mínimo para aprobar: 80% (4 de 5)',
    scorePassed: 'APROBADA',
    scoreRetry: 'NECESITA 80%',
    certLockedBadge: 'Bloqueado · {p} de {t} lecciones aprobadas',
    certUnlockedBadge: 'Desbloqueado · 5 de 5 lecciones aprobadas',
    certLockedMsg: 'Aprueba las {t} lecciones (80% o más en cada prueba) para desbloquear tu certificado. Progreso guardado solo en este dispositivo.',
    certUnlockedMsg: '¡Felicidades! Aprobaste las {t} lecciones. Escribe tu nombre abajo para imprimir o descargar tu certificado.',
    defaultName: 'Tu nombre aquí',
    completedOn: 'Completado el',
    zoomIn: 'Acercar',
    zoomOut: 'Restablecer',
    allFinishedLine: 'Completaste las 5 lecciones.',
    resultHelpPass: '¡Excelente! Haz clic en Siguiente lección para continuar.',
    resultHelpFail: 'Haz clic en Repasar lección para volver a escuchar los puntos clave, o en Repetir prueba cuando estés listo.',
    enterNameAlert: 'Escribe tu nombre completo primero para que aparezca en tu certificado.'
  } : {
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
    mute: 'Mute',
    unmute: 'Unmute',
    speedNormal: 'Speed: Normal',
    speedSlow: 'Speed: Slow',
    voiceEn: 'Voice: EN',
    voiceEs: 'Voice: ES',
    help: 'Help me',
    playStep: 'Listen to step',
    stepTeaching: 'Step {n} of {t}',
    stepCheck: 'Check {n} of {t}',
    stepQuiz: 'Quiz ({n} of {t})',
    stepResult: 'Quiz Result',
    toCheck: 'Check my understanding →',
    nextChunk: 'Next teaching step →',
    startQuiz: 'Start 5-question quiz (80% to pass) →',
    nextQuestion: 'Next question →',
    seeResult: 'See quiz result →',
    nextLesson: 'Next lesson →',
    goCert: 'Unlock your certificate →',
    reviewLesson: 'Review lesson',
    retakeQuiz: 'Retake quiz',
    lessonOf: 'Lesson {n} of {t}',
    passedCount: '{p} of {t} lessons passed',
    passedBadge: 'Passed ✓',
    quizPassMark: 'Pass mark: 80% (4 of 5)',
    scorePassed: 'PASSED',
    scoreRetry: 'NEED 80%',
    certLockedBadge: 'Locked · {p} of {t} lessons passed',
    certUnlockedBadge: 'Unlocked · 5 of 5 lessons passed',
    certLockedMsg: 'Pass all {t} lessons (80% or higher on each quiz) to unlock your certificate. Progress is saved only on this device.',
    certUnlockedMsg: 'Congratulations! You passed all {t} lessons. Type your name below to print or download your certificate.',
    defaultName: 'Your Name Here',
    completedOn: 'Completed',
    zoomIn: 'Zoom in',
    zoomOut: 'Reset zoom',
    allFinishedLine: 'You finished all 5 lessons.',
    resultHelpPass: 'Great job! Click Next lesson to continue.',
    resultHelpFail: 'Click Review lesson to hear the key points again, or click Retake quiz whenever you are ready.',
    enterNameAlert: 'Please type your full name first so it appears on your certificate.'
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function fmt(str, map) {
    return String(str).replace(new RegExp('\\{(\\w+)\\}', 'g'), function (_, k) {
      return map[k] !== undefined ? String(map[k]) : '';
    });
  }
  function resolveAsset(p) {
    if (!p) return '';
    if (p.indexOf('http://') === 0 || p.indexOf('https://') === 0 || p.indexOf('/') === 0 || p.indexOf('../') === 0) return p;
    return assetBase + p;
  }
  function getInstructor(lesson) {
    var id = (lesson && lesson.instructorId) || course.instructorId || 'joseph';
    var candidate = INSTRUCTORS[id];
    if (candidate && !candidate.artPending && candidate.avatar) {
      return candidate;
    }
    return INSTRUCTORS.joseph || {
      id: 'joseph',
      name: 'Joseph',
      role: { en: 'AI Instructor', es: 'Instructor de IA' },
      avatar: 'assets/teachers/joseph-3d-head.webp',
      poses: {},
      avatarAlt: { en: 'AI Instructor', es: 'Instructor de IA' },
      voice: {
        en: { lang: 'en-US', prefer: [], pitch: 1.0, rate: 0.96 },
        es: { lang: 'es-US', prefer: [], pitch: 1.0, rate: 0.96 }
      },
      intro: { en: '', es: '' },
      feedback: {
        en: { correctLead: 'Right!', wrongLead: 'Not quite.', retryPrompt: 'Try another answer.', hintLead: 'Hint:', quizPassLead: 'Passed!', quizFailLead: 'Try again.' },
        es: { correctLead: '¡Correcto!', wrongLead: 'Casi.', retryPrompt: 'Intenta otra respuesta.', hintLead: 'Pista:', quizPassLead: '¡Aprobaste!', quizFailLead: 'Intenta de nuevo.' }
      },
      certSignature: { en: 'AI Instructor, CivicAscent AI', es: 'Instructor de IA, CivicAscent AI' }
    };
  }
  function getPoseSrc(inst, poseName) {
    if (inst.poses && poseName && inst.poses[poseName]) return resolveAsset(inst.poses[poseName]);
    if (inst.poses && inst.poses.explain) return resolveAsset(inst.poses.explain);
    return resolveAsset(inst.avatar);
  }

  /* ---------- Sticky header menu drawer ---------- */
  var menuBtn = $('#menu-btn');
  var drawer = $('#nav-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      drawer.hidden = open;
    });
    $$('#nav-drawer a').forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }

  /* ---------- Subtle scroll reveal ---------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  }

  /* ---------- Progress (localStorage only, no account) ---------- */
  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (!parsed.passed || typeof parsed.passed !== 'object') parsed.passed = {};
          if (typeof parsed.learnerName !== 'string') parsed.learnerName = '';
          return parsed;
        }
      }
    } catch (e) {}
    return { passed: {}, learnerName: '' };
  }
  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
  }
  var progress = loadProgress();

  function passedCount() {
    var n = 0;
    for (var i = 0; i < lessons.length; i++) {
      if (progress.passed[lessons[i].id]) n++;
    }
    return n;
  }
  function allPassed() {
    return lessons.length > 0 && passedCount() === lessons.length;
  }

  /* ---------- Speech engine (reads voice, pitch, rate from instructor config) ---------- */
  var voiceLang = lang;
  var slowMode = false;
  var muted = false;
  var playing = false;
  var playToken = 0;
  var timer = null;

  function pickVoice(inst, vLang) {
    if (!synth) return null;
    var vs = synth.getVoices() || [];
    if (!vs.length) return null;
    var cfg = (inst.voice && inst.voice[vLang]) || { lang: vLang === 'es' ? 'es-US' : 'en-US', prefer: [] };
    var prefs = cfg.prefer || [];
    for (var i = 0; i < prefs.length; i++) {
      for (var j = 0; j < vs.length; j++) {
        if (vs[j].name && vs[j].name.toLowerCase().indexOf(prefs[i].toLowerCase()) !== -1) {
          return vs[j];
        }
      }
    }
    var re = vLang === 'es' ? /^es/i : /^en/i;
    var matching = vs.filter(function (v) { return re.test(v.lang); });
    if (vLang === 'es') {
      var lat = matching.filter(function (v) { return /es[-_](US|MX|419)/i.test(v.lang); });
      if (lat.length) return lat[0];
    } else {
      var us = matching.filter(function (v) { return /en[-_]US/i.test(v.lang); });
      if (us.length) return us[0];
    }
    return matching[0] || null;
  }
  if (synth && synth.onvoiceschanged !== undefined) {
    try { synth.addEventListener('voiceschanged', function () {}); } catch (e) {}
  }

  function stopSpeech() {
    playToken++;
    if (timer) { clearTimeout(timer); timer = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
  }

  function speakOnce(text, inst, onDone) {
    stopSpeech();
    var my = ++playToken;
    var done = function () {
      if (my !== playToken) return;
      if (typeof onDone === 'function') onDone();
    };
    var cfg = (inst.voice && inst.voice[voiceLang]) || { lang: voiceLang === 'es' ? 'es-US' : 'en-US', pitch: 1.0, rate: 0.96 };
    var baseRate = typeof cfg.rate === 'number' ? cfg.rate : 0.96;
    var rate = slowMode ? Math.max(0.7, Number((baseRate * 0.76).toFixed(2))) : baseRate;
    var fallbackMs = Math.max(2200, Math.round(text.length * (slowMode ? 76 : 55)));
    if (synth && !muted) {
      try {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = cfg.lang || (voiceLang === 'es' ? 'es-US' : 'en-US');
        var v = pickVoice(inst, voiceLang);
        if (v) u.voice = v;
        u.pitch = typeof cfg.pitch === 'number' ? cfg.pitch : 1.0;
        u.rate = rate;
        u.onend = done;
        u.onerror = function () { timer = setTimeout(done, fallbackMs); };
        synth.speak(u);
        timer = setTimeout(done, Math.max(fallbackMs + 4500, 9000));
        return;
      } catch (e) {}
    }
    timer = setTimeout(done, fallbackMs);
  }

  /* ---------- Classroom DOM references ---------- */
  var instAvatar = $('#inst-avatar');
  var instName = $('#inst-name');
  var instRole = $('#inst-role');
  var instIntro = $('#inst-intro');
  var progressFill = $('#course-progress-fill');
  var progressText = $('#course-progress-text');
  var completeBanner = $('#course-complete-banner');

  var stageBg = $('#stage-bg');
  var stageJoseph = $('#stage-joseph');
  var stageKicker = $('#stage-kicker');
  var stageCenterPlay = $('#stage-center-play');
  var stageSubs = $('#stage-subs');

  var btnPlay = $('#btn-play');
  var btnReplay = $('#btn-replay');
  var btnSpeed = $('#btn-speed');
  var btnVoiceLang = $('#btn-voice-lang');
  var btnMute = $('#btn-mute');
  var btnHelp = $('#btn-help');
  var helpPanel = $('#help-panel');

  var stepPills = $('#step-pills');
  var lessonPanel = $('#lesson-panel');
  var clipTitle = $('#clip-active-title');
  var clipDesc = $('#clip-active-desc');
  var clipLink = $('#clip-active-link');
  var clipCounter = $('#clip-counter');
  var btnPrev = $('#btn-prev');
  var btnNext = $('#btn-next');
  var plCards = $$('.playlist-card');

  /* ---------- Classroom state ---------- */
  var activeIdx = 0;
  var mode = 'chunk'; // 'chunk' | 'check' | 'quiz' | 'quizResult'
  var chunkIdx = 0;
  var lineIdx = 0;
  var checkPassed = {};
  var checkTriedWrong = {};
  var quizIdx = 0;
  var quizAnswers = [];
  var quizScore = 0;
  var helpOpen = false;

  function currentLesson() {
    return lessons[activeIdx] || lessons[0];
  }

  function renderInstructorBanner(lesson) {
    var inst = getInstructor(lesson);
    if (instAvatar) {
      instAvatar.src = resolveAsset(inst.avatar);
      instAvatar.alt = (inst.avatarAlt && inst.avatarAlt[lang]) || inst.name;
    }
    if (instName) instName.textContent = inst.name;
    if (instRole) instRole.textContent = (inst.role && inst.role[lang]) || '';
    if (instIntro) instIntro.textContent = (inst.intro && inst.intro[lang]) || '';
  }

  function renderProgressUI() {
    var p = passedCount();
    var t = lessons.length || 5;
    var pct = Math.round((p / t) * 100);
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = fmt(UI.passedCount, { p: p, t: t });
    if (completeBanner) {
      var doneAll = allPassed();
      completeBanner.hidden = !doneAll;
      completeBanner.textContent = doneAll ? UI.allFinishedLine : '';
    }

    plCards.forEach(function (btn, i) {
      var l = lessons[i];
      if (!l) return;
      var isPassed = !!progress.passed[l.id];
      btn.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
      btn.classList.toggle('is-passed', isPassed);
      var statusEl = btn.querySelector('.pl-dur');
      if (statusEl) {
        statusEl.textContent = isPassed ? UI.passedBadge : l.dur;
      }
    });

    renderCertificateUI();
  }

  function syncControls() {
    if (btnPlay) btnPlay.textContent = playing ? UI.pause : UI.play;
    if (stageCenterPlay) {
      stageCenterPlay.textContent = playing ? UI.pause : UI.playStep;
      stageCenterPlay.hidden = mode !== 'chunk';
    }
    if (btnMute) btnMute.textContent = muted ? UI.unmute : UI.mute;
    if (btnSpeed) {
      btnSpeed.textContent = slowMode ? UI.speedSlow : UI.speedNormal;
      btnSpeed.setAttribute('aria-pressed', slowMode ? 'true' : 'false');
    }
    if (btnVoiceLang) {
      btnVoiceLang.textContent = voiceLang === 'es' ? UI.voiceEs : UI.voiceEn;
    }
    if (btnHelp) {
      btnHelp.setAttribute('aria-expanded', helpOpen ? 'true' : 'false');
    }
  }

  function getCurrentHintText() {
    var l = currentLesson();
    if (!l) return '';
    if (mode === 'chunk') {
      var ch = l.chunks[chunkIdx];
      return ch ? ch.help : '';
    }
    if (mode === 'check') {
      var ck = l.chunks[chunkIdx] && l.chunks[chunkIdx].check;
      return ck ? ck.hint : '';
    }
    if (mode === 'quiz') {
      var q = l.quiz[quizIdx];
      return q ? q.hint : '';
    }
    var pct = Math.round((quizScore / l.quiz.length) * 100);
    return pct >= (course.passPercent || 80) ? UI.resultHelpPass : UI.resultHelpFail;
  }

  function renderHelpPanel(speakIt) {
    if (!helpPanel) return;
    if (!helpOpen) {
      helpPanel.hidden = true;
      helpPanel.innerHTML = '';
      syncControls();
      return;
    }
    var l = currentLesson();
    var inst = getInstructor(l);
    var fb = (inst.feedback && inst.feedback[lang]) || {};
    var hint = getCurrentHintText();
    helpPanel.hidden = false;
    helpPanel.innerHTML =
      '<div class="help-head"><strong>' + esc(fb.hintLead || (inst.name + ':')) + '</strong></div>' +
      '<p class="help-body">' + esc(hint) + '</p>';
    syncControls();
    if (speakIt && hint) {
      playing = false;
      syncControls();
      speakOnce(hint, inst);
    }
  }

  function renderStepPills() {
    if (!stepPills) return;
    var l = currentLesson();
    if (!l) return;
    var items = [
      { key: 'chunk-0', label: lang === 'es' ? '1. Lección' : '1. Teach', active: mode === 'chunk' && chunkIdx === 0, done: !!checkPassed[0] },
      { key: 'check-0', label: lang === 'es' ? '2. Comprobar' : '2. Check', active: mode === 'check' && chunkIdx === 0, done: !!checkPassed[0] },
      { key: 'chunk-1', label: lang === 'es' ? '3. Lección' : '3. Teach', active: mode === 'chunk' && chunkIdx === 1, done: !!checkPassed[1] },
      { key: 'check-1', label: lang === 'es' ? '4. Comprobar' : '4. Check', active: mode === 'check' && chunkIdx === 1, done: !!checkPassed[1] },
      { key: 'quiz', label: lang === 'es' ? '5. Prueba (80%)' : '5. Quiz (80%)', active: mode === 'quiz' || mode === 'quizResult', done: !!progress.passed[l.id] }
    ];
    stepPills.innerHTML = items.map(function (it) {
      var cls = 'step-pill' + (it.active ? ' is-active' : '') + (it.done ? ' is-done' : '');
      return '<span class="' + cls + '">' + (it.done ? '✓ ' : '') + esc(it.label) + '</span>';
    }).join('');
  }

  function renderSubs(lines, activeLine) {
    if (!stageSubs) return;
    var arr = lines || [];
    var idx = Math.max(0, Math.min(activeLine, arr.length - 1));
    var past = arr.slice(0, idx).join(' ');
    var cur = arr[idx] || '';
    stageSubs.innerHTML =
      (past ? '<span class="said">' + esc(past) + '</span> ' : '') +
      '<span class="cur">' + esc(cur) + '</span>';
  }

  function setStagePose(poseName) {
    var l = currentLesson();
    var inst = getInstructor(l);
    if (stageJoseph) {
      stageJoseph.src = getPoseSrc(inst, poseName || l.pose || 'explain');
      stageJoseph.alt = (inst.avatarAlt && inst.avatarAlt[lang]) || inst.name;
    }
  }

  function speakChunkLines() {
    var l = currentLesson();
    var ch = l && l.chunks[chunkIdx];
    if (!ch || mode !== 'chunk') return;
    var inst = getInstructor(l);
    renderSubs(ch.lines, lineIdx);
    if (!playing) return;
    if (lineIdx >= ch.lines.length) {
      playing = false;
      lineIdx = 0;
      renderSubs(ch.lines, 0);
      syncControls();
      return;
    }
    speakOnce(ch.lines[lineIdx], inst, function () {
      if (!playing || mode !== 'chunk') return;
      lineIdx++;
      if (lineIdx < ch.lines.length) {
        speakChunkLines();
      } else {
        playing = false;
        syncControls();
      }
    });
  }

  function renderChunkView(autoPlay) {
    mode = 'chunk';
    lineIdx = 0;
    helpOpen = false;
    stopSpeech();
    var l = currentLesson();
    var ch = l.chunks[chunkIdx];
    var inst = getInstructor(l);
    setStagePose(ch.pose || l.pose);
    if (stageKicker) {
      stageKicker.textContent = l.kicker + ' · ' + fmt(UI.stepTeaching, { n: chunkIdx + 1, t: l.chunks.length });
    }
    renderSubs(ch.lines, 0);
    renderStepPills();
    renderHelpPanel(false);

    if (lessonPanel) {
      lessonPanel.innerHTML =
        '<div class="panel-card">' +
          '<div class="panel-eyebrow">' + esc(inst.name) + ' · ' + esc(fmt(UI.stepTeaching, { n: chunkIdx + 1, t: l.chunks.length })) + '</div>' +
          '<h4 class="panel-title">' + esc(ch.title) + '</h4>' +
          '<div class="chunk-script">' +
            ch.lines.map(function (ln) { return '<p>' + esc(ln) + '</p>'; }).join('') +
          '</div>' +
          '<div class="panel-actions">' +
            '<button type="button" class="btn-pill" id="btn-to-check">' + esc(UI.toCheck) + '</button>' +
          '</div>' +
        '</div>';
      var toCheck = $('#btn-to-check', lessonPanel);
      if (toCheck) {
        toCheck.addEventListener('click', function () {
          renderCheckView();
        });
      }
    }

    playing = !!autoPlay;
    syncControls();
    if (playing) speakChunkLines();
  }

  function renderCheckView() {
    mode = 'check';
    playing = false;
    helpOpen = false;
    stopSpeech();
    var l = currentLesson();
    var ch = l.chunks[chunkIdx];
    var ck = ch.check;
    var inst = getInstructor(l);
    var fb = (inst.feedback && inst.feedback[lang]) || {};
    checkTriedWrong[chunkIdx] = checkTriedWrong[chunkIdx] || {};

    setStagePose('explain');
    if (stageKicker) {
      stageKicker.textContent = l.kicker + ' · ' + fmt(UI.stepCheck, { n: chunkIdx + 1, t: l.chunks.length });
    }
    renderSubs([ck.question], 0);
    renderStepPills();
    renderHelpPanel(false);
    syncControls();

    if (!lessonPanel) return;
    lessonPanel.innerHTML =
      '<div class="panel-card">' +
        '<div class="panel-eyebrow">' + esc(inst.name) + ' · ' + esc(fmt(UI.stepCheck, { n: chunkIdx + 1, t: l.chunks.length })) + '</div>' +
        '<h4 class="panel-title">' + esc(ck.question) + '</h4>' +
        '<div class="quiz-options" role="group" aria-label="' + esc(ck.question) + '">' +
          ck.options.map(function (opt, idx) {
            return '<button type="button" class="quiz-opt" data-opt="' + idx + '"><span class="opt-letter">' + String.fromCharCode(65 + idx) + '</span><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="feedback-box" id="check-feedback" aria-live="polite" hidden></div>' +
        '<div class="panel-actions" id="check-next-wrap" hidden></div>' +
      '</div>';

    var fbBox = $('#check-feedback', lessonPanel);
    var nextWrap = $('#check-next-wrap', lessonPanel);
    var opts = $$('.quiz-opt', lessonPanel);

    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-opt'), 10);
        if (idx === ck.answer) {
          checkPassed[chunkIdx] = true;
          btn.classList.add('is-correct');
          opts.forEach(function (b) { b.disabled = true; });
          setStagePose('thumbsup');
          var msg = (fb.correctLead || 'Right!') + ' ' + ck.rightWhy;
          if (fbBox) {
            fbBox.hidden = false;
            fbBox.className = 'feedback-box is-right';
            fbBox.innerHTML = '<strong>' + esc(fb.correctLead || 'Right!') + '</strong><p>' + esc(ck.rightWhy) + '</p>';
          }
          renderSubs([msg], 0);
          renderStepPills();
          speakOnce(msg, inst);
          if (nextWrap) {
            var isLastChunk = chunkIdx >= l.chunks.length - 1;
            nextWrap.hidden = false;
            nextWrap.innerHTML = '<button type="button" class="btn-pill" id="btn-after-check">' + esc(isLastChunk ? UI.startQuiz : UI.nextChunk) + '</button>';
            $('#btn-after-check', nextWrap).addEventListener('click', function () {
              if (isLastChunk) {
                startQuiz();
              } else {
                chunkIdx++;
                renderChunkView(false);
              }
            });
          }
        } else {
          btn.classList.add('is-wrong');
          btn.disabled = true;
          setStagePose('explain');
          var wrongMsg = (fb.wrongLead || 'Not quite.') + ' ' + ck.wrongWhy;
          if (fbBox) {
            fbBox.hidden = false;
            fbBox.className = 'feedback-box is-wrong';
            fbBox.innerHTML =
              '<strong>' + esc(fb.wrongLead || 'Not quite.') + '</strong>' +
              '<p>' + esc(ck.wrongWhy) + '</p>' +
              '<p class="retry-note">' + esc(fb.retryPrompt || '') + '</p>';
          }
          renderSubs([wrongMsg], 0);
          speakOnce(wrongMsg, inst);
        }
      });
    });
  }

  function startQuiz() {
    mode = 'quiz';
    quizIdx = 0;
    quizAnswers = [];
    quizScore = 0;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    playing = false;
    helpOpen = false;
    stopSpeech();
    var l = currentLesson();
    var q = l.quiz[quizIdx];
    var inst = getInstructor(l);
    var fb = (inst.feedback && inst.feedback[lang]) || {};
    var totalQ = l.quiz.length;

    setStagePose('explain');
    if (stageKicker) {
      stageKicker.textContent = l.kicker + ' · ' + fmt(UI.stepQuiz, { n: quizIdx + 1, t: totalQ });
    }
    renderSubs([q.q], 0);
    renderStepPills();
    renderHelpPanel(false);
    syncControls();

    if (!lessonPanel) return;
    lessonPanel.innerHTML =
      '<div class="panel-card">' +
        '<div class="panel-eyebrow">' + esc(fmt(UI.stepQuiz, { n: quizIdx + 1, t: totalQ })) + ' · ' + esc(UI.quizPassMark) + '</div>' +
        '<h4 class="panel-title">' + esc(q.q) + '</h4>' +
        '<div class="quiz-options" role="group" aria-label="' + esc(q.q) + '">' +
          q.options.map(function (opt, idx) {
            return '<button type="button" class="quiz-opt" data-opt="' + idx + '"><span class="opt-letter">' + String.fromCharCode(65 + idx) + '</span><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="feedback-box" id="quiz-feedback" aria-live="polite" hidden></div>' +
        '<div class="panel-actions" id="quiz-next-wrap" hidden></div>' +
      '</div>';

    var fbBox = $('#quiz-feedback', lessonPanel);
    var nextWrap = $('#quiz-next-wrap', lessonPanel);
    var opts = $$('.quiz-opt', lessonPanel);

    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-opt'), 10);
        var isRight = idx === q.answer;
        quizAnswers[quizIdx] = idx;
        if (isRight) quizScore++;
        opts.forEach(function (b, bi) {
          b.disabled = true;
          if (bi === q.answer) b.classList.add('is-correct');
          else if (bi === idx && !isRight) b.classList.add('is-wrong');
        });
        setStagePose(isRight ? 'thumbsup' : 'explain');
        var lead = isRight ? (fb.correctLead || 'Right!') : (fb.wrongLead || 'Not quite.');
        var fullMsg = lead + ' ' + q.explain;
        if (fbBox) {
          fbBox.hidden = false;
          fbBox.className = 'feedback-box ' + (isRight ? 'is-right' : 'is-wrong');
          fbBox.innerHTML = '<strong>' + esc(lead) + '</strong><p>' + esc(q.explain) + '</p>';
        }
        renderSubs([fullMsg], 0);
        speakOnce(fullMsg, inst);
        if (nextWrap) {
          var isLast = quizIdx >= totalQ - 1;
          nextWrap.hidden = false;
          nextWrap.innerHTML = '<button type="button" class="btn-pill" id="btn-quiz-next">' + esc(isLast ? UI.seeResult : UI.nextQuestion) + '</button>';
          $('#btn-quiz-next', nextWrap).addEventListener('click', function () {
            if (isLast) {
              renderQuizResult();
            } else {
              quizIdx++;
              renderQuizQuestion();
            }
          });
        }
      });
    });
  }

  function renderQuizResult() {
    mode = 'quizResult';
    playing = false;
    helpOpen = false;
    stopSpeech();
    var l = currentLesson();
    var inst = getInstructor(l);
    var fb = (inst.feedback && inst.feedback[lang]) || {};
    var totalQ = l.quiz.length;
    var pct = Math.round((quizScore / totalQ) * 100);
    var passMark = course.passPercent || 80;
    var passed = pct >= passMark;

    if (passed) {
      progress.passed[l.id] = { score: quizScore, total: totalQ, pct: pct, at: new Date().toISOString() };
      saveProgress();
    }

    setStagePose(passed ? 'thumbsup' : 'explain');
    if (stageKicker) stageKicker.textContent = l.kicker + ' · ' + UI.stepResult;
    var lead = passed ? (fb.quizPassLead || 'Passed!') : (fb.quizFailLead || 'Try again.');
    renderSubs([lead + ' (' + quizScore + '/' + totalQ + ', ' + pct + '%)'], 0);
    renderStepPills();
    renderProgressUI();
    renderHelpPanel(false);
    syncControls();
    speakOnce(lead, inst);

    if (!lessonPanel) return;
    var hasNext = activeIdx < lessons.length - 1;
    var unlocked = allPassed();
    var primaryBtn = '';
    if (passed && unlocked && CERTIFICATE_ENABLED) {
      primaryBtn = '<button type="button" class="btn-pill" id="btn-go-cert">' + esc(UI.goCert) + '</button>';
    } else if (passed && hasNext) {
      primaryBtn = '<button type="button" class="btn-pill" id="btn-next-lesson">' + esc(UI.nextLesson) + '</button>';
    }
    var finishNote = (passed && unlocked && !CERTIFICATE_ENABLED)
      ? '<p class="finish-plain-line" id="finish-plain-line">' + esc(UI.allFinishedLine) + '</p>'
      : '';
    lessonPanel.innerHTML =
      '<div class="panel-card quiz-result-card ' + (passed ? 'is-pass' : 'is-fail') + '">' +
        '<div class="result-badge">' + esc(passed ? UI.scorePassed : UI.scoreRetry) + ' · ' + quizScore + ' / ' + totalQ + ' (' + pct + '%)</div>' +
        '<h4 class="panel-title">' + esc(lead) + '</h4>' +
        finishNote +
        '<p class="result-note">' + esc(UI.quizPassMark) + '</p>' +
        '<div class="panel-actions">' +
          primaryBtn +
          '<button type="button" class="ctrl-btn" id="btn-retake-quiz">' + esc(UI.retakeQuiz) + '</button>' +
          '<button type="button" class="ctrl-btn" id="btn-review-lesson">' + esc(UI.reviewLesson) + '</button>' +
        '</div>' +
      '</div>';

    var goCertBtn = $('#btn-go-cert', lessonPanel);
    if (goCertBtn) {
      goCertBtn.addEventListener('click', function () {
        var certSec = $('#certificate');
        if (certSec) certSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var nameInput = $('#cert-name-input');
        if (nameInput && !nameInput.disabled) nameInput.focus();
      });
    }
    var nextLessonBtn = $('#btn-next-lesson', lessonPanel);
    if (nextLessonBtn) {
      nextLessonBtn.addEventListener('click', function () {
        loadLesson(activeIdx + 1, false);
      });
    }
    var retakeBtn = $('#btn-retake-quiz', lessonPanel);
    if (retakeBtn) retakeBtn.addEventListener('click', startQuiz);
    var reviewBtn = $('#btn-review-lesson', lessonPanel);
    if (reviewBtn) reviewBtn.addEventListener('click', function () { chunkIdx = 0; renderChunkView(false); });
  }

  function loadLesson(idx, autoPlay) {
    if (!lessons.length) return;
    activeIdx = (idx + lessons.length) % lessons.length;
    chunkIdx = 0;
    lineIdx = 0;
    checkPassed = {};
    checkTriedWrong = {};
    helpOpen = false;
    stopSpeech();

    var l = currentLesson();
    renderInstructorBanner(l);
    if (stageBg) stageBg.src = resolveAsset(l.bg);
    if (clipTitle) clipTitle.textContent = l.title;
    if (clipDesc) clipDesc.textContent = l.desc;
    if (clipLink) { clipLink.href = l.href; clipLink.textContent = l.linkLabel; }
    if (clipCounter) {
      clipCounter.textContent = fmt(UI.lessonOf, { n: activeIdx + 1, t: lessons.length });
    }
    renderProgressUI();
    renderChunkView(autoPlay);
  }

  /* ---------- Controls wiring ---------- */
  function togglePlay() {
    var l = currentLesson();
    var inst = getInstructor(l);
    if (mode === 'chunk') {
      if (playing) {
        playing = false;
        stopSpeech();
        syncControls();
      } else {
        playing = true;
        syncControls();
        speakChunkLines();
      }
      return;
    }
    // Outside teaching chunk, Play reads the active question or result aloud
    var text = stageSubs ? stageSubs.textContent : '';
    if (text) speakOnce(text, inst);
  }

  if (btnPlay) btnPlay.addEventListener('click', togglePlay);
  if (stageCenterPlay) stageCenterPlay.addEventListener('click', togglePlay);
  if (btnReplay) {
    btnReplay.addEventListener('click', function () {
      if (mode === 'chunk') {
        lineIdx = 0;
        playing = true;
        syncControls();
        speakChunkLines();
      } else {
        var text = stageSubs ? stageSubs.textContent : '';
        if (text) speakOnce(text, getInstructor(currentLesson()));
      }
    });
  }
  if (btnMute) {
    btnMute.addEventListener('click', function () {
      muted = !muted;
      syncControls();
      if (muted) stopSpeech();
      else if (playing && mode === 'chunk') speakChunkLines();
    });
  }
  if (btnSpeed) {
    btnSpeed.addEventListener('click', function () {
      slowMode = !slowMode;
      syncControls();
      if (playing && mode === 'chunk') speakChunkLines();
    });
  }
  if (btnVoiceLang) {
    btnVoiceLang.addEventListener('click', function () {
      voiceLang = voiceLang === 'en' ? 'es' : 'en';
      syncControls();
      if (playing && mode === 'chunk') speakChunkLines();
    });
  }
  if (btnHelp) {
    btnHelp.addEventListener('click', function () {
      helpOpen = !helpOpen;
      renderHelpPanel(helpOpen);
    });
  }
  if (btnPrev) btnPrev.addEventListener('click', function () { loadLesson(activeIdx - 1, false); });
  if (btnNext) btnNext.addEventListener('click', function () { loadLesson(activeIdx + 1, false); });

  plCards.forEach(function (btn, i) {
    btn.addEventListener('click', function () { loadLesson(i, false); });
  });

  $$('[data-play-clip]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-play-clip') || '0', 10);
      loadLesson(isNaN(idx) ? 0 : idx, true);
      var lab = $('#lab');
      if (lab) lab.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- Certificate (locked until all 5 lessons passed, reads instructor config) ---------- */
  var certStatusBadge = $('#cert-status-badge');
  var certLockMsg = $('#cert-lock-msg');
  var certNameInput = $('#cert-name-input');
  var btnPrintCert = $('#btn-print-cert');
  var btnDownloadCert = $('#btn-download-cert');
  var certNameDisplays = $$('.cert-live-name');
  var certDateDisplays = $$('.cert-live-date');
  var certSigDisplays = $$('.cert-live-sig');
  var certAvatars = $$('.cert-inst-avatar');
  var certSection = $('#certificate');
  var certFrame = $('#cert-frame');

  function formattedToday() {
    try {
      return new Date().toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      });
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function renderCertificateUI() {
    if (!CERTIFICATE_ENABLED) {
      if (certSection) certSection.hidden = true;
      if (certNameInput) certNameInput.disabled = true;
      if (btnPrintCert) btnPrintCert.disabled = true;
      if (btnDownloadCert) btnDownloadCert.disabled = true;
      return;
    }
    if (certSection) certSection.hidden = false;
    var unlocked = allPassed();
    var p = passedCount();
    var t = lessons.length || 5;
    var inst = getInstructor(lessons[0]);
    var sigText = (inst.certSignature && inst.certSignature[lang]) || inst.name;
    var displayName = (progress.learnerName && progress.learnerName.trim()) || UI.defaultName;
    var dateText = unlocked ? (UI.completedOn + ' ' + formattedToday()) : fmt(UI.certLockedBadge, { p: p, t: t });

    if (certFrame) certFrame.classList.toggle('is-locked', !unlocked);
    if (certStatusBadge) {
      certStatusBadge.textContent = unlocked ? UI.certUnlockedBadge : fmt(UI.certLockedBadge, { p: p, t: t });
      certStatusBadge.className = 'cert-status-badge ' + (unlocked ? 'is-unlocked' : 'is-locked');
    }
    if (certLockMsg) {
      certLockMsg.textContent = unlocked ? fmt(UI.certUnlockedMsg, { t: t }) : fmt(UI.certLockedMsg, { t: t });
    }
    if (certNameInput) {
      certNameInput.disabled = !unlocked;
      if (certNameInput.value !== progress.learnerName) {
        certNameInput.value = progress.learnerName || '';
      }
    }
    if (btnPrintCert) btnPrintCert.disabled = !unlocked;
    if (btnDownloadCert) btnDownloadCert.disabled = !unlocked;

    certNameDisplays.forEach(function (el) { el.textContent = displayName; });
    certDateDisplays.forEach(function (el) { el.textContent = dateText; });
    certSigDisplays.forEach(function (el) { el.textContent = sigText; });
    certAvatars.forEach(function (img) {
      img.src = resolveAsset(inst.avatar);
      img.alt = (inst.avatarAlt && inst.avatarAlt[lang]) || inst.name;
    });
  }

  if (certNameInput) {
    certNameInput.addEventListener('input', function () {
      progress.learnerName = certNameInput.value;
      saveProgress();
      var displayName = (progress.learnerName && progress.learnerName.trim()) || UI.defaultName;
      certNameDisplays.forEach(function (el) { el.textContent = displayName; });
    });
  }

  if (btnPrintCert) {
    btnPrintCert.addEventListener('click', function () {
      if (!CERTIFICATE_ENABLED || !allPassed()) return;
      if (!progress.learnerName || !progress.learnerName.trim()) {
        if (certNameInput) certNameInput.focus();
      }
      window.print();
    });
  }

  function downloadCertificatePng() {
    if (!CERTIFICATE_ENABLED || !allPassed()) return;
    var learner = (progress.learnerName && progress.learnerName.trim()) || UI.defaultName;
    var inst = getInstructor(lessons[0]);
    var sigText = (inst.certSignature && inst.certSignature[lang]) || inst.name;

    var canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1100;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FBF7F2';
    ctx.fillRect(0, 0, 1600, 1100);

    // Borders
    ctx.strokeStyle = '#2A1810';
    ctx.lineWidth = 10;
    ctx.strokeRect(42, 42, 1516, 1016);
    ctx.strokeStyle = '#B85124';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 1472, 972);

    ctx.textAlign = 'center';

    // Org
    ctx.fillStyle = '#B85124';
    ctx.font = 'bold 28px Inter, system-ui, sans-serif';
    ctx.fillText('CIVICASCENT AI · 501(C)(3) NONPROFIT · EIN 42-5300126', 800, 160);

    // Title
    ctx.fillStyle = '#2A1810';
    ctx.font = 'bold 58px Georgia, serif';
    ctx.fillText(lang === 'es' ? 'Certificado de Finalización' : 'Certificate of Completion', 800, 255);

    ctx.fillStyle = '#5C4537';
    ctx.font = '26px Inter, system-ui, sans-serif';
    ctx.fillText(lang === 'es' ? 'Otorgado a' : 'Awarded to', 800, 340);

    // Learner name
    ctx.fillStyle = '#2A1810';
    ctx.font = 'italic bold 76px Georgia, serif';
    ctx.fillText(learner, 800, 445);

    // Copper underline
    ctx.strokeStyle = '#B85124';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(420, 478);
    ctx.lineTo(1180, 478);
    ctx.stroke();

    // Course details
    ctx.fillStyle = '#2A1810';
    ctx.font = 'bold 34px Inter, system-ui, sans-serif';
    ctx.fillText(course.title || 'Level 1: Everyday AI Essentials', 800, 560);

    ctx.fillStyle = '#5C4537';
    ctx.font = '25px Inter, system-ui, sans-serif';
    ctx.fillText(
      lang === 'es'
        ? 'Completó las 5 lecciones con 80% o más en cada prueba'
        : 'Completed all 5 lessons with 80% or higher on every lesson quiz',
      800,
      615
    );

    // Date & Signature
    ctx.fillStyle = '#2A1810';
    ctx.font = 'bold 26px Inter, system-ui, sans-serif';
    ctx.fillText(UI.completedOn + ': ' + formattedToday(), 800, 740);

    ctx.fillStyle = '#B85124';
    ctx.font = 'italic bold 32px Georgia, serif';
    ctx.fillText(sigText, 800, 845);

    ctx.fillStyle = '#6B5344';
    ctx.font = '22px Inter, system-ui, sans-serif';
    ctx.fillText('civicascentai.com · 100% Free Community AI Education', 800, 955);

    var a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'CivicAscent-AI-Certificate.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  if (btnDownloadCert) {
    btnDownloadCert.addEventListener('click', downloadCertificatePng);
  }

  /* ---------- Certificate lightbox modal ---------- */
  var certBtn = $('#open-cert-modal');
  var certModal = $('#cert-modal');
  var certClose = $('#close-cert-modal');
  var certZoom = $('#zoom-cert-modal');
  var certBody = $('#cert-modal-body');
  if (certBtn && certModal) {
    certBtn.addEventListener('click', function () {
      if (typeof certModal.showModal === 'function') certModal.showModal();
      else certModal.setAttribute('open', '');
    });
  }
  if (certClose && certModal) {
    certClose.addEventListener('click', function () {
      if (typeof certModal.close === 'function') certModal.close();
      else certModal.removeAttribute('open');
    });
  }
  if (certZoom && certBody) {
    certZoom.addEventListener('click', function () {
      var z = certBody.classList.toggle('zoomed');
      certZoom.textContent = z ? UI.zoomOut : UI.zoomIn;
    });
  }

  /* ---------- Initialize ---------- */
  if (lessons.length) {
    loadLesson(0, false);
  } else {
    renderCertificateUI();
  }

  /* ---------- Hallway Walk — Door-by-Door Teacher Rooms ---------- */
  var hallwayOrder = ['joseph', 'delgado', 'whitfield', 'rivera', 'brooks', 'carter'];
  var hallwayWalkEl = $('#hallway-walk');
  var hallwayPrev = $('#hallway-prev');
  var hallwayNext = $('#hallway-next');
  var hallwayStatus = $('#hallway-status');
  var hallwayDots = $$('.hallway-dot');
  var roomSpotImg = $('#room-spot-scene');
  var roomSpotPortrait = $('#room-spot-portrait');
  var roomSpotName = $('#room-spot-name');
  var roomSpotRoom = $('#room-spot-room');
  var roomSpotIntro = $('#room-spot-intro');
  var roomSpotCta = $('#room-spot-cta');
  var roomSpotSpeak = $('#room-spot-speak');
  var activeDoorIndex = 0;

  function showDoor(index) {
    var total = hallwayOrder.length;
    activeDoorIndex = ((index % total) + total) % total;
    var id = hallwayOrder[activeDoorIndex];
    var inst = INSTRUCTORS[id];
    if (!inst || inst.artPending) return;

    var roomLabel = (inst.room && inst.room[lang]) || '';
    if (hallwayStatus) {
      hallwayStatus.textContent = (lang === 'es'
        ? ('Puerta ' + (activeDoorIndex + 1) + ' de ' + total)
        : ('Door ' + (activeDoorIndex + 1) + ' of ' + total)) + (roomLabel ? (' · ' + roomLabel) : '');
    }
    hallwayDots.forEach(function (dot, idx) {
      if (idx === activeDoorIndex) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    if (roomSpotImg && inst.scene) {
      roomSpotImg.src = resolveAsset(inst.scene);
      if (inst.scene2x) roomSpotImg.srcset = resolveAsset(inst.scene) + ' 1x, ' + resolveAsset(inst.scene2x) + ' 2x';
      roomSpotImg.alt = roomLabel || inst.name;
    }
    if (roomSpotPortrait && inst.portrait) {
      roomSpotPortrait.src = resolveAsset(inst.portrait);
      if (inst.portrait2x) roomSpotPortrait.srcset = resolveAsset(inst.portrait) + ' 1x, ' + resolveAsset(inst.portrait2x) + ' 2x';
      roomSpotPortrait.alt = (inst.avatarAlt && inst.avatarAlt[lang]) || inst.name;
    }
    if (roomSpotName) roomSpotName.textContent = inst.name;
    if (roomSpotRoom) roomSpotRoom.textContent = roomLabel;
    if (roomSpotIntro) roomSpotIntro.textContent = (inst.intro && inst.intro[lang]) || '';
    if (roomSpotCta) {
      if (inst.jumpsToLab) {
        roomSpotCta.setAttribute('href', '#lab');
      } else {
        roomSpotCta.setAttribute('href', (inst.roomHref && inst.roomHref[lang]) || '#lab');
      }
      roomSpotCta.textContent = (lang === 'es' ? 'Entrar al salón' : 'Enter room') + ' →';
    }
  }

  if (hallwayWalkEl) {
    if (hallwayPrev) {
      hallwayPrev.addEventListener('click', function () { showDoor(activeDoorIndex - 1); });
    }
    if (hallwayNext) {
      hallwayNext.addEventListener('click', function () { showDoor(activeDoorIndex + 1); });
    }
    hallwayDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-door-index'), 10);
        if (!isNaN(idx)) showDoor(idx);
      });
    });
    hallwayWalkEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); showDoor(activeDoorIndex + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); showDoor(activeDoorIndex - 1); }
    });
    var swipeStartX = null;
    var swipeStartY = null;
    hallwayWalkEl.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) {
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
      }
    }, { passive: true });
    hallwayWalkEl.addEventListener('touchend', function (e) {
      if (swipeStartX === null || !e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - swipeStartX;
      var dy = e.changedTouches[0].clientY - swipeStartY;
      swipeStartX = null;
      swipeStartY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) showDoor(activeDoorIndex + 1);
        else showDoor(activeDoorIndex - 1);
      }
    }, { passive: true });

    showDoor(0);
  }

  if (roomSpotSpeak) {
    roomSpotSpeak.addEventListener('click', function () {
      var inst = INSTRUCTORS[hallwayOrder[activeDoorIndex]];
      if (!inst || !inst.intro || !inst.intro[lang]) return;
      if (typeof speakLine === 'function') {
        speakLine(inst.intro[lang], inst);
      } else if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(inst.intro[lang]);
          u.lang = lang === 'es' ? 'es-US' : 'en-US';
          window.speechSynthesis.speak(u);
        } catch (e) {}
      }
    });
  }

})();
