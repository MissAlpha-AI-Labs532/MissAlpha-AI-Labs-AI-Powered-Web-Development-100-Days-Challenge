(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const THEMES = {
  aurora: { words: ['feel like silk', 'glow softly', 'flow with you'], kw: ['calm','soft','smooth','glow','gradient','dream','aurora','purple','default'] },
  cyber:  { words: ['hum with neon', 'look like the future', 'run on code'], kw: ['dark','neon','tech','cyber','future','hacker','green','sharp','robot'] },
  paper:  { words: ['read like a book', 'stay timeless', 'say more with less'], kw: ['minimal','clean','editorial','light','paper','classic','serif','simple','book'] },
  sunset: { words: ['warm every visitor', 'burn bright', 'turn heads'], kw: ['warm','sunset','bold','fun','orange','pink','playful','vibrant','friendly','creative'] }
};

/* ---------- Silk smooth scroll ---------- */
const wrap = $('#smooth'); let cur = 0, target = 0;
const setH = () => document.body.style.height = wrap.getBoundingClientRect().height + 'px';
new ResizeObserver(setH).observe(wrap); addEventListener('load', setH);
const prog = $('#progress');
(function loop() {
  target = scrollY; cur += (target - cur) * (reduce ? 1 : 0.075);
  if (Math.abs(target - cur) < .05) cur = target;
  wrap.style.transform = `translate3d(0,${-cur}px,0)`;
  const max = document.body.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? cur / max : 0})`;
  $$('[data-speed]').forEach(el => el.style.transform = `translateY(${cur * parseFloat(el.dataset.speed) * -1}px)`);
  requestAnimationFrame(loop);
})();
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault();
  scrollTo({ top: t.id === 'top' ? 0 : t.offsetTop, behavior: 'smooth' });
}));

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
  const n = $('[data-count]', e.target); if (n) count(n);
}), { threshold: .15 });
$$('[data-reveal]').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });
function count(n) {
  const end = +n.dataset.count, t0 = performance.now();
  (function s(t) { const p = Math.min((t - t0) / 1600, 1); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(s); })(t0);
}

/* ---------- Cursor, magnetic buttons, tilt ---------- */
const cur$ = $('#cursor'); let mx = 0, my = 0, cx = 0, cy = 0;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
(function c() { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur$.style.left = cx + 'px'; cur$.style.top = cy + 'px'; requestAnimationFrame(c); })();
$$('a,button,input').forEach(el => { el.addEventListener('mouseenter', () => cur$.classList.add('big')); el.addEventListener('mouseleave', () => cur$.classList.remove('big')); });
$$('.magnetic').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});
$$('.tilt').forEach(c => {
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`; });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

/* ---------- Typewriter ---------- */
let wi = 0, ci = 0, del = false, theme = 'aurora';
(function type() {
  const w = THEMES[theme].words[wi % 3], el = $('#type');
  ci += del ? -1 : 1; el.textContent = w.slice(0, ci);
  let d = del ? 35 : 80;
  if (!del && ci === w.length) { del = true; d = 1600; } else if (del && ci === 0) { del = false; wi++; d = 350; }
  setTimeout(type, d);
})();

