// The information pages: Programs, five class pages, About, Daily schedule, Parent questions, Contact.
// Every fact here comes from the center's current website.
import { DAY, PHOTOS, QUOTES } from './data.js';
const src = n => window.IMG?.[`img/${n}.jpg`] || `img/${n}.jpg`;
const pic = (n, alt) => `<img src="${src(n)}" alt="${alt}">`;
const PHONE = '<a href="tel:+17326629381">(732) 662-9381</a>', MAIL = '<a href="mailto:julie@icankidschildcare.com">julie@icankidschildcare.com</a>', MAP = 'https://www.google.com/maps/search/?api=1&query=806+Route+1+North,+Edison,+NJ+08817';
export const label = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;

export const PROGRAMS = {
  infants: { photos: [['infant-2', 'A caregiver holding a baby close'], ['infant-3', 'A caregiver cuddling a baby beside the animal mural']],
    k: 'infant', name: 'Infant care', ages: '6 weeks to 1 year', pic: 'room-infant', alt: 'Two babies at an activity center in the infant room', video: 'https://youtu.be/hoMxwqWoWTs',
    line: 'Feedings, naps and floor time that follow your baby’s own rhythm.', room: 'Tour the infant room',
    lead: 'Your baby sets the schedule here. Caregivers plan each day around your baby’s feedings, naps and mood, and change it as your baby grows.',
    body: ['Time awake is learning time. Songs and conversation build early language, and tummy time builds the strength to roll, reach and crawl.', 'We talk with you at drop-off and again at pick-up, so we know how the night went and you know how the day went. If we notice a milestone, we tell you, so you can watch for it at home.'],
    learn: [['Language', 'Songs, first words and early signs'], ['Movement', 'Tummy time, reaching, rolling and crawling'], ['Feeling secure', 'Warm caregivers who get to know your baby’s cues']], rest: 'Whenever your baby is ready' },
  toddlers: { photos: [['toddler-2', 'A teacher sitting on the floor talking with a toddler'], ['toddler-3', 'Toddlers pointing at the classroom fish tank']],
    k: 'toddler', name: 'Toddlers', ages: '14 months to 3 years', pic: 'room-toddler', alt: 'Toddlers in smocks painting in the toddler room', video: 'https://youtu.be/iWrHlPid9yo',
    line: 'Hands-on days for children who want to do it themselves.', room: 'Tour the toddler room',
    lead: 'Toddlers want to do things for themselves, and we let them. They feed themselves, wash their own hands and try new things in a room set up for exploring.',
    body: ['Each week has a theme that runs through the stories, art and songs. Children go outside or to the gym twice a day to run, kick and climb.', 'Children this age develop at different speeds, and that’s normal. We keep you informed about what your child is doing, so you know what to look for at home.'],
    learn: [['Language', 'Growing from two words to full phrases'], ['Hands', 'Play dough, puzzles, painting and drawing'], ['Independence', 'Self-feeding, handwashing, and potty training when your child is ready']], rest: '12:15 to 2:30 PM' },
  preschool: { photos: [['preschool-2', 'Children looking closely at autumn leaves'], ['preschool-3', 'A boy playing on the map rug']],
    k: 'preschool', name: 'Preschool', ages: '3 and 4 years', pic: 'room-preschool', alt: 'A preschooler sorting colored rings at a classroom table', video: 'https://youtu.be/CTohh-3cIZU',
    line: 'A steady routine of letters, numbers, science and play.', room: 'Tour the preschool room',
    lead: 'The day keeps the same shape, so children know what comes next. What’s inside it changes, so they stay curious.',
    body: ['Teachers lead some activities and children start others. We use the High Reach Curriculum to build fine motor skills, math, science and social skills.', 'How children treat each other matters as much as counting. They practice taking turns, being kind and settling disagreements, with a teacher close by.'],
    learn: [['Letters and numbers', 'Early writing, counting and patterns'], ['Science and art', 'Hands-on projects tied to a theme'], ['Friendship', 'Sharing, kindness and solving problems with words']], rest: '12:30 to 2:30 PM' },
  kindergarten: { photos: [['kinder-2', 'Children sitting with their teacher for group time'], ['kinder-3', 'Children counting paper apples along a table']],
    k: 'kinder', name: 'Kindergarten', ages: '5 and 6 years', pic: 'room-kindergarten', alt: 'A teacher reading aloud to the kindergarten class', video: 'https://youtu.be/S_Rkz5EhNO0',
    line: 'A full-day program that prepares children for first grade.', room: 'Tour the kindergarten room',
    lead: 'A full day of kindergarten based on New Jersey’s Core Curriculum Standards, in a school that also covers the hours before and after class.',
    body: ['Reading, writing and math happen in the morning, while everyone is fresh. After lunch there is art, science, social studies and time outside.', 'Lesson plans build self-reliance and confidence along with academics, so children start first grade ready to work and used to saying “I can.”'],
    learn: [['Literacy', 'Letter skills, reading and writing centers'], ['Math and science', 'Numbers, patterns and hands-on science'], ['The wider world', 'Social studies, current events, art and music']], rest: 'No rest time on the schedule' },
  'school-age': { photos: [['i-climb', 'A child on the red climbing steps outside'], ['i-outfit', 'A child in a bright jacket on the playground']],
    k: 'school', name: 'School age and summer camp', short: 'School age and camp', ages: 'Before school, after school, summer', pic: 'i-hen', alt: 'A girl holding a hen at a petting zoo visit',
    line: 'Care before the bus, after the bell and all summer.', room: 'Ask about school-age care',
    lead: 'We open at 6:30 AM and stay with your child until the bus comes, including on delayed openings. After dismissal, we’re here until 6:30 PM.',
    body: ['After school there’s time for homework and study, then play indoors and out.', 'Summer camp has a new theme every week. Call us for this summer’s dates and for the schools and buses we work with.'],
    learn: [['Around the World week', 'Children make passports and plane tickets, then explore the food, music and art of Asia, Greece and Africa'], ['Outer Space week', 'Telescopes, constellations and an astronaut training course'], ['Famous Paintings week', 'Campers paint their own masterpieces and sell them at a silent auction for charity']] }
};
const book = (text, k) => `<a class="btn" href="#book-a-tour"${k ? ` data-age="${k}"` : ''}>${text}</a>`;
const quote = i => `<blockquote><p>“${QUOTES[i][0]}”</p><footer>${QUOTES[i][1]}</footer></blockquote>`;
export const classCards = () => Object.entries(PROGRAMS).map(([id, p]) => `<li><a class="class" href="#${id}" data-c="${p.k}">${pic(p.pic, '')}<span class="t"><b>${p.short || p.name}</b><i>${p.ages}</i><span>${p.line}</span></span></a></li>`).join('');

