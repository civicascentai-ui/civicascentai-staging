(() => {
  'use strict';
  const $ = (s, b=document) => b.querySelector(s);
  const $$ = (s, b=document) => Array.from(b.querySelectorAll(s));

  // mobile menu
  const mb = $('.menu-btn'), menu = $('#menu');
  if (mb && menu) {
    mb.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      mb.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; mb.setAttribute('aria-expanded','false'); mb.focus(); } });
  }

  // Ask Joseph panel
  const dlg = $('#ask');
  let lastFocus = null;
  if (dlg && typeof dlg.showModal === 'function') {
    $$('[data-ask-open]').forEach(b => b.addEventListener('click', () => { lastFocus = b; dlg.showModal(); }));
    $('[data-ask-close]', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close(); } });
    dlg.addEventListener('close', () => { if (lastFocus) lastFocus.focus({preventScroll:true}); });
  } else {
    $$('.launcher').forEach(b => b.hidden = true);
  }

  // lesson player
  const player = $('.player');
  if (player) {
    const L = JSON.parse(player.dataset.lessons);
    const audio = $('[data-audio]', player);
    const big = $('[data-big-play]', player);
    const items = $$('.plist button', player);
    let cur = 0;
    big.hidden = false;
    const label = () => {
      const playing = !audio.paused && !audio.ended;
      big.setAttribute('aria-label', (playing ? player.dataset.pause : player.dataset.play) + ': ' + L[cur].title);
      big.hidden = playing || audio.currentTime > 0;
    };
    const pick = (i, autoplay) => {
      i = (i + L.length) % L.length;
      const wasPlaying = !audio.paused && !audio.ended;
      if (i !== cur) {
        audio.pause();
        audio.src = L[i].src;
        items[cur].setAttribute('aria-pressed','false');
        cur = i;
        items[cur].setAttribute('aria-pressed','true');
        $('[data-now-title]', player).textContent = L[cur].title;
        $('[data-now-desc]', player).textContent = L[cur].desc;
        audio.setAttribute('aria-label', L[cur].title);
      }
      const of = player.dataset.of.replace('{n}', String(cur+1));
      $('[data-now-no]', player).textContent = of;
      $('[data-count]', player).textContent = of;
      if (autoplay || wasPlaying) audio.play().catch(()=>{});
      label();
    };
    items.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));
    $('[data-prev]', player).addEventListener('click', () => pick(cur-1, false));
    $('[data-next]', player).addEventListener('click', () => pick(cur+1, false));
    big.addEventListener('click', () => { audio.play().catch(()=>{}); });
    audio.addEventListener('play', label);
    audio.addEventListener('pause', label);
    audio.addEventListener('ended', label);
    const listen = $('[data-listen]');
    if (listen) listen.addEventListener('click', () => { setTimeout(() => { audio.play().catch(()=>{}); }, 450); });
  }

  // mobile sticky CTA: show after hero, hide at final CTA
  const sticky = $('[data-sticky]');
  if (sticky) {
    const hero = $('.hero'), fin = $('.final'), foot = $('.foot');
    const upd = () => {
      if (innerWidth >= 900) { sticky.hidden = true; return; }
      const pastHero = hero.getBoundingClientRect().bottom < 80;
      const nearEnd = fin.getBoundingClientRect().top < innerHeight || foot.getBoundingClientRect().top < innerHeight;
      const dialogOpen = !!$('dialog[open]');
      sticky.hidden = !pastHero || nearEnd || dialogOpen;
    };
    addEventListener('scroll', upd, {passive:true});
    addEventListener('resize', upd);
    document.addEventListener('close', upd, true);
    upd();
  }
})();
