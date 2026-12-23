/* Somewhere in the Stars. Plain JavaScript, no libraries. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- remembering discoveries (optional: works without it) ---------- */
  const KEY = 'somewhere-in-the-stars';
  let found = new Set();
  try { found = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...found])); } catch (e) {} };

  const stars = $$('.star');
  const toggles = $$('.memory-toggle');
  const lines = $$('.links line');
  const total = toggles.length + stars.length + 1; // +1 for the letter

  function paint() {
    $('#found').textContent = found.size;
    $('#total').textContent = total;
    const lit = stars.map((s, i) => found.has('s' + i));
    stars.forEach((s, i) => s.classList.toggle('found', lit[i]));
    lines.forEach((l) => l.classList.toggle('on', lit[l.dataset.a] && lit[l.dataset.b]));
    const count = lit.filter(Boolean).length;
    $('#stars-found').textContent = count;
    $('#sky-complete').hidden = count !== stars.length;
  }
  function discover(id) { found.add(id); save(); paint(); }

  /* ---------- moving between the five destinations ---------- */
  const places = $$('.destination');
  function show(moveFocus) {
    const id = location.hash.slice(1);
    if (id === 'main') return;
    const place = places.find((p) => p.id === id) || places[0];
    places.forEach((p) => p.classList.toggle('is-active', p === place));
    $$('.map a').forEach((a) => {
      if (a.hash === '#' + place.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    scrollTo({ top: 0, behavior: 'instant' });
    if (moveFocus) place.focus({ preventScroll: true });
  }
  addEventListener('hashchange', () => show(true));

  $('#enter').addEventListener('click', () => {
    if (calm.matches) { location.hash = 'archive'; return; }
    const veil = $('#veil');
    veil.classList.add('on');
    setTimeout(() => { location.hash = 'archive'; setTimeout(() => veil.classList.remove('on'), 150); }, 550);
  });

  /* ---------- memory cards ---------- */
  toggles.forEach((button) => button.addEventListener('click', () => {
    const card = button.closest('.memory');
    const open = card.classList.toggle('open');
    button.setAttribute('aria-expanded', open);
    button.querySelector('.peek').textContent = open ? 'close' : 'open';
    if (open) discover(button.dataset.id);
  }));

  /* ---------- constellation ---------- */
  const messages = $$('#star-messages li');
  const card = $('#star-card');
  function openStar(i) {
    stars.forEach((s, n) => s.classList.toggle('current', n === i));
    $('#star-title').textContent = messages[i].dataset.title;
    $('#star-text').textContent = messages[i].textContent;
    card.classList.remove('pop');
    void card.offsetWidth; // restart the little animation
    card.classList.add('pop');
    discover('s' + i);
    if (card.getBoundingClientRect().bottom > innerHeight - 70) {
      card.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
    }
  }
  stars.forEach((star, i) => {
    star.addEventListener('click', () => openStar(i));
    star.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStar(i); }
    });
  });
  $('#reset-sky').addEventListener('click', () => {
    stars.forEach((s, i) => { found.delete('s' + i); s.classList.remove('current'); });
    $('#star-title').textContent = 'Choose a star';
    $('#star-text').textContent = 'Any one will do. There’s no right order.';
    save(); paint();
  });

  /* ---------- letter ---------- */
  const envelope = $('#envelope');
  const letter = $('#letter');
  let timer;
  function setLetter(open) {
    clearTimeout(timer);
    envelope.classList.toggle('open', open);
    envelope.setAttribute('aria-expanded', open);
    envelope.querySelector('.sr').textContent = open ? 'Close the letter' : 'Open the letter';
    $('#env-hint').textContent = open ? 'it’s yours to keep' : 'break the seal';
    if (open) {
      discover('letter');
      letter.classList.remove('closing');
      timer = setTimeout(() => {
        letter.classList.add('show');
        letter.focus({ preventScroll: true });
        letter.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
      }, calm.matches ? 0 : 1100);
    } else {
      letter.classList.add('closing');
      timer = setTimeout(() => {
        letter.classList.remove('show', 'closing');
        envelope.scrollIntoView({ block: 'center' });
      }, calm.matches ? 0 : 450);
    }
  }
  envelope.addEventListener('click', () => setLetter(!envelope.classList.contains('open')));
  $('#close-letter').addEventListener('click', () => { setLetter(false); envelope.focus({ preventScroll: true }); });

  /* ---------- birthday candle ---------- */
  $('#candle').addEventListener('click', () => {
    const candle = $('#candle');
    const blown = candle.getAttribute('aria-pressed') !== 'true';
    candle.setAttribute('aria-pressed', blown);
    $('#candle-label').textContent = blown ? 'tap to light it again' : 'close your eyes, make a wish, then tap the candle';
    $('#wish-reply').textContent = blown ? 'okay, don’t tell me. I hope you get it.' : '';
    const star = $('.shooting');
    star.classList.remove('go');
    if (blown) { void star.offsetWidth; star.classList.add('go'); }
  });

  /* ---------- background music ---------- */
  const song = new Audio('music/song.mp3');
  song.loop = true;
  song.volume = 0.4; // 0 is silent, 1 is full

  const musicButton = $('#music');
  const setMusicLabel = (playing) => {
    musicButton.setAttribute('aria-pressed', playing);
    musicButton.textContent = playing ? 'pause music' : 'play music';
  };

  musicButton.addEventListener('click', () => {
    if (song.paused) {
      song.play().catch(() => { musicButton.textContent = 'song not found'; });
    } else {
      song.pause();
    }
  });
  song.addEventListener('play', () => setMusicLabel(true));
  song.addEventListener('pause', () => setMusicLabel(false));

  paint();
  show(false);
})();
/* corner video */
(() => {
  const box = document.getElementById('montage');
  const video = document.getElementById('montage-video');
  if (!box || !video) return;
  video.muted = true;
  const reveal = () => { box.hidden = false; video.play().catch(() => {}); };
  if (video.readyState >= 1) reveal();
  else video.addEventListener('loadedmetadata', reveal, { once: true });
  video.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
})();