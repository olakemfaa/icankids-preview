import { DAY, PHOTOS, WORRIES } from './data.js';
import { createBrain } from './chat.js';
import { createBooking } from './booking.js';
const $ = id => document.getElementById(id), root = document.documentElement;
const mobile = matchMedia('(max-width: 820px)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hot = window.claude?.hot, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const S = { kid: '', age: '', worry: 0 };
let world = null;

/* ---------- the child's name, everywhere ---------- */
const clean = s => [...s.normalize('NFC').replace(/[^\p{L}'’-]/gu, '')].slice(0, 10).join('').replace(/^./u, c => c.toUpperCase());
function words() {
  for (const el of document.querySelectorAll('[data-d]')) el.textContent = S.kid && el.dataset.p && (!el.dataset.only || el.dataset.only === S.age) ? el.dataset.p.replaceAll('{n}', S.kid) : el.dataset.d;
  world?.spell(S.kid.toUpperCase().replace(/[^\p{L}]/gu, ''));
}
let typing; $('kid').oninput = () => { clearTimeout(typing); typing = setTimeout(() => { S.kid = clean($('kid').value); words(); }, 420); };
$('age').onchange = () => { S.age = $('age').value; words(); };
$('meet').onsubmit = e => { e.preventDefault(); clearTimeout(typing); S.kid = clean($('kid').value); words(); $('kid').blur(); setTimeout(() => goTo('morning'), S.kid && !calm ? 900 : 0); };

/* ---------- getting around ---------- */
const stops = [...document.querySelectorAll('.stop')];
function goTo(id) { const el = $(id === 'hero' ? 'hello' : id); if (!el) return; const r = el.getBoundingClientRect(), y = r.top + scrollY, inWorld = el.classList.contains('stop') && id !== 'hello'; scrollTo({ top: Math.max(0, !inWorld ? y - (el.classList.contains('solid') ? 0 : 60) : mobile ? y + innerHeight * .02 : y + (r.height - innerHeight) / 2), behavior: calm ? 'auto' : 'smooth' }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.classList.contains('skip')) return; const id = a.getAttribute('href').slice(1); if (!id) return; e.preventDefault(); if (id === 'book-a-tour') { if (location.hash !== '#' + id) location.hash = id; route(); } else leave(id); });
// The page is one day. Each chapter holds still at its own hour; between chapters the camera, the light and the clock move together.
let zones = [], sliding = false;
function measure() { const h = innerHeight; zones = stops.map((el, i) => { const t = el.getBoundingClientRect().top + scrollY, H = el.offsetHeight, d = el.dataset; const z = { k: d.stop, t: +d.t, l: +(d.l || d.t), mode: d.mode, where: d.where, from: i ? t + h * (mobile ? .42 : .5) : h / 2, to: i === stops.length - 1 ? 1e7 : t + H - h * (mobile ? .3 : .5) }; if (z.to < z.from) z.from = z.to = (z.from + z.to) / 2; return z; }); }
const clock = m => `${Math.floor(m / 60) % 12 || 12}:${String(Math.floor(m / 5) * 5 % 60).padStart(2, '0')}`;
function scrolled() {
  document.body.classList.toggle('scrolled', scrollY > 200); if (booked || !zones.length) return;
  const c = scrollY + innerHeight / 2; let i = zones.findIndex(z => c <= z.to); if (i < 0) i = zones.length - 1; const z = zones[i], p = zones[i - 1] || z, f = c < z.from && p !== z ? (c - p.to) / (z.from - p.to) : 1, a = f < 1 ? p : z, on = f > .5 ? z : a, t = a.t + (z.t - a.t) * f, light = a.l + (z.l - a.l) * f;
  const solid = [...document.querySelectorAll('main .solid')].find(s => { const r = s.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; });
  $('clock').textContent = clock(t); $('where').textContent = solid ? solid.dataset.where : on.where; if (!sliding) $('time').value = t; $('time').style.setProperty('--at', (t - 390) / 705); $('time').setAttribute('aria-valuetext', `${clock(t)}, ${$('where').textContent}`); now = on.k;
  const full = solid && solid.getBoundingClientRect().top <= 0 && solid.getBoundingClientRect().bottom >= innerHeight;
  world?.set({ view: { a: a.k, b: z.k, f: f < 1 ? f : 0 }, mode: on.mode, time: light, blocks: on === zones[0] || on.mode === 'tour', running: !full });
}
const yFor = t => { const i = Math.max(1, zones.findIndex(z => t <= z.t)), a = zones[i - 1], b = zones[i], f = clamp((t - a.t) / (b.t - a.t), 0, 1); const mid = z => z === zones[0] ? innerHeight / 2 : mobile ? Math.min(z.to, z.from + innerHeight * .1) : z.to > 1e6 ? z.from + 60 : (z.from + z.to) / 2; return mid(a) + (mid(b) - mid(a)) * f - innerHeight / 2; };
$('time').oninput = e => { sliding = true; scrollTo({ top: +e.target.value <= 392 ? 0 : yFor(+e.target.value), behavior: 'instant' }); }; $('time').onchange = () => { sliding = false; };
let now = 'hero'; addEventListener('scroll', scrolled, { passive: true }); new ResizeObserver(() => { measure(); scrolled(); }).observe(document.body); addEventListener('resize', () => { measure(); scrolled(); });
const at = (list, t) => { let i = 0; while (i + 1 < list.length && list[i + 1][0] <= t) i++; return i; };
const stateOf = (room, t) => now === 'gate' ? 'gate' : room === 'infant' ? (t < 430 ? 'gate' : (t > 750 && t < 870) ? 'rest' : 'room') : DAY[room][at(DAY[room], t)][1];

/* ---------- photos: a pile to throw on a computer, a deck to swipe on a phone ---------- */
const pile = $('pile'); pile.innerHTML = PHOTOS.map(p => `<figure class="print"><img src="img/${p[0]}.jpg" width="500" height="500" alt="" draggable="false"><figcaption>${p[1]}</figcaption></figure>`).join('');
const prints = [...pile.children].map((el, i) => ({ el, i, x: 0, y: 0, r: 0, vx: 0, vy: 0, tx: null })); let top = 20, moving = false;
const put = p => p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg)`;
function scatter(anim) { const w = pile.clientWidth - 236, cols = 6; prints.map(p => p).sort(() => anim ? Math.random() - .5 : 0).forEach((p, n) => { const c = n % cols, row = Math.floor(n / cols); p.tx = clamp(w * c / (cols - 1) + (Math.random() - .5) * 46, 0, w); p.ty = row * 318 + (Math.random() - .5) * 44 + 14; p.tr = (Math.random() - .5) * 17; if (!anim) { p.x = p.tx; p.y = p.ty; p.r = p.tr; p.tx = null; put(p); } }); if (anim) spin(); }
function deck() { prints.forEach((p, n) => { p.x = 0; p.y = n * 3 - 4; p.r = n ? (n % 2 ? 1 : -1) * (2 + n * .7) : -1.5; p.el.style.zIndex = 50 - n; p.el.style.transition = 'transform .4s cubic-bezier(.16,1,.3,1)'; p.el.style.opacity = n > 4 ? 0 : 1; put(p); }); }
function spin() { if (moving) return; moving = true; const f = () => { let on = false; const w = pile.clientWidth - 200, h = pile.clientHeight - 220; for (const p of prints) { if (p.tx !== null) { p.x += (p.tx - p.x) * .13; p.y += (p.ty - p.y) * .13; p.r += (p.tr - p.r) * .13; if (Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) < .5) p.tx = null; else on = true; put(p); } else if (!p.held && Math.hypot(p.vx, p.vy) > .15) { p.x += p.vx; p.y += p.vy; p.r += p.vx * .05; p.vx *= .94; p.vy *= .94; if (p.x < -20 || p.x > w) { p.vx *= -.7; p.x = clamp(p.x, -20, w); } if (p.y < -30 || p.y > h) { p.vy *= -.7; p.y = clamp(p.y, -30, h); } on = true; put(p); } } if (on) requestAnimationFrame(f); else moving = false; }; requestAnimationFrame(f); }
prints.forEach(p => {
  let sx, sy, ox, oy, lx, ly; const el = p.el;
  el.onpointerdown = e => { if (mobile && prints[0] !== p) return; p.held = true; p.tx = null; el.setPointerCapture(e.pointerId); sx = lx = e.clientX; sy = ly = e.clientY; ox = p.x; oy = p.y; p.vx = p.vy = 0; if (!mobile) el.style.zIndex = ++top; else el.style.transition = 'none'; };
  el.onpointermove = e => { if (!p.held) return; p.vx = p.vx * .4 + (e.clientX - lx) * .6; p.vy = p.vy * .4 + (e.clientY - ly) * .6; lx = e.clientX; ly = e.clientY; p.x = ox + e.clientX - sx; if (!mobile) p.y = oy + e.clientY - sy; else p.r = p.x * .06; put(p); };
  const end = () => { if (!p.held) return; p.held = false; if (!mobile) { const s = Math.hypot(p.vx, p.vy), k = s > 30 ? 30 / s : 1; p.vx *= k; p.vy *= k; return spin(); } if (Math.abs(p.x) > 60) { el.style.transition = 'transform .28s ease-in'; p.x = Math.sign(p.x) * 460; p.r = Math.sign(p.x) * 24; put(p); setTimeout(() => { prints.push(prints.shift()); deck(); }, 260); } else deck(); };
  el.onpointerup = end; el.onpointercancel = end;
});
mobile ? deck() : scatter(false);

/* ---------- worries ---------- */
$('wlist').innerHTML = WORRIES.map((w, i) => `<li><button type="button" data-i="${i}" aria-controls="wpanel">${w[0]}</button></li>`).join('');
function worry(i, move) { S.worry = i; const w = WORRIES[i], q = w[2].replace('“Yea School.”', '‘Yea School.’'); [...$('wlist').querySelectorAll('button')].forEach((b, n) => b.setAttribute('aria-expanded', n === i)); const p = $('wpanel'); p.innerHTML = `<p>${w[1]}</p><blockquote>“${q}”<footer>${w[3]}</footer></blockquote>`; if (mobile) $('wlist').children[i].append(p); if (move) { p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } }
$('wlist').onclick = e => { const b = e.target.closest('button'); if (b) worry(+b.dataset.i, true); };

/* ---------- the booking page: its own view, with its own link (#book-a-tour) ---------- */
let booking, booked = false, back = 0;
function route() {
  const on = location.hash === '#book-a-tour'; if (on === booked) return; booked = on;
  if (on) { back = scrollY; world?.set({ running: false }); }
  document.body.classList.toggle('booking', on); $('book').hidden = !on; $('main').hidden = on; document.title = on ? 'Book a tour, I Can Kids preview' : TITLE;
  if (on) { booking.open(); scrollTo({ top: 0, behavior: 'instant' }); $('bTitle').focus({ preventScroll: true }); }
  else { startWorld(); measure(); scrollTo({ top: back, behavior: 'instant' }); scrolled(); }
}
const TITLE = document.title; addEventListener('hashchange', route);
function leave(id) { if (booked) { back = 0; history.replaceState(null, '', '#hello'); route(); } goTo(id); }

/* ---------- chat ---------- */
const brain = createBrain(() => S.kid), log = $('log'); let busy = false;
const line = (t, me) => { const p = document.createElement('p'); if (me) p.className = 'me'; p.textContent = t; log.append(p); log.scrollTop = log.scrollHeight; return p; };
const chips = list => { $('chips').replaceChildren(...list.map(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => say(c); return b; })); log.scrollTop = log.scrollHeight; };
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
async function say(t) { if (busy || !t.trim()) return; busy = true; line(t, true); chips([]); const r = brain.reply(t); for (const s of r.say) { const d = line('•••'); d.classList.add('dots'); await wait(420 + Math.min(500, s.length * 3)); d.remove(); line(s); } busy = false; chips(r.chips); if (r.done && !booked) world?.party(); if (r.jump) { if (mobile) openChat(false); leave(r.jump); } if (!mobile && !$('chat').hidden) $('q').focus({ preventScroll: true }); }
function openChat(on) { $('chat').hidden = !on; $('chatBtn').hidden = on; $('chatBtn').setAttribute('aria-expanded', on); if (on) { if (!log.children.length) { line(S.kid ? `Hi! What would you like to know before ${S.kid} visits?` : 'Hi! What would you like to know about I Can Kids?'); chips(['How much is it?', 'What do they eat?', 'My child is 2', 'Book a tour']); } if (!mobile) $('q').focus({ preventScroll: true }); else $('chatClose').focus(); } else $('chatBtn').focus({ preventScroll: true }); }
$('chatBtn').onclick = () => openChat(true); $('askElse').onclick = () => openChat(true); $('chatClose').onclick = () => openChat(false); $('chat').onkeydown = e => { if (e.key === 'Escape') openChat(false); };
$('ask').onsubmit = e => { e.preventDefault(); if (busy) return; const t = $('q').value; $('q').value = ''; say(t); };

/* ---------- start ---------- */
const FIELDS = ['kid', 'age', 'bKid', 'bName', 'bPhone', 'bMail'];
hot?.snapshot?.(() => ({ v: 2, s: S, f: FIELDS.map(i => $(i).value), y: scrollY }));
async function boot(d) {
  if (d?.v === 2) { Object.assign(S, d.s); FIELDS.forEach((k, i) => $(k).value = d.f?.[i] ?? ''); }
  booking = createBooking({ S, clean, onName: words }); worry(S.worry); words(); measure(); route();
  if (!booked) await startWorld(); document.body.dataset.ready = '1';
}
let started; const startWorld = () => started ||= makeWorld();
async function makeWorld() {
  try {
    await Promise.race([document.fonts.load('80px "Bagel Fat One"'), new Promise(r => setTimeout(r, 2500))]);
    const { createWorld } = await import('./world.js');
    world = window.__world = await createWorld($('world'), { mobile, calm, onTap: o => { if (o.say) $('speech').textContent = o.say; } });
    world.set({ stateOf }); world.onframe = () => { const b = world.bubble(), el = $('speech'); el.hidden = !b; if (b) el.style.transform = `translate(${clamp(b.x, 120, innerWidth - 120)}px, ${Math.max(90, b.y)}px) translate(-50%, -115%)`; };
    words(); measure(); scrolled(); setTimeout(() => { if (now === 'hero' && scrollY < 100) $('speech').textContent = world.sayFrom(world.mascot, 5200) && 'Tap anyone!'; }, 2600);
  } catch (e) { console.error('3D is off:', e); document.body.classList.add('nogl'); }
}
hot?.ready ? hot.ready(boot) : boot(hot?.data);
