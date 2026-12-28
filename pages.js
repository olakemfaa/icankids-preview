// The information pages: Programs, five class pages, About, Daily schedule, Parent questions, Contact.
// Every fact here comes from the center's current website.
import { DAY, PHOTOS, QUOTES } from './data.js';
const src = n => window.IMG?.[`img/${n}.jpg`] || `img/${n}.jpg`;
const pic = (n, alt, lazy = true) => `<img src="${src(n)}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
const PHONE = '<a href="tel:+17326629381">(732) 662-9381</a>', MAIL = '<a href="mailto:julie@icankidschildcare.com">julie@icankidschildcare.com</a>', MAP = 'https://www.google.com/maps/search/?api=1&query=806+Route+1+North,+Edison,+NJ+08817';
export const label = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;

export const PROGRAMS = {
  infants: { k: 'infant', name: 'Infant care', ages: '6 weeks to 1 year', pic: 'room-infant', alt: 'Two babies at an activity center in the infant room', video: 'https://youtu.be/hoMxwqWoWTs',
    line: 'Feedings, naps and floor time that follow your baby’s own rhythm.', room: 'Tour the infant room',
    lead: 'Your baby sets the schedule here. Caregivers plan each day around your baby’s feedings, naps and mood, and change it as your baby grows.',
    body: ['Time awake is learning time. Songs and conversation build early language, and tummy time builds the strength to roll, reach and crawl.', 'We talk with you at drop-off and again at pick-up, so we know how the night went and you know how the day went. If we notice a milestone, we tell you, so you can watch for it at home.'],
    learn: [['Language', 'Songs, first words and early signs'], ['Movement', 'Tummy time, reaching, rolling and crawling'], ['Feeling secure', 'Warm caregivers who get to know your baby’s cues']], rest: 'Whenever your baby is ready' },
  toddlers: { k: 'toddler', name: 'Toddlers', ages: '14 months to 3 years', pic: 'room-toddler', alt: 'Toddlers in smocks painting in the toddler room', video: 'https://youtu.be/iWrHlPid9yo',
    line: 'Hands-on days for children who want to do it themselves.', room: 'Tour the toddler room',
    lead: 'Toddlers want to do things for themselves, and we let them. They feed themselves, wash their own hands and try new things in a room set up for exploring.',
    body: ['Each week has a theme that runs through the stories, art and songs. Children go outside or to the gym twice a day to run, kick and climb.', 'Children this age develop at different speeds, and that’s normal. We keep you informed about what your child is doing, so you know what to look for at home.'],
    learn: [['Language', 'Growing from two words to full phrases'], ['Hands', 'Play dough, puzzles, painting and drawing'], ['Independence', 'Self-feeding, handwashing, and potty training when your child is ready']], rest: '12:15 to 2:30 PM' },
  preschool: { k: 'preschool', name: 'Preschool', ages: '3 and 4 years', pic: 'room-preschool', alt: 'A preschooler sorting colored rings at a classroom table', video: 'https://youtu.be/CTohh-3cIZU',
    line: 'A steady routine of letters, numbers, science and play.', room: 'Tour the preschool room',
    lead: 'The day keeps the same shape, so children know what comes next. What’s inside it changes, so they stay curious.',
    body: ['Teachers lead some activities and children start others. We use the High Reach Curriculum to build fine motor skills, math, science and social skills.', 'How children treat each other matters as much as counting. They practice taking turns, being kind and settling disagreements, with a teacher close by.'],
    learn: [['Letters and numbers', 'Early writing, counting and patterns'], ['Science and art', 'Hands-on projects tied to a theme'], ['Friendship', 'Sharing, kindness and solving problems with words']], rest: '12:30 to 2:30 PM' },
  kindergarten: { k: 'kinder', name: 'Kindergarten', ages: '5 and 6 years', pic: 'room-kindergarten', alt: 'A teacher reading aloud to the kindergarten class', video: 'https://youtu.be/S_Rkz5EhNO0',
    line: 'A full-day program that prepares children for first grade.', room: 'Tour the kindergarten room',
    lead: 'A full day of kindergarten based on New Jersey’s Core Curriculum Standards, in a school that also covers the hours before and after class.',
    body: ['Reading, writing and math happen in the morning, while everyone is fresh. After lunch there is art, science, social studies and time outside.', 'Lesson plans build self-reliance and confidence along with academics, so children start first grade ready to work and used to saying “I can.”'],
    learn: [['Literacy', 'Letter skills, reading and writing centers'], ['Math and science', 'Numbers, patterns and hands-on science'], ['The wider world', 'Social studies, current events, art and music']], rest: 'No rest time on the schedule' },
  'school-age': { k: 'school', name: 'School age and summer camp', short: 'School age and camp', ages: 'Before school, after school, summer', pic: 'i-hen', alt: 'A girl holding a hen at a petting zoo visit',
    line: 'Care before the bus, after the bell and all summer.', room: 'Ask about school-age care',
    lead: 'We open at 6:30 AM and stay with your child until the bus comes, including on delayed openings. After dismissal, we’re here until 6:30 PM.',
    body: ['After school there’s time for homework and study, then play indoors and out.', 'Summer camp has a new theme every week. Call us for this summer’s dates and for the schools and buses we work with.'],
    learn: [['Around the World week', 'Children make passports and plane tickets, then explore the food, music and art of Asia, Greece and Africa'], ['Outer Space week', 'Telescopes, constellations and an astronaut training course'], ['Famous Paintings week', 'Campers paint their own masterpieces and sell them at a silent auction for charity']] }
};
const book = (text, k) => `<a class="btn" href="#book-a-tour"${k ? ` data-age="${k}"` : ''}>${text}</a>`;
const quote = i => `<blockquote><p>“${QUOTES[i][0]}”</p><footer>${QUOTES[i][1]}</footer></blockquote>`;
const end = (h, p, k) => `<section class="end"><div class="wrap"><div><h2>${h}</h2><p>${p}</p></div><div class="row">${book('Book a tour', k)}<a class="btn quiet" href="tel:+17326629381">(732) 662-9381</a></div></div></section>`;
const top = (h, p, side = '') => `<header class="phead"><div class="wrap${side ? ' split' : ''}"><div><h1 tabindex="-1">${h}</h1><p class="lead">${p}</p></div>${side}</div></header>`;
const cards = () => Object.entries(PROGRAMS).map(([id, p]) => `<li><a class="class" href="#${id}" data-c="${p.k}">${pic(p.pic, '')}<span class="t"><b>${p.short || p.name}</b><i>${p.ages}</i><span>${p.line}</span></span></a></li>`).join('');
export const classCards = cards;

/* ---------- the daily schedule ---------- */
const rows = k => DAY[k].filter(r => r[0] !== 450).map(r => r[0] === 1092 ? [1110, r[1], 'End of day', r[3]] : r);
const table = k => `<table class="day"><caption class="sr">Daily schedule</caption><tbody>${rows(k).map(r => `<tr data-m="${r[0]}"><th scope="row">${label(r[0])}</th><td><b>${r[2]}</b><span>${r[3]}</span></td></tr>`).join('')}</tbody></table>`;
// marks the row that is on the schedule right now in New Jersey, on weekdays during opening hours
export function markNow(root) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])), m = +p.hour * 60 + +p.minute;
  if (/Sat|Sun/.test(p.weekday) || m < 390 || m >= 1110) return;
  for (const t of root.querySelectorAll('table.day')) { const r = [...t.querySelectorAll('tr')].filter(r => +r.dataset.m <= m).pop(); if (r) { r.classList.add('now'); r.querySelector('td b').insertAdjacentHTML('afterend', '<em>On the schedule now</em>'); } }
}

function program(id) {
  const p = PROGRAMS[id];
  const day = p.k === 'infant' ? '<p class="lead">There’s no fixed timetable in the infant room. Feedings, naps and play follow each baby, and we talk it through with you at drop-off and pick-up.</p>'
    : p.k === 'school' ? '<table class="day"><caption class="sr">School-age hours</caption><tbody><tr><th scope="row">6:30 AM</th><td><b>Before-school care</b><span>Until the bus comes, delayed openings included.</span></td></tr><tr><th scope="row">Dismissal</th><td><b>After-school care</b><span>Homework and study time, then play indoors and out.</span></td></tr><tr><th scope="row">6:30 PM</th><td><b>End of day</b><span>We’re open until 6:30 on weekdays.</span></td></tr></tbody></table>' : table(p.k);
  return `<div class="sub"><nav class="wrap" aria-label="Programs">${Object.entries(PROGRAMS).map(([k, x]) => `<a href="#${k}"${k === id ? ' aria-current="page"' : ''}>${x.short || x.name}</a>`).join('')}</nav></div>
  ${top(p.name, p.lead, `<figure>${pic(p.pic, p.alt, false)}</figure>`)}
  <div class="wrap two-col"><div class="prose">${p.body.map(t => `<p>${t}</p>`).join('')}<h2>${p.k === 'school' ? 'Camp themes' : 'What they work on'}</h2><dl class="learn">${p.learn.map(l => `<div><dt>${l[0]}</dt><dd>${l[1]}</dd></div>`).join('')}</dl><h2>${p.k === 'school' ? 'School-day hours' : 'A typical day'}</h2>${day}</div>
  <aside class="facts" data-c="${p.k}"><h2>At a glance</h2><dl><dt>Ages</dt><dd>${p.k === 'school' ? 'School-age children' : p.ages}</dd><dt>Hours</dt><dd>Monday to Friday, 6:30 AM to 6:30 PM</dd>${p.k === 'infant' ? '' : '<dt>Meals</dt><dd>' + (p.k === 'school' ? 'Ask us about meals and snacks' : 'Breakfast, lunch and two snacks, served here') + '</dd>'}${p.rest ? `<dt>Rest</dt><dd>${p.rest}</dd>` : ''}<dt>Updates</dt><dd>${p.k === 'school' ? 'Newsletters and parent-teacher conferences' : 'A daily email with pictures'}</dd></dl>${book(p.room, p.k)}${p.video ? `<a class="more" href="${p.video}">Watch the room on video</a>` : ''}</aside></div>
  ${end('See it while class is on.', 'Pick a weekday and a time, and send your questions ahead.', p.k)}`;
}

const FAQ = [
  ['Getting started', [
    ['What ages do you take?', 'From 6 weeks old through kindergarten, plus before-school care, after-school care and summer camp for school-age children.'],
    ['How much is tuition?', `Tuition isn’t listed online. Call ${PHONE} and we’ll give you the rate for your child’s age, or ask on your tour.`],
    ['Is there a spot open?', `Openings change from week to week. Call ${PHONE} for today’s answer.`],
    ['How do I enroll?', 'Start with a tour. After that, we take you through the enrollment form and tell you about openings.']]],
  ['During the day', [
    ['What if my child cries at drop-off?', 'It happens, and we plan for it. From 6:30 to 8:30, the only thing on the schedule is arriving and saying hello. Nobody is rushed into a lesson. Breakfast comes next, and that helps.'],
    ['What will my child eat?', 'Breakfast at 8:30, lunch at 11:30, a snack at 2:30 and a late snack around 5:00. Meals are planned to be nutritious, and children learn how to make healthy choices.'],
    ['What about allergies?', `Tell us before your child’s first day so we can go through it with you. Call ${PHONE} or bring it up on your tour.`],
    ['When do they nap?', 'Babies sleep when they’re ready. Toddlers rest from 12:15 to 2:30 and preschoolers from 12:30 to 2:30.'],
    ['Do they go outside?', 'Toddlers, preschoolers and kindergartners go out twice a day. In bad weather, they use the gym.'],
    ['Do you help with potty training?', 'Yes. We watch for signs that your toddler is ready and work on it with you.']]],
  ['Health and safety', [
    ['Who will be with my child?', 'Experienced, state-certified teachers. Parents often tell us that the whole staff knows their child by name, whichever room they work in.'],
    ['How do you keep toys clean?', 'Toys, books, crayons and stuffed animals go in the ZONO, a sealed cabinet that uses ozone and humidity to kill bacteria, viruses and fungi with no added chemicals. Only trained staff run it.'],
    ['How do I know who can get in?', 'Ask us to show you the entry system on your tour, along with how we check who’s allowed to pick up.']]],
  ['Staying in touch', [
    ['How will I know how the day went?', 'Your child’s teacher emails you every day with pictures and notes on meals, naps and activities.'],
    ['Can I stop by?', 'Yes. We have an open door policy for parents.'],
    ['Do you hold parent-teacher conferences?', 'Yes. You’ll also get school newsletters, class schedules and invitations to parent seminars.']]]
];

export const PAGES = {
  programs: { title: 'Programs', html: () => `${top('Programs', 'Five programs under one roof, from 6 weeks old through summer camp. Choose your child’s age to see the class, the daily schedule and the room.')}<div class="wrap"><ul class="classes">${cards()}</ul></div>${end('Not sure which class fits?', 'Tell us your child’s age and we’ll show you the right room.')}` },
  ...Object.fromEntries(Object.keys(PROGRAMS).map(id => [id, { title: PROGRAMS[id].name, html: () => program(id) }])),
  about: { title: 'About us', html: () => `${top('About I Can Kids', 'We’re a child care and learning center on Route 1 in Edison, for children from 6 weeks old through kindergarten, with school-age care and summer camp.', `<figure>${pic('i-count', 'A child with a finished number puzzle', false)}</figure>`)}
    <div class="wrap two-col"><div class="prose"><h2>Why we’re called “I Can”</h2><p>Children want to do things for themselves. We see that as a wish to grow, not as defiance. So they pour their own juice, wash their own hands and choose their own clothes, and we don’t point out their mistakes.</p><p>Our answer is “You go, you can do it!” A child who hears that every day starts to believe it, and that confidence is what we want them to take to school.</p>
    <h2>How we teach</h2><p>Children learn here by doing. Our curriculum is hands-on and theme-based, and it balances activities teachers lead with ones children start. They think, plan, imagine and solve problems with real materials, conversation and an interactive whiteboard.</p>
    <h2>Our teachers</h2><p>Our teachers are experienced and state-certified. They work as one team, so your child is known by more than one adult in the building.</p></div>
    <aside class="facts"><h2>What we promise parents</h2><ul class="ticks"><li>A daily email with pictures and notes</li><li>An open door policy</li><li>Parent-teacher conferences</li><li>School newsletters and class schedules</li><li>Parent seminars</li></ul>${book('Book a tour')}<a class="more" href="#questions">Questions parents ask</a></aside></div>
    <section class="band"><div class="wrap split even"><div><h2>Healthy children</h2><p>Breakfast, lunch and snacks are served here every day. Children also learn why food, exercise and good habits matter, so healthy choices become their own.</p></div><div><h2>Clean rooms</h2><p>Books, crayons, soft toys and other hard-to-clean things go in the ZONO, a sealed cabinet that sanitizes with ozone and humidity and no added chemicals. Trained staff run it.</p></div></div></section>
    <section class="wrap sec" id="photos"><h2>Inside the school</h2><ul class="grid">${PHOTOS.map(p => `<li>${pic(p[0], p[1])}</li>`).join('')}</ul></section>
    <section class="band"><div class="wrap"><h2>What families say</h2><div class="quotes">${quote(0)}${quote(1)}${quote(2)}</div><p><a class="more" href="https://www.icankidschildcare.com/video-testimonials/">Hear from parents on video</a></p></div></section>${end('Come and meet us.', 'Stand in the room, talk to the teachers and ask us anything.')}` },
  schedule: { title: 'Daily schedule', html: () => `${top('Daily schedule', 'We’re open Monday to Friday, 6:30 AM to 6:30 PM. Choose a class to see its day.')}<div class="wrap narrow-col"><div class="tabs" role="tablist" aria-label="Class">${[['toddler', 'Toddlers'], ['preschool', 'Preschool'], ['kinder', 'Kindergarten'], ['infant', 'Infants']].map(([k, n], i) => `<button type="button" role="tab" id="tab-${k}" aria-controls="day-${k}-p" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${n}</button>`).join('')}</div>
    ${['toddler', 'preschool', 'kinder'].map((k, i) => `<div role="tabpanel" id="day-${k}-p" aria-labelledby="tab-${k}"${i ? ' hidden' : ''}>${table(k)}</div>`).join('')}<div role="tabpanel" id="day-infant-p" aria-labelledby="tab-infant" hidden><p class="lead">There’s no fixed timetable in the infant room. Feedings, naps and play follow each baby. <a href="#infants">Read about infant care</a>.</p></div><p class="fine">Outside time depends on the weather. In bad weather, children use the gym.</p></div>${end('Come and watch part of the day.', 'When you book a tour, you’ll see what the class does at each time.')}` },
  questions: { title: 'Parent questions', html: () => `${top('Questions parents ask', 'Straight answers from the center. If yours isn’t here, call us or ask on a tour.')}<div class="wrap faq">${FAQ.map(([h, l], n) => `<section><h2>${h}</h2><div>${l.map(([q, a], i) => `<details${n + i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`).join('')}</div>
    <section class="band"><div class="wrap"><h2>Good questions for your tour</h2><ul class="ticks cols2"><li>How many children per teacher in this room?</li><li>What does tuition include?</li><li>What’s the sick-child policy?</li><li>Who’s allowed to pick up?</li><li>How do you settle a new child in?</li><li>Can we watch the class for a few minutes?</li></ul></div></section>${end('Ask us in person.', 'You can add questions to your booking so we’re ready for them.')}` },
  contact: { title: 'Contact', html: () => `${top('Contact and directions', 'Call, email or come and see us. We’re on Route 1 North in Edison, with parking for drop-off and pick-up.')}<div class="wrap contact"><dl><dt>Phone</dt><dd>${PHONE}</dd><dt>Email</dt><dd>${MAIL}</dd><dt>Address</dt><dd>806 Route 1 North<br>Edison, NJ 08817<br><a href="${MAP}">Get directions</a></dd><dt>Hours</dt><dd>Monday to Friday<br>6:30 AM to 6:30 PM</dd><dt>Jobs</dt><dd>Send your resume to the email above, or <a href="https://www.icankidschildcare.com/career/">see open roles</a></dd></dl><iframe title="Map of 806 Route 1 North, Edison" loading="lazy" referrerpolicy="no-referrer" src="https://www.google.com/maps?q=806+Route+1+North,+Edison,+NJ+08817&output=embed"></iframe></div>${end('Ready to visit?', 'Pick a weekday and a time that suits you.')}` }
};
export function wirePage(root) {
  markNow(root); const tabs = [...root.querySelectorAll('[role=tab]')];
  const show = (t, focus) => { for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; root.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on; } if (focus) t.focus(); };
  tabs.forEach((t, i) => { t.onclick = () => show(t); t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); } }; });
}