// "live" sections are windows onto the moving toy school. app.js points the camera at data-stop while one is on screen.
const live = (stop, mode, t, card, { cls = '', c = '', l = '' } = {}) => `<section class="live ${cls}" data-stop="${stop}" data-mode="${mode}" data-t="${t}"${l ? ` data-l="${l}"` : ''}><div class="wrap"><div class="card"${c ? ` data-c="${c}"` : ''}>${card}</div></div></section>`;
const open = (h, lead, more, at, o = {}) => live(...at, `${o.chip ? `<p class="who"><b>${o.chip}</b></p>` : ''}<h1 tabindex="-1">${h}</h1><p class="lead">${lead}</p>${more}`, { cls: 'open', ...o });
const end = (h, p, k) => live('tour', 'tour', 1095, `<h2>${h}</h2><p>${p}</p><div class="row">${book('Book a tour', k)}<a class="btn quiet" href="tel:+17326629381">(732) 662-9381</a></div>`, { cls: 'end', c: 'tour' });
const solid = html => `<div class="sheet">${html}</div>`;
const band = (tone, html, c = '') => `<section class="band ${tone}"${c ? ` data-c="${c}"` : ''}><div class="wrap">${html}</div></section>`;
const photo = ([n, alt], cls = '') => `<figure class="photo ${cls}">${pic(n, alt)}</figure>`;
const pair = (text, ph, flip) => `<div class="pair${flip ? ' flip' : ''}"><div class="words">${text}</div>${photo(ph)}</div>`;

