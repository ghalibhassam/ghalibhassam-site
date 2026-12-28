// Everything on the page is in the HTML already. This only adds the small interactions.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Thesis cards: arrow buttons
const track = document.querySelector('.track');
if (track) {
  document.querySelectorAll('.arrows button').forEach((b) => b.addEventListener('click', () => {
    track.scrollBy({ left: b.dataset.go * Math.min(528, track.clientWidth * 0.84), behavior: calm.matches ? 'auto' : 'smooth' });
  }));
}

// Follower window: pick a channel
const win = document.querySelector('.win');
if (win) {
  const picks = [...win.querySelectorAll('button')];
  const parts = [...win.querySelectorAll('.share i')];
  const start = parts.map((p) => p.style.background);
  picks.forEach((b, i) => b.addEventListener('click', () => {
    picks.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    win.querySelector('.big').textContent = b.dataset.n;
    win.querySelector('.say').textContent = b.dataset.say;
    parts.forEach((p, j) => { p.style.background = i === 0 ? start[j] : j === i - 1 ? '#9B1B30' : '#ECE9E6'; });
  }));
}

// Playbook card: shows halfway through a remote job article, and stays away once closed
const pop = document.querySelector('.pop');
if (pop) {
  let closed = false;
  try { closed = localStorage.getItem('playbook-closed') === '1'; } catch {}
  const close = () => {
    closed = true;
    pop.hidden = true;
    try { localStorage.setItem('playbook-closed', '1'); } catch {}
  };
  const check = () => {
    if (closed) return;
    const box = document.querySelector('article').getBoundingClientRect();
    if (innerHeight - box.top > box.height / 2) pop.hidden = false;
  };
  pop.querySelector('button').addEventListener('click', close);
  pop.querySelector('a').addEventListener('click', close);
  addEventListener('scroll', check, { passive: true });
  check();
}

// Videos in articles: load the YouTube player only when someone presses play
document.querySelectorAll('[data-yt]').forEach((a) => a.addEventListener('click', (ev) => {
  if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
  ev.preventDefault();
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1`;
  f.title = a.getAttribute('aria-label').replace('Play video: ', '');
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  a.replaceWith(f);
}));
