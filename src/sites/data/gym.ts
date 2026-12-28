import type { SiteConfig } from '../types';
import { P, img, wa } from './helpers';

const I = (n: string) => img('gym', n);

/**
 * FITNESS & GYM — 4 concept directions
 *  01 Pulse Athletic Club · kinetic · ticker · dock   · light · Dock
 *  02 Kettle & Iron       · brut    · poster · sheet  · dark  · Basket
 *  03 Vault Combat Lab    · tech    · frame  · ticket · dark  · Pass
 *  04 Flow & Form         · lumen   · split  · panel  · light · Kit
 */
export const GYM_SITES: SiteConfig[] = [
  /* 01 · PULSE ATHLETIC CLUB — boutique HIIT & rhythm cycling, Karachi */
  {
    slug: 'pulse-athletic', category: 'gym', variant: 1, brand: 'Pulse Athletic Club',
    tagline: 'Boutique HIIT, rhythm cycling and mat classes set to a 128 BPM soundtrack.',
    about: 'A music-driven boutique studio in Clifton, Karachi where 45-minute HIIT, rhythm cycling and mat classes feel like a night out — dark room, loud bass and coaches who know your name.',
    house: 'kinetic', defaultTheme: 'light', light: P('#F4F4EF', '#0F1110', '#FF2E63'), dark: P('#0D0D10', '#F5F5F2', '#FF4D7D'),
    display: 'Squada One', body: 'IBM Plex Sans',
    services: ['Rhythm cycling', 'HIIT45 circuits', 'Mat45 core classes', 'Personal coaching'],
    navCta: { label: 'Book a class', href: '#s-2' },
    hero: {
      kind: 'ticker', eyebrow: 'Boutique HIIT & rhythm cycling · Karachi', title: ['Ride', 'Sweat', 'Pulse', 'Repeat'],
      lead: 'Forty-five minutes, one dark room and a playlist that does half the work. Pulse Athletic Club mixes HIIT, rhythm cycling and mat work into classes that fly by.',
      images: [I('class')], caption: 'Clifton · Karachi · Est. 2021',
      ctas: [{ label: 'See class packs', href: '#s-2' }, { label: 'Inside the studio', href: '#s-3' }],
      stats: [{ v: '45min', l: 'Per class' }, { v: '128', l: 'Beats per minute' }, { v: '24', l: 'Bikes & rigs' }],
    },
    sections: [
      { kind: 'stats', layout: 'plain', stats: [{ v: '6', l: 'Classes every day' }, { v: '28', l: 'Riders per ride' }, { v: '1.2k', l: 'Active members' }, { v: '3', l: 'Class formats' }] },
      { kind: 'collection', nav: 'Classes', eyebrow: 'Class packs & memberships', title: 'Pick your _pulse._', layout: 'rail', items: [
        { id: 'pa-01', name: 'First Class Intro Pack', meta: '3 classes · Any format, 14-day validity', price: 7500, img: I('bands'), tag: 'New here?' },
        { id: 'pa-02', name: 'Rhythm Ride 8-Pack', meta: '8 × 45 min · Bike, shoes & towel included', price: 22000, img: I('floor'), tag: 'Most booked' },
        { id: 'pa-03', name: 'Sweat45 Unlimited Month', meta: '30 days · All HIIT & circuit classes', price: 28000, img: I('turf') },
        { id: 'pa-04', name: 'Strength 12-Pack', meta: '12 classes · Barbell & kettlebell circuits', price: 24900, img: I('barbell') },
        { id: 'pa-05', name: 'Personal Pulse Coaching', meta: '4 sessions · 1:1 training & InBody scan', price: 36000, img: I('focus') },
      ], note: 'Every pack includes shoes, towel & a post-class smoothie', cta: { label: 'Book on WhatsApp', href: wa('Assalam o Alaikum Pulse Athletic Club, I would like to book the First Class Intro Pack.') } },
      { kind: 'story', nav: 'Studio', eyebrow: 'Inside the studio', title: 'A night out that happens to be a *workout.*', lead: 'Pulse opened above a Clifton cafe in 2021 with 14 bikes, a borrowed sound system and one idea: if the music is right, nobody checks the clock. Today we run 24 bikes and rigs across two studios.', img: I('hero'), layout: 'right', bullets: ['Coaches live-mix every ride — no recycled playlists.', 'Heart-rate zones on screen: no shaming, just numbers.', 'Rain showers, towels and dryers stocked like a hotel.'], cta: { label: 'See the class formats', href: '#s-4' }, note: 'Est. 2021 | Clifton, Karachi' },
      { kind: 'showcase', nav: 'Formats', eyebrow: 'Three ways to sweat', title: 'Pick a room. _Lose an hour._', layout: 'rows', rows: [
        { title: 'Rhythm Ride', text: '45 minutes on a fixed gear, arms and resistance set to the beat. Climb, sprint, recover, sprint again while the room sings back.', img: I('floor'), tag: 'Cycle · 45 min' },
        { title: 'HIIT45', text: 'Six stations of sled pushes, battle ropes, kettlebells and rowing — forty seconds on, twenty off. Strength that shows up in everyday life.', img: I('turf'), tag: 'Strength · 45 min' },
        { title: 'Mat45 Core', text: 'A low-impact, high-shake core and glute class on the mat. Perfect between ride days, and quietly the hardest 45 minutes we run.', img: I('core'), tag: 'Core · 45 min' },
      ], cta: { label: 'Reserve a bike', href: '#s-2' } },
      { kind: 'features', nav: 'Why Pulse', eyebrow: 'The Pulse promise', title: 'Loud room. _Smart_ training.', layout: 'cards', features: [
        { icon: 'music', title: 'Live-mixed rides', text: 'Every playlist is built for the class, not lifted from a streaming app. Coaches ride the beat with you.' },
        { icon: 'activity', title: 'Heart-rate zones', text: 'A wristband puts your zone on the wall screen, so you push when it counts and recover when you should.' },
        { icon: 'users', title: 'Small rooms, big energy', text: 'Capped at 28 riders with coaches who learn your name, your knee niggle and your goal within a week.' },
        { icon: 'droplet', title: 'Fresh, not sweaty', text: 'Rain showers, towels, lockers and dryers — come from work with a laptop bag and leave office-ready.' },
      ] },
      { kind: 'gallery', eyebrow: 'Studio diary', title: 'Sweat, strobe & _good company_', layout: 'strip', imgs: [I('class'), I('gear'), I('core'), I('turf'), I('focus'), I('hero')] },
      { kind: 'testimonials', eyebrow: 'Member stories', title: 'Addicted, in the _best_ way', layout: 'cards', quotes: [
        { quote: 'I have quit three gyms in my life. I have not missed a Tuesday ride in eight months — the music genuinely carries you.', name: 'Maha Qureshi', role: 'Brand manager, Karachi' },
        { quote: 'HIIT45 fixed my lower back and my mood. Coaches scale everything without making you feel like a beginner.', name: 'Salman Tariq', role: 'Software engineer' },
        { quote: 'It is the only workout where I forget I am working out. I come for the playlist and leave stronger.', name: 'Zoya Ahmed', role: 'A-level student' },
      ] },
      { kind: 'cta', nav: 'Join', eyebrow: 'New here?', title: 'First three classes. _One_ price.', lead: 'Grab the Rs 7,500 intro pack: three classes, shoes and towel included, valid for two weeks. Mix cycling, HIIT and mat as you like.', cta: { label: 'Book the intro pack', href: wa('Assalam o Alaikum Pulse Athletic Club, I would like to book the First Class Intro Pack.') }, note: 'Classes at 6:30 AM and 5:30, 6:30, 7:30 PM · Clifton, Karachi', align: 'center', layout: 'full' },
    ],
    cart: { style: 'dock', label: 'Dock', note: 'Demo dock — your pack opens in WhatsApp so we can confirm your class and slot. No payment is taken here.' },
    footer: { blurb: 'Boutique HIIT, rhythm cycling and mat classes in Clifton, Karachi. Loud music, smart coaching.', note: 'Fictional concept studio — demo content, prices in PKR.' },
  },

  /* 02 · KETTLE & IRON — raw strength & conditioning gym, Lahore (brut) */
  {
    slug: 'kettle-iron', category: 'gym', variant: 2, brand: 'Kettle & Iron',
    tagline: 'Raw strength and conditioning on a warehouse floor of heavy iron, chalk and real coaching.',
    about: 'A no-frills strength gym in Lahore where powerlifters, tactical athletes and nervous first-timers train side by side on calibrated plates, kettlebells and a turf lane longer than your excuses.',
    house: 'brut', defaultTheme: 'dark', light: P('#F2EFE9', '#1A1613', '#C99512'), dark: P('#17140F', '#F2ECE2', '#F2C230'),
    display: 'Alfa Slab One', body: 'Albert Sans',
    services: ['Barbell strength', 'Dumbbell & kettlebell work', 'Small-group coaching', 'Open gym floor'],
    navCta: { label: 'Start training', href: '#s-8' },
    hero: {
      kind: 'poster', eyebrow: 'Strength & conditioning gym · Lahore', title: ['Heavy', 'iron.', '_Honest_ work.'],
      lead: 'A warehouse gym built around barbells, kettlebells and coaching that tells you the truth. Chalk is free. Excuses stay outside.',
      images: [I('deadlift'), I('barbell')], caption: 'Lahore · Est. 2017',
      ctas: [{ label: 'See memberships', href: '#s-3' }, { label: 'How it works', href: '#s-2' }],
      stats: [{ v: '2017', l: 'Open since' }, { v: '4.5t', l: 'Calibrated plates' }, { v: '9', l: 'Strength coaches' }, { v: '6', l: 'Days a week' }],
    },
    sections: [
      { kind: 'marquee', words: ['Kettle & Iron', 'Barbell Strength', 'Chalk Up', 'Heavy Carries', 'No Mirrors Needed'], layout: 'fast' },
      { kind: 'story', nav: 'The Floor', eyebrow: 'The floor', title: 'Built like a garage. Coached like a _lab._', lead: 'Kettle & Iron started in a 4,000 sq ft warehouse off Ferozepur Road with three racks, a chalk bowl and a coach tired of gyms that smelled like perfume. The formula has not changed: heavy basics, measured progress, zero fluff.', img: I('focus'), layout: 'wide', bullets: ['Squat, press, pull, carry — the lifts that built the strong.', 'Every member gets a movement screen and a written starting plan.', 'Coached floor hours all evening; you are never guessing alone.'], cta: { label: 'See memberships', href: '#s-3' }, note: 'Since 2017 | Lahore' },
      { kind: 'collection', nav: 'Memberships', eyebrow: 'Plans & coaching', title: 'Pick your _weight class_', layout: 'grid', items: [
        { id: 'ki-01', name: 'Open Floor Monthly', meta: '30 days · Full gym access, 6 AM – 11 PM', price: 9500, img: I('hero'), tag: 'Core plan' },
        { id: 'ki-02', name: 'Barbell Strength Course', meta: '8 weeks · Two coached sessions a week', price: 32000, img: I('barbell'), tag: 'Most popular' },
        { id: 'ki-03', name: 'Deadlift & Pull Club', meta: '12 classes · Pull, hinge & carry strength', price: 19500, img: I('weights') },
        { id: 'ki-04', name: 'Tactical 1:1 Coaching', meta: '6 sessions · Assessment, plan & nutrition check-in', price: 48000, img: I('press') },
        { id: 'ki-05', name: 'Coming Back Intro', meta: '2 weeks · Four small-group sessions + screen', price: 12500, img: I('gear') },
      ], note: 'No joining fee · Pause any plan for up to 30 days a year', cta: { label: 'Ask which plan fits', href: wa('Assalam o Alaikum Kettle & Iron, I would like to join the gym — please guide me on the right plan.') } },
      { kind: 'features', nav: 'Method', eyebrow: 'The Kettle & Iron method', title: 'Substance over _swagger_', layout: 'bento', features: [
        { icon: 'layers', title: 'Calibrated, not chrome', text: 'Eleiko and Rogue bars, calibrated plates down to 0.5 kg, competition racks and platforms built for a real drop.' },
        { icon: 'pen', title: 'Numbers in a book', text: 'Every session is logged. You will know your estimated max, weekly tonnage and exactly what to add next week.' },
        { icon: 'users', title: 'Small groups, real eyes', text: 'Six lifters per coach on the strength floor. Nobody is coaching you from behind a phone.' },
        { icon: 'shield', title: 'Technique before load', text: 'Nobody maxes out on day one. We screen, teach the pattern and load slowly — so you keep training for years.' },
      ] },
      { kind: 'showcase', nav: 'Programs', eyebrow: 'What we run', title: 'Three tracks. _One_ standard.', layout: 'stack', rows: [
        { title: 'Foundations', text: 'Six weeks of squat, hinge, push, pull and carry in small groups. The on-ramp for anyone who has never touched a barbell, or has been away a while.', img: I('press'), tag: '01 · On-ramp' },
        { title: 'Strength Club', text: 'Twelve-week blocks for squat, bench, deadlift and press. Individual percentages, weekly technique video and a test week at the end.', img: I('deadlift'), tag: '02 · Strength' },
        { title: 'Lunchtime Dumbbell', text: 'Forty-five minutes of presses, rows, lunges and carries on the turf lane. Brutal, brief and somehow fun enough to come back twice a week.', img: I('row'), tag: '03 · Lunchtime' },
      ], cta: { label: 'Ask which track fits', href: '#s-8' } },
      { kind: 'stats', layout: 'plain', stats: [{ v: '4.5t', l: 'Calibrated plates' }, { v: '1,100+', l: 'Members coached' }, { v: '6', l: 'Lifters per coach' }, { v: '7', l: 'Meets hosted' }] },
      { kind: 'testimonials', eyebrow: 'From the floor', title: 'Strong opinions, _stronger_ lifts', layout: 'editorial', quotes: [
        { quote: 'I came in scared of the squat rack. Six months later I pulled 140 kg at the winter meet. Patient coaching, high standards.', name: 'Bilal Chaudhry', role: 'Software engineer, Johar Town' },
        { quote: 'Not a mirror in sight and not a wasted minute. I train in 70 minutes, get stronger every block and go home to my kids.', name: 'Usman Sheikh', role: 'School principal' },
        { quote: 'The first gym where a coach asked about my old knee injury before letting me add weight. That told me everything.', name: 'Fatima Noor', role: 'Physiotherapist' },
        { quote: 'My deadlift went from 90 to 165 kg in a year. No tricks — just logged sessions and honest feedback.', name: 'Hamza Tariq', role: 'Powerlifter' },
      ] },
      { kind: 'contact', nav: 'Visit', eyebrow: 'Find the floor', title: 'Bring chalk. _We bring the plan._', lead: 'We are in the warehouse lane behind Kot Lakhpat industrial market, with shaded parking and a chai dhaba two doors down.', bullets: ['Plot 41, Quaid-e-Azam Industrial Estate, Kot Lakhpat, Lahore', 'Mon – Sat · 6:00 AM – 11:00 PM'], note: 'Tell us your training history, goals and preferred hours…' },
    ],
    cart: { style: 'sheet', label: 'Basket', note: 'Demo basket — your plan opens in WhatsApp so a coach can confirm your start date and induction. No payment is taken.' },
    footer: { blurb: 'Raw strength and conditioning on a warehouse floor in Lahore. Calibrated iron, honest coaching.', note: 'Fictional concept gym — demo content, prices in PKR.' },
  },

  /* 03 · VAULT COMBAT LAB — boxing, Muay Thai & MMA lab, Islamabad (tech) */
  {
    slug: 'vault-combat', category: 'gym', variant: 3, brand: 'Vault Combat Lab',
    tagline: 'Boxing, Muay Thai and MMA coached like a sport, measured like a lab.',
    about: 'A fight-sport lab in F-11, Islamabad with a full-size ring, heavy bags, clinch mats and round sensors — striker or beginner, you get a corner, a game plan and honest numbers.',
    house: 'tech', defaultTheme: 'dark', light: P('#EEF1EF', '#0E1311', '#0B7A4B'), dark: P('#0B0E0D', '#E9EFEA', '#3EF08C'),
    display: 'Black Ops One', body: 'Gabarito',
    services: ['Boxing', 'Muay Thai', 'MMA fundamentals', 'Fight conditioning'],
    navCta: { label: 'Claim trial pass', href: '#s-8' },
    hero: {
      kind: 'frame', eyebrow: 'Boxing · Muay Thai · MMA · Islamabad', title: ['Fight like', 'you _trained_', 'for it.'],
      lead: 'A fight-sport lab with a full-size ring, twelve heavy bags and round sensors that show your output, round by round. Boxing, Muay Thai and MMA for beginners and competitors.',
      images: [I('focus')], caption: 'F-11 Markaz · Islamabad · Est. 2020',
      ctas: [{ label: 'Book a trial class', href: '#s-2' }, { label: 'See the disciplines', href: '#s-4' }],
      stats: [{ v: '12', l: 'Heavy bags' }, { v: '6', l: 'Coaches with fight records' }, { v: '3', l: 'Disciplines, one roof' }],
    },
    sections: [
      { kind: 'story', nav: 'The Lab', eyebrow: 'Inside the lab', title: 'A fight gym that keeps _receipts._', lead: 'Vault Combat Lab was built by two amateur boxers and a data engineer who wanted coaching to stop being guesswork. Every bag round, sprint and spar is logged, filmed and reviewed with you.', img: I('turf'), layout: 'right', bullets: ['Full-size ring, 12 heavy bags, clinch mats and a sprint lane.', 'Wearable sensors track output per round; coaches read the graph with you.', 'Amateur bouts, inter-club smokers and a women-only morning batch.'], cta: { label: 'See the disciplines', href: '#s-4' }, note: 'Est. 2020 | Islamabad' },
      { kind: 'collection', nav: 'Passes', eyebrow: 'Passes & programs', title: 'Choose your _corner_', layout: 'list', items: [
        { id: 'vc-01', name: 'Trial Session Pass', meta: '60 min · Boxing or Muay Thai intro + wraps', price: 3500, img: I('bands'), tag: 'Start here' },
        { id: 'vc-02', name: 'Boxing Foundations', meta: '8 classes · Stance, jab-cross, footwork & bag work', price: 24000, img: I('core'), tag: 'Most booked' },
        { id: 'vc-03', name: 'Muay Thai 12-Pack', meta: '12 classes · Clinch, teep, elbows & pad rounds', price: 36000, img: I('row') },
        { id: 'vc-04', name: 'MMA Striking & Grappling', meta: '8 weeks · Takedowns, guard & cage craft', price: 42000, img: I('gear') },
        { id: 'vc-05', name: 'Fight Camp 1:1', meta: '8 sessions · Pad work, sparring plan & conditioning', price: 65000, img: I('weights'), tag: 'Competitors' },
      ], note: 'Wraps, gloves and shin guards on loan for your first month', cta: { label: 'Book a trial pass', href: wa('Assalam o Alaikum Vault Combat Lab, I would like to book a trial session pass.') } },
      { kind: 'process', nav: 'Onboarding', eyebrow: 'How you start', title: 'From first step to _first spar_', layout: 'timeline', steps: [
        { title: 'Intro & movement screen', text: 'A 20-minute chat and screen: goals, old injuries and which discipline suits you. No fitness test, no pressure.' },
        { title: 'Fundamentals block', text: 'Four to six weeks of stance, guard, footwork and basic strikes in a beginner-only batch, with wraps on loan.' },
        { title: 'Sensor rounds', text: 'You step on the bags wearing a sensor. Coaches show your output, tempo and fatigue curve after every session.' },
        { title: 'Sparring, when ready', text: 'Controlled rounds with matched partners, full protective gear and a coach in the ring. Nobody spars before a coach clears them.' },
      ], note: 'Beginner batches start every Monday · Women-only batches Tue & Thu mornings' },
      { kind: 'showcase', nav: 'Disciplines', eyebrow: 'Three disciplines', title: 'Pick your _weapon_', layout: 'flip', rows: [
        { title: 'Boxing', text: 'The sweet science: footwork, angles, jab-cross-hook and bag craft. Technical, rhythmic and the best cardio you will ever hate to love.', img: I('row'), tag: '01 · Boxing' },
        { title: 'Muay Thai', text: 'The art of eight limbs, taught from the ground up: stance, teep, low kicks, elbows and clinch control on pads and heavy bags.', img: I('core'), tag: '02 · Muay Thai' },
        { title: 'MMA', text: 'Striking and grappling stitched together — takedowns, guard passing, cage craft and fight IQ for aspiring amateurs.', img: I('deadlift'), tag: '03 · MMA' },
      ], cta: { label: 'Book a trial', href: '#s-8' } },
      { kind: 'features', eyebrow: 'The Vault edge', title: 'Fight-night tech, _old-school_ sweat', layout: 'list', features: [
        { icon: 'activity', title: 'Round telemetry', text: 'Wrist sensors log punch output, heart rate and recovery per round; your coach reads the data with you, not at you.' },
        { icon: 'camera', title: 'Film every spar', text: 'Ring cameras record controlled sparring so you can watch your own habits instead of guessing what went wrong.' },
        { icon: 'shield', title: 'Safety protocol', text: 'Pre-participation screen, matched sparring, mandatory headgear and a doctor on call for every fight night.' },
        { icon: 'users', title: 'Small batches', text: 'Ten athletes per coach on the bags and eight in the ring. You get corrected every single session.' },
      ] },
      { kind: 'stats', eyebrow: 'The scoreboard', title: 'Built on _rounds_', stats: [{ v: '2,400+', l: 'Rounds logged weekly' }, { v: '18', l: 'Amateur bouts cornered' }, { v: '6', l: 'Certified fight coaches' }, { v: '10:1', l: 'Athletes per coach' }] },
      { kind: 'faq', eyebrow: 'Before you step in', title: 'Trials, gear & _first spar_', layout: 'cards', faqs: [
        { q: 'I have never boxed. Can I still join?', a: 'Yes — most members start with zero experience. Beginners train in their own batch for the first four to six weeks and only spar when a coach clears them.' },
        { q: 'What should I bring to a trial?', a: 'Trainers, a water bottle and comfortable clothes. We lend hand wraps, gloves and shin guards for your first month; bring your own after that.' },
        { q: 'Do women train here?', a: 'Plenty. We run women-only boxing and Muay Thai batches on Tuesday and Thursday mornings, coached by our Muay Thai coach Areeba Khan.' },
        { q: 'Is sparring compulsory?', a: 'Never. Many members train for fitness and never spar. If you do want to compete, we build a controlled path to your first inter-club bout.' },
        { q: 'How do class bookings work?', a: 'Passes sit on your member account. Book a slot in the app up to seven days ahead; cancellations under four hours use one credit.' },
      ] },
      { kind: 'cta', nav: 'Trial', eyebrow: 'First session · Rs 3,500', title: 'Step in. _We will do the rest._', lead: 'Book a 60-minute trial in boxing or Muay Thai. Wraps, gloves and a coach are waiting — bring trainers and a bit of nerve.', cta: { label: 'Claim a trial on WhatsApp', href: wa('Assalam o Alaikum Vault Combat Lab, I would like to claim a trial session pass.') }, note: 'Mon – Sat · 6:00 AM – 10:30 PM · F-11 Markaz, Islamabad', align: 'center', layout: 'full' },
    ],
    cart: { style: 'ticket', label: 'Pass', note: 'Demo pass desk — your selection opens in WhatsApp so we can confirm your batch and trial slot. No payment is taken.' },
    footer: { blurb: 'Boxing, Muay Thai and MMA in Islamabad — coached like a sport, measured like a lab.', note: 'Fictional concept fight lab — demo content, prices in PKR.' },
  },

  /* 04 · FLOW & FORM — yoga, Pilates & mobility studio, Karachi (lumen) */
  {
    slug: 'flow-form', category: 'gym', variant: 4, brand: 'Flow & Form',
    tagline: 'Slow yoga, precise Pilates and mobility classes for real, busy backs.',
    about: 'A calm, apricot-toned movement studio in Karachi — reformer Pilates, slow vinyasa, mobility and breathwork taught in small classes that meet your body where it is today.',
    house: 'lumen', defaultTheme: 'light', light: P('#F4F0E8', '#27302A', '#E69A73', '#2B1B12'), dark: P('#141915', '#EEF2EA', '#E9B48E'),
    display: 'Quicksand', body: 'Poppins',
    services: ['Reformer Pilates', 'Slow vinyasa yoga', 'Mobility & breathwork', 'Pre & post-natal classes'],
    navCta: { label: 'Book a first class', href: '#s-8' },
    hero: {
      kind: 'split', eyebrow: 'Yoga · Pilates · Mobility · Karachi', title: ['Strong, without', 'the _shouting._'],
      lead: 'Flow & Form is a quiet studio for reformer Pilates, slow yoga and mobility work — small classes, careful cues and zero mirrors-and-shouting energy.',
      images: [I('class'), I('core')], caption: 'Yoga · Pilates · Mobility',
      ctas: [{ label: 'See classes & kits', href: '#s-2' }, { label: 'Our approach', href: '#s-1' }],
      stats: [{ v: '8', l: 'Mat & reformer spots' }, { v: '2019', l: 'Studio opened' }, { v: '4.9', l: 'Member rating' }],
    },
    sections: [
      { kind: 'story', nav: 'Approach', eyebrow: 'The approach', title: 'A studio that meets your body _where it is._', lead: 'Flow & Form began when two physiotherapists and a yoga teacher got tired of watching people get hurt chasing hard workouts. Every class is capped at eight, every cue is optional and every spine gets a friendly hello.', img: I('bands'), layout: 'right', bullets: ['Physio-led screening before your first class.', 'Reformers, mats, props and bolsters for every body.', 'Zero mirrors, zero shouting, zero comparison.'], note: 'Est. 2019 | Karachi' },
      { kind: 'collection', nav: 'Classes', eyebrow: 'Classes & studio kits', title: 'Move well, _feel better._', layout: 'feature', items: [
        { id: 'ff-01', name: 'Reformer Pilates Intro', meta: '4 classes · Small group, springs & props', price: 14000, img: I('class'), tag: 'Start here' },
        { id: 'ff-02', name: 'Slow Vinyasa 8-Pack', meta: '8 classes · Evenings, 60 minutes', price: 16000, img: I('core'), tag: 'Most booked' },
        { id: 'ff-03', name: 'Mobility & Breath Series', meta: '6 weeks · Hips, spine & nervous system', price: 18000, img: I('gear') },
        { id: 'ff-04', name: 'One-to-One Movement Reset', meta: '3 sessions · Assessment, hands-on & home plan', price: 24000, img: I('focus') },
        { id: 'ff-05', name: 'At-Home Reset Kit', meta: 'Loop band, massage ball & magnesium blend', price: 6500, img: I('supplements') },
      ], note: 'Mats, props, filtered water and post-class ginger tea included', cta: { label: 'Reserve a mat on WhatsApp', href: wa('Assalam o Alaikum Flow & Form, I would like to book my first class at the studio.') } },
      { kind: 'features', eyebrow: 'The Flow & Form method', title: 'Slow, precise, _kind_', layout: 'pillars', features: [
        { icon: 'leaf', title: 'Capped at eight', text: 'Small enough for hands-on adjustments, big enough for good energy. You are never a face in the back row.' },
        { icon: 'compass', title: 'Cued, not corrected', text: 'Teachers offer options, not orders. You choose the range that feels right today — and that changes day to day.' },
        { icon: 'shield', title: 'Physio-informed', text: 'Our sequence library is co-written with chartered physiotherapists who treat Karachi’s desk-bound backs.' },
        { icon: 'heart', title: 'No mirrors, no metrics', text: 'No leaderboards, no calorie screens, no comparison. Just breath, control and how you feel walking out.' },
      ] },
      { kind: 'gallery', eyebrow: 'Studio life', title: 'Soft light, slow _mornings_', layout: 'grid2', imgs: [I('class'), I('core'), I('hero'), I('bands'), I('floor'), I('gear')] },
      { kind: 'process', nav: 'First Visit', eyebrow: 'Your first visit', title: 'Soft landing, _clear_ plan', layout: 'flow', steps: [
        { title: 'Say hello', text: 'Message us on WhatsApp with your goals, any aches and preferred times. We will suggest two classes that fit.' },
        { title: 'Ten-minute chat', text: 'Arrive ten minutes early for a quick movement screen with your teacher — no fitness test, just how you move today.' },
        { title: 'Your first class', text: 'Mats, props, bolsters and tea are on us. Wear something you can move in, and bring grip socks for the reformer.' },
        { title: 'A simple home plan', text: 'You leave with two or three gentle drills to practise between classes, written down and demoed on video.' },
      ], note: 'New here? Your first mat class is complimentary once a month' },
      { kind: 'testimonials', eyebrow: 'Studio notes', title: 'What members _tell us_', layout: 'cards', quotes: [
        { quote: 'I came in with a frozen shoulder and a lot of scepticism. Six weeks later I could reach the top shelf again.', name: 'Sadaf Ali', role: 'Dentist, Karachi' },
        { quote: 'The only workout I have ever kept up for a year. No mirrors, no noise, and I leave feeling taller every time.', name: 'Hasan Raza', role: 'University lecturer' },
        { quote: 'Prenatal Pilates here felt safe, personal and oddly fun. The women’s health physio check-in was a thoughtful touch.', name: 'Anum Shah', role: 'UX researcher' },
      ] },
      { kind: 'faq', nav: 'FAQ', eyebrow: 'Good to know', title: 'Your first _class_', layout: 'split', faqs: [
        { q: 'I am not flexible. Is yoga really for me?', a: 'That is exactly why you come. Every pose has a supported version — blocks, straps, bolsters and a chair if you like. Flexibility is a result, not a requirement.' },
        { q: 'What should I bring?', a: 'Comfortable clothes and grip socks for reformer classes. Mats, props, water and post-class ginger tea are provided.' },
        { q: 'Can I join with an old injury or during pregnancy?', a: 'Yes, with a note from your doctor or physio. Tell us when booking so we can pair you with a teacher trained in pre-natal or rehab work.' },
        { q: 'What is the cancellation window?', a: 'Cancel or reschedule up to six hours before class. Late cancellations and no-shows use one class credit.' },
        { q: 'Do you offer monthly memberships?', a: 'Yes — unlimited mat classes are Rs 16,500 a month, and reformer memberships start at Rs 26,000 for eight classes. Ask us on WhatsApp.' },
      ] },
      { kind: 'contact', nav: 'Visit', eyebrow: 'Visit the studio', title: 'Come breathe with _us._', lead: 'We are on the ground floor of a quiet lane in Zamzama, with a small garden, a shoe rack and a kettle always on.', bullets: ['House 22-C, Zamzama Commercial Lane 5, DHA Phase 5, Karachi', 'Mon – Sat · 7:00 AM – 9:00 PM'], note: 'Tell us about your body, your schedule and any injuries…' },
    ],
    cart: { style: 'panel', label: 'Kit', note: 'Demo kit — your classes and kits open in WhatsApp so we can confirm your spot and kit pickup. No payment is taken.' },
    footer: { blurb: 'Calm, physio-informed yoga, Pilates and mobility classes in a small apricot-toned studio in Karachi.', note: 'Fictional concept studio — demo content, prices in PKR.' },
  },
];