/* ---------- the daily schedule: choose a time and the toy school acts it out ---------- */
const rows = k => DAY[k].filter(r => r[0] !== 450).map(r => r[0] === 1092 ? [1110, r[1], 'End of day', r[3]] : r);
const list = k => `<ol class="day">${rows(k).map(r => `<li><button type="button" data-m="${r[0]}" data-s="${r[1]}"><b>${label(r[0])}</b><span><strong>${r[2]}</strong>${r[3]}</span></button></li>`).join('')}</ol>`;
const sched = (k, head) => `<section class="live sched" data-sched="${k}" data-stop="${k}" data-mode="day" data-t="540"><div class="wrap"><div class="card" data-c="${k}">${head}${list(k)}</div></div></section>`;
// marks the row that is on the schedule right now in New Jersey, on weekdays during opening hours
export function markNow(root) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])), m = +p.hour * 60 + +p.minute;
  if (/Sat|Sun/.test(p.weekday) || m < 390 || m >= 1110) return;
  for (const t of root.querySelectorAll('.day')) { const b = [...t.querySelectorAll('button')].filter(r => +r.dataset.m <= m).pop(); b?.querySelector('strong').insertAdjacentHTML('beforeend', '<em>On the schedule now</em>'); }
}

const HOW = '<p>Choose a time and watch the school.</p>';
function program(id) {
  const p = PROGRAMS[id], school = p.k === 'school', baby = p.k === 'infant';
  const day = baby ? live('infant', 'room', 560, '<h2>A day on your baby’s clock</h2><p>There’s no fixed timetable in the infant room. Feedings, naps and play follow each baby, and we talk it through with you at drop-off and pick-up.</p>', { c: 'infant' })
    : school ? live('school', 'school', 930, '<h2>School-day hours</h2><dl class="hours"><dt>6:30 AM</dt><dd><b>Before-school care</b> until the bus comes, delayed openings included</dd><dt>Dismissal</dt><dd><b>After-school care</b> with homework and study time, then play indoors and out</dd><dt>6:30 PM</dt><dd><b>End of day</b></dd></dl>', { c: 'school' })
    : sched(p.k, `<h2>A typical day</h2>${HOW}`);
  const facts = `<h2>At a glance</h2><dl class="facts"><div><dt>Ages</dt><dd>${school ? 'School-age children' : p.ages}</dd></div><div><dt>Hours</dt><dd>Monday to Friday, 6:30 AM to 6:30 PM</dd></div>${baby || school ? '' : '<div><dt>Meals</dt><dd>Breakfast, lunch and two snacks, served here</dd></div>'}${p.rest ? `<div><dt>Rest</dt><dd>${p.rest}</dd></div>` : ''}<div><dt>Updates</dt><dd>${school ? 'Newsletters and parent-teacher conferences' : 'A daily email with pictures'}</dd></div></dl>${book(p.room, p.k)}`;
  const side = p.video ? `<div class="film"><button type="button" class="play" data-v="${p.video.split('/').pop()}">${pic(p.pic, '')}<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>Watch the real room</span></button></div>` : photo([p.pic, p.alt]);
  return `<div class="sub"><nav class="wrap" aria-label="Programs">${Object.entries(PROGRAMS).map(([k, x]) => `<a href="#${k}"${k === id ? ' aria-current="page"' : ''}>${x.short || x.name}</a>`).join('')}</nav></div>
  ${open(p.name, p.lead, `<div class="row">${book(p.room, p.k)}</div>`, [p.k, school ? 'school' : 'room', school ? 930 : 600], { chip: p.ages, c: p.k })}
  ${solid(band('tint', pair(p.body.map(t => `<p class="lead">${t}</p>`).join(''), p.photos[0]), p.k) + band('strong', pair(`<h2>${school ? 'Camp themes' : 'What they work on'}</h2><dl class="learn">${p.learn.map(l => `<div><dt>${l[0]}</dt><dd>${l[1]}</dd></div>`).join('')}</dl>`, p.photos[1], true), p.k))}
  ${day}${solid(band('tint', `<div class="pair"><div class="words">${facts}</div>${side}</div>`, p.k))}
  ${end('See it while class is on.', 'Pick a weekday and a time, and send your questions ahead.', p.k)}`;
}

