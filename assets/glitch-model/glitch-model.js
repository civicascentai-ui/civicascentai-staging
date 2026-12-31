/*
 * CivicAscent AI — Option A Lesson 1: Spot the AI Mistake ($0 static client-side)
 * Beat-by-beat flow: Full-screen Mr. Joseph intro -> Lesson Plan -> Teach (Real vs AI flyer) -> Check -> Interactive Practice -> Ask Joseph Q&A -> 80% Quiz.
 * Zero external requests. CERTIFICATE_ENABLED = false.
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

  function pickMaleVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    var prefer = lang === 'es'
      ? ['Microsoft Jorge', 'Microsoft Alonso', 'Juan', 'Diego', 'Carlos', 'Google español']
      : ['Microsoft Guy', 'Microsoft Davis', 'Daniel', 'Alex', 'Fred', 'Google US English'];
    for (var i = 0; i < prefer.length; i++) {
      var p = prefer[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) {
        if (voices[j].name.toLowerCase().indexOf(p) !== -1) return voices[j];
      }
    }
    var prefix = lang === 'es' ? 'es' : 'en';
    for (var k = 0; k < voices.length; k++) {
      if ((voices[k].lang || '').toLowerCase().indexOf(prefix) === 0) return voices[k];
    }
    return voices[0];
  }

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

  function stopPlayback() {
    playToken++;
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    isPaused = false;
    currentPlayback = null;
    syncControls();
  }

  function speakSingle(text) {
    if (isMuted || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var v = pickMaleVoice();
      if (v) u.voice = v;
      u.lang = lang === 'es' ? 'es-US' : 'en-US';
      u.pitch = 0.96;
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch (e) {}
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
      pb.onDone();
      return;
    }
    pb.idx = idx;
    var item = pb.items[idx];
    var text = typeof item === 'string' ? item : item.text;
    pb.onBeat(idx, item);

    var fallbackMs = Math.max(1300, Math.min(2800, text.length * 18));
    var canSpeak = !isMuted && ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
    var voices = canSpeak ? (window.speechSynthesis.getVoices() || []) : [];

    if (!canSpeak || !voices.length) {
      activeTimer = setTimeout(function () { runBeat(pb, idx + 1, token); }, fallbackMs);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var v = pickMaleVoice();
      if (v) u.voice = v;
      u.lang = lang === 'es' ? 'es-US' : 'en-US';
      u.pitch = 0.96;
      u.rate = 0.96;
      var done = false;
      function next() {
        if (done || token !== playToken || isPaused) return;
        done = true;
        if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
        activeTimer = setTimeout(function () { runBeat(pb, idx + 1, token); }, 300);
      }
      u.onend = next;
      u.onerror = next;
      activeTimer = setTimeout(next, Math.max(4000, text.length * 80));
      window.speechSynthesis.speak(u);
    } catch (e) {
      activeTimer = setTimeout(function () { runBeat(pb, idx + 1, token); }, fallbackMs);
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (isMuted && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    syncControls();
    if (currentPlayback && !isPaused) {
      runBeat(currentPlayback, currentPlayback.idx, ++playToken);
    }
  }

  function togglePause() {
    if (!currentPlayback) return;
    isPaused = !isPaused;
    if (isPaused) {
      if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    } else {
      runBeat(currentPlayback, currentPlayback.idx, ++playToken);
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
    if (stageAction) stageAction.innerHTML = '';
    if (stageTiny) stageTiny.hidden = false;
    playBeats(
      C.introBeats,
      function (idx, text) {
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
    playBeats(
      C.teachBeats,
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

    $$('.flyer-tap').forEach(function (btn) {
      btn.classList.remove('caught', 'same-ok');
      btn.setAttribute('aria-pressed', 'false');
      btn.onclick = function () {
        var key = btn.getAttribute('data-detail');
        if (key === 'place') {
          btn.classList.add('same-ok');
          if (fbEl) {
            fbEl.hidden = false;
            fbEl.className = 'feedback-box info';
            fbEl.textContent = C.practice.feedback.place;
          }
          return;
        }
        caught[key] = true;
        btn.classList.add('caught');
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
            ansEl.innerHTML = '<strong>Mr. Joseph</strong>' + item.a;
          }
          speakSingle(item.a);
        });
        listEl.appendChild(b);
      });
    }
    showPanel(panelQa);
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
  }

  // Wire controls
  if (hdrMute) hdrMute.addEventListener('click', toggleMute);
  if (stageMute) stageMute.addEventListener('click', toggleMute);
  if ($('#teach-mute')) $('#teach-mute').addEventListener('click', toggleMute);
  if (stagePause) stagePause.addEventListener('click', togglePause);
  if ($('#teach-pause')) $('#teach-pause').addEventListener('click', togglePause);
  if ($('#btn-begin-lesson')) $('#btn-begin-lesson').addEventListener('click', startTeach);
  if ($('#btn-to-quiz')) $('#btn-to-quiz').addEventListener('click', openQuiz);

  initOpening();
  syncControls();
})();