/* ---------- Background canvas (changes per design) ---------- */
const cv = $('#bg'), g = cv.getContext('2d'); let W, H, P = [];
const col = () => getComputedStyle(root).getPropertyValue('--a').trim();
const colB = () => getComputedStyle(root).getPropertyValue('--b').trim();
function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; P = Array.from({ length: Math.min(90, W / 14 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 3 + 1, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, p: Math.random() * 6 })); }
addEventListener('resize', resize); resize();
let t = 0;
(function draw() {
  t += .01; g.clearRect(0, 0, W, H); const a = col(), b = colB();
  g.globalAlpha = 1;
  if (theme === 'aurora') {
    [[a, .3, .35], [b, .7, .6]].forEach(([c, fx, fy], i) => {
      const x = W * (fx + Math.sin(t + i * 2) * .15), y = H * (fy + Math.cos(t * .8 + i) * .15), r = Math.max(W, H) * .4;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c + '55'); gr.addColorStop(1, 'transparent');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    });
    g.strokeStyle = a + '33'; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * (.5 + k * .08) + Math.sin(x * .004 + t + k) * 50); g.stroke(); }
  } else if (theme === 'cyber') {
    g.strokeStyle = a + '14'; g.lineWidth = 1; const s = 50, o = (t * 40) % s;
    for (let x = 0; x < W; x += s) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = -s; y < H; y += s) { g.beginPath(); g.moveTo(0, y + o); g.lineTo(W, y + o); g.stroke(); }
    P.forEach((p, i) => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      g.fillStyle = a; g.fillRect(p.x, p.y, 2, 2);
      for (let j = i + 1; j < P.length; j++) { const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 120) { g.strokeStyle = a + Math.floor((1 - d / 120) * 80).toString(16).padStart(2, '0'); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); } } });
  } else if (theme === 'paper') {
    g.fillStyle = a + '22'; P.slice(0, 30).forEach(p => { p.x += p.vx * .2; p.y += p.vy * .2; if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0; g.beginPath(); g.arc(p.x, p.y, p.r * 1.5, 0, 7); g.fill(); });
  } else {
    P.forEach(p => { p.y -= p.r * .35; p.x += Math.sin(t * 2 + p.p) * .5; if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
      const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 14); gr.addColorStop(0, (p.r > 2.5 ? b : a) + '66'); gr.addColorStop(1, 'transparent'); g.fillStyle = gr; g.fillRect(p.x - p.r * 14, p.y - p.r * 14, p.r * 28, p.r * 28); });
  }
  requestAnimationFrame(draw);
})();

/* ---------- Theme switching ---------- */
function setTheme(n, msg) {
  if (!THEMES[n]) return; theme = n; root.dataset.theme = n; wi = 0; ci = 0; del = false;
  $$('.themes button').forEach(b => b.classList.toggle('on', b.dataset.set === n));
  try { localStorage.setItem('lumen-theme', n); } catch (e) {}
  if (msg) $('#hint').textContent = msg;
}
$$('.themes button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.set, `Switched to the ${b.textContent} design.`)));
try { const s = localStorage.getItem('lumen-theme'); if (s) setTheme(s); } catch (e) {}

/* ---------- AI theme picker (keyword scoring; swap pick() for a real API call) ---------- */
function pick(text) {
  const w = text.toLowerCase(); let best = null, top = 0;
  for (const [n, o] of Object.entries(THEMES)) { const s = o.kw.reduce((a, k) => a + (w.includes(k) ? 1 : 0), 0); if (s > top) { top = s; best = n; } }
  return best;
}
$('#promptForm').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#promptInput').value.trim(); if (!v) return;
  const h = $('#hint'); h.textContent = 'Thinking…';
  setTimeout(() => { const n = pick(v); n ? setTheme(n, `For “${v}” Lumen chose the ${n} design.`) : h.textContent = 'No clear match. Try words like calm, neon, minimal or warm.'; }, 700);
});

/* ---------- Chat assistant ---------- */
const chat = $('#chat'), body = $('#chatBody');
$('#chatFab').addEventListener('click', () => { chat.classList.toggle('open'); $('#chatInput').focus(); });
$('#chatClose').addEventListener('click', () => chat.classList.remove('open'));
const say = (t, me) => { const d = document.createElement('div'); d.className = 'msg ' + (me ? 'me' : 'bot'); body.append(d);
  if (me) d.textContent = t; else { let i = 0; (function s() { d.textContent = t.slice(0, ++i); body.scrollTop = body.scrollHeight; if (i < t.length) setTimeout(s, 14); })(); }
  body.scrollTop = body.scrollHeight; };
function reply(q) {
  const l = q.toLowerCase(), n = pick(l);
  if (/(make|switch|change|use|show).*(design|theme|it|look)|^(make|switch)/.test(l) && n) { setTheme(n, `Switched to the ${n} design.`); return `Done. The ${n} design is now live.`; }
  if (/price|cost|free/.test(l)) return 'This template is free. Edit the three files and host them anywhere.';
  if (/scroll|smooth|silk/.test(l)) return 'Scrolling uses a lerp loop: the page eases toward your scroll position every frame.';
  if (/design|theme/.test(l)) return 'There are four: Aurora, Cyber, Paper and Sunset. Say “make it neon” and I will switch.';
  if (/hello|hi|hey/.test(l)) return 'Hello! Ask about features, or describe a mood to change the design.';
  return 'I can explain features or change the design. Try “make it warm” or “how does scrolling work?”';
}
$('#chatForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatInput'), v = i.value.trim(); if (!v) return; i.value = ''; say(v, true); setTimeout(() => say(reply(v)), 450); });
})();