const FAQ = [
  ['Getting started', ['circle', 'The kindergarten class at circle time'], [
    ['What ages do you take?', 'From 6 weeks old through kindergarten, plus before-school care, after-school care and summer camp for school-age children.'],
    ['How much is tuition?', `Tuition isn’t listed online. Call ${PHONE} and we’ll give you the rate for your child’s age, or ask on your tour.`],
    ['Is there a spot open?', `Openings change from week to week. Call ${PHONE} for today’s answer.`],
    ['How do I enroll?', 'Start with a tour. After that, we take you through the enrollment form and tell you about openings.']]],
  ['During the day', ['toddler-3', 'Toddlers pointing at the classroom fish tank'], [
    ['What if my child cries at drop-off?', 'It happens, and we plan for it. From 6:30 to 8:30, the only thing on the schedule is arriving and saying hello. Nobody is rushed into a lesson. Breakfast comes next, and that helps.'],
    ['What will my child eat?', 'Breakfast at 8:30, lunch at 11:30, a snack at 2:30 and a late snack around 5:00. Meals are planned to be nutritious, and children learn how to make healthy choices.'],
    ['What about allergies?', `Tell us before your child’s first day so we can go through it with you. Call ${PHONE} or bring it up on your tour.`],
    ['When do they nap?', 'Babies sleep when they’re ready. Toddlers rest from 12:15 to 2:30 and preschoolers from 12:30 to 2:30.'],
    ['Do they go outside?', 'Toddlers, preschoolers and kindergartners go out twice a day. In bad weather, they use the gym.'],
    ['Do you help with potty training?', 'Yes. We watch for signs that your toddler is ready and work on it with you.']]],
  ['Health and safety', ['infant-2', 'A caregiver holding a baby close'], [
    ['Who will be with my child?', 'Experienced, state-certified teachers. Parents often tell us that the whole staff knows their child by name, whichever room they work in.'],
    ['How do you keep toys clean?', 'Toys, books, crayons and stuffed animals go in the ZONO, a sealed cabinet that uses ozone and humidity to kill bacteria, viruses and fungi with no added chemicals. Only trained staff run it.'],
    ['How do I know who can get in?', 'Ask us to show you the entry system on your tour, along with how we check who’s allowed to pick up.']]],
  ['Staying in touch', ['toddler-2', 'A teacher talking with a toddler'], [
    ['How will I know how the day went?', 'Your child’s teacher emails you every day with pictures and notes on meals, naps and activities.'],
    ['Can I stop by?', 'Yes. We have an open door policy for parents.'],
    ['Do you hold parent-teacher conferences?', 'Yes. You’ll also get school newsletters, class schedules and invitations to parent seminars.']]]
];

