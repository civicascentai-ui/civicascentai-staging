/*
 * CivicAscent AI — Option A Lesson 1: Spot the AI Mistake ($0 static client-side)
 * Beat-by-beat flow: Full-screen Mr. Joseph intro -> Lesson Plan -> Teach (Real vs AI flyer) -> Check -> Interactive Practice -> Ask Joseph Q&A -> 80% Quiz.
 * Mr. Joseph speaks ONLY through pre-rendered male media: per-line lip-sync MP4 (assets/video/lesson1/<lang>/<id>.mp4)
 * with the male voice baked in, falling back to the matching male MP3 (assets/audio/lesson1/<lang>/<id>.mp3) + poster still.
 * No browser speech synthesis is used anywhere. CERTIFICATE_ENABLED = false.
 */
(function () {
  'use strict';

  var CERTIFICATE_ENABLED = false;
  var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';

  var CONTENT = {
    en: {
      tapToHear: '▶ Tap to hear Mr. Joseph',
      tapSub: 'Hello — I’m Mr. Joseph. Tap below to hear your Lesson 1 welcome.',
      pause: 'Pause',
      resume: 'Resume',
      mute: 'Mute',
      unmute: 'Unmute',
      startPlan: 'Start Lesson Plan',
      introBeats: [
        'Hello, I am Mr. Joseph, your AI instructor here at CivicAscent AI.',
        'In Lesson 1, Spot the AI Mistake, we compare a real community flyer side by side with an AI-made copy. You will see how AI can sound confident while getting key details wrong, and how to catch every mistake before you trust or share it.',
        'Our goal is simple: check every detail against the real source, catch all three mistakes in practice, and pass the five-question quiz at 80% or higher.'
      ],
      teachBeats: [
        { text: 'Look at these two flyers side by side. On the left is the real community flyer: Friday, 2 PM, East Hall, Free.', hl: null },
        { text: 'Now check the AI flyer on the right. First mistake: the AI changed the day from Friday to Thursday.', hl: 'day' },
        { text: 'Second mistake: the AI moved the time from 2 PM to 3 PM. Third mistake: it changed Free to $15.', hl: 'time-price' },
        { text: 'Notice that East Hall stayed right! That is why AI mistakes are tricky — one true detail can make the whole answer look trustworthy. Always check key facts against the real source.', hl: 'place' }
      ],
      continueCheck: 'Continue to Check →',
      check: {
        question: 'Comparing the AI flyer to the real flyer, which details did the AI get wrong?',
        options: [
          'Day, time, and price (East Hall stayed right)',
          'Only the place (East Hall)',
          'Nothing — both flyers match'
        ],
        answer: 0,
        rightWhy: 'Right! The AI changed Friday to Thursday, 2 PM to 3 PM, and Free to $15. Only East Hall stayed correct.',
        wrongWhy: 'Look closely at each line: Real says Friday, 2 PM, East Hall, Free. AI says Thursday, 3 PM, East Hall, $15. Count the three lines that changed.'
      },
      continuePractice: 'Continue to Practice →',
      practice: {
        counter: function (n) { return n + ' of 3 mistakes found'; },
        feedback: {
          day: 'Caught mistake 1 of 3: Day! The AI wrote Thursday, but the real flyer says Friday.',
          time: 'Caught mistake 2 of 3: Time! The AI wrote 3 PM, but the real flyer says 2 PM.',
          price: 'Caught mistake 3 of 3: Price! The AI wrote $15, but the real flyer says Free.',
          place: 'Good check — East Hall actually matches the real flyer! Keep tapping the 3 wrong details.'
        },
        done: 'Great eye! You caught all three AI mistakes (day, time, and price) by checking against the real flyer.',
        nextBtn: 'Continue to Ask Joseph →'
      },
      qa: [
        {
          q: 'Why did the AI change the day, time, and price?',
          a: 'AI predicts likely words from patterns rather than reading a real calendar or event sheet. It fills in plausible details like Thursday, 3 PM, or $15 even when they are wrong.'
        },
        {
          q: 'If East Hall is right, can I trust the rest of the AI flyer?',
          a: 'No. Mixing one true fact with several wrong ones is very common. One accurate detail never proves the rest is accurate.'
        },
        {
          q: 'What is the fastest way to check an AI answer?',
          a: 'Check the high-stakes facts first: dates, times, addresses, prices, phone numbers, and rules — always side by side against the original source.'
        },
        {
          q: 'What if I do not have the real flyer in front of me?',
          a: 'Check the official website, call the organization’s listed number, or confirm with the host before you share the info or show up.'
        },
        {
          q: 'Is AI still useful if it makes mistakes?',
          a: 'Yes! AI is great for drafting, brainstorming, and explaining ideas in plain words — as long as you stay the final checker on important facts.'
        }
      ],
      quiz: [
        {
          q: 'On the real community flyer, what day and time is the workshop?',
          options: ['Friday at 2 PM', 'Thursday at 3 PM', 'Friday at 3 PM'],
          answer: 0
        },
        {
          q: 'What did the AI flyer incorrectly list for the price?',
          options: ['Free', '$15', '$5'],
          answer: 1
        },
        {
          q: 'Which detail on the AI flyer actually matched the real flyer?',
          options: ['Day (Thursday)', 'Place (East Hall)', 'Price ($15)'],
          answer: 1
        },
        {
          q: 'Why can an AI mistake be easy to miss?',
          options: [
            'AI uses confident wording and often mixes real details with wrong ones',
            'AI always puts mistakes in red letters',
            'AI only makes mistakes on math problems'
          ],
          answer: 0
        },
        {
          q: 'What should you always do before trusting or sharing important details from AI?',
          options: [
            'Share it right away if it sounds polite',
            'Check the details against the real, official source',
            'Ask the AI if it is sure and stop there'
          ],
          answer: 1
        }
      ],
      quizSelectAll: 'Please answer all five questions before checking your score.',
      quizPass: function (s, t, p) { return 'Mr. Joseph says: Great work — you passed Lesson 1! (' + s + '/' + t + ' · ' + p + '%)'; },
      quizFail: function (s, t, p) { return 'Mr. Joseph says: Almost there — you need 80% (4 of 5) to pass. (' + s + '/' + t + ' · ' + p + '%)'; },
      lines: {
        right1: "That's right! Great eye.",
        right2: 'Yes! You caught it.',
        wrong1: "Not quite, and that's okay. Look again at the real flyer and try once more.",
        wrong2: 'Close! Check the day, the time, and the price.',
        hint: "Here's a hint: compare each detail on the left with the one on the right.",
        start: "Let's start the lesson plan.",
        check_intro: 'Quick check. What changed on the AI flyer?',
        quiz_intro: 'Time for the final quiz. You need four out of five to pass.',
        pass: 'You passed! Well done. You checked the facts like a pro.',
        fail: "Not yet, and that's fine. Let's review and try again."
      },
      hintBtn: 'Hint from Mr. Joseph',
      josephSays: 'Mr. Joseph',
      submitQuiz: 'Check My Score',
      retryQuiz: 'Try Quiz Again',
      reviewPlan: 'Back to Lesson Plan'
    },
    es: {
      tapToHear: '▶ Tocar para escuchar al Sr. Joseph',
      tapSub: 'Hola — soy el Sr. Joseph. Toca abajo para escuchar la bienvenida de la Lección 1.',
      pause: 'Pausar',
      resume: 'Reanudar',
      mute: 'Silenciar',
      unmute: 'Activar voz',
      startPlan: 'Empezar el plan de clase',
      introBeats: [
        'Hola, soy el Sr. Joseph, tu instructor de IA aquí en CivicAscent AI.',
        'En la Lección 1, Detecta el error de la IA, comparamos lado a lado un folleto comunitario real con una copia hecha por IA. Verás cómo la IA puede sonar segura aunque cambie datos clave, y cómo detectar cada error antes de confiar o compartir.',
        'Nuestra meta es sencilla: comprobar cada dato con la fuente real, encontrar los tres errores en la práctica y aprobar la prueba de cinco preguntas con 80% o más.'
      ],
      teachBeats: [
        { text: 'Mira estos dos folletos lado a lado. A la izquierda está el folleto real: Viernes, 2 PM, Salón Este, Gratis.', hl: null },
        { text: 'Ahora revisa el folleto de la IA a la derecha. Primer error: la IA cambió el día de Viernes a Jueves.', hl: 'day' },
        { text: 'Segundo error: la IA movió la hora de 2 PM a 3 PM. Tercer error: cambió Gratis a $15.', hl: 'time-price' },
        { text: 'Fíjate que Salón Este sí quedó bien. Por eso los errores de la IA engañan: un dato correcto puede hacer que todo parezca confiable. Verifica siempre con la fuente real.', hl: 'place' }
      ],
      continueCheck: 'Continuar a la comprobación →',
      check: {
        question: 'Al comparar el folleto de la IA con el folleto real, ¿qué datos escribió mal la IA?',
        options: [
          'Día, hora y precio (Salón Este quedó bien)',
          'Solo el lugar (Salón Este)',
          'Ninguno — ambos folletos coinciden'
        ],
        answer: 0,
        rightWhy: '¡Correcto! La IA cambió Viernes a Jueves, 2 PM a 3 PM y Gratis a $15. Solo Salón Este quedó correcto.',
        wrongWhy: 'Compara cada línea: el folleto real dice Viernes, 2 PM, Salón Este, Gratis. El de la IA dice Jueves, 3 PM, Salón Este, $15.'
      },
      continuePractice: 'Continuar a la práctica →',
      practice: {
        counter: function (n) { return n + ' de 3 errores encontrados'; },
        feedback: {
          day: '¡Error 1 de 3 detectado: Día! La IA puso Jueves, pero el folleto real dice Viernes.',
          time: '¡Error 2 de 3 detectado: Hora! La IA puso 3 PM, pero el folleto real dice 2 PM.',
          price: '¡Error 3 de 3 detectado: Precio! La IA puso $15, pero el folleto real dice Gratis.',
          place: 'Buena revisión — Salón Este sí coincide con el folleto real. Sigue tocando los 3 datos incorrectos.'
        },
        done: '¡Buen ojo! Encontraste los tres errores de la IA (día, hora y precio) comparando con el folleto real.',
        nextBtn: 'Continuar a Pregunta a Joseph →'
      },
      qa: [
        {
          q: '¿Por qué la IA cambió el día, la hora y el precio?',
          a: 'La IA predice palabras probables según patrones en lugar de leer un calendario real. Puede inventar datos que suenan normales como Jueves, 3 PM o $15 aunque sean falsos.'
        },
        {
          q: 'Si Salón Este está bien, ¿puedo confiar en el resto del folleto?',
          a: 'No. Mezclar un dato real con varios incorrectos es muy común. Un dato correcto nunca garantiza que los demás también lo sean.'
        },
        {
          q: '¿Cuál es la forma más rápida de revisar una respuesta de la IA?',
          a: 'Revisa primero los datos clave: días, horas, direcciones, precios, teléfonos y reglas — siempre lado a lado con la fuente original.'
        },
        {
          q: '¿Qué hago si no tengo el folleto real conmigo?',
          a: 'Consulta el sitio oficial, llama al número oficial de la organización o confirma con el organizador antes de compartir el dato o asistir.'
        },
        {
          q: '¿Sigue siendo útil la IA si comete errores?',
          a: '¡Sí! La IA es excelente para redactar borradores, ordenar ideas y explicar temas en palabras sencillas, siempre que tú seas quien verifica los datos importantes.'
        }
      ],
      quiz: [
        {
          q: 'En el folleto comunitario real, ¿qué día y hora es el taller?',
          options: ['Viernes a las 2 PM', 'Jueves a las 3 PM', 'Viernes a las 3 PM'],
          answer: 0
        },
        {
          q: '¿Qué precio incorrecto puso la IA en su folleto?',
          options: ['Gratis', '$15', '$5'],
          answer: 1
        },
        {
          q: '¿Qué dato del folleto de la IA sí coincidió con el folleto real?',
          options: ['Día (Jueves)', 'Lugar (Salón Este)', 'Precio ($15)'],
          answer: 1
        },
        {
          q: '¿Por qué puede pasar desapercibido un error de la IA?',
          options: [
            'Porque usa un tono seguro y mezcla datos reales con datos incorrectos',
            'Porque siempre marca sus errores en rojo',
            'Porque solo comete errores en matemáticas'
          ],
          answer: 0
        },
        {
          q: '¿Qué debes hacer siempre antes de confiar o compartir datos importantes de una IA?',
          options: [
            'Compartirlos enseguida si suenan amables',
            'Verificar los datos con la fuente real y oficial',
            'Preguntarle a la IA si está segura y listo'
          ],
          answer: 1
        }
      ],
      quizSelectAll: 'Responde las cinco preguntas antes de calificar.',
      quizPass: function (s, t, p) { return 'El Sr. Joseph dice: ¡Excelente trabajo — aprobaste la Lección 1! (' + s + '/' + t + ' · ' + p + '%)'; },
      quizFail: function (s, t, p) { return 'El Sr. Joseph dice: Estás muy cerca — necesitas 80% (4 de 5) para aprobar. (' + s + '/' + t + ' · ' + p + '%)'; },
      lines: {
        right1: '¡Correcto! Muy buen ojo.',
        right2: '¡Sí! Lo encontraste.',
        wrong1: 'Todavía no, y está bien. Mira otra vez el folleto real e inténtalo de nuevo.',
        wrong2: '¡Casi! Revisa el día, la hora y el precio.',
        hint: 'Una pista: compara cada dato de la izquierda con el de la derecha.',
        start: 'Empecemos el plan de la lección.',
        check_intro: 'Revisión rápida. ¿Qué cambió en el folleto de la IA?',
        quiz_intro: 'Es hora de la prueba final. Necesitas cuatro de cinco para aprobar.',
        pass: '¡Aprobaste! Bien hecho. Verificaste los datos como un profesional.',
        fail: 'Todavía no, y está bien. Repasemos e intentemos otra vez.'
      },
      hintBtn: 'Pista del Sr. Joseph',
      josephSays: 'Sr. Joseph',
      submitQuiz: 'Calificar prueba',
      retryQuiz: 'Intentar de nuevo',
      reviewPlan: 'Volver al plan de clase'
    }
  };

  var C = CONTENT[lang];
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  var isMuted = false;
  var isPaused = false;
  var playToken = 0;
  var activeTimer = null;
  var currentPlayback = null;

  var hdrMute = $('#btn-mute');
  var stageTiny = $('#stage-tiny-controls');
  var stagePause = $('#stage-pause');
  var stageMute = $('#stage-mute');
  var stageSub = $('#stage-subtitle');
  var stageAction = $('#stage-action-slot');
  var beatBars = $$('.beat-bar');

  var flowSection = $('#lesson-flow');
  var panelPlan = $('#stage-plan');
  var panelTeach = $('#stage-teach');
  var panelCheck = $('#stage-check');
  var panelPractice = $('#stage-practice');
  var panelQa = $('#stage-qa');
  var panelQuiz = $('#stage-quiz');

  function syncControls() {
    var mLabel = (isMuted ? '🔇 ' : '🔊 ') + (isMuted ? C.unmute : C.mute);
    [hdrMute, stageMute, $('#teach-mute')].forEach(function (b) {
      if (!b) return;
      b.textContent = mLabel;
      b.setAttribute('aria-pressed', isMuted ? 'true' : 'false');
    });
    var pLabel = isPaused ? ('▶ ' + C.resume) : ('⏸ ' + C.pause);
    [stagePause, $('#teach-pause')].forEach(function (b) {
      if (b) b.textContent = pLabel;
    });
  }

  /* ---------- Male-voice media player (video-first, MP3 fallback, never synthesized) ---------- */
  var ASSET_ROOT = lang === 'es' ? '../assets/' : 'assets/';
  var POSTER = ASSET_ROOT + 'pixar3d/scene-joseph.webp';
  var josephVideo = $('#stage-video');
  var josephAudio = new Audio();
  josephAudio.preload = 'auto';
  var videoMissing = {};   // ids whose MP4 is not available -> go straight to MP3
  var audioUnlocked = false;
  var videoSetMissing = false;
  try {
    fetch(videoUrl('intro'), { method: 'HEAD' }).then(function (r) { if (!r.ok) videoSetMissing = true; }).catch(function () {});
  } catch (e) {}
  // expose read-only status for checks
  window.CIVICASCENT_LESSON1_MEDIA = function () { return { mode: lineMode, videoSetMissing: videoSetMissing, muted: isMuted }; };
  var rightCount = 0;
  var wrongCount = 0;
  var activeCaption = null;
  var lineDone = null;     // callback when the current single line ends
  var lineMode = null;     // 'video' | 'audio' | 'silent'

  if (josephVideo) {
    josephVideo.muted = false;
    josephVideo.removeAttribute('muted');
    josephVideo.setAttribute('playsinline', '');
    josephVideo.setAttribute('webkit-playsinline', '');
    josephVideo.poster = POSTER;
  }
  // Placeholder strip videos become poster-still holders; the one shared Joseph video moves into the visible strip.
  $$('.joseph-strip-video').forEach(function (v) { v.classList.add('joseph-poster-still'); });

  function videoUrl(id) { return ASSET_ROOT + 'video/lesson1/' + lang + '/' + id + '.mp4'; }
  function audioUrl(id) { return ASSET_ROOT + 'audio/lesson1/' + lang + '/' + id + '.mp3'; }

  function placeVideoIn(container) {
    if (!josephVideo || !container) return;
    if (josephVideo.parentNode !== container) container.insertBefore(josephVideo, container.firstChild);
    josephVideo.classList.toggle('in-strip', container !== openingStage);
  }
  var openingStage = $('#opening');

  function hostForPanel(panel) {
    if (!panel) return openingStage;
    return panel.querySelector('.joseph-strip-media') || openingStage;
  }

  function captionFor(panel) {
    if (!panel) return stageSub;
    if (panel === panelTeach) return $('#teach-subtitle');
    return panel.querySelector('.joseph-voice-caption');
  }

  function ensureCaptions() {
    [panelPlan, panelCheck, panelPractice, panelQa, panelQuiz].forEach(function (panel) {
      if (!panel) return;
      var strip = panel.querySelector('.joseph-strip');
      if (!strip || strip.querySelector('.joseph-voice-caption')) return;
      var cap = document.createElement('div');
      cap.className = 'joseph-voice-caption';
      cap.setAttribute('aria-live', 'polite');
      strip.appendChild(cap);
    });
  }

  function showCaption(el, text) {
    if (!el) return;
    activeCaption = el;
    el.textContent = text || '';
    if (el.classList.contains('joseph-voice-caption')) el.hidden = !text;
  }

  function setState(name) {
    // name: idle | talking | right | wrong | hint
    $$('.joseph-strip, .opening-stage').forEach(function (el) {
      el.classList.remove('state-talking', 'state-right', 'state-wrong', 'state-hint');
      if (name && name !== 'idle') el.classList.add('state-' + name);
    });
  }

  function showPosterStill() {
    if (!josephVideo) return;
    josephVideo.onerror = null;
    josephVideo.onended = null;
    try { josephVideo.pause(); } catch (e) {}
    josephVideo.removeAttribute('src');
    try { josephVideo.load(); } catch (e) {}
    josephVideo.poster = POSTER;
  }

  function stopMedia() {
    if (josephVideo) { josephVideo.onerror = null; josephVideo.onended = null; try { josephVideo.pause(); } catch (e) {} }
    josephAudio.onerror = null; josephAudio.onended = null;
    try { josephAudio.pause(); } catch (e) {}
  }

  function stopPlayback() {
    playToken++;
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    stopMedia();
    lineDone = null;
    isPaused = false;
    currentPlayback = null;
    setState('idle');
    syncControls();
  }

  function unlockAudio() {
    // Called inside the first tap so phones allow later playback with sound.
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      josephAudio.muted = true;
      var p = josephAudio.play();
      if (p && p.then) p.then(function () { josephAudio.pause(); josephAudio.muted = isMuted; }).catch(function () { josephAudio.muted = isMuted; });
    } catch (e) {}
  }

  function estimateMs(text) {
    return Math.max(2200, Math.min(16000, (text || '').length * 62));
  }

  // Play one line by id. Video with baked-in male voice first; if missing/blocked -> male MP3 + poster still; if that fails -> silent subtitles.
  function playLine(id, text, token, onEnd, reaction) {
    stopMedia();
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    var finished = false;
    function finish() {
      if (finished || token !== playToken) return;
      finished = true;
      if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
      setState(reaction && reaction !== 'talking' ? reaction : 'idle');
      if (onEnd) onEnd();
    }
    lineDone = finish;
    setState('talking');

    function silent() {
      if (token !== playToken) return;
      lineMode = 'silent';
      showPosterStill();
      activeTimer = setTimeout(finish, isMuted ? Math.min(estimateMs(text), 3500) : estimateMs(text));
    }

    var fellBack = false;
    function playMp3() {
      if (token !== playToken || fellBack) return;
      fellBack = true;
      showPosterStill();
      lineMode = 'audio';
      josephAudio.onended = finish;
      josephAudio.onerror = silent;
      josephAudio.muted = isMuted;
      josephAudio.src = audioUrl(id);
      var p;
      try { p = josephAudio.play(); } catch (e) { silent(); return; }
      if (p && p.catch) p.catch(function () { silent(); });
    }

    if (!josephVideo || videoMissing[id] || videoSetMissing) { playMp3(); return; }
    lineMode = 'video';
    josephVideo.onended = finish;
    josephVideo.onerror = function () { videoMissing[id] = true; playMp3(); };
    josephVideo.muted = isMuted;
    josephVideo.src = videoUrl(id);
    var vp;
    try { vp = josephVideo.play(); } catch (e) { videoMissing[id] = true; playMp3(); return; }
    if (vp && vp.catch) {
      vp.catch(function (err) {
        if (token !== playToken) return;
        // NotAllowedError = autoplay blocked; otherwise treat as missing clip.
        if (!err || err.name !== 'NotAllowedError') videoMissing[id] = true;
        playMp3();
      });
    }
  }

  function speakLine(id, text, captionEl, reaction) {
    stopPlayback();
    var token = ++playToken;
    showCaption(captionEl, text);
    playLine(id, text, token, null, reaction || 'talking');
    if (reaction === 'right' || reaction === 'wrong' || reaction === 'hint') {
      // show the reaction state right away and keep it after the line ends
      setState(reaction);
      var pending = reaction;
      var orig = lineDone;
      lineDone = function () { orig(); setState(pending); };
    }
  }

  function playBeats(items, onBeat, onDone) {
    stopPlayback();
    var token = ++playToken;
    currentPlayback = { items: items, idx: 0, onBeat: onBeat, onDone: onDone };
    syncControls();
    runBeat(currentPlayback, 0, token);
  }

  function runBeat(pb, idx, token) {
    if (token !== playToken || !currentPlayback || isPaused) return;
    if (idx >= pb.items.length) {
      currentPlayback = null;
      setState('idle');
      pb.onDone();
      return;
    }
    pb.idx = idx;
    var item = pb.items[idx];
    var text = typeof item === 'string' ? item : item.text;
    var id = typeof item === 'string' ? item : item.id;
    pb.onBeat(idx, item);
    playLine(id, text, token, function () {
      activeTimer = setTimeout(function () { runBeat(pb, idx + 1, token); }, 350);
    }, 'talking');
  }

  function activeMedia() {
    return lineMode === 'video' && josephVideo && josephVideo.getAttribute('src') ? josephVideo : josephAudio;
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (josephVideo) josephVideo.muted = isMuted;
    josephAudio.muted = isMuted;
    syncControls();
  }

  function togglePause() {
    if (!currentPlayback) return;
    isPaused = !isPaused;
    var m = activeMedia();
    if (isPaused) {
      if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
      try { m.pause(); } catch (e) {}
      setState('idle');
    } else if (lineMode === 'silent' || m.ended) {
      runBeat(currentPlayback, currentPlayback.idx, ++playToken);
    } else {
      setState('talking');
      var p = m.play();
      if (p && p.catch) p.catch(function () {});
    }
    syncControls();
  }

  function showPanel(panel) {
    if (!flowSection) return;
    flowSection.hidden = false;
    [panelPlan, panelTeach, panelCheck, panelPractice, panelQa, panelQuiz].forEach(function (p) {
      if (p) p.hidden = (p !== panel);
    });
    flowSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Beat 1 & 2: Opening Intro ---------- */
  function initOpening() {
    stopPlayback();
    beatBars.forEach(function (b) { b.classList.remove('active', 'done'); });
    if (stageTiny) stageTiny.hidden = true;
    if (stageSub) stageSub.textContent = C.tapSub;
    if (stageAction) {
      stageAction.innerHTML = '';
      var tapBtn = document.createElement('button');
      tapBtn.type = 'button';
      tapBtn.className = 'btn-primary';
      tapBtn.id = 'btn-tap-hear';
      tapBtn.textContent = C.tapToHear;
      tapBtn.addEventListener('click', startIntro);
      stageAction.appendChild(tapBtn);
    }
  }

  function startIntro() {
    unlockAudio();
    placeVideoIn(openingStage);
    if (stageAction) stageAction.innerHTML = '';
    if (stageTiny) stageTiny.hidden = false;
    playBeats(
      C.introBeats.map(function (t, i) { return { id: ['intro', 'overview', 'goal'][i], text: t }; }),
      function (idx, item) {
        var text = item.text;
        if (stageSub) stageSub.textContent = text;
        beatBars.forEach(function (b, bi) {
          b.classList.toggle('done', bi < idx);
          b.classList.toggle('active', bi === idx);
        });
      },
      function () {
        beatBars.forEach(function (b) { b.classList.add('done'); b.classList.remove('active'); });
        if (stageTiny) stageTiny.hidden = true;
        if (!stageAction) return;
        stageAction.innerHTML = '';
        var startBtn = document.createElement('button');
        startBtn.type = 'button';
        startBtn.className = 'btn-primary';
        startBtn.id = 'btn-start-plan';
        startBtn.textContent = C.startPlan;
        startBtn.addEventListener('click', openPlan);
        stageAction.appendChild(startBtn);
      }
    );
  }

  /* ---------- Beat 3: Lesson Plan ---------- */
  function openPlan() {
    stopPlayback();
    showPanel(panelPlan);
    placeVideoIn(hostForPanel(panelPlan));
    speakLine('start', C.lines.start, captionFor(panelPlan));
  }

  /* ---------- Beat 4: Teach Step (Real Flyer vs AI Flyer) ---------- */
  function startTeach() {
    stopPlayback();
    var teachSub = $('#teach-subtitle');
    var teachAction = $('#teach-action-slot');
    var teachTiny = $('#teach-tiny-controls');
    if (teachAction) teachAction.innerHTML = '';
    if (teachTiny) teachTiny.hidden = false;
    $$('#teach-ai-flyer .flyer-row').forEach(function (r) { r.classList.remove('hl-wrong', 'hl-right'); });

    showPanel(panelTeach);
    placeVideoIn(hostForPanel(panelTeach));
    playBeats(
      C.teachBeats.map(function (b, i) { return { id: 'teach' + (i + 1), text: b.text, hl: b.hl }; }),
      function (_idx, item) {
        if (teachSub) teachSub.textContent = item.text;
        if (item.hl === 'day') {
          var d = $('#teach-ai-day'); if (d) d.classList.add('hl-wrong');
        } else if (item.hl === 'time-price') {
          var t = $('#teach-ai-time'); if (t) t.classList.add('hl-wrong');
          var p = $('#teach-ai-price'); if (p) p.classList.add('hl-wrong');
        } else if (item.hl === 'place') {
          var pl = $('#teach-ai-place'); if (pl) pl.classList.add('hl-right');
        }
      },
      function () {
        if (teachTiny) teachTiny.hidden = true;
        if (!teachAction) return;
        teachAction.innerHTML = '';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-primary';
        btn.id = 'btn-to-check';
        btn.textContent = C.continueCheck;
        btn.addEventListener('click', openCheck);
        teachAction.appendChild(btn);
      }
    );
  }

  /* ---------- Beat 5: Middle Check ---------- */
  function openCheck() {
    stopPlayback();
    var qEl = $('#check-question');
    var optsEl = $('#check-options');
    var fbEl = $('#check-feedback');
    var actEl = $('#check-action-slot');
    if (qEl) qEl.textContent = C.check.question;
    if (fbEl) { fbEl.hidden = true; fbEl.textContent = ''; }
    if (actEl) actEl.innerHTML = '';
    var checkWrong = 0;
    if (optsEl) {
      optsEl.innerHTML = '';
      C.check.options.forEach(function (txt, oi) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice-btn';
        b.setAttribute('data-choice-idx', String(oi));
        b.textContent = txt;
        b.addEventListener('click', function () {
          var ok = oi === C.check.answer;
          $$('#check-options .choice-btn').forEach(function (el) { el.classList.remove('is-right', 'is-wrong'); });
          b.classList.add(ok ? 'is-right' : 'is-wrong');
          if (ok) {
            var rid = rightCount++ % 2 ? 'right2' : 'right1';
            speakLine(rid, C.lines[rid], captionFor(panelCheck), 'right');
          } else {
            var wid = checkWrong++ % 2 ? 'wrong2' : 'wrong1';
            speakLine(wid, C.lines[wid], captionFor(panelCheck), 'wrong');
          }
          if (fbEl) {
            fbEl.hidden = false;
            fbEl.className = 'feedback-box ' + (ok ? 'ok' : 'err');
            fbEl.textContent = ok ? C.check.rightWhy : C.check.wrongWhy;
          }
          if (ok && actEl) {
            actEl.innerHTML = '';
            var nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'btn-primary';
            nextBtn.id = 'btn-to-practice';
            nextBtn.textContent = C.continuePractice;
            nextBtn.addEventListener('click', openPractice);
            actEl.appendChild(nextBtn);
          }
        });
        optsEl.appendChild(b);
      });
    }
    showPanel(panelCheck);
    placeVideoIn(hostForPanel(panelCheck));
    speakLine('check_intro', C.lines.check_intro, captionFor(panelCheck));
  }

  /* ---------- Beat 6: Interactive Practice (Tap 3 wrong details on AI Flyer) ---------- */
  function openPractice() {
    stopPlayback();
    var caught = {};
    var counterEl = $('#practice-counter');
    var fbEl = $('#practice-feedback');
    var actEl = $('#practice-action-slot');

    if (counterEl) counterEl.textContent = C.practice.counter(0);
    if (fbEl) { fbEl.hidden = true; fbEl.textContent = ''; }
    if (actEl) actEl.innerHTML = '';
    var hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.className = 'btn-secondary';
    hintBtn.id = 'btn-hint';
    hintBtn.textContent = C.hintBtn;
    hintBtn.addEventListener('click', function () {
      speakLine('hint', C.lines.hint, captionFor(panelPractice), 'hint');
    });
    if (actEl) actEl.appendChild(hintBtn);
    var practiceFound = 0;

    $$('.flyer-tap').forEach(function (btn) {
      btn.classList.remove('caught', 'same-ok');
      btn.setAttribute('aria-pressed', 'false');
      btn.onclick = function () {
        var key = btn.getAttribute('data-detail');
        if (key === 'place') {
          btn.classList.add('same-ok');
          speakLine('hint', C.lines.hint, captionFor(panelPractice), 'hint');
          if (fbEl) {
            fbEl.hidden = false;
            fbEl.className = 'feedback-box info';
            fbEl.textContent = C.practice.feedback.place;
          }
          return;
        }
        if (caught[key]) return;
        caught[key] = true;
        btn.classList.add('caught');
        var rid = practiceFound++ % 2 ? 'right2' : 'right1';
        speakLine(rid, C.lines[rid], captionFor(panelPractice), 'right');
        btn.setAttribute('aria-pressed', 'true');
        var count = Object.keys(caught).length;
        if (counterEl) counterEl.textContent = C.practice.counter(count);
        if (fbEl) {
          fbEl.hidden = false;
          fbEl.className = 'feedback-box ok';
          fbEl.textContent = count === 3 ? C.practice.done : C.practice.feedback[key];
        }
        if (count === 3 && actEl && !$('#btn-to-qa')) {
          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn-primary';
          nextBtn.id = 'btn-to-qa';
          nextBtn.textContent = C.practice.nextBtn;
          nextBtn.addEventListener('click', openQa);
          actEl.appendChild(nextBtn);
        }
      };
    });
    showPanel(panelPractice);
    placeVideoIn(hostForPanel(panelPractice));
  }

  /* ---------- Beat 7: Ask Joseph Q&A ---------- */
  function openQa() {
    stopPlayback();
    var listEl = $('#qa-list');
    var ansEl = $('#qa-answer');
    if (ansEl) { ansEl.hidden = true; ansEl.innerHTML = ''; }
    if (listEl) {
      listEl.innerHTML = '';
      C.qa.forEach(function (item, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'qa-btn';
        b.setAttribute('data-qa-idx', String(idx));
        b.setAttribute('aria-expanded', 'false');
        b.innerHTML = '<span>' + item.q + '</span><span aria-hidden="true">→</span>';
        b.addEventListener('click', function () {
          $$('.qa-btn').forEach(function (el) { el.setAttribute('aria-expanded', el === b ? 'true' : 'false'); });
          if (ansEl) {
            ansEl.hidden = false;
            ansEl.innerHTML = '<strong>' + C.josephSays + '</strong>' + item.a;
          }
          speakLine('qa' + (idx + 1) + '_answer', item.a, captionFor(panelQa));
        });
        listEl.appendChild(b);
      });
    }
    showPanel(panelQa);
    placeVideoIn(hostForPanel(panelQa));
  }

  /* ---------- Beat 8: End Quiz (80% to pass, CERTIFICATE_ENABLED = false) ---------- */
  function openQuiz() {
    stopPlayback();
    var formEl = $('#quiz-form');
    var fbEl = $('#quiz-feedback');
    var actEl = $('#quiz-action-slot');
    if (fbEl) { fbEl.hidden = true; fbEl.textContent = ''; }
    if (actEl) actEl.innerHTML = '';
    if (!formEl) return;
    formEl.innerHTML = '';

    C.quiz.forEach(function (q, qi) {
      var wrap = document.createElement('div');
      wrap.className = 'quiz-q';
      var title = document.createElement('p');
      title.className = 'quiz-q-title';
      title.textContent = (qi + 1) + '. ' + q.q;
      wrap.appendChild(title);

      q.options.forEach(function (opt, oi) {
        var lbl = document.createElement('label');
        lbl.className = 'quiz-opt';
        var inp = document.createElement('input');
        inp.type = 'radio';
        inp.name = 'l1_q_' + qi;
        inp.value = String(oi);
        var sp = document.createElement('span');
        sp.textContent = opt;
        lbl.appendChild(inp);
        lbl.appendChild(sp);
        wrap.appendChild(lbl);
      });
      formEl.appendChild(wrap);
    });

    var submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'btn-primary';
    submitBtn.id = 'btn-submit-quiz';
    submitBtn.textContent = C.submitQuiz;
    submitBtn.addEventListener('click', function () {
      var score = 0;
      for (var qi = 0; qi < C.quiz.length; qi++) {
        var sel = formEl.querySelector('input[name="l1_q_' + qi + '"]:checked');
        if (!sel) {
          if (fbEl) {
            fbEl.hidden = false;
            fbEl.className = 'feedback-box err';
            fbEl.textContent = C.quizSelectAll;
          }
          return;
        }
        if (parseInt(sel.value, 10) === C.quiz[qi].answer) score++;
      }
      var pct = Math.round((score / C.quiz.length) * 100);
      var passed = pct >= 80;
      speakLine(passed ? 'pass' : 'fail', C.lines[passed ? 'pass' : 'fail'], captionFor(panelQuiz), passed ? 'right' : 'wrong');
      if (fbEl) {
        fbEl.hidden = false;
        fbEl.className = 'feedback-box ' + (passed ? 'ok' : 'err');
        fbEl.textContent = passed ? C.quizPass(score, C.quiz.length, pct) : C.quizFail(score, C.quiz.length, pct);
      }
      if (actEl) {
        actEl.innerHTML = '';
        var b = document.createElement('button');
        b.type = 'button';
        b.className = passed ? 'btn-secondary' : 'btn-primary';
        b.textContent = passed ? C.reviewPlan : C.retryQuiz;
        b.addEventListener('click', passed ? openPlan : openQuiz);
        actEl.appendChild(b);
      }
      if (CERTIFICATE_ENABLED) { /* strictly disabled on staging */ }
    });
    formEl.appendChild(submitBtn);
    showPanel(panelQuiz);
    placeVideoIn(hostForPanel(panelQuiz));
    speakLine('quiz_intro', C.lines.quiz_intro, captionFor(panelQuiz));
  }

  // Wire controls
  if (hdrMute) hdrMute.addEventListener('click', toggleMute);
  if (stageMute) stageMute.addEventListener('click', toggleMute);
  if ($('#teach-mute')) $('#teach-mute').addEventListener('click', toggleMute);
  if (stagePause) stagePause.addEventListener('click', togglePause);
  if ($('#teach-pause')) $('#teach-pause').addEventListener('click', togglePause);
  if ($('#btn-begin-lesson')) $('#btn-begin-lesson').addEventListener('click', startTeach);
  if ($('#btn-to-quiz')) $('#btn-to-quiz').addEventListener('click', openQuiz);

  ensureCaptions();
  initOpening();
  syncControls();
})();
