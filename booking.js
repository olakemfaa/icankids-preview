// The tour landing page: its own view at #book-a-tour. Three short steps, then a ticket.
import { DAY } from './data.js';
const $ = id => document.getElementById(id);
const ROOMS = {
  infant: { chip: '6 weeks to 1 year', room: 'the baby room', pic: 'room-infant', cap: 'The real baby room', see: { m: 'Floor time and first songs', a: 'Naps and bottles, on each baby’s clock' } },
  toddler: { chip: '14 months to 2', room: 'the toddler room', pic: 'room-toddler', cap: 'The real toddler room' },
  preschool: { chip: '3 or 4', room: 'the preschool room', pic: 'room-preschool', cap: 'The real preschool room' },
  kinder: { chip: '5 or 6', room: 'the kindergarten room', pic: 'room-kindergarten', cap: 'The real kindergarten room' },
  school: { chip: 'Older', room: 'school-age care', pic: 'room-camp', cap: 'School age and summer camp', see: { m: 'A quiet look around', a: 'Homework and outside play' } }
};
// the hours each class is most worth seeing, from the center's posted schedules (rest time and diaper changes left out)
const TIMES = { infant: [540, 600, 660, 900, 960, 1020], toddler: [540, 600, 630, 660, 900, 990], preschool: [540, 570, 615, 645, 960, 990], kinder: [540, 600, 660, 780, 960, 990], school: [540, 600, 660, 930, 960, 1020] };
const label = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
const ASK = ['How many children per teacher?', 'What does tuition include?', 'What’s the sick-child policy?', 'Who’s allowed to pick up?', 'How do you handle allergies?', 'Is there a spot open now?', 'Can we watch the class for a few minutes?', 'How do you settle a new child in?'];
const WHEN = ['Right away', 'In 1 to 3 months', 'Later this year', 'Just looking'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, day = s => new Date(s + 'T12:00'), fmt = (s, o) => day(s).toLocaleDateString('en-US', o);
function weekdays(n) { const out = [], d = new Date(); d.setHours(12, 0, 0, 0); while (out.length < n) { d.setDate(d.getDate() + 1); const k = `${d.getMonth() + 1}/${d.getDate()}`; if (d.getDay() % 6 && !['1/1', '7/4', '12/25'].includes(k)) out.push(iso(d)); } return out; }
export const phoneOk = s => { const n = s.replace(/\D/g, ''); return n.length === 10 || (n.length === 11 && n[0] === '1'); };
export const mailOk = s => /^\S+@\S+\.\S{2,}$/.test(s.trim());

export function createBooking({ S, clean, onName }) {
  const B = S.book ||= { step: 1, age: '', date: '', min: 0, when: '', ask: [], done: false };
  const kid = () => S.kid || 'your child', about = () => ROOMS[B.age];
  const does = m => { const r = about(); if (!r) return ''; if (r.see) return m < 720 ? r.see.m : r.see.a; const l = DAY[B.age]; let i = 0; while (i + 1 < l.length && l[i + 1][0] <= m) i++; return l[i][2]; };
  const pick = (box, list, on, html) => { $(box).innerHTML = list.map(([v, a, b]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(on)}"><b>${a}</b>${b ? `<span>${b}</span>` : ''}</button>`).join(''); };
  function draw() {
    const r = about(), dates = weekdays(10), times = TIMES[B.age] || TIMES.preschool; if (B.date && !dates.includes(B.date)) B.date = ''; if (!times.includes(B.min)) B.min = 0;
    $('book').dataset.room = B.age || 'none';
    $('bTitle').textContent = S.kid ? `See where ${S.kid} would spend the day.` : 'See the room before you choose it.';
    const pic = r?.pic || 'room-preschool', im = $('bPic'); if (!im.src.endsWith(pic + '.jpg')) im.src = `img/${pic}.jpg`; $('bCap').textContent = r?.cap || 'The real preschool room';
    pick('bAges', Object.entries(ROOMS).map(([k, v]) => [k, v.chip]), B.age); $('bRoom').textContent = r ? `${S.kid || 'Your child'} would be in ${r.room}.` : 'We’ll match the age to the right room.';
    pick('bDates', dates.map(d => [d, fmt(d, { weekday: 'short' }), fmt(d, { month: 'short', day: 'numeric' })]), B.date);
    pick('bTimes', times.map(m => [m, label(m), does(m)]), B.min); pick('bWhen', WHEN.map(w => [w, w]), B.when);
    for (const b of $('bAsk').children) b.setAttribute('aria-pressed', B.ask.includes(b.textContent));
    $('bAskNote').textContent = B.ask.length ? `${B.ask.length} ${B.ask.length === 1 ? 'question goes' : 'questions go'} with your booking.` : 'Tap the ones you want answered. They go with your booking.';
    for (let i = 1; i < 4; i++) $('bStep' + i).hidden = B.done || B.step !== i; $('bForm').hidden = B.done; $('bTicket').hidden = !B.done;
    $('bCount').textContent = `Step ${B.step} of 3`; $('bBar').style.transform = `scaleX(${B.step / 3})`; $('bBack').hidden = B.step === 1;
    $('bGo').textContent = B.step === 1 ? 'Pick a day' : B.step === 2 ? 'Add my details' : 'Book my tour';
    $('bSum').textContent = B.date && B.min ? `${S.kid ? S.kid + '’s' : 'Your'} tour: ${fmt(B.date, { weekday: 'long', month: 'long', day: 'numeric' })} at ${label(B.min)}` : '';
    if (B.done) ticket();
  }
  const err = (m, id) => { $('bErr').textContent = m; for (const i of ['bName', 'bPhone', 'bMail']) $(i).toggleAttribute('aria-invalid', false); if (id) { $(id).setAttribute('aria-invalid', 'true'); $(id).focus(); } };
  function step(n) { B.step = n; err(''); draw(); const h = $('bStep' + n).querySelector('h2'); h.focus({ preventScroll: true }); const y = $('bForm').getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) $('bForm').scrollIntoView({ block: 'start' }); }
  function ticket() {
    const r = about(), d = B.date.replaceAll('-', ''), hh = m => String(Math.floor(m / 60)).padStart(2, '0') + String(m % 60).padStart(2, '0') + '00';
    $('kDate').textContent = fmt(B.date, { weekday: 'long', month: 'long', day: 'numeric' }); $('kTime').textContent = label(B.min); $('kWho').textContent = `${S.kid ? S.kid + ' and ' : ''}${$('bName').value.trim() || 'family'}, ${r.room}`;
    $('kSee').textContent = `On at that time: ${does(B.min).toLowerCase()}`; $('kAsk').innerHTML = B.ask.map(q => `<li>${q}</li>`).join(''); $('kAskBox').hidden = !B.ask.length;
    $('kCal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Tour: I Can Kids Child Care') + `&dates=${d}T${hh(B.min)}/${d}T${hh(B.min + 30)}&ctz=America/New_York&location=` + encodeURIComponent('806 Route 1 North, Edison, NJ 08817');
  }
  function cheer() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = ['#e01f26', '#5dbb3f', '#0f6cae', '#ffc933', '#ff9440']; for (let i = 0; i < 44; i++) { const e = document.createElement('i'); e.className = 'bit'; $('bCard').append(e); const x = (Math.random() - .5) * 620, y = -120 - Math.random() * 320; e.style.background = c[i % 5]; e.animate([{ transform: 'none' }, { transform: `translate(${x * .8}px, ${y}px) rotate(${x}deg)`, easing: 'ease-in', offset: .35 }, { transform: `translate(${x}px, 520px) rotate(${x * 4}deg)` }], { duration: 1900 + Math.random() * 900, easing: 'ease-out' }).onfinish = () => e.remove(); } }
  const tap = (box, fn) => $(box).onclick = e => { const b = e.target.closest('button'); if (b) { fn(b.dataset.v ?? b.textContent, b); err(''); draw(); const again = b.dataset.v && $(box).querySelector(`[data-v="${CSS.escape(b.dataset.v)}"]`); again?.focus({ preventScroll: true }); } };
  $('bAsk').innerHTML = ASK.map(q => `<button type="button">${q}</button>`).join('');
  tap('bAges', v => { B.age = v; S.age = v; onName(); }); tap('bDates', v => B.date = v); tap('bTimes', v => B.min = +v); tap('bWhen', v => B.when = B.when === v ? '' : v);
  tap('bAsk', q => B.ask = B.ask.includes(q) ? B.ask.filter(x => x !== q) : [...B.ask, q]);
  let typing; $('bKid').oninput = () => { clearTimeout(typing); typing = setTimeout(() => { S.kid = clean($('bKid').value); $('kid').value = S.kid; onName(); draw(); }, 350); };
  $('bBack').onclick = () => step(B.step - 1);
  $('bForm').onsubmit = e => {
    e.preventDefault();
    if (B.step === 1) return B.age ? step(2) : err('Pick your child’s age so we show you the right room.');
    if (B.step === 2) return !B.date ? err('Pick a day.') : !B.min ? err('Pick a time.') : step(3);
    if (!$('bName').value.trim()) return err('Add your name.', 'bName'); if (!phoneOk($('bPhone').value)) return err('Add a 10-digit phone number.', 'bPhone'); if ($('bMail').value.trim() && !mailOk($('bMail').value)) return err('That email looks incomplete. Fix it or leave it blank.', 'bMail');
    B.done = true; err(''); draw(); $('bTicket').focus({ preventScroll: true }); $('bTicket').scrollIntoView({ block: 'center' }); cheer();
  };
  $('kEdit').onclick = () => { B.done = false; step(2); };
  $('bAskGo').onclick = $('bEndGo').onclick = $('bStick').onclick = () => { $('bCard').scrollIntoView({ block: 'start' }); };
  new IntersectionObserver(([x]) => { $('bStick').classList.toggle('on', !x.isIntersecting && !B.done); document.body.classList.toggle('filling', x.isIntersecting); }).observe($('bCard'));
  $('bPhone').onblur = () => { const n = $('bPhone').value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); if (n.length === 10) $('bPhone').value = `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}`; };
  return { open(age) { if (age) B.age = S.age = age; else if (!B.age && S.age) B.age = S.age; $('bKid').value = S.kid; draw(); } };
}