const strip = l => `<ul class="drift">${l.map(p => `<li>${pic(p[0], p[1])}</li>`).join('')}</ul>`, P = Object.fromEntries(PHOTOS.map(p => [p[0], p])), W = Object.values(PROGRAMS).flatMap(p => p.photos).reduce((o, p) => (o[p[0]] = p, o), { circle: ['circle', 'The kindergarten class at circle time'] });
export const PAGES = {
  programs: { title: 'Programs', html: () => `${open('Programs', 'Five programs under one roof. Choose a class to see its page.', `<ul class="picker">${Object.entries(PROGRAMS).map(([id, p]) => `<li><a href="#${id}" data-peek="${p.k}" data-c="${p.k}"><b>${p.short || p.name}</b><span>${p.ages}</span></a></li>`).join('')}</ul>`, ['day', 'mix', 600])}
    ${solid(Object.entries(PROGRAMS).map(([id, p], i) => band(i % 2 ? 'strong' : 'tint', pair(`<p class="who"><b>${p.ages}</b></p><h2>${p.name}</h2><p class="lead">${p.lead}</p><div class="row"><a class="btn quiet" href="#${id}">${p.k === 'school' ? 'See care and camp' : 'See the ' + p.name.toLowerCase() + ' page'}</a></div>`, [p.pic, p.alt], i % 2), p.k)).join(''))}
    ${end('Not sure which class fits?', 'Tell us your child’s age and we’ll show you the right room.')}` },
  ...Object.fromEntries(Object.keys(PROGRAMS).map(id => [id, { title: PROGRAMS[id].name, html: () => program(id) }])),
  about: { title: 'About us', html: () => `${open('About I Can Kids', 'We’re a child care and learning center on Route 1 in Edison, for children from 6 weeks old through kindergarten, with school-age care and summer camp.', `<div class="row">${book('Come and meet us')}</div>`, ['tour', 'tour', 600], { c: 'tour' })}
    ${solid(band('tint', pair('<h2>Why we’re called “I Can”</h2><p>Children want to do things for themselves. We see that as a wish to grow, not as defiance. So they pour their own juice, wash their own hands and choose their own clothes, and we don’t point out their mistakes.</p><p>Our answer is “You go, you can do it!” A child who hears that every day starts to believe it, and that confidence is what we want them to take to school.</p>', W['toddler-2']), 'toddler')
    + band('strong', pair('<h2>How we teach</h2><p>Children learn here by doing. Our curriculum is hands-on and theme-based, and it balances activities teachers lead with ones children start.</p><p>They think, plan, imagine and solve problems with real materials, conversation and an interactive whiteboard.</p>', W['preschool-2'], true), 'kinder')
    + band('tint', pair('<h2>Our teachers</h2><p>Our teachers are experienced and state-certified. They work as one team, so your child is known by more than one adult in the building.</p><ul class="ticks"><li>A daily email with pictures and notes</li><li>An open door policy</li><li>Parent-teacher conferences and seminars</li><li>School newsletters and class schedules</li></ul>', W['infant-2']), 'preschool'))}
    ${live('toddler', 'day', 700, '<h2>Healthy children, clean rooms</h2><p>Breakfast, lunch and snacks are served here every day, and children learn why food, exercise and good habits matter.</p><p>Books, crayons and soft toys go in the ZONO, a sealed cabinet that sanitizes with ozone and humidity and no added chemicals. Trained staff run it.</p>', { c: 'toddler' })}
    ${solid(`<section class="band sky wall" id="photos"><div class="wrap"><h2>Inside the school</h2></div>${strip([P['i-count'], W['toddler-2'], P['i-stand'], W['preschool-3'], P['i-sand'], W['kinder-2'], P['i-climb']])}${strip([P['i-hen'], W['infant-3'], P['i-book'], W['preschool-2'], P['i-smile'], W.circle, P['i-glue']])}</section>` + band('strong', `<h2>What families say</h2><div class="quotes">${quote(0)}${quote(1)}${quote(2)}</div><p class="links"><a class="more" href="https://www.icankidschildcare.com/video-testimonials/">Hear from parents on video</a></p>`, 'toddler'))}
    ${end('Come and meet us.', 'Stand in the room, talk to the teachers and ask us anything.')}` },
  schedule: { title: 'Daily schedule', html: (k = 'toddler') => `${sched(k, `<h1 tabindex="-1">Daily schedule</h1>${HOW}<div class="tabs" role="group" aria-label="Class">${[['toddler', 'Toddlers'], ['preschool', 'Preschool'], ['kinder', 'Kindergarten']].map(([x, n]) => `<button type="button" data-class="${x}" aria-pressed="${x === k}">${n}</button>`).join('')}</div>`)}
    ${solid(band('tint', pair('<h2>Babies keep their own clock</h2><p class="lead">There’s no fixed timetable in the infant room. Feedings, naps and play follow each baby.</p><div class="row"><a class="btn quiet" href="#infants">See the infant care page</a></div>', W['infant-3']), 'infant') + band('strong', pair('<h2>Before and after school</h2><p class="lead">We’re open from 6:30 AM until the bus comes, and from dismissal until 6:30 PM. Outside time depends on the weather. In bad weather, children use the gym.</p><div class="row"><a class="btn quiet" href="#school-age">See care and camp</a></div>', W['i-climb'], true), 'school'))}
    ${end('Come and watch part of the day.', 'When you book a tour, you’ll see what the class does at each time.')}` },
  questions: { title: 'Parent questions', html: () => `${open('Questions parents ask', 'Straight answers from the center. If yours isn’t here, call us or ask on a tour.', `<ul class="picker">${FAQ.map(([h], i) => `<li><button type="button" data-jump="faq-${i}"><b>${h}</b></button></li>`).join('')}</ul>`, ['gate', 'day', 415], { l: 505, c: 'gate' })}
    ${solid(FAQ.map(([h, ph, l], n) => `<section class="band ${n % 2 ? 'strong' : 'tint'}" id="faq-${n}" data-c="${['toddler', 'kinder', 'infant', 'preschool'][n]}"><div class="wrap faq"><div><h2>${h}</h2>${photo(ph)}</div><div>${l.map(([q, a], i) => `<details${n + i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`).join('') + band('sky', '<h2>Good questions for your tour</h2><ul class="ticks cols2"><li>How many children per teacher in this room?</li><li>What does tuition include?</li><li>What’s the sick-child policy?</li><li>Who’s allowed to pick up?</li><li>How do you settle a new child in?</li><li>Can we watch the class for a few minutes?</li></ul>'))}
    ${end('Ask us in person.', 'You can add questions to your booking so we’re ready for them.')}` },
  contact: { title: 'Contact', html: () => `${open('Contact and directions', 'We’re on Route 1 North in Edison, with parking for drop-off and pick-up.', `<dl class="hours"><dt>Phone</dt><dd>${PHONE}</dd><dt>Email</dt><dd>${MAIL}</dd><dt>Address</dt><dd>806 Route 1 North, Edison, NJ 08817</dd><dt>Hours</dt><dd>Monday to Friday, 6:30 AM to 6:30 PM</dd></dl><div class="row"><a class="btn" href="${MAP}">Get directions</a><a class="btn quiet" href="tel:+17326629381">Call us</a></div>`, ['school', 'school', 900], { c: 'school' })}
    ${solid(band('strong', `<div class="pair"><div class="words"><h2>Find us on Route 1</h2><p class="lead">Children can arrive any time from 6:30 to 8:30 in the morning, and we’re open until 6:30 in the evening.</p><p>Looking for a teaching job? Email your resume, or <a href="https://www.icankidschildcare.com/career/">see open roles</a>.</p></div><iframe title="Map of 806 Route 1 North, Edison" referrerpolicy="no-referrer" src="https://www.google.com/maps?q=806+Route+1+North,+Edison,+NJ+08817&output=embed"></iframe></div>`, 'kinder'))}
    ${end('Ready to visit?', 'Pick a weekday and a time that suits you.')}` }
};
/** Makes a page's own controls work. go(section, minutes) and peek(stop) move the toy school. */
export function wirePage(root, { peek }) {
  markNow(root);
  root.querySelectorAll('[data-peek]').forEach(a => { a.onpointerenter = a.onfocus = () => peek(a.dataset.peek); a.onpointerleave = a.onblur = () => peek(null); });
  root.querySelectorAll('.play').forEach(b => b.onclick = () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0`; f.title = 'Video of the classroom'; f.allow = 'autoplay; encrypted-media; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin'; b.replaceWith(f); });
}
