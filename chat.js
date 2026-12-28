// The chat helper. It matches questions to the center's own facts. It never guesses: no match means "ask the center".
const PHONE = '(732) 662-9381', MAILTO = 'julie@icankidschildcare.com';
const A = {
  hours: ['We’re open weekdays from 6:30 AM to 6:30 PM. Children can arrive any time from 6:30 to 8:30, and breakfast is at 8:30.', ['What’s for breakfast?', 'Book a tour']],
  weekend: ['We’re open Monday to Friday, so there’s no weekend care.', ['What are your hours?', 'Book a tour']],
  holidays: [`I don’t have the holiday and closing calendar. Please call ${PHONE} and the center can tell you the dates.`, ['What are your hours?']],
  where: ['We’re at 806 Route 1 North, Edison, NJ 08817. There’s a parking lot for drop-off and pick-up.', ['What are your hours?', 'Book a tour']],
  contact: [`Call ${PHONE} or email ${MAILTO}. For anything about your own child, a person is the best one to ask.`, ['Book a tour']],
  ages: ['We take children from 6 weeks old through kindergarten, plus school-age care before and after school and a summer camp. How old is your child? I’ll tell you which room fits.', ['8 months', '2 years old', '4 years old', '7 years old']],
  infant: ['The baby room is for 6 weeks to 1 year. There’s no fixed schedule: feedings and naps follow each baby. Caregivers do tummy time, first words and first signs while babies are awake, and talk with you at drop-off and pick-up.', ['What about naps?', 'Tour the baby room']],
  toddler: ['The toddler room is for 14 months to 3 years. A morning has story time, play dough, art, circle time and dancing, and they go outside or to the gym twice a day.', ['Do you help with potty training?', 'Tour the toddler room']],
  preschool: ['Preschool is for 3- and 4-year-olds. They do letters and writing at 9:30, math after snack, science at 4:00 and music at 4:30, with outside play twice a day.', ['What’s the curriculum?', 'Tour the preschool room']],
  kinder: ['It’s a full-day kindergarten for 5- and 6-year-olds, based on New Jersey’s standards. Reading and math are in the morning. Science, social studies, art and music come after lunch.', ['Is there after-school care?', 'Tour the kindergarten room']],
  school: ['Before-school care runs from 6:30 AM until the bus comes, including on delayed openings. After-school care runs from dismissal until 6:30 PM, with homework time and play indoors and out.', ['Tell me about summer camp', 'Book a tour']],
  camp: ['Every camp week has a theme. Around the World has passports and plane tickets the children make. Outer Space has telescopes and an astronaut obstacle course. Famous Paintings ends in a silent auction for charity.', ['Ask about camp dates', 'Book a tour']],
  campdates: [`I don’t have this summer’s dates. Please call ${PHONE} and the center can tell you what’s open.`, ['Book a tour']],
  price: [`Tuition isn’t listed on the website, so I can’t quote it, and I won’t guess. The center can give you the rate for your child’s age: call ${PHONE}, or ask on a tour.`, ['Book a tour', 'What are your hours?']],
  subsidy: [`I don’t know which subsidies or payment plans the center accepts. Please ask at ${PHONE} before you visit.`, ['Book a tour']],
  spots: [`Openings change, so I can’t promise a spot. Call ${PHONE} for today’s answer, or book a tour and ask while you’re here.`, ['Book a tour']],
  food: ['Breakfast is at 8:30, lunch at 11:30, a snack at 2:30 and a late snack around 5:00. They’re all served here and planned to be nutritious.', ['What about allergies?', 'Can I send food?']],
  allergy: [`Please talk to the center directly about allergies or a special diet, so they can tell you exactly how they’d handle it. Call ${PHONE} or bring it up on your tour.`, ['Book a tour']],
  ownfood: [`I don’t have the rule on food from home. Please check at ${PHONE}. Meals and snacks are served here every day.`, ['What do they eat?']],
  nap: ['Babies nap when they’re ready. Toddlers rest from 12:15 to 2:30 and preschoolers from 12:30 to 2:30. Kindergarten doesn’t have a rest time on its schedule.', ['What’s the rest of the day like?', 'Book a tour']],
  potty: ['Yes. We watch for signs that your toddler is ready and work on it with you. Diaper changes and bathroom breaks are built into the day.', ['Tell me about the toddler room']],
  teachers: ['Teachers are experienced and state-certified. Parents often say the whole staff knows their child, whichever room they work in.', ['Can I stop by anytime?', 'Book a tour']],
  ratio: [`I don’t have the number of children per teacher for each room. It’s a good question for your tour, or call ${PHONE}.`, ['Book a tour']],
  safety: ['Parents describe a coded entry system at the door. Ask to see how it works on your tour, along with who’s allowed to pick up.', ['Can I stop by anytime?', 'Book a tour']],
  camera: [`I don’t have details about cameras. You do get an email every day with pictures of your child. Ask about cameras at ${PHONE}.`, ['What’s in the daily email?']],
  germs: ['Toys, books, crayons and stuffed animals go in the ZONO, a sealed cabinet that sanitizes with ozone and humidity and no added chemicals. Trained staff run it.', ['What if my child is sick?']],
  sick: [`I don’t have the sick-child policy. Please call ${PHONE} before you come in, and they’ll tell you what to do.`, ['How do you clean the toys?']],
  report: ['Your child’s teacher emails you every day with pictures and notes on meals, naps and activities. You also get newsletters, class schedules and parent-teacher conferences.', ['Can I stop by anytime?', 'Book a tour']],
  opendoor: ['Yes. The center has an open door policy for parents.', ['Book a tour']],
  day: ['Arrival is 6:30 to 8:30, then breakfast, a morning of learning, outside time, lunch at 11:30, rest until 2:30, snack, outside again and pick-up by 6:30. The Daily schedule page has every class, hour by hour.', ['Show me the schedule', 'What about naps?']],
  curriculum: ['Children learn by doing. Activities are hands-on and theme-based, with letters, math, science, music, art and some sign language. Teachers plan part of the day and children start the rest.', ['Tell me about preschool', 'Book a tour']],
  outside: ['Toddlers, preschoolers and kindergartners go outside twice a day. When the weather’s bad, they use the gym.', ['What’s the rest of the day like?']],
  reviews: ['Two-year-old twins who come here yell “Yea School” when they reach the parking lot, according to their grandparents, Maureen and George Weber. There are more quotes on the About us page.', ['Show me the quotes', 'Book a tour']],
  video: ['There are videos of the baby, toddler, preschool and kindergarten rooms. Each program page links to its own.', ['Show me the rooms']],
  jobs: [`For teaching jobs, email your resume to ${MAILTO}.`, ['Where are you?']],
  special: [`Please call ${PHONE} and tell them about your child. They can say what support they’re able to give, and you can see the room before you decide.`, ['Book a tour']],
  enroll: ['Start with a tour. After that the center will take you through the enrollment form and tell you about openings.', ['Book a tour', 'How much is it?']],
  parttime: [`I don’t have details on part-time or drop-in days. Please ask at ${PHONE}.`, ['What are your hours?', 'Book a tour']],
  transport: [`Your child can stay here until the school bus comes and return after school. For which schools and buses, call ${PHONE}.`, ['Is there after-school care?']],
  bring: [`I don’t have a packing list. The center will tell you what to bring before the first day, or you can ask at ${PHONE}.`, ['Book a tour']],
  hello: ['Hi! Ask me about ages, hours, meals, naps, or anything else. I can book a tour too.', ['What ages do you take?', 'What do they eat?', 'Book a tour']],
  thanks: ['You’re welcome! Anything else?', ['Book a tour']],
  human: [`Of course. Call ${PHONE} or email ${MAILTO}.`, ['Book a tour']],
  bot: ['I’m an automatic helper. I only know what the center has published, and I’ll say so when I don’t know something.', ['Talk to a person']],
  privacy: ['This is a design preview, so nothing you type here is saved or sent.', ['Book a tour']]
};
// [topic, words, weight]
const R = [
  ['weekend', /\b(weekends?|saturdays?|sundays?)\b/, 4], ['holidays', /\b(holidays?|christmas|thanksgiving|closed|closing days?|snow days?|calendar)\b/, 4], ['hours', /\b(hours?|open|opens|close|closes|what time|how (late|early)|drop[- ]?off|pick[- ]?up)\b/, 2],
  ['where', /\b(where|address|located?|location|directions?|parking|route 1|map|far)\b/, 3], ['contact', /\b(phone|call|email|e-mail|contact|number to)\b/, 2.5], ['human', /\b(human|real person|a person|someone|somebody|representative|talk to|speak (to|with))\b/, 3],
  ['camp', /\b(camps?|summer|astronaut)\b/, 3], ['campdates', /\b(camp|summer)\b.*\b(dates?|when|start|weeks? open)\b|\b(when|dates?)\b.*\b(camp|summer)\b/, 7], ['price', /\b(price|prices|pricing|cost|costs|tuition|fee|fees|rates?|how much|expensive|afford|per (week|month)|discount)\b/, 5],
  ['subsidy', /\b(subsid(y|ies|ized)|voucher|financial aid|payment plan|fsa|assistance|ccap|child care assistance|4cs?)\b/, 7], ['spots', /\b(spots?|openings?|availab\w*|wait ?list|full|space for|room for (my|a|our|another))\b/, 4],
  ['allergy', /\b(allerg\w*|nuts?|peanuts?|gluten|dairy|vegetarian|vegan|halal|kosher|epi ?pen|diet)\b/, 6], ['ownfood', /\b(send|bring|pack|provide)\b.*\b(food|lunch|snacks?|milk|formula|breast ?milk|bottles?)\b|\b(formula|breast ?milk|bottles?)\b/, 6], ['food', /\b(food|eat|eats|eating|meals?|lunch|breakfast|snacks?|menu|hungry|feed|fed)\b/, 3],
  ['nap', /\b(naps?|sleep\w*|rest time|nap ?time|crib|cots?)\b/, 4], ['potty', /\b(potty|toilet|diapers?|bathroom|pull-?ups)\b/, 5], ['ratio', /\b(ratio|how many (kids|children|teachers|babies)|class size|group size|per teacher)\b/, 6], ['teachers', /\b(teachers?|staff|certified|qualified|qualifications?|caregivers?|who (will|is|are|watches|takes)|trained|experienced?|background checks?)\b/, 3],
  ['camera', /\b(cameras?|webcam|live ?stream|cctv|watch (my|him|her|them))\b/, 6], ['safety', /\b(safe|safety|secure|security|locked|door code|strangers?|who can pick|authorized)\b/, 4], ['sick', /\b(sick|fever|ill|cold|flu|covid|medicine|medication|vaccin\w*|immuni[sz]\w*)\b/, 5], ['germs', /\b(germs?|clean|cleaning|cleaned|saniti[sz]\w*|zono|hygiene|disinfect\w*)\b/, 4],
  ['report', /\b(report|reports|updates?|daily email|pictures?|photos?|newsletters?|conferences?|how (his|her|their|my child.?s) day|know how|app|tadpoles)\b/, 4], ['opendoor', /\b(stop (by|in)|drop in|any ?time|visit during|unannounced|open door|check on)\b/, 5], ['curriculum', /\b(curriculum|learn|learning|teach|taught|lessons?|montessori|academics?|abc'?s?|reading|math|science|sign language|spanish|whiteboard)\b/, 3],
  ['outside', /\b(outside|outdoors?|playground|play ground|gym|fresh air|exercise|recess)\b/, 4], ['day', /\b(schedule|routine|typical day|daily|day like|whole day|rest of the day)\b/, 3], ['reviews', /\b(reviews?|testimonials?|other parents|parents (say|think)|recommend|references?|quotes)\b/, 5], ['video', /\b(videos?|virtual tour|youtube)\b/, 5],
  ['jobs', /\b(jobs?|hiring|career|careers|apply|resume|work (here|there|for you))\b/, 5], ['special', /\b(autis\w*|special needs|iep|speech (delay|therapy)|disabilit\w*|adhd|developmental|wheelchair)\b/, 8], ['enroll', /\b(enrol\w*|register|registration|sign up|signup|start(ing)? date|how do (i|we) start|join)\b/, 4], ['parttime', /\b(part[- ]?time|drop[- ]?in (care|day)|half[- ]?day|days a week|(two|three|2|3) days|backup care|occasional)\b/, 6],
  ['transport', /\b(transport\w*|bus|van|which schools?)\b/, 4], ['bring', /\b(what (do|should) (i|we) (bring|pack)|packing|supplies|change of clothes)\b/, 7], ['school', /\b(after[- ]?school|before[- ]?school|school[- ]?age|homework|after ?care|before ?care|before (and|or|&) after( ?care| school)?|delayed opening)\b/, 6],
  ['infant', /\b(infants?|bab(y|ies)|newborns?|tummy)\b/, 2.6], ['toddler', /\b(toddlers?)\b/, 2.6], ['preschool', /\b(pre-?school\w*|pre-?k)\b/, 2.6], ['kinder', /\b(kindergart\w*|kinder)\b/, 2.8], ['ages', /\b(ages?|how old|how young|youngest|oldest|age range|minimum age)\b/, 3.4],
  ['privacy', /\b(privacy|save my|my (data|information)|store)\b/, 6], ['bot', /\b(are you (a )?(real|robot|bot|ai|human)|chatbot|robot)\b/, 8], ['thanks', /\b(thanks?|thank you|thx|great|perfect|awesome)\b/, 1], ['hello', /^\s*(hi|hello|hey|hola|good (morning|afternoon|evening))\b/, 1]
];
const BOOK = /\b(book|schedule|arrange|set ?up|request|take|want|like)\b.*\b(tours?|visit|appointment)\b|^\s*(a )?(tour|visit)\b|\b(can|could) (i|we) (visit|come (see|by|in)|see (the|your))|\btour the\b/;
const ROOM = { infant: 'the baby room', toddler: 'the toddler room', preschool: 'the preschool room', kinder: 'the kindergarten room', school: 'school-age care', camp: 'summer camp' };
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
export const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim();
export function ageRoom(raw) {
  const s = norm(raw).replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, w => NUM[w]).replace(/(\d+)\s*(?:and a half|1\/2)/, (_, d) => +d + 0.5);
  let m = s.match(/(\d+(?:\.\d+)?)\s*[- ]?(weeks?|wks?)\b/); if (m) return +m[1] < 6 ? 'young' : +m[1] < 60 ? 'infant' : 'toddler';
  m = s.match(/(\d+(?:\.\d+)?)\s*[- ]?(months?|mos?|mths?)\b/); let mo = m ? +m[1] : null;
  if (mo === null) { m = s.match(/(\d+(?:\.\d+)?)\s*[- ]?(years?|yrs?|y\/?o|yo)\b/) || s.match(/\b(?:is|he's|she's|they're|turned|turning|aged?|son|daughter|child|kid)\s+(?:is\s+)?(?:almost\s+|about\s+)?(\d{1,2}(?:\.\d)?)\b(?!\s*(?:am|pm|:|days|kids|children))/); if (m) mo = +m[1] * 12; }
  if (mo === null) return /\b(pregnant|expecting|due in|due date|newborn)\b/.test(s) ? 'young' : null;
  return mo < 1.5 ? 'young' : mo < 14 ? 'infant' : mo < 36 ? 'toddler' : mo < 60 ? 'preschool' : mo < 84 ? 'kinder' : mo <= 156 ? 'school' : 'old';
}
export function topic(raw) {
  const s = norm(raw), score = {}; for (const [t, re, w] of R) if (re.test(s)) score[t] = (score[t] || 0) + w;
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0]; return best ? best[0] : null;
}
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], TIMES = ['Morning', 'Midday', 'Late afternoon'];
const contactOk = s => /^\S+@\S+\.\S{2,}$/.test(s.trim()) || s.replace(/\D/g, '').length >= 10;

/** The conversation, without any page. reply(text) returns {say:[...], chips:[...], done?, jump?} */
export function createBrain(getKid = () => '') {
  let b = null; // the tour being booked
  const steps = ['room', 'day', 'time', 'name', 'reach', 'ok'];
  const need = () => steps.find(k => !b[k]);
  const ask = () => { const k = need(), kid = getKid(); return { room: [`Happy to. Which room would you like to see${kid ? ' for ' + kid : ''}?`, ['Baby room', 'Toddlers', 'Preschool', 'Kindergarten', 'School age', 'Summer camp']], day: ['Which weekday is best?', DAYS], time: ['What time of day?', TIMES], name: ['What’s your name?', []], reach: ['And a phone number or email, so the center can confirm?', []], ok: [`Here’s your tour: ${b.room}, ${b.day}, ${(b.time || '').toLowerCase()}. ${b.name}, at ${b.reach}. Shall I ask for it?`, ['Yes, ask for it', 'Start over', 'Cancel']] }[k]; };
  const roomOf = s => { const a = ageRoom(s); if (a && ROOM[a]) return ROOM[a]; if (a === 'young') return ROOM.infant; const n = norm(s); return /camp|summer/.test(n) ? ROOM.camp : /school[- ]?age|after|before|older/.test(n) ? ROOM.school : /kinder/.test(n) ? ROOM.kinder : /pre-?(k|school)/.test(n) ? ROOM.preschool : /toddler/.test(n) ? ROOM.toddler : /bab|infant|newborn/.test(n) ? ROOM.infant : /not sure|any|all|whole|unsure|don'?t know|everything/.test(n) ? 'the whole school' : null; };
  const dayOf = s => { const n = norm(s), d = DAYS.find(x => new RegExp('\\b' + x.slice(0, 3).toLowerCase() + '(' + x.slice(3).toLowerCase() + ')?s?\\b|\\b(tues|thurs|thur)\\b').test(n) && n.includes(x.slice(0, 3).toLowerCase())); return d || null; };
  const timeOf = s => { const n = norm(s); return /midday|noon|lunch|\b1[12]\b|\b1 ?pm/.test(n) ? 'Midday' : /late|afternoon|evening|after work|\b[2-6] ?(pm|:)/.test(n) ? 'Late afternoon' : /morning|early|\b([7-9]|10) ?(am|:|$)/.test(n) ? 'Morning' : null; };
  function start(s) { b = { room: roomOf(s), day: dayOf(s), time: timeOf(s) }; const [q, c] = ask(); return { say: [b.room ? `Happy to. A tour of ${b.room}${b.day ? ' on ' + b.day : ''}. ${q}` : q], chips: c }; }
  function answer(s) {
    const a = ageRoom(s), t = topic(s);
    if (a && (!t || ['ages', 'infant', 'toddler', 'preschool', 'kinder', 'school', 'spots', 'hello', 'teachers', 'enroll'].includes(t))) {
      if (a === 'young') return [['Congratulations! Babies can start at 6 weeks. ' + A.infant[0]], ['Is there space for my baby?', 'Tour the baby room']];
      if (a === 'old') return [[`School-age care is the oldest program I know of. Please ask about ages at ${PHONE}.`], ['Tell me about summer camp']];
      return [[(t === 'spots' ? `That’s the right age for ${ROOM[a]}. ` + A.spots[0] : `That’s ${ROOM[a]}. ` + A[a][0])], t === 'spots' ? ['Book a tour'] : A[a][1]];
    }
    if (t) return [[A[t][0]], A[t][1]];
    return null;
  }
  return {
    booking: () => b && { ...b },
    reply(raw) {
      const s = norm(raw), jump = { 'show me the schedule': 'schedule', 'show me the day': 'morning', 'show me the quotes': 'about', 'show me the rooms': 'programs' }[s]; if (jump) return { say: ['Here you go.'], chips: ['Book a tour'], jump };
      if (b) {
        if (/^(cancel|stop|never ?mind|quit|no thanks)\b/.test(s)) { b = null; return { say: ['No problem, I’ve cleared that. Ask me anything else.'], chips: ['What are your hours?', 'What do they eat?'] }; }
        if (/^start over\b/.test(s)) { return (b = null, start('')); }
        const k = need();
        if (k === 'ok') { if (/^(y|yes|yep|yeah|sure|ok|okay|please|correct|go ahead|ask for it)\b/.test(s)) { const done = b; b = null; return { say: [`All set, ${done.name.split(' ')[0]}. On the finished website this would go straight to the center, and they’d confirm at ${done.reach}.`, 'This is a design preview, so nothing was sent.'], chips: ['What should I ask on a tour?', 'Where are you?'], done }; }
          const d = dayOf(s), t = timeOf(s), r = roomOf(s); if (d || t || r) { Object.assign(b, d && { day: d }, t && { time: t }, r && { room: r }); const [q, c] = ask(); return { say: ['Changed. ' + q], chips: c }; } }
        else {
          const looksAsk = /\?|^(what|when|where|how|do|does|is|are|can|who|why|will)\b/.test(s); let got = null;
          if (!looksAsk || k === 'day' || k === 'time') got = k === 'room' ? roomOf(s) : k === 'day' ? dayOf(s) : k === 'time' ? timeOf(s) : null;
          if (k === 'name' && !looksAsk) { const m = raw.trim().replace(/^(hi,?\s*)?(i'?m|i’m|i am|my name is|it'?s|it’s|this is)\s+/i, '').replace(/[.!]+$/, ''); if (m.length > 1 && m.length < 41 && /\p{L}/u.test(m) && !/\d/.test(m)) got = m; }
          if (k === 'reach') { const m = raw.match(/\S+@\S+\.\S{2,}/) || raw.match(/\+?[\d(][\d\s().-]{8,}\d/); if (m && contactOk(m[0])) got = m[0].replace(/[.,;]$/, '').trim(); }
          if (k === 'day' && !got && /weekend|saturday|sunday/.test(s)) return { say: ['Tours have to be on a weekday, because the center is closed on weekends. Which one is best?'], chips: DAYS };
          if (k === 'day' && !got && /any|whenever|flexible|doesn'?t matter/.test(s)) got = 'any weekday'; if (k === 'time' && !got && /any|whenever|flexible|doesn'?t matter/.test(s)) got = 'any time';
          if (got) { b[k] = got; if (k === 'room' || k === 'day') { b.day ||= dayOf(s); b.time ||= timeOf(s); } const [q, c] = ask(); return { say: [q], chips: c }; }
          const a = looksAsk || k !== 'name' ? answer(s) : null; const [q, c] = ask(); if (a) return { say: [a[0][0], 'Back to your tour. ' + q], chips: c };
          return { say: [{ room: 'Which room is that? Pick one below, or tell me your child’s age.', day: 'Pick a weekday, Monday to Friday.', time: 'Morning, midday or late afternoon?', name: 'What name should I put on it?', reach: 'I need a 10-digit phone number or a full email address.' }[k]], chips: c };
        }
        const [q, c] = ask(); return { say: [q], chips: c };
      }
      if (/what should i ask/.test(s)) return { say: ['Good ones: How many children per teacher in this room? What does tuition include? What’s the sick-child policy? Who’s allowed to pick up? Can we watch the class for a few minutes?'], chips: ['Book a tour'] };
      if (/^ask about camp dates/.test(s)) return { say: [A.campdates[0]], chips: A.campdates[1] };
      if (BOOK.test(s) && !/virtual/.test(s)) return start(s);
      const both = raw.split(/[?;,]+|\band\b/i).filter(p => p.trim().split(/\s+/).length > 1 && topic(norm(p)) !== 'hello').map(p => answer(norm(p))).filter((x, i, l) => x && l.findIndex(y => y && y[0][0] === x[0][0]) === i).slice(0, 2);
      if (both.length === 2) return { say: both.map(x => x[0][0]), chips: [...new Set([...both[0][1], ...both[1][1]])].slice(0, 4) };
      const a = answer(s); if (a) return { say: a[0], chips: a[1] };
      return { say: [`I don’t know that one, and I’d rather not guess. The center will: ${PHONE} or ${MAILTO}.`], chips: ['What ages do you take?', 'What are your hours?', 'Book a tour'] };
    }
  };
}
