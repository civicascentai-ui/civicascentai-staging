/* Joseph's Building — staging only. $0 static vanilla JS. Zero network calls, zero paywalls, zero click certificates. */
(function(){
  'use strict';
  var D = window.BUILDING || {};
  var T = D.t || {};
  var lang = D.lang === 'es' ? 'es' : 'en';
  var synth = window.speechSynthesis || null;
  function $(s, r){ return (r||document).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function splitSentences(t){ return (String(t).match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g) || [t]).map(function(s){ return s.trim(); }).filter(Boolean); }
  function pickVoice(){
    if (!synth) return null;
    var vs = synth.getVoices() || [];
    var want = lang === 'es' ? /^es/i : /^en/i;
    var list = vs.filter(function(v){ return want.test(v.lang); });
    if (lang === 'es') { var mx = list.filter(function(v){ return /es[-_](US|MX|419)/i.test(v.lang); }); if (mx.length) return mx[0]; }
    return list[0] || null;
  }
  if (synth && synth.onvoiceschanged !== undefined) { try { synth.addEventListener('voiceschanged', function(){}); } catch(e){} }

  /* doors menu */
  var db = $('.doors-btn'), dp = $('#doors-panel');
  if (db && dp) {
    db.addEventListener('click', function(){
      var open = db.getAttribute('aria-expanded') === 'true';
      db.setAttribute('aria-expanded', open ? 'false' : 'true');
      dp.hidden = open;
    });
  }

  /* ---------- Joseph voice + subtitles (speech lines) ---------- */
  function SpeechLine(lines, subEl, opts){
    opts = opts || {};
    var self = this;
    this.lines = lines; this.i = 0; this.playing = false; this.muted = false; this.timer = null; this.token = 0;
    this.render = function(){
      if (!subEl) return;
      var past = lines.slice(0, self.i).join(' ');
      var cur = lines[self.i] || '';
      subEl.innerHTML = (past ? '<span class="said">' + esc(past) + '</span> ' : '') + '<span class="cur">' + esc(cur) + '</span>';
    };
    this.stopTimer = function(){ if (self.timer) { clearTimeout(self.timer); self.timer = null; } };
    this.speakCurrent = function(){
      self.stopTimer();
      var my = ++self.token;
      self.render();
      if (!self.playing) return;
      var text = lines[self.i];
      var advance = function(){ if (my !== self.token) return; self.next(); };
      var readMs = Math.max(2200, text.length * 62);
      if (synth && !self.muted) {
        try {
          synth.cancel();
          var u = new SpeechSynthesisUtterance(text);
          u.lang = lang === 'es' ? 'es-US' : 'en-US';
          var v = pickVoice(); if (v) u.voice = v;
          u.rate = 0.95;
          var started = false;
          u.onstart = function(){ started = true; };
          u.onend = function(){ setTimeout(advance, 350); };
          u.onerror = function(){ self.timer = setTimeout(advance, readMs); };
          synth.speak(u);
          setTimeout(function(){ if (my === self.token && !started && !synth.speaking) { self.timer = setTimeout(advance, readMs); } }, 1200);
          return;
        } catch(e){}
      }
      self.timer = setTimeout(advance, readMs);
    };
    this.next = function(){
      if (!self.playing) return;
      if (self.i < lines.length - 1) { self.i++; self.speakCurrent(); }
      else { self.playing = false; if (opts.onend) opts.onend(); if (opts.onstate) opts.onstate(self); }
    };
    this.play = function(){ if (self.i >= lines.length - 1 && !self.playing && self.finishedOnce) { self.i = 0; } self.playing = true; self.speakCurrent(); if (opts.onstate) opts.onstate(self); };
    this.pause = function(){ self.playing = false; self.stopTimer(); self.token++; if (synth) { try { synth.cancel(); } catch(e){} } if (opts.onstate) opts.onstate(self); };
    this.replay = function(){ self.i = 0; self.playing = true; self.speakCurrent(); if (opts.onstate) opts.onstate(self); };
    this.setLines = function(newLines, autoplay){ self.pause(); self.lines = lines = newLines; self.i = 0; self.render(); if (autoplay) self.play(); };
    this.render();
  }

  var vb = $('.voice[data-lines]');
  if (vb) {
    var lines = JSON.parse(vb.getAttribute('data-lines'));
    var playBtn = $('[data-voice=play]', vb), muteBtn = $('[data-voice=mute]', vb), replayBtn = $('[data-voice=replay]', vb);
    var sl = new SpeechLine(lines, $('.subs', vb), { onstate: function(s){
      playBtn.textContent = s.playing ? T.pause : T.play;
      playBtn.setAttribute('aria-pressed', s.playing ? 'true' : 'false');
      if (!s.playing && s.i >= s.lines.length - 1) s.finishedOnce = true;
    }});
    playBtn.addEventListener('click', function(){ if (sl.playing) sl.pause(); else sl.play(); });
    replayBtn.addEventListener('click', function(){ sl.replay(); });
    muteBtn.addEventListener('click', function(){
      sl.muted = !sl.muted;
      muteBtn.setAttribute('aria-pressed', sl.muted ? 'true' : 'false');
      muteBtn.textContent = sl.muted ? T.unmute : T.mute;
      if (sl.muted && synth) { try { synth.cancel(); } catch(e){} }
      if (sl.playing) sl.speakCurrent();
    });
    window.__voice = sl;
  }

  /* coach helper: show text and speak it */
  function coach(el, text, speak){
    if (!el) return;
    var ct = $('.ctext', el);
    if (ct) ct.textContent = text;
    if (speak && synth) {
      try { synth.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = lang === 'es' ? 'es-US' : 'en-US'; var v = pickVoice(); if (v) u.voice = v; u.rate = 0.95; synth.speak(u); } catch(e){}
    }
  }

  /* ---------- Inline Flyer-vs-AI first tap + unaided second exercise ---------- */
  $$('[data-flyer-check]').forEach(function(box){
    var buttons = $$('.fc-btn', box);
    var reveal = $('.fc-reveal', box);
    var noscript = $('.fc-noscript-reveal', box);
    if (noscript) noscript.hidden = true;
    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        var choice = btn.getAttribute('data-choice');
        var answer = box.getAttribute('data-answer');
        buttons.forEach(function(x){ x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
        if (!reveal) return;
        var badge = $('.verdict-badge', reveal);
        var msg = $('.fc-msg', reveal);
        var rule = $('.fc-rule', reveal);
        var isChanged = answer === 'change';
        var right = choice === answer;
        if (badge) {
          badge.className = 'verdict-badge ' + (isChanged ? 'changed' : 'match');
          badge.textContent = isChanged
            ? (lang === 'es' ? 'CAMBIÓ' : 'CHANGED')
            : (lang === 'es' ? 'COINCIDE' : 'MATCH');
        }
        if (msg) {
          msg.textContent = right ? (box.getAttribute('data-right') || '') : (box.getAttribute('data-wrong') || '');
        }
        if (rule) {
          rule.textContent = box.getAttribute('data-rule') || '';
        }
        reveal.hidden = false;
      });
    });
  });

  /* ---------- 60-second Do-It Slice (no click certificates) ---------- */
  var bench = $('#slice');
  if (bench && D.slice) {
    var S = D.slice;
    var task = null, step = 0, left = 60, tick = null, running = false, finished = false;
    var timerEl = $('.timer', bench), prog = $('.progress span', bench), stepsEl = $('.steps', bench);
    var stage = $('.stage', bench), coachEl = $('.coach', bench);
    var stepNames = S.stepNames;
    function fmt(n){ return '0:' + (n < 10 ? '0' : '') + n; }
    function setProgress(){ if (prog) prog.style.width = Math.round((step / 5) * 100) + '%'; }
    function renderSteps(){
      if (!stepsEl) return;
      stepsEl.innerHTML = stepNames.map(function(n, i){
        var cls = (i + 1) < step ? 'done' : ((i + 1) === step ? 'now' : '');
        return '<li class="' + cls + '">' + esc(n) + '</li>';
      }).join('');
    }
    function startTimer(){
      if (running || finished) return;
      running = true;
      tick = setInterval(function(){
        if (left > 0) { left--; if (timerEl) timerEl.textContent = fmt(left); }
        if (left === 0) { clearInterval(tick); running = false; if (timerEl) timerEl.setAttribute('data-done', '1'); if (!finished) coach(coachEl, S.timeUp, false); }
      }, 1000);
    }
    function render(){
      renderSteps(); setProgress();
      var h = '';
      if (step === 0) {
        h = '<p class="lead">' + esc(S.intro) + '</p><div class="task-pick">' + S.tasks.map(function(t, i){
          return '<button type="button" data-task="' + i + '" aria-pressed="false"><span class="tk">' + (i + 1) + '</span><span>' + esc(t.name) + '</span></button>';
        }).join('') + '</div><div class="row"><button type="button" class="btn gold" data-act="start" disabled>' + esc(S.startBtn) + '</button></div>';
      } else if (step === 1) {
        h = '<p class="note">' + esc(S.readLabel) + '</p><div class="paper' + (task.kind === 'check' ? ' bad' : '') + '">' + esc(task.sample) + '</div>' +
          '<div class="row"><button type="button" class="btn gold" data-act="next">' + esc(S.nextBtn) + '</button></div>';
      } else if (step === 2) {
        h = '<p class="note">' + esc(S.buildLabel) + '</p>' +
          '<label class="fld" for="f-goal">' + esc(S.goal) + '</label><input type="text" id="f-goal" value="' + esc(task.goal) + '">' +
          '<label class="fld" for="f-context">' + esc(S.context) + '</label><textarea id="f-context">' + esc(task.context) + '</textarea>' +
          '<label class="fld" for="f-limits">' + esc(S.limits) + '</label><input type="text" id="f-limits" value="' + esc(task.limits) + '">' +
          '<label class="fld" for="f-output">' + esc(S.output) + '</label><input type="text" id="f-output" value="' + esc(task.output) + '">' +
          '<div class="row"><button type="button" class="btn gold" data-act="next">' + esc(S.makeBtn) + '</button></div>';
      } else if (step === 3) {
        h = '<p class="note">' + esc(S.promptLabel) + '</p><div class="paper" id="prompt-out">' + esc(window.__prompt || '') + '</div>' +
          '<p class="note" style="margin-top:10px">' + esc(S.copyHint) + '</p>' +
          '<div class="row"><button type="button" class="btn gold" data-act="next">' + esc(S.nextBtn) + '</button></div>';
      } else if (step === 4) {
        h = '<p class="note">' + esc(S.checkLabel) + '</p><ul class="checks">' + S.checks.map(function(c, i){
          return '<li><label><input type="checkbox" data-check="' + i + '"><span>' + esc(c) + '</span></label></li>';
        }).join('') + '</ul><div class="row"><button type="button" class="btn gold" data-act="finish" disabled>' + esc(S.finishBtn) + '</button></div>';
      } else if (step === 5) {
        var copyLabel = lang === 'es' ? 'Copiar mi petición' : 'Copy my prompt';
        h = '<p class="note">' + esc(S.doneLabel) + '</p><div class="paper" id="prompt-done">' + esc(window.__prompt || '') + '</div>' +
          '<div class="row"><button type="button" class="btn green" data-act="copy">' + esc(copyLabel) + '</button><button type="button" class="btn wood" data-act="again">' + esc(S.againBtn) + '</button></div>';
      }
      stage.innerHTML = h;
    }
    function buildPrompt(){
      var g = $('#f-goal'), c = $('#f-context'), l = $('#f-limits'), o = $('#f-output');
      if (g) window.__parts = { g: g.value.trim(), c: c.value.trim(), l: l.value.trim(), o: o.value.trim() };
      var P = window.__parts || { g: task.goal, c: task.context, l: task.limits, o: task.output };
      window.__prompt = S.promptFrame.replace('{goal}', P.g || task.goal).replace('{context}', P.c || task.context).replace('{limits}', P.l || task.limits).replace('{output}', P.o || task.output);
    }
    bench.addEventListener('click', function(e){
      var b = e.target.closest('button, a'); if (!b) return;
      if (b.hasAttribute('data-task')) {
        task = S.tasks[+b.getAttribute('data-task')];
        $$('[data-task]', bench).forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var st = $('[data-act=start]', bench); if (st) st.disabled = false;
        coach(coachEl, task.pickCoach, true);
        return;
      }
      var act = b.getAttribute('data-act');
      if (act === 'start') { step = 1; startTimer(); render(); coach(coachEl, S.coach1, true); }
      else if (act === 'next') {
        if (step === 2) buildPrompt();
        step++; render();
        coach(coachEl, step === 2 ? S.coach2 : (step === 3 ? S.coach3 : S.coach4), true);
      } else if (act === 'finish') {
        step = 5; finished = true; if (tick) clearInterval(tick); running = false; render(); setProgress();
        coach(coachEl, S.coachDone, true);
      } else if (act === 'copy') {
        var txt = window.__prompt || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function(){
            b.textContent = lang === 'es' ? 'Copiado' : 'Copied';
          }).catch(function(){});
        }
      } else if (act === 'again') {
        step = 0; task = null; finished = false; left = 60; if (timerEl) timerEl.textContent = fmt(left); if (tick) clearInterval(tick); running = false;
        window.__prompt = ''; render(); coach(coachEl, S.intro, false);
      }
    });
    bench.addEventListener('change', function(e){
      if (e.target.matches('[data-check]')) {
        var all = $$('[data-check]', bench), done = all.filter(function(x){ return x.checked; }).length;
        var fin = $('[data-act=finish]', bench); if (fin) fin.disabled = done < all.length;
        if (done === all.length) coach(coachEl, S.coachChecked, true);
      }
    });
    render();
  }

  /* ---------- Games Room ---------- */
  var game = $('#game');
  if (game && D.game) {
    var G = D.game, qi = 0, score = 0, answered = false;
    var qEl = $('.q-text', game), fb = $('.feedback', game), ch = $('.choices', game), sc = $('.score', game), rd = $('.round', game), nx = $('[data-game=next]', game);
    function showQ(){
      answered = false;
      var q = G.items[qi];
      rd.textContent = G.roundLabel.replace('{n}', qi + 1).replace('{t}', G.items.length);
      sc.textContent = G.scoreLabel.replace('{s}', score);
      qEl.textContent = q.text;
      fb.hidden = true; fb.className = 'feedback';
      ch.hidden = false; nx.hidden = true;
    }
    ch.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b || answered) return;
      answered = true;
      var q = G.items[qi];
      var ok = b.getAttribute('data-answer') === q.answer;
      if (ok) score++;
      sc.textContent = G.scoreLabel.replace('{s}', score);
      fb.hidden = false;
      fb.className = 'feedback ' + (ok ? 'good' : 'bad');
      fb.textContent = (ok ? G.right : G.wrong) + ' ' + q.why;
      coach($('.coach', game), (ok ? G.right : G.wrong) + ' ' + q.why, true);
      ch.hidden = true; nx.hidden = false;
      nx.textContent = qi < G.items.length - 1 ? G.next : G.seeResult;
    });
    nx.addEventListener('click', function(){
      if (qi < G.items.length - 1) { qi++; showQ(); }
      else {
        rd.textContent = G.doneLabel; qEl.textContent = G.result.replace('{s}', score).replace('{t}', G.items.length);
        fb.hidden = true; ch.hidden = true; nx.hidden = true;
        $('.game-end', game).hidden = false;
        coach($('.coach', game), G.endCoach, true);
      }
    });
    var again = $('[data-game=again]', game);
    if (again) again.addEventListener('click', function(){ qi = 0; score = 0; $('.game-end', game).hidden = true; showQ(); });
    showQ();
  }

  /* ---------- Theater ---------- */
  var th = $('#theater');
  if (th && D.lessons) {
    var L = D.lessons, li = 0;
    var audio = $('audio', th), sub = $('.subscreen', th), title = $('.lesson-title', th), nowEl = $('.now', th);
    var pp = $('[data-th=play]', th), rp = $('[data-th=replay]', th), pv = $('[data-th=prev]', th), nxb = $('[data-th=next]', th);
    var seek = $('.seek', th), cur = $('.t-cur', th), dur = $('.t-dur', th);
    var sent = [], weights = [], speechIdx = 0, speechPlaying = false, speechTimer = null, speechTok = 0;
    function tfmt(s){ s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
    function setSentences(){
      sent = splitSentences(L[li].transcript);
      var total = sent.reduce(function(a, s){ return a + s.length; }, 0) || 1, acc = 0;
      weights = sent.map(function(s){ var st = acc / total; acc += s.length; return st; });
    }
    function renderSub(idx){
      sub.innerHTML = sent.map(function(s, i){ return '<span class="' + (i < idx ? 'past' : (i === idx ? 'cur' : '')) + '">' + esc(s) + '</span>'; }).join(' ');
    }
    function markList(){ $$('.playlist button', th).forEach(function(b, i){ b.setAttribute('aria-current', i === li ? 'true' : 'false'); }); }
    function loadLesson(i, autoplay){
      li = (i + L.length) % L.length;
      title.textContent = L[li].title;
      nowEl.textContent = T.lessonOf.replace('{n}', li + 1).replace('{t}', L.length);
      setSentences(); renderSub(0); markList();
      if (audio) {
        audio.pause(); audio.src = L[li].src; audio.load();
        cur.textContent = '0:00'; dur.textContent = L[li].dur || '0:00';
        if (autoplay) audio.play().catch(function(){});
      } else {
        stopSpeech();
        if (autoplay) startSpeech(0);
      }
      updatePlayLabel();
    }
    function updatePlayLabel(){
      var playing = audio ? !audio.paused : speechPlaying;
      pp.textContent = playing ? T.pause : T.play;
      pp.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    function stopSpeech(){ speechPlaying = false; speechTok++; if (speechTimer) clearTimeout(speechTimer); if (synth) { try { synth.cancel(); } catch(e){} } updatePlayLabel(); }
    function speakIdx(i){
      var my = ++speechTok;
      speechIdx = i; renderSub(i);
      if (seek) seek.value = Math.round((i / sent.length) * 1000);
      cur.textContent = T.lineOf.replace('{n}', i + 1).replace('{t}', sent.length);
      var text = sent[i];
      var adv = function(){
        if (my !== speechTok || !speechPlaying) return;
        if (speechIdx < sent.length - 1) speakIdx(speechIdx + 1);
        else { speechPlaying = false; updatePlayLabel(); }
      };
      var ms = Math.max(2400, text.length * 64);
      if (synth) {
        try {
          synth.cancel();
          var u = new SpeechSynthesisUtterance(text);
          u.lang = 'es-US'; var v = pickVoice(); if (v) u.voice = v; u.rate = 0.95;
          var started = false;
          u.onstart = function(){ started = true; };
          u.onend = function(){ setTimeout(adv, 250); };
          u.onerror = function(){ speechTimer = setTimeout(adv, ms); };
          synth.speak(u);
          setTimeout(function(){ if (my === speechTok && !started && !synth.speaking) speechTimer = setTimeout(adv, ms); }, 1200);
          return;
        } catch(e){}
      }
      speechTimer = setTimeout(adv, ms);
    }
    function startSpeech(i){ speechPlaying = true; speakIdx(i); updatePlayLabel(); }
    if (audio) {
      audio.addEventListener('timeupdate', function(){
        var f = audio.duration ? audio.currentTime / audio.duration : 0;
        var idx = 0; for (var k = 0; k < weights.length; k++) { if (f >= weights[k]) idx = k; }
        renderSub(idx);
        cur.textContent = tfmt(audio.currentTime);
        if (seek && audio.duration) seek.value = Math.round(f * 1000);
      });
      audio.addEventListener('loadedmetadata', function(){ dur.textContent = tfmt(audio.duration); });
      audio.addEventListener('play', updatePlayLabel);
      audio.addEventListener('pause', updatePlayLabel);
      audio.addEventListener('ended', function(){ updatePlayLabel(); });
      if (seek) seek.addEventListener('input', function(){ if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; });
    } else if (seek) {
      seek.addEventListener('input', function(){ var i = Math.min(sent.length - 1, Math.floor((seek.value / 1000) * sent.length)); if (speechPlaying) speakIdx(i); else { speechIdx = i; renderSub(i); } });
    }
    pp.addEventListener('click', function(){
      if (audio) { if (audio.paused) audio.play().catch(function(){}); else audio.pause(); }
      else { if (speechPlaying) stopSpeech(); else startSpeech(speechIdx >= sent.length - 1 && !speechPlaying ? 0 : speechIdx); }
    });
    rp.addEventListener('click', function(){
      if (audio) { audio.currentTime = 0; audio.play().catch(function(){}); }
      else startSpeech(0);
    });
    pv.addEventListener('click', function(){ loadLesson(li - 1, true); });
    nxb.addEventListener('click', function(){ loadLesson(li + 1, true); });
    $$('.playlist button', th).forEach(function(b, i){ b.addEventListener('click', function(){ loadLesson(i, true); }); });
    loadLesson(0, false);
    window.__theater = { load: loadLesson, get index(){ return li; } };
  }

  /* ---------- Library shelf tabs ---------- */
  var tabs = $$('.shelf-tabs [role=tab]');
  if (tabs.length) {
    function selectTab(t){
      tabs.forEach(function(x){
        var on = x === t;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
    }
    tabs.forEach(function(t, i){
      t.addEventListener('click', function(){ selectTab(t); });
      t.addEventListener('keydown', function(e){
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); selectTab(n); n.focus(); }
      });
    });
  }
})();
