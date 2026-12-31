/* CivicAscent AI — Glitch-model interactive controller ($0 static vanilla JS) */
(function(){
  'use strict';
  var D = window.GLITCH_MODEL || {};
  var T = D.t || {};
  var lang = D.lang === 'es' ? 'es' : 'en';
  var clips = D.clips || [];
  var synth = window.speechSynthesis || null;

  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* Sticky header menu drawer */
  var menuBtn = $('#menu-btn');
  var drawer = $('#nav-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function(){
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      drawer.hidden = open;
    });
    $$('#nav-drawer a').forEach(function(a){
      a.addEventListener('click', function(){
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }

  /* Subtle scroll reveal */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    $$('.reveal').forEach(function(el){ io.observe(el); });
  }

  /* Certificate lightbox modal */
  var certBtn = $('#open-cert-modal');
  var certModal = $('#cert-modal');
  var certClose = $('#close-cert-modal');
  var certZoom = $('#zoom-cert-modal');
  var certBody = $('#cert-modal-body');
  if (certBtn && certModal) {
    certBtn.addEventListener('click', function(){
      if (typeof certModal.showModal === 'function') certModal.showModal();
      else certModal.setAttribute('open', '');
    });
  }
  if (certClose && certModal) {
    certClose.addEventListener('click', function(){
      if (typeof certModal.close === 'function') certModal.close();
      else certModal.removeAttribute('open');
    });
  }
  if (certZoom && certBody) {
    certZoom.addEventListener('click', function(){
      var z = certBody.classList.toggle('zoomed');
      certZoom.textContent = z ? (T.zoomOut || 'Reset zoom') : (T.zoomIn || 'Zoom in');
    });
  }

  /* SpeechSynthesis + synchronized subtitle clip player */
  var activeIdx = 0;
  var lineIdx = 0;
  var playing = false;
  var muted = false;
  var timer = null;
  var playToken = 0;

  var stageBg = $('#stage-bg');
  var stageJoseph = $('#stage-joseph');
  var stageKicker = $('#stage-kicker');
  var stageCenterPlay = $('#stage-center-play');
  var stageSubs = $('#stage-subs');
  var btnPlay = $('#btn-play');
  var btnMute = $('#btn-mute');
  var btnReplay = $('#btn-replay');
  var clipTitle = $('#clip-active-title');
  var clipDesc = $('#clip-active-desc');
  var clipLink = $('#clip-active-link');
  var clipCounter = $('#clip-counter');
  var btnPrev = $('#btn-prev');
  var btnNext = $('#btn-next');
  var plCards = $$('.playlist-card');

  function pickVoice(){
    if (!synth) return null;
    var vs = synth.getVoices() || [];
    var want = lang === 'es' ? /^es/i : /^en/i;
    var list = vs.filter(function(v){ return want.test(v.lang); });
    if (lang === 'es') {
      var lat = list.filter(function(v){ return /es[-_](US|MX|419)/i.test(v.lang); });
      if (lat.length) return lat[0];
    }
    return list[0] || null;
  }
  if (synth && synth.onvoiceschanged !== undefined) {
    try { synth.addEventListener('voiceschanged', function(){}); } catch(e){}
  }

  function stopSpeech(){
    playToken++;
    if (timer) { clearTimeout(timer); timer = null; }
    if (synth) { try { synth.cancel(); } catch(e){} }
  }

  function renderSubs(){
    var c = clips[activeIdx];
    if (!c || !stageSubs) return;
    var lines = c.lines || [];
    var past = lines.slice(0, lineIdx).join(' ');
    var cur = lines[lineIdx] || lines[0] || '';
    stageSubs.innerHTML = (past ? '<span class="said">' + esc(past) + '</span> ' : '') + '<span class="cur">' + esc(cur) + '</span>';
  }

  function syncButtons(){
    var c = clips[activeIdx];
    if (btnPlay) btnPlay.textContent = playing ? (T.pause || 'Pause') : (T.play || 'Play');
    if (stageCenterPlay && c) {
      stageCenterPlay.textContent = playing
        ? (T.pause || 'Pause')
        : ((T.playClip || 'Play clip') + ' · ' + c.dur);
    }
    if (btnMute) btnMute.textContent = muted ? (T.unmute || 'Unmute') : (T.mute || 'Mute');
  }

  function speakLine(){
    stopSpeech();
    var c = clips[activeIdx];
    if (!c) return;
    renderSubs();
    if (!playing) return;
    var lines = c.lines || [];
    if (lineIdx >= lines.length) {
      playing = false;
      lineIdx = 0;
      renderSubs();
      syncButtons();
      return;
    }
    var my = ++playToken;
    var text = lines[lineIdx];
    var advance = function(){
      if (my !== playToken) return;
      lineIdx++;
      if (lineIdx < lines.length) {
        speakLine();
      } else {
        playing = false;
        lineIdx = 0;
        renderSubs();
        syncButtons();
      }
    };
    var fallbackMs = Math.max(2400, text.length * 58);
    if (synth && !muted) {
      try {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang === 'es' ? 'es-US' : 'en-US';
        var v = pickVoice();
        if (v) u.voice = v;
        u.rate = 0.98;
        u.onend = advance;
        u.onerror = function(){ timer = setTimeout(advance, fallbackMs); };
        synth.speak(u);
        timer = setTimeout(advance, Math.max(fallbackMs + 4500, 9000));
        return;
      } catch(e){}
    }
    timer = setTimeout(advance, fallbackMs);
  }

  function loadClip(idx, autoPlay){
    if (!clips.length) return;
    activeIdx = (idx + clips.length) % clips.length;
    lineIdx = 0;
    playing = !!autoPlay;
    stopSpeech();
    var c = clips[activeIdx];
    if (stageBg) stageBg.src = c.bg;
    if (stageJoseph) { stageJoseph.src = c.joseph; stageJoseph.alt = c.josephAlt || 'Joseph'; }
    if (stageKicker) stageKicker.textContent = c.kicker + ' · ' + c.dur;
    if (clipTitle) clipTitle.textContent = c.title;
    if (clipDesc) clipDesc.textContent = c.desc;
    if (clipLink) { clipLink.href = c.href; clipLink.textContent = c.linkLabel; }
    if (clipCounter) {
      clipCounter.textContent = (T.clipOf || 'Lesson {n} of {t}')
        .replace('{n}', String(activeIdx + 1))
        .replace('{t}', String(clips.length));
    }
    plCards.forEach(function(btn, i){
      btn.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
    });
    renderSubs();
    syncButtons();
    if (playing) speakLine();
  }

  function togglePlay(){
    if (playing) {
      playing = false;
      stopSpeech();
      syncButtons();
    } else {
      playing = true;
      syncButtons();
      speakLine();
    }
  }

  if (btnPlay) btnPlay.addEventListener('click', togglePlay);
  if (stageCenterPlay) stageCenterPlay.addEventListener('click', togglePlay);
  if (btnMute) {
    btnMute.addEventListener('click', function(){
      muted = !muted;
      syncButtons();
      if (playing) speakLine();
    });
  }
  if (btnReplay) {
    btnReplay.addEventListener('click', function(){
      lineIdx = 0;
      playing = true;
      syncButtons();
      speakLine();
    });
  }
  if (btnPrev) btnPrev.addEventListener('click', function(){ loadClip(activeIdx - 1, false); });
  if (btnNext) btnNext.addEventListener('click', function(){ loadClip(activeIdx + 1, false); });

  plCards.forEach(function(btn, i){
    btn.addEventListener('click', function(){ loadClip(i, true); });
  });

  /* External triggers: hero "Meet Joseph" & phase preview clips */
  $$('[data-play-clip]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var idx = parseInt(btn.getAttribute('data-play-clip') || '0', 10);
      loadClip(isNaN(idx) ? 0 : idx, true);
      var lab = $('#lab');
      if (lab) lab.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (clips.length) loadClip(0, false);
})();
