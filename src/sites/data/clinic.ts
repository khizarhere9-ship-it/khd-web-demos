import type { SiteConfig } from '../types';
import { P, img, wa } from './helpers';

const I = (n: string) => img('clinic', n);

/**
 * CLINIC & HEALTHCARE — 4 concept directions
 *  01 Sehat Dental Studio    · lumen   · split   · dock    · light
 *  02 Noor Women & Child     · riviera · arch    · sheet   · light
 *  03 Kinetic Physio & Rehab · tech    · slider  · ticket  · light
 *  04 Derma Lab              · botanic · duo     · panel   · light
 *
 * All four clinics are fictional demo concepts. Copy is deliberately modest
 * and never replaces advice from a licensed doctor, dentist or physiotherapist.
 */
export const CLINIC_SITES: SiteConfig[] = [
  /* ─────────────────────────────────────────────────────────────
     01 · SEHAT DENTAL STUDIO — gentle modern dentistry, icy aqua
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'sehat-dental',
    category: 'clinic',
    variant: 1,
    brand: 'Sehat Dental Studio',
    tagline: 'Gentle, tech-forward dentistry in Karachi — calm rooms, clear plans, no lectures.',
    about:
      'A modern dental studio in DHA, Karachi, built around anxious patients: warm blankets, numbing gel before every injection, same-day ceramic crowns and treatment plans explained on one honest page.',
    house: 'lumen',
    defaultTheme: 'light',
    light: P('#F0F7FA', '#10242C', '#1FA6C9'),
    dark: P('#0C171C', '#E9F4F7', '#56D6F2'),
    display: 'Gilda Display',
    body: 'Plus Jakarta Sans',
    services: ['Preventive check-ups', 'Clear aligners', 'Same-day crowns', 'Root canal therapy', 'Children’s dentistry'],
    navCta: { label: 'Book a visit', href: '#s-8' },
    hero: {
      kind: 'split',
      eyebrow: 'Sehat Dental Studio · DHA, Karachi',
      title: ['Dentistry', 'without the', '*dread.*'],
      lead: 'Sehat Dental Studio pairs calm, quiet rooms with modern digital dentistry — so you know exactly what is happening, what it costs and how long it will take before anything begins.',
      images: [I('dental'), I('consult')],
      caption: 'DHA Phase 6, Karachi · Since 2013',
      ctas: [
        { label: 'See treatments & prices', href: '#s-2' },
        { label: 'Why patients relax here', href: '#s-3' },
      ],
      stats: [
        { v: '12+', l: 'Years in DHA' },
        { v: '9,000+', l: 'Visits & counting' },
        { v: '15 min', l: 'Average wait time' },
      ],
    },
    sections: [
      {
        kind: 'marquee',
        words: ['Sehat Dental Studio', 'Gentle Dentistry', 'Same-Day Crowns', 'Clear Aligners', 'Anxiety-Aware Care'],
        layout: 'slow',
      },
      {
        kind: 'collection',
        nav: 'Treatments',
        eyebrow: 'Treatments & plans',
        title: 'Clear plans, _clear prices._',
        lead: 'A few of the treatments patients ask for most. Add one to your plan and our front desk will confirm the right appointment — every fee is verified after an in-person exam.',
        layout: 'grid',
        items: [
          { id: 'sds-01', name: 'New Patient Exam & Clean', meta: 'Consult, digital X-rays & polish · 45 min', price: 4500, img: I('dental'), tag: 'Start here' },
          { id: 'sds-02', name: 'Tooth-Coloured Filling', meta: 'Composite · Single surface', price: 6500, img: I('masked') },
          { id: 'sds-03', name: 'Clear Aligner Plan', meta: '3D scan, trays & retainers · 9–14 months', price: 185000, img: I('consult'), tag: 'Signature' },
          { id: 'sds-04', name: 'Same-Day Ceramic Crown', meta: 'Digital scan · Milled in-house', price: 48000, img: I('hands') },
          { id: 'sds-05', name: 'Root Canal Therapy', meta: 'Single-visit rotary · Microscope-assisted', price: 28000, img: I('care') },
        ],
        note: 'Fictional demo clinic. Fees are illustrative and confirmed after examination — nothing here is a diagnosis or a substitute for advice from a licensed dentist.',
        cta: { label: 'Ask which plan suits you', href: wa('Assalam o Alaikum Sehat Dental Studio, I would like help choosing the right treatment plan.') },
      },
      {
        kind: 'story',
        nav: 'Studio',
        eyebrow: 'The studio',
        title: 'A dental visit that feels _lighter._',
        lead: 'We opened Sehat in 2013 after years of watching people avoid the dentist out of fear. So we slowed everything down: longer appointments, quieter rooms, numbing gel before every injection and a rule that no treatment starts until you have understood it.',
        img: I('reception'),
        layout: 'overlap',
        bullets: [
          'Every clinician is licensed and trained in anxious-patient care.',
          'Your scan and X-rays are shown on screen and explained in plain Urdu or English.',
          'Evening slots until 8 PM so you do not have to take time off work.',
        ],
        cta: { label: 'Meet the comfort features', href: '#s-4' },
        note: 'Since 2013 | DHA Phase 6, Karachi',
      },
      {
        kind: 'features',
        nav: 'Comfort',
        eyebrow: 'The Sehat difference',
        title: 'Calm rooms. _Honest_ advice.',
        layout: 'cards',
        features: [
          { icon: 'heart', title: 'Anxiety-aware care', text: 'Tell us once that you are nervous and we adapt: slower pace, breaks whenever you raise a hand, noise-cancelling headphones and a warm blanket.' },
          { icon: 'eye', title: 'See your own scan', text: 'An intraoral camera shows you exactly what we see, in colour, before any recommendation is made.' },
          { icon: 'shield', title: 'Sterile by routine', text: 'Autoclaved instruments, single-use needles and suction tips, and sealed packs opened in front of you.' },
          { icon: 'clock', title: 'On-time appointments', text: 'We book fewer chairs per hour so a 5 PM appointment usually means 5 PM — and we message you if we ever run late.' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'Inside the studio',
        title: 'Bright, quiet & _spotless_',
        layout: 'masonry',
        imgs: [I('team'), I('reception'), I('dental'), I('hands'), I('doctor-phone')],
      },
      {
        kind: 'process',
        eyebrow: 'Your first visit',
        title: 'Four easy steps to a _healthier smile_',
        layout: 'flow',
        steps: [
          { title: 'Book & share', text: 'Send us a WhatsApp message with your concern and preferred day. We hold a 45-minute new-patient slot for you.' },
          { title: 'Consult & scan', text: 'We listen first, examine gently, then take digital X-rays and photographs so nothing is guessed.' },
          { title: 'One-page plan', text: 'You leave with a written plan: what is needed now, what can wait, what it costs and how many visits to expect.' },
          { title: 'Treat at your pace', text: 'Book only what you are ready for. A follow-up call checks in after every procedure.' },
        ],
        note: 'New patient exam & clean from PKR 4,500 · Evening slots available',
        cta: { label: 'Book your first visit', href: '#s-8' },
      },
      {
        kind: 'faq',
        nav: 'FAQ',
        eyebrow: 'Before you come in',
        title: 'Questions we hear _every day_',
        layout: 'list',
        faqs: [
          { q: 'I am really scared of the dentist. Can you help?', a: 'Yes — that is most of our patients on day one. We start with a talk-only consultation if you prefer, explain every instrument and agree on a hand signal to pause at any moment.' },
          { q: 'How much will my treatment cost?', a: 'The new-patient exam and clean is PKR 4,500 and includes X-rays. Anything further is priced in writing after the exam, and you approve each stage before we begin.' },
          { q: 'Do you treat children?', a: 'We welcome children from around age four, with short familiarisation visits, a show-tell-do approach and plenty of praise. Parents stay in the room throughout.' },
          { q: 'Are clear aligners right for everyone?', a: 'No. Aligners suit many mild to moderate crowding cases, but some bites need fixed braces or other care. We only recommend aligners after a full scan and assessment.' },
          { q: 'Is Sehat Dental Studio a real clinic?', a: 'No — this is a fictional concept clinic created for a website demo. The information is general and does not replace advice from a licensed dentist.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Visit',
        eyebrow: 'Visit the studio',
        title: 'Come in for a *quiet* check-up.',
        lead: 'Free covered parking, a calm waiting lounge and a team that explains things before touching anything. Same-week appointments are usually available.',
        bullets: ['Suite 3, Bukhari Commercial Lane 2, DHA Phase 6, Karachi', 'Mon – Sat · 10:00 AM – 8:00 PM'],
        note: 'Tell us what is troubling you, or which treatment you are curious about…',
      },
    ],
    cart: {
      style: 'dock',
      label: 'Plan',
      note: 'Demo checkout — your selected treatments open in WhatsApp so our front desk can confirm an appointment. No payment is taken and no treatment is booked online.',
    },
    footer: {
      blurb: 'Gentle, modern dentistry in DHA, Karachi — calm rooms, digital scans and honest plans.',
      note: 'Fictional concept dental clinic — demo content, prices in PKR. General information only; please consult a licensed dentist about your own oral health.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     02 · NOOR WOMEN & CHILD CLINIC — warm lilac, family care
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'noor-clinic',
    category: 'clinic',
    variant: 2,
    brand: 'Noor Women & Child Clinic',
    tagline: 'Warm, women-led care for mothers and little ones under one calm roof in Lahore.',
    about:
      'A gentle obstetrics, gynaecology and paediatric clinic in Gulberg, Lahore, where consultants take time to listen, evening hours fit around family life and a supervised play corner keeps little ones content.',
    house: 'riviera',
    defaultTheme: 'light',
    light: P('#FBF2EC', '#2C1F22', '#8A5CC7'),
    dark: P('#17121D', '#F6EEF7', '#C9A2F5'),
    display: 'Cardo',
    body: 'Barlow',
    services: ['Obstetrics & maternity', 'Gynaecology', 'Paediatrics', 'Vaccinations', 'Lactation support'],
    navCta: { label: 'Book a consultation', href: '#s-8' },
    hero: {
      kind: 'arch',
      eyebrow: 'Noor Women & Child Clinic · Lahore',
      title: ['Care for mothers,', '*little ones*', 'and every chapter.'],
      lead: 'A calm, women-led clinic in Gulberg where obstetric care, gynaecology and paediatrics sit under one warm roof — with unhurried consultations, evening hours and a play corner for little ones.',
      images: [I('doctor'), I('consult'), I('care')],
      caption: 'Gulberg III, Lahore · Women & children first',
      ctas: [
        { label: 'Explore care & packages', href: '#s-2' },
        { label: 'Step inside Noor', href: '#s-1' },
      ],
      stats: [
        { v: '4', l: 'Consultants on team' },
        { v: '2', l: 'Generations welcomed' },
        { v: '6 days', l: 'Open every week' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'Our Clinic',
        eyebrow: 'The Noor way',
        title: 'A clinic that *listens* first.',
        lead: 'Noor began with a simple idea: a woman should not have to explain her story three times in three different clinics. Here, your gynaecologist, paediatrician and lactation counsellor share notes, so care for you and your child moves together.',
        img: I('reception'),
        layout: 'left',
        bullets: [
          'Women consultants for gynaecology and obstetrics, with a female paediatrician available four days a week.',
          'Same-week appointments, plus evening slots on Tuesday and Thursday for working mothers.',
          'A supervised play corner beside the waiting lounge, so little ones are settled before they are seen.',
        ],
        cta: { label: 'See our care list', href: '#s-2' },
        note: 'Gulberg III | Lahore',
      },
      {
        kind: 'collection',
        nav: 'Care List',
        eyebrow: 'Care list & packages',
        title: 'Thoughtful care, _clearly priced._',
        lead: 'Common consultations and packages, with fees shown before you book. Add to your Care List and our front desk will confirm what each visit includes.',
        layout: 'grid',
        items: [
          { id: 'nwc-01', name: 'Antenatal Care Package', meta: 'Scheduled visits, scan reviews & birth planning · 3 trimesters', price: 65000, img: I('care'), tag: 'Maternity' },
          { id: 'nwc-02', name: 'Well-Woman Consultation', meta: 'Gynae consult, ultrasound review & screening advice · 40 min', price: 6000, img: I('consult') },
          { id: 'nwc-03', name: 'Child Growth & Vaccination Visit', meta: 'Paediatric check, growth chart & immunisation plan', price: 3500, img: I('masked'), tag: 'Paediatrics' },
          { id: 'nwc-04', name: 'Newborn & Mum Home Visit', meta: 'Lactation support & newborn check at home · Lahore', price: 12000, img: I('doctor-phone') },
          { id: 'nwc-05', name: 'Hormone & Cycle Review', meta: 'Consult, lab review & lifestyle plan', price: 8500, img: I('hands') },
        ],
        note: 'Fictional demo clinic. Packages are confirmed after an in-person assessment, cover clinic visits only, and do not replace advice from your own licensed doctor. Hospital delivery and emergency care are arranged separately.',
        cta: { label: 'Ask about a package', href: wa('Assalam o Alaikum Noor Women & Child Clinic, I would like to ask what a care package includes.') },
      },
      {
        kind: 'features',
        eyebrow: 'Under one roof',
        title: 'One clinic for _every chapter._',
        layout: 'pillars',
        features: [
          { icon: 'heart', title: 'Obstetrics & maternity', text: 'Pregnancy confirmed with care, antenatal visits paced to your trimester, scan reviews explained in plain words and a birth plan written with your hospital team.' },
          { icon: 'smile', title: 'Paediatrics', text: 'Newborn checks, growth tracking, vaccinations and patient answers to the 2 AM questions every parent collects along the way.' },
          { icon: 'users', title: 'Family-first visits', text: 'Mother and child can be booked back to back, with a private feeding room and a play corner staffed during clinic hours.' },
          { icon: 'shield', title: 'Strict sterilisation', text: 'Autoclaved equipment, single-use consumables and a documented cleaning schedule posted in every room.' },
        ],
      },
      {
        kind: 'showcase',
        nav: 'Spaces',
        eyebrow: 'Three rooms, one corridor',
        title: 'How care is _organised_ at Noor',
        lead: 'A quick look at the three consulting streams, so families can move between appointments without crossing town.',
        layout: 'rows',
        rows: [
          {
            title: 'Maternity & women’s health',
            text: 'Antenatal checks, gynae consultations, ultrasound reviews and postnatal follow-ups happen in the same quiet wing, with the same consultant wherever possible.',
            img: I('doctor'),
            tag: 'Obstetrics & gynae',
          },
          {
            title: 'Little ones’ clinic',
            text: 'Paediatric consults, growth monitoring and vaccinations in a room with a low examination couch, picture books and a sticker jar kept at child height.',
            img: I('masked'),
            tag: 'Paediatrics',
          },
          {
            title: 'Support & counselling',
            text: 'Lactation support, nutrition advice and a listening ear for new mothers — 30-minute sessions you can book on their own or add to any visit.',
            img: I('hands'),
            tag: 'Support',
          },
        ],
        cta: { label: 'Plan your visit', href: '#s-8' },
      },
      {
        kind: 'gallery',
        eyebrow: 'Inside Noor',
        title: 'Soft light, _steady hands_',
        layout: 'masonry',
        imgs: [I('team'), I('doctor-phone'), I('masked'), I('hands'), I('ward'), I('stethoscope')],
      },
      {
        kind: 'testimonials',
        eyebrow: 'Notes from families',
        title: 'Care that _stayed close_',
        layout: 'cards',
        quotes: [
          { quote: 'From my first scan to my six-week check, I never once felt rushed. My consultant drew my birth plan on a sheet of paper and remembered every detail at the next visit.', name: 'Ayesha R.', role: 'First-time mother, Gulberg' },
          { quote: 'My son used to cry at the sight of a white coat. At Noor he plays in the corner first and barely notices the check-up. That alone is worth the drive from Model Town.', name: 'Sana Tariq', role: 'Mother of two, Lahore' },
          { quote: 'Evening slots meant my husband could come to every appointment after work, and the WhatsApp desk replied within minutes whenever I had a question.', name: 'Hira & Bilal', role: 'Expecting parents' },
        ],
      },
      {
        kind: 'faq',
        nav: 'FAQ',
        eyebrow: 'Good to know',
        title: 'Before you visit _Noor_',
        layout: 'split',
        faqs: [
          { q: 'How do I book an appointment?', a: 'Message us on WhatsApp or call the front desk. First visits are given 40 minutes. Evening slots on Tuesday and Thursday are usually booked a week ahead, while morning slots are often available within two days.' },
          { q: 'Can my child see the paediatrician while I see my doctor?', a: 'Yes. Tell us when booking and we will try to arrange both appointments on the same afternoon, so you only make one trip.' },
          { q: 'Do you provide childhood vaccinations?', a: 'Yes, following the national immunisation schedule. Bring your child’s vaccination card so we can record each dose accurately and plan the next one. Your paediatrician will discuss any questions before vaccinating.' },
          { q: 'What does the Antenatal Care Package include?', a: 'It bundles scheduled clinic consultations across the three trimesters, routine urine and blood pressure checks, scan reviews and a written birth plan. It does not include hospital delivery, emergency care, medicines or laboratory tests, which are arranged and billed separately.' },
          { q: 'Is Noor Women & Child Clinic a real clinic?', a: 'No — it is a fictional concept clinic built for a website demo. The copy is general information only; please consult your own licensed doctor about your health or your child’s.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Visit',
        eyebrow: 'Visit Noor',
        title: 'Come in with *questions.*',
        lead: 'Bring your reports, your mother, your list of worries — consultations here start with listening, not a prescription pad.',
        bullets: ['12-C, Main Boulevard, Gulberg III, Lahore', 'Mon – Sat · 10:00 AM – 7:00 PM'],
        note: 'Tell us who the appointment is for and what you would like to discuss…',
      },
    ],
    cart: {
      style: 'sheet',
      label: 'Care List',
      note: 'Demo care list — it opens in WhatsApp so our front desk can confirm your appointment. No payment is taken and no treatment is booked online.',
    },
    footer: {
      blurb: 'Obstetrics, gynaecology and paediatric care for women and children in Gulberg, Lahore.',
      note: 'Fictional concept clinic — demo content, prices in PKR. General information only; always consult a licensed doctor about your health or your child’s.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     03 · KINETIC PHYSIO & REHAB — sports physio, data-guided
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'kinetic-physio',
    category: 'clinic',
    variant: 3,
    brand: 'Kinetic Physio & Rehab',
    tagline: 'Sports physiotherapy and rehab in Karachi that measures every step back to full movement.',
    about:
      'A tech-forward physiotherapy and rehabilitation clinic in DHA, Karachi, pairing 45-minute one-to-one sessions with gait video, strength testing and clear weekly progress data for athletes, post-op patients and desk-bound professionals.',
    house: 'tech',
    defaultTheme: 'light',
    light: P('#EEF3F6', '#0E1A22', '#00A896'),
    dark: P('#0C1418', '#E9F1F5', '#33D6C0'),
    display: 'Rajdhani',
    body: 'Urbanist',
    services: ['Sports rehabilitation', 'Post-op recovery', 'Movement lab testing', 'Return-to-sport screening', 'Home exercise plans'],
    navCta: { label: 'Book an assessment', href: '#s-8' },
    hero: {
      kind: 'slider',
      eyebrow: 'Kinetic Physio & Rehab · Karachi',
      title: ['Rehab that', 'tracks every', '*millimetre.*'],
      lead: 'Sports physiotherapy and recovery for people who want to get back to their sport, their site or simply the stairs — with movement testing, 45-minute one-to-one sessions and a plan you can follow on your phone.',
      images: [I('hands'), I('consult'), I('doctor')],
      caption: 'DHA Phase 6 & Gulshan-e-Iqbal · Karachi',
      ctas: [
        { label: 'View programmes & prices', href: '#s-2' },
        { label: 'How we assess', href: '#s-3' },
      ],
      stats: [
        { v: '45 min', l: 'One-to-one sessions' },
        { v: '6', l: 'Physios on team' },
        { v: '1:1', l: 'Never double-booked' },
      ],
      slides: [
        {
          tag: '01 · Sports rehab',
          title: 'Back to the *game* you love.',
          text: 'Club cricketers, footballers and weekend runners rebuild strength, range and confidence with a plan designed around their sport — not a generic sheet of exercises.',
        },
        {
          tag: '02 · Post-op recovery',
          title: 'Measured, *never* guessed.',
          text: 'After ACL, meniscus or shoulder surgery, we follow your surgeon’s protocol and record every milestone week by week, so nothing moves faster than your healing allows.',
        },
        {
          tag: '03 · Movement lab',
          title: 'Move _better._ Go further.',
          text: 'Video gait analysis and strength testing show exactly where power or mobility is leaking — so every session in the gym has a purpose.',
        },
      ],
    },
    sections: [
      {
        kind: 'stats',
        layout: 'plain',
        stats: [
          { v: '45 min', l: '1:1 sessions' },
          { v: '6', l: 'Physios on team' },
          { v: '2', l: 'Clinics: DHA & Gulshan' },
          { v: '0', l: 'Double-booked slots' },
        ],
      },
      {
        kind: 'collection',
        nav: 'Programmes',
        eyebrow: 'Programmes & pricing',
        title: 'Pick your _comeback._',
        lead: 'Every programme starts with an assessment and is adjusted as you progress. Add one to your booking and we will confirm exactly what is included before your first session.',
        layout: 'rail',
        items: [
          { id: 'kpr-01', name: 'Movement & Injury Assessment', meta: '60 min · Video gait analysis & written report', price: 7500, img: I('consult'), tag: 'Start here' },
          { id: 'kpr-02', name: 'Sports Rehab Block', meta: '8 sessions × 45 min · Same physio every visit', price: 52000, img: I('hands') },
          { id: 'kpr-03', name: 'Post-Op Knee & ACL Pathway', meta: '12 weeks · Guided by your surgeon’s protocol', price: 84000, img: I('doctor'), tag: 'Ortho' },
          { id: 'kpr-04', name: 'Return-to-Sport Testing', meta: 'Half-day battery: strength, hop, agility & video', price: 18000, img: I('masked') },
          { id: 'kpr-05', name: 'Desk-Worker Back & Neck Reset', meta: '6 sessions × 45 min · Posture, mobility & home plan', price: 36000, img: I('care') },
        ],
        note: 'Fictional demo clinic. Physiotherapy is not suitable for every condition — suitability is confirmed at assessment, and nothing here replaces advice from a licensed doctor or physiotherapist.',
        cta: { label: 'Ask which programme fits', href: wa('Assalam o Alaikum Kinetic Physio & Rehab, please help me choose the right programme for my injury.') },
      },
      {
        kind: 'features',
        nav: 'Method',
        eyebrow: 'The Kinetic method',
        title: 'Data-guided. _Hands-on._',
        layout: 'bento',
        features: [
          { icon: 'activity', title: 'Movement lab', text: 'Treadmill video, single-leg strength and range-of-motion testing at week one, week six and discharge — so progress is visible, not guessed.' },
          { icon: 'trending', title: 'Load tracked weekly', text: 'Your home exercises live in a shared plan; we adjust sets and resistance each week based on how your body actually responded.' },
          { icon: 'clock', title: '45-minute 1:1 slots', text: 'One physiotherapist, one patient, one full session. You are never handed between therapists or parked on a machine.' },
          { icon: 'heart', title: 'Same physio throughout', text: 'The clinician who assesses you stays with you until discharge, so nothing gets lost in translation.' },
        ],
      },
      {
        kind: 'showcase',
        nav: 'Rehab',
        eyebrow: 'Who we work with',
        title: 'Athletes, _theatres_ & Saturdays',
        layout: 'stack',
        rows: [
          {
            title: 'Club cricketers & footballers',
            text: 'Fast bowlers with low-back pain, footballers after hamstring tears, futsal players with rolled ankles — return-to-sport decisions are made on test results, not calendar dates.',
            img: I('hands'),
            tag: 'Sport',
          },
          {
            title: 'After surgery',
            text: 'We work alongside your surgeon’s protocol after ACL reconstruction, meniscus repair, rotator cuff repair and joint replacement — slowly, precisely, and in touch with your consultant.',
            img: I('masked'),
            tag: 'Post-op',
          },
          {
            title: 'Runners & desk athletes',
            text: 'From marathon hopefuls with shin pain to developers with a stubborn neck, we build strength where it has gone missing and a routine that fits real life.',
            img: I('team'),
            tag: 'Everyday',
          },
        ],
        cta: { label: 'Book an assessment', href: '#s-8' },
      },
      {
        kind: 'gallery',
        eyebrow: 'Inside the clinic',
        title: 'A gym that _happens to be_ a clinic',
        layout: 'strip',
        imgs: [I('team'), I('ward'), I('doctor-phone'), I('reception'), I('stethoscope')],
      },
      {
        kind: 'process',
        nav: 'Sessions',
        eyebrow: 'How a block runs',
        title: 'Assess. _Rebuild._ Return.',
        lead: 'A typical block runs eight to twelve weeks, reviewed with your physio every fortnight against the numbers from your first assessment.',
        layout: 'timeline',
        steps: [
          { title: 'Week 1 · Assess', text: 'A 60-minute one-to-one session: history, hands-on examination, gait video and strength tests. You leave with a written plan and your first home exercises.' },
          { title: 'Weeks 2–4 · Foundation', text: 'Pain-free range, sleep and basic strength come first. Sessions are 45 minutes, one-to-one, and usually include hands-on treatment plus supervised loading.' },
          { title: 'Weeks 5–8 · Strength & speed', text: 'Load climbs as your tests allow. Sport-specific drills, hopping, cutting and sprint mechanics are introduced under your physio’s eye.' },
          { title: 'Final week · Return test', text: 'We repeat your baseline tests and talk through the results with you. If you are not ready, we say so and adjust the plan — no guesswork, no rushing.' },
        ],
        note: 'Typical programmes run 6–12 weeks · Progress reviewed every two weeks',
        cta: { label: 'Book your assessment', href: '#s-8' },
      },
      {
        kind: 'testimonials',
        eyebrow: 'Back on the field',
        title: 'Recovery, in _their_ words',
        layout: 'cards',
        quotes: [
          { quote: 'I had not bowled a competitive over in five months. Testing showed my left hip was doing almost nothing; eight weeks later I was back in the attack and my action felt cleaner than before.', name: 'Usman K.', role: 'Club fast bowler, Karachi' },
          { quote: 'After my ACL repair I was terrified of re-injury. My physio spoke with my surgeon’s clinic twice and never pushed me faster than the protocol. The graded return tests helped me trust my knee again.', name: 'Maryam S.', role: 'ACL recovery, DHA' },
          { quote: 'No sales pitch, no ten-session card on day one. Just an assessment, a clear plan on paper and forty-five minutes of someone actually watching me move.', name: 'Fahad R.', role: 'Marathon runner & software engineer' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Visit',
        eyebrow: 'Book an assessment',
        title: 'Let’s find out *where it hurts.*',
        lead: 'Message us with your injury, surgery date or the event you are training for. We will match you with the right physio and a slot at whichever clinic suits you.',
        bullets: ['2nd Floor, 14-C Khayaban-e-Shahbaz, DHA Phase 6, Karachi', 'Mon – Sat · 9:00 AM – 9:00 PM'],
        note: 'Share your injury, surgery date or the event you are training for…',
      },
    ],
    cart: {
      style: 'ticket',
      label: 'Booking',
      note: 'Demo booking — your chosen programmes open in WhatsApp so our team can confirm your assessment slot. No payment is taken online.',
    },
    footer: {
      blurb: 'Sports physiotherapy, post-op rehab and movement testing in Karachi. 45-minute one-to-one sessions.',
      note: 'Fictional concept clinic — demo content, prices in PKR. Not medical advice; please consult a licensed doctor or physiotherapist about your condition.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     04 · DERMA LAB — dermatology, lasers & skin science, rose accent
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'derma-lab',
    category: 'clinic',
    variant: 4,
    brand: 'Derma Lab',
    tagline: 'Consultant-led dermatology in Islamabad — unhurried, evidence-based, never salesy.',
    about:
      'A calm skin-science studio in F-7, Islamabad, for acne, pigmentation, unwanted hair and ageing concerns. Every plan begins with a proper diagnosis under dermoscopy, followed by a short, honest routine.',
    house: 'botanic',
    defaultTheme: 'light',
    light: P('#F5F2F0', '#221E1F', '#D4557A'),
    dark: P('#161113', '#F5EDEF', '#F58BA8'),
    display: 'Josefin Sans',
    body: 'Lexend',
    services: ['Acne care', 'Pigmentation peels', 'Laser hair reduction', 'Mole & lesion checks', 'Barrier-repair routines'],
    navCta: { label: 'Book a consultation', href: '#s-8' },
    hero: {
      kind: 'duo',
      eyebrow: 'Derma Lab · F-7, Islamabad',
      title: ['Skin science,', 'softly', '*delivered.*'],
      lead: 'A consultant-led dermatology studio for acne, pigmentation, unwanted hair and ageing concerns — where every plan begins with a proper diagnosis and ends with a home routine you can actually keep up.',
      images: [I('doctor'), I('care')],
      caption: 'F-7/1, Islamabad · Consultant-led skin care',
      ctas: [
        { label: 'Explore treatments & kits', href: '#s-2' },
        { label: 'Inside the lab', href: '#s-1' },
      ],
      stats: [
        { v: '8+', l: 'Years in F-7' },
        { v: '30 min', l: 'First consultation' },
        { v: '5', l: 'Treatment rooms' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The Lab',
        eyebrow: 'The Derma Lab way',
        title: 'Clinical, not _cosmetic_ guesswork.',
        lead: 'Derma Lab was founded by a consultant dermatologist tired of watching patients being sold six-step routines they did not need. Every visit here starts with a diagnosis under proper light and a dermatoscope — then we choose the smallest effective plan, whether that is a cream, a peel or a conversation about patience.',
        img: I('reception'),
        layout: 'right',
        bullets: [
          'Every first visit includes dermoscopy and a written diagnosis you take home.',
          'Medical-grade lasers and peels are calibrated and operated only by trained clinicians.',
          'Home routines are kept to what your skin needs — we do not sell products you will never finish.',
        ],
        cta: { label: 'See treatments & kits', href: '#s-2' },
        note: 'Since 2018 | F-7/1, Islamabad',
      },
      {
        kind: 'collection',
        nav: 'Treatments',
        eyebrow: 'Treatments & kits',
        title: 'A short menu, _chosen with care._',
        lead: 'Five of the most requested plans at the lab. Each is tailored after consultation — add one to your kit and we will call to confirm suitability first.',
        layout: 'feature',
        items: [
          { id: 'dlb-01', name: 'Skin Consultation & Analysis', meta: '30 min · Dermoscopy, diagnosis & written plan', price: 7000, img: I('consult'), tag: 'Start here' },
          { id: 'dlb-02', name: 'Acne Reset Programme', meta: '3 sessions · Blue-light, peel & home kit', price: 42000, img: I('care') },
          { id: 'dlb-03', name: 'Laser Hair Reduction', meta: 'Per session · Upper lip, chin or underarms', price: 14000, img: I('masked') },
          { id: 'dlb-04', name: 'Pigmentation Peel Series', meta: '4 sessions · Medical-grade brightening peel', price: 36000, img: I('hands'), tag: 'Signature' },
          { id: 'dlb-05', name: 'Mole & Lesion Check', meta: '20 min · Dermoscopic mapping & report', price: 8500, img: I('doctor') },
        ],
        note: 'Fictional demo skin clinic. Prices are illustrative, results vary from person to person, and nothing here is a diagnosis — please consult a licensed dermatologist about your skin.',
        cta: { label: 'Ask which treatment suits your skin', href: wa('Assalam o Alaikum Derma Lab, I would like advice on which treatment or kit is right for my skin.') },
      },
      {
        kind: 'features',
        nav: 'Science',
        eyebrow: 'Our approach',
        title: 'Barrier first. _Gadgets second._',
        layout: 'cards',
        features: [
          { icon: 'eye', title: 'Dermoscopy on every first visit', text: 'We look closely before we prescribe — pigment, vessels and follicles are examined under magnification and recorded in your file.' },
          { icon: 'droplet', title: 'Barrier-first routines', text: 'Cleansers, moisturisers and sunscreen chosen for your skin and your budget: usually three or four products rather than ten.' },
          { icon: 'sun', title: 'Sun defence, simplified', text: 'Islamabad sun is serious. We help you find a sunscreen you will actually wear every day, and show you how much to use.' },
          { icon: 'leaf', title: 'Fewer, better treatments', text: 'We prefer a short, evidence-based plan to long packages. If a laser or peel will not help your concern, we will tell you.' },
        ],
      },
      {
        kind: 'stats',
        layout: 'plain',
        stats: [
          { v: '8+', l: 'Years in F-7' },
          { v: '30 min', l: 'First consultations' },
          { v: '4', l: 'Medical-grade lasers' },
          { v: '6 days', l: 'Open every week' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'Inside the lab',
        title: 'Clean lines, _soft light_',
        layout: 'polaroid',
        imgs: [I('reception'), I('team'), I('masked'), I('consult'), I('stetho-bw'), I('stethoscope')],
      },
      {
        kind: 'faq',
        nav: 'FAQ',
        eyebrow: 'Before your visit',
        title: 'Honest answers, _no jargon_',
        layout: 'cards',
        faqs: [
          { q: 'Will I get a real diagnosis or a sales pitch?', a: 'A diagnosis. Your dermatologist examines your skin, explains what is happening and writes a plan. You are never pressured to buy products or book packages on the day.' },
          { q: 'How soon will I see a change?', a: 'Skin turns over slowly. Most plans are reviewed at four to six weeks, and pigment or acne plans often need three to four months. We tell you what is realistic before you begin.' },
          { q: 'Do laser treatments hurt?', a: 'Most patients describe a quick warm snap. We use cooling and, for sensitive areas, numbing cream. Small areas such as the upper lip usually take 10 to 15 minutes.' },
          { q: 'Can I buy the home kit without a consultation?', a: 'Some gentle cleansers and sunscreens are available at reception, but prescription actives are only dispensed with a valid plan because they can irritate if used incorrectly.' },
          { q: 'Is Derma Lab a real clinic?', a: 'No — Derma Lab is a fictional concept clinic for a website demo. This copy is general information and is not a substitute for a licensed dermatologist’s advice.' },
        ],
      },
      {
        kind: 'testimonials',
        eyebrow: 'Skin notes',
        title: 'Calmer skin, _clearer advice_',
        layout: 'editorial',
        quotes: [
          { quote: 'I came in ready to spend on a twelve-step routine for my acne. I left with a diagnosis, two creams and a sunscreen. My skin was calmer after ten weeks and so was my bank account.', name: 'Zainab M.', role: 'Architect, Islamabad' },
          { quote: 'The mole check was thorough and quick. The doctor explained why two spots needed a closer follow-up and the rest did not. That kind of honesty is rare.', name: 'Omar F.', role: 'University lecturer' },
          { quote: 'Laser sessions were far less uncomfortable than I expected, and they told me upfront roughly how many I would probably need rather than promising a number.', name: 'Mahnoor A.', role: 'Marketing manager, F-7' },
          { quote: 'My pigmentation plan took three months and I nearly gave up at week six. The follow-up call was what kept me going — the gradual fading was worth it.', name: 'Sadia R.', role: 'School principal, Rawalpindi' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Visit',
        eyebrow: 'Visit the lab',
        title: 'Start with your *skin*, not a filter.',
        lead: 'Book a 30-minute consultation in F-7 and bring any products you are currently using — we will go through them together.',
        bullets: ['House 7, Street 22, F-7/1, Islamabad', 'Mon – Sat · 11:00 AM – 8:00 PM'],
        note: 'Tell us about your skin concern and any products or treatments you have tried…',
      },
    ],
    cart: {
      style: 'panel',
      label: 'Kit',
      note: 'Demo kit — your selected treatments open in WhatsApp so the clinic can confirm suitability and an appointment. No payment is taken.',
    },
    footer: {
      blurb: 'Consultant-led dermatology, lasers and skin science in F-7, Islamabad.',
      note: 'Fictional concept skin clinic — demo content, prices in PKR. General information only; results vary. Please consult a licensed dermatologist about your skin.',
    },
  },
];
