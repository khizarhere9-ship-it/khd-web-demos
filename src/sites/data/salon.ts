import type { SiteConfig } from '../types';
import { P, img, wa } from './helpers';

const I = (n: string) => img('salon', n);

/**
 * SALON & GROOMING — 4 concept directions
 *  01 Fade Theory   · brut    · poster  · drawer · dark  · Bag
 *  02 Bloom Room    · riviera · split   · tray   · light · Book
 *  03 Nail Alchemy  · lumen   · collage · dock   · light · Dock
 *  04 Crown & Comb  · zine    · slider  · sheet  · light · Basket
 */
export const SALON_SITES: SiteConfig[] = [
  /* 01 · FADE THEORY — precision barbershop & grooming club, Karachi */
  {
    slug: 'fade-theory', category: 'salon', variant: 1, brand: 'Fade Theory',
    tagline: 'Precision fades, hot-towel shaves and a grooming club that runs like clockwork.',
    about: 'A poster-walled barbershop and members’ grooming club in Clifton, Karachi — mapped fades, beard sculpting and old-school shaves with brass, leather and zero rush.',
    house: 'brut', defaultTheme: 'dark', light: P('#F3EEE5', '#1A1613', '#A33B2A'), dark: P('#12100E', '#F2EDE4', '#D9A441'),
    display: 'Fjalla One', body: 'Vazirmatn',
    services: ['Skin fades', 'Beard sculpting', 'Hot-towel shaves', 'Grooming club'],
    navCta: { label: 'Join the club', href: '#s-6' },
    hero: {
      kind: 'poster', eyebrow: 'Barbershop & grooming club · Karachi', title: ['Sharp', '_Fades._', 'Since 2014'],
      lead: 'A precision barbershop where every fade is mapped, every beard is sculpted and every visit ends with a hot towel and a strong cup of chai.',
      images: [I('barber'), I('fade')], caption: 'Brass · Leather · Steady hands',
      ctas: [{ label: 'Book a chair', href: '#s-2' }, { label: 'The house code', href: '#s-1' }],
      stats: [{ v: '11', l: 'Years on the chair' }, { v: '6', l: 'Master barbers' }, { v: '45min', l: 'Per ritual' }, { v: '4.9', l: 'Google rating' }],
    },
    sections: [
      { kind: 'story', nav: 'Code', eyebrow: 'The house code', title: 'A haircut should feel like a *ritual.*', lead: 'Fade Theory opened in 2014 with two chairs, a brass mirror and one rule: never rush a head. Six master barbers still map every fade before the clipper moves.', img: I('brick'), layout: 'left', bullets: ['Free fade map and consultation before every cut.', 'Japanese steel shears, foil shavers, sterilised tools.', 'Hot towel, beard oil and chai on the house.'], cta: { label: 'See the menu', href: '#s-2' }, note: 'Since 2014 | Clifton, Karachi' },
      { kind: 'collection', nav: 'Menu', eyebrow: 'The menu', title: 'Cuts, shaves & _full rituals_', layout: 'list', items: [
        { id: 'ft-01', name: 'Signature Skin Fade', meta: '45 min · Cut, wash & style', price: 3500, img: I('fade'), tag: 'Most booked' },
        { id: 'ft-02', name: 'Beard Sculpt & Hot Towel', meta: '30 min · Line-up, oil & steam', price: 2200, img: I('barber') },
        { id: 'ft-03', name: 'Royal Hot-Towel Shave', meta: '40 min · Straight razor ritual', price: 2800, img: I('hero') },
        { id: 'ft-04', name: 'Crop, Colour & Grey Blend', meta: '75 min · Textured crop & tint', price: 5800, img: I('mirrors') },
        { id: 'ft-05', name: 'The Full Grooming Hour', meta: '90 min · Cut, beard, brow & steam', price: 6500, img: I('styling'), tag: 'Best value' },
      ], note: 'Walk-ins welcome · Booked slots get priority', cta: { label: 'Book a chair on WhatsApp', href: wa('Assalam o Alaikum Fade Theory, I would like to book a chair for a cut and beard trim.') } },
      { kind: 'features', nav: 'Standards', eyebrow: 'The Fade Theory standard', title: 'Old-school craft, *modern* precision', layout: 'cards', features: [
        { icon: 'scissors', title: 'Mapped fades', text: 'A face-shape check and fade map before every cut, so the blend grows out clean for four full weeks.' },
        { icon: 'flame', title: 'Hot-towel finish', text: 'Steamed towels, sandalwood oil and a straight-razor line-up close every beard and shave.' },
        { icon: 'shield', title: 'Sterile, always', text: 'Fresh blades, autoclaved tools and single-use collars at every chair. No exceptions.' },
        { icon: 'clock', title: 'On time', text: 'Booked slots run 45 minutes and we keep to schedule. Walk-ins fit around the diary.' },
      ] },
      { kind: 'gallery', nav: 'Cuts', eyebrow: 'The wall', title: 'Fresh from the _chair_', layout: 'strip', imgs: [I('fade'), I('studio'), I('barber'), I('mirrors'), I('brick'), I('massage')] },
      { kind: 'testimonials', eyebrow: 'Regulars speak', title: 'Sharp, every _single_ time', layout: 'cards', quotes: [
        { quote: 'Six years coming here and I have never left with a fade I had to fix at home. The consultation alone is worth it.', name: 'Omar Farooq', role: 'Banker, Clifton' },
        { quote: 'Booked the Full Grooming Hour before my nikkah and walked out looking like the best version of myself.', name: 'Saad Rehman', role: 'Groom, 2025' },
        { quote: 'They remember my clipper numbers, my chai and my name. That is rare in this city.', name: 'Ali Raza', role: 'Architect' },
      ] },
      { kind: 'cta', nav: 'Club', eyebrow: 'The grooming club', title: 'Stay sharp _all month_', lead: 'A monthly membership that keeps you camera-ready: two cuts, two beard sculpts, a hot-towel facial and 15% off take-home products.', cta: { label: 'Join on WhatsApp', href: wa('Assalam o Alaikum Fade Theory, I want to join the Grooming Club membership.') }, note: 'Rs 9,800 a month · Cancel anytime', align: 'center', layout: 'full' },
      { kind: 'contact', eyebrow: 'Find the shop', title: 'Pull up a *chair*', lead: 'Two lanes behind Boat Basin, with parking at the door, cold AC in June and a chai that is never lukewarm.', bullets: ['Shop 7, Khayaban-e-Saeed, Block 5, Clifton, Karachi', 'Tue – Sun · 11:00 AM – 11:00 PM'], note: 'Tell us your preferred barber, date and time…' },
    ],
    cart: { style: 'drawer', label: 'Bag', note: 'Demo checkout — your bag opens WhatsApp so we can confirm your chair and timing. No payment is taken.' },
    footer: { blurb: 'Precision fades, beard sculpting and hot-towel shaves in Clifton, Karachi.', note: 'Fictional concept barbershop — demo content, prices in PKR.' },
  },

  /* 02 · BLOOM ROOM — floral beauty studio, Lahore (riviera, slow cursor) */
  {
    slug: 'bloom-room', category: 'salon', variant: 2, brand: 'Bloom Room',
    tagline: 'Floral beauty studio for glow facials, feathered brows and bridal radiance.',
    about: 'A petal-soft beauty studio in Gulberg, Lahore where every facial begins with a skin read, every brow is mapped to your face and every bride leaves glowing like herself.',
    house: 'riviera', defaultTheme: 'light', light: P('#FBF1EC', '#33211E', '#D45D6E'), dark: P('#1E1517', '#FBEDE8', '#F28C9A'),
    display: 'Yeseva One', body: 'Rubik', cursor: true, smooth: true,
    services: ['Glow facials', 'Brow shaping & lamination', 'Lash lift & tint', 'Bridal & soft glam makeup'],
    navCta: { label: 'Book a ritual', href: '#s-8' },
    hero: {
      kind: 'split', eyebrow: 'Beauty & glow studio · Lahore', title: ['Glow is a', '*ritual,*', 'not a filter.'],
      lead: 'Bloom Room blends gentle botanical skincare with slow, hands-on facials, feathered brows and soft glam for the days that matter.',
      images: [I('facial'), I('makeup')], caption: 'Blush · Petals · Quiet hands',
      ctas: [{ label: 'Book a ritual', href: '#s-2' }, { label: 'Meet the studio', href: '#s-1' }],
      stats: [{ v: '2019', l: 'Studio opened' }, { v: '12k+', l: 'Facials given' }, { v: '4.9', l: 'Client rating' }],
    },
    sections: [
      { kind: 'story', nav: 'Studio', eyebrow: 'The studio', title: 'A room that smells like *roses* and slows you down.', lead: 'Bloom Room began as a three-chair facial bar above a florist on MM Alam Road. The petals stayed — and so did the belief that good skin is grown slowly, never stripped with harsh machines.', img: I('studio'), layout: 'right', bullets: ['Skin read and patch test before every treatment.', 'Fragrance-light formulas from Korea and Pakistan.', 'Single-use tools, sterilised brushes, no double dipping.'], note: 'Since 2019 | Gulberg, Lahore' },
      { kind: 'collection', nav: 'Rituals', eyebrow: 'The ritual menu', title: 'Take an hour. _Leave glowing._', layout: 'grid', items: [
        { id: 'br-01', name: 'Petal Glow Facial', meta: '60 min · Enzyme, rose mask & face massage', price: 8500, img: I('facial'), tag: 'Signature' },
        { id: 'br-02', name: 'Rose Oil Back Ritual', meta: '60 min · Warm oil massage & scalp work', price: 9500, img: I('massage'), tag: 'Add-on loved' },
        { id: 'br-03', name: 'Feathered Brow Shape', meta: '30 min · Mapping, wax, tint & trim', price: 3500, img: I('makeup') },
        { id: 'br-04', name: 'Bloom Blow-Dry', meta: '45 min · Soft waves or glossy sleek', price: 5000, img: I('styling') },
        { id: 'br-05', name: 'Bridal Soft Glam', meta: '120 min · Trial, lashes & touch-up kit', price: 35000, img: I('glam'), tag: 'Bride favourite' },
      ], note: 'Open Tue – Sun · Advance booking advised in wedding season', cta: { label: 'Book a ritual on WhatsApp', href: wa('Assalam o Alaikum Bloom Room, I would like to book a facial and brow appointment.') } },
      { kind: 'features', eyebrow: 'The Bloom way', title: 'Gentle hands, _visible_ glow', layout: 'bento', features: [
        { icon: 'leaf', title: 'Botanical first', text: 'Rose, chamomile, centella and hyaluronic acid — actives picked for your barrier, never against it.' },
        { icon: 'eye', title: 'Brows that fit', text: 'We map bone structure and natural hair growth before shaping a single hair.' },
        { icon: 'shield', title: 'Clean tools', text: 'Single-use brushes, sealed wax pots and hospital-grade sterilisation for every metal tool.' },
        { icon: 'heart', title: 'No hard sell', text: 'You will never leave with products you did not ask for. Advice is honest and pressure-free.' },
      ] },
      { kind: 'showcase', nav: 'Bridal', eyebrow: 'For the days that matter', title: 'Two moods, one _radiant_ bride', layout: 'flip', rows: [
        { title: 'The Nikah Glow', text: 'A 90-minute glass-skin facial, dewy base, petal lips and hair pinned back just enough to show the jewellery.', img: I('makeup'), tag: '01 · Nikah' },
        { title: 'The Walima Wave', text: 'Sculpted brows, satin skin, rose-toned soft glam and brushed-out waves that hold through dinner and dancing.', img: I('glam'), tag: '02 · Walima' },
      ], cta: { label: 'Ask about bridal dates', href: '#s-8' } },
      { kind: 'gallery', eyebrow: 'Bloom diary', title: 'Petals, skin & _soft light_', layout: 'masonry', imgs: [I('facial'), I('massage'), I('makeup'), I('mirrors'), I('glam'), I('hero')] },
      { kind: 'testimonials', eyebrow: 'A note from a bride', title: '“I have never felt more _like myself._”', layout: 'single', quotes: [
        { quote: 'I booked a facial three weeks before my walima and left with skin so calm and bright that my photographer asked what I had changed. The team talked me out of a trend and into what my face actually needed — no hard sell, no rush.', name: 'Mahrukh Salman', role: 'Bride · Gulberg, Lahore' },
      ] },
      { kind: 'faq', nav: 'FAQ', eyebrow: 'Good to know', title: 'Before you _bloom_', layout: 'split', faqs: [
        { q: 'Do I need to book ahead?', a: 'Yes, especially Thursday to Sunday and through wedding season. A 50% advance on WhatsApp holds your slot; facials and bridal trials are best booked five to seven days ahead.' },
        { q: 'What if I have sensitive skin?', a: 'Every visit starts with a skin read and patch test. Tell us about actives, allergies or recent peels and we will build a gentler sequence around your barrier.' },
        { q: 'Do you offer bridal trials?', a: 'Yes. A 60-minute trial includes a skin prep plan, one full makeup look and a written timeline for your nikah, barat or walima mornings.' },
        { q: 'What is your cancellation policy?', a: 'Reschedule free of charge up to 24 hours before your slot. Within 24 hours, the advance is held as credit for your next visit.' },
      ] },
      { kind: 'contact', nav: 'Visit', eyebrow: 'Visit the studio', title: 'Come in for a *facial* and a floral chai.', lead: 'Find us on the first floor above the florist, with lift access and valet parking at the MM Alam Road entrance.', bullets: ['12-C, MM Alam Road, Gulberg III, Lahore', 'Tue – Sun · 11:00 AM – 8:00 PM'], note: 'Share your skin concerns, preferred date and any wedding dates…' },
    ],
    cart: { style: 'tray', label: 'Book', note: 'Demo booking tray — your selection opens in WhatsApp so we can confirm your slot and advance. No payment is taken here.' },
    footer: { blurb: 'Floral beauty studio for slow facials, feathered brows and soft bridal glam in Lahore.', note: 'Fictional concept studio — demo content, prices in PKR.' },
  },

  /* 03 · NAIL ALCHEMY — nail art bar & lounge, Karachi (lumen) */
  {
    slug: 'nail-alchemy', category: 'salon', variant: 3, brand: 'Nail Alchemy',
    tagline: 'Gel colour, chrome and hand-painted nail art in a lounge built for lingering.',
    about: 'A glossy nail bar and lounge in DHA, Karachi — dry Russian manicures, sculpted builder gel, freehand art and milkshakes, with zero rush and a 14-day gel guarantee.',
    house: 'lumen', defaultTheme: 'light', light: P('#F6F2F8', '#241C2E', '#A347E0'), dark: P('#15101D', '#F3EDFA', '#D08CFF'),
    display: 'Poiret One', body: 'Hind',
    services: ['Russian gel manicure', 'Builder gel extensions', 'Hand-painted nail art', 'Chrome & cat-eye finishes'],
    navCta: { label: 'Book a set', href: '#s-8' },
    hero: {
      kind: 'collage', eyebrow: 'Nail art bar & lounge · Karachi', title: ['A little colour.', 'A lot of', '*you.*'],
      lead: 'Nail Alchemy is a nail bar and lounge where glossy gel, chrome and hand-painted detail meet milkshakes, playlists and zero hurry.',
      images: [I('nails'), I('glam'), I('mirrors')], caption: 'Gel · Chrome · Hand-painted',
      ctas: [{ label: 'Book a set', href: '#s-2' }, { label: 'Inside the art bar', href: '#s-3' }],
      stats: [{ v: '60+', l: 'Art designs' }, { v: '14d', l: 'Gel guarantee' }, { v: '6', l: 'Velvet stations' }],
    },
    sections: [
      { kind: 'story', nav: 'The Bar', eyebrow: 'The nail bar', title: 'Hard gels, soft seats, zero *hurry.*', lead: 'Nail Alchemy is part art bar, part lounge: six velvet stations, a wall of chrome pigments and a playlist that makes a two-hour appointment feel like twenty minutes.', img: I('hero'), layout: 'overlap', bullets: ['Dry Russian manicure — no water, no nicks.', 'Hema-free gels and a 24-shade chrome bar.', 'Finished with cuticle oil, hand massage and a mocktail.'], cta: { label: 'Pick your set', href: '#s-2' }, note: 'Six stations | Walk-ins until 6 PM' },
      { kind: 'collection', nav: 'Menu', eyebrow: 'The set menu', title: 'Gel, chrome & _hand-painted_ art', layout: 'mosaic', items: [
        { id: 'na-01', name: 'Alchemy Signature Set', meta: '75 min · Russian gel manicure & custom art', price: 6500, img: I('nails'), tag: 'Signature' },
        { id: 'na-02', name: 'Chrome Mirror Refit', meta: '60 min · Full chrome or cat-eye finish', price: 5200, img: I('mirrors'), tag: 'Trending' },
        { id: 'na-03', name: 'Builder Gel Extensions', meta: '120 min · Sculpted almond or square', price: 9500, img: I('glam') },
        { id: 'na-04', name: 'Hand-Painted Minis', meta: '90 min · Ten nails of custom art', price: 7800, img: I('makeup') },
        { id: 'na-05', name: 'Barely-There Russian Manicure', meta: '60 min · Dry cuticle work, clear gloss', price: 4200, img: I('styling') },
      ], note: 'Every set includes cuticle care, hand massage & a mocktail', cta: { label: 'Send us your inspo', href: wa('Assalam o Alaikum Nail Alchemy, I would like to book a gel set — here is the inspo I have in mind.') } },
      { kind: 'showcase', nav: 'Art Bar', eyebrow: 'Inside the art bar', title: 'Three moods, one _glossy_ bar', layout: 'stack', rows: [
        { title: 'The mirror finish', text: 'A full chrome refit over sculpted gel that catches every light, from an iftar table to a rooftop dinner.', img: I('makeup'), tag: '01 · Chrome' },
        { title: 'Tiny canvases', text: 'Floral vines, retro swirls or a favourite character — painted freehand with a 000 brush and sealed under high-gloss top coat.', img: I('nails'), tag: '02 · Hand-painted' },
        { title: 'Stay a while', text: 'Sink into a velvet chair, plug in your phone, order a shake and let us take it from there. Our twin station seats two friends side by side.', img: I('studio'), tag: '03 · Lounge' },
      ], cta: { label: 'Send a design on WhatsApp', href: wa('Assalam o Alaikum Nail Alchemy, I have a nail art idea I would like to ask about.') } },
      { kind: 'features', nav: 'Care', eyebrow: 'The Alchemy standard', title: 'Pretty on top. _Serious_ underneath.', layout: 'list', features: [
        { icon: 'shield', title: 'Hema-free, always', text: 'Low-sensitivity gel lines, and we never drill near a cuticle or touch your natural nail with an e-file.' },
        { icon: 'sparkles', title: 'Painted freehand', text: 'Every design is drawn at the table with a fine brush — no stickers, no stamps, no crooked decals.' },
        { icon: 'droplet', title: 'Cuticle first', text: 'A proper dry Russian manicure means a cleaner finish, stronger edges and weeks of extra wear.' },
        { icon: 'clock', title: 'Honest timing', text: 'We quote real durations, text a 15-minute heads-up and never double-book a chair.' },
      ] },
      { kind: 'gallery', eyebrow: 'Fresh sets', title: 'This week at the _bar_', layout: 'polaroid', imgs: [I('nails'), I('glam'), I('styling'), I('makeup'), I('mirrors'), I('studio')] },
      { kind: 'testimonials', eyebrow: 'Chair-side reviews', title: 'Obsessed, in the best _way_', layout: 'cards', quotes: [
        { quote: 'I showed up with a blurry screenshot of chrome French tips and left with something better than the original. The detail is unreal.', name: 'Eman Zafar', role: 'Digital designer, Karachi' },
        { quote: 'The first manicure that did not leave my cuticles sore. Three weeks on and not a single lift.', name: 'Sana Iqbal', role: 'Doctor, DHA' },
        { quote: 'My sister and I book the twin station, order shakes and it turns into the best part of our weekend.', name: 'Hira Naveed', role: 'Student' },
      ] },
      { kind: 'faq', eyebrow: 'Before your visit', title: 'Gel, wear & _removal_', layout: 'list', faqs: [
        { q: 'How long does a gel set last?', a: 'With our dry Russian prep, two to three weeks is typical. If any gel lifts within 14 days, come back for a free repair.' },
        { q: 'Can I bring my own design?', a: 'Absolutely. Save your inspo or send it on WhatsApp before your visit, and we will tell you honestly what works for your nail length and shape.' },
        { q: 'How do I remove my set?', a: 'Book a 30-minute soak-off with us — Rs 1,500, waived when you rebook a new set the same day. Please do not pick at it at home.' },
        { q: 'Do you take walk-ins?', a: 'Yes, until 6 PM, though weekends fill fast. A Rs 2,000 deposit on WhatsApp locks your slot and your preferred artist.' },
        { q: 'Can I come with a friend?', a: 'Of course. We have a twin station and a lounge sofa — message ahead and we will seat you together.' },
      ] },
      { kind: 'contact', nav: 'Visit', eyebrow: 'Find the bar', title: 'Come get _glossy._', lead: 'We are on the first floor above the bakery on Lane 8, with valet parking after 6 PM and a lounge that stays open till late.', bullets: ['Shop 4, Bukhari Commercial Lane 8, DHA Phase 6, Karachi', 'Mon – Sat · 12:00 PM – 10:00 PM'], note: 'Share your inspo, preferred date and nail length…' },
    ],
    cart: { style: 'dock', label: 'Dock', note: 'Demo dock — your set opens in WhatsApp so an artist can confirm your slot and deposit. No payment is taken here.' },
    footer: { blurb: 'Nail art bar and lounge for gel colour, chrome and hand-painted sets in DHA, Karachi.', note: 'Fictional concept nail bar — demo content, prices in PKR.' },
  },

  /* 04 · CROWN & COMB — hair studio & hair spa, Islamabad (zine) */
  {
    slug: 'crown-comb', category: 'salon', variant: 4, brand: 'Crown & Comb',
    tagline: 'Warm, honest hair studio for curly cuts, lived-in colour and head-to-toe hair spa days.',
    about: 'A bright, chatty hair studio in F-7, Islamabad where curls get real answers, colour gets bond-building care, and every appointment comes with chai and a proper plan.',
    house: 'zine', defaultTheme: 'light', light: P('#FDF0DC', '#26160C', '#D2541E'), dark: P('#1C120C', '#FCEEDF', '#F58B4C'),
    display: 'Caveat', body: 'Red Hat Text',
    services: ['Curly cuts & coaching', 'Balayage & global colour', 'Bond-repair treatments', 'Hair spa rituals'],
    navCta: { label: 'Book a chair', href: '#s-8' },
    hero: {
      kind: 'slider', eyebrow: 'Hair studio & hair spa · Islamabad', title: ['Good hair.', 'Good *chai.*', 'Great *mood.*'],
      lead: 'Crown & Comb is a sunny hair studio in F-7 for cuts that grow out kindly, colour that respects your curls, and hair spa afternoons worth clearing your calendar for.',
      images: [I('styling'), I('glam'), I('massage'), I('hero')], caption: 'Cuts · Colour · Hair spa',
      ctas: [{ label: 'See the menu', href: '#s-3' }, { label: 'Say hi', href: '#s-8' }],
      stats: [{ v: '2018', l: 'Chairs open since' }, { v: '9', l: 'Stylists & therapists' }, { v: '100%', l: 'Curly-cut trained' }],
      slides: [
        { tag: '01 · Curly cuts', title: 'Curls, understood.', text: 'Dry cuts, shape mapping and a five-minute routine you can actually repeat at home.' },
        { tag: '02 · Colour', title: 'Lived-in colour.', text: 'Balayage, auburn glazes and grey blends mixed to flatter your skin tone.' },
        { tag: '03 · Hair spa', title: 'The Sunday reset.', text: 'Scalp scrub, steam, bond mask and a head massage that ends with chai.' },
      ],
    },
    sections: [
      { kind: 'marquee', words: ['Crown & Comb', 'Curly Cuts', 'Hair Spa', 'Lived-in Colour', 'Chai On Us'], layout: 'tilt' },
      { kind: 'story', nav: 'Studio', eyebrow: 'The studio', title: 'A bright room with *zero* hair snobbery.', lead: 'Crown & Comb started with two chairs, one diffuser and a promise: no shaming curls, no surprise bills, no rushing the consultation. Today nine stylists run the F-7 studio with the same easy chatter.', img: I('hero'), layout: 'left', bullets: ['Free 15-minute consultation with every new client.', 'Curly-cut certified stylists and diffuser-first drying.', 'Products picked for hard water, sun and humidity.'], cta: { label: 'See prices', href: '#s-3' }, note: 'Est. 2018 | F-7, Islamabad' },
      { kind: 'collection', nav: 'Menu', eyebrow: 'The menu', title: 'Cuts, colour & _spa days_', layout: 'rail', items: [
        { id: 'cc-01', name: 'The Curly Crown Cut', meta: '75 min · Dry curl-by-curl shape & styling lesson', price: 7500, img: I('styling'), tag: 'Cult favourite' },
        { id: 'cc-02', name: 'Lived-In Balayage', meta: '180 min · Hand-painted, gloss & blow-dry', price: 24000, img: I('glam'), tag: 'Most loved' },
        { id: 'cc-03', name: 'The Sunday Hair Spa', meta: '90 min · Scalp scrub, steam, mask & head massage', price: 8500, img: I('massage'), tag: 'Reset ritual' },
        { id: 'cc-04', name: 'Soft Glam & Blow-Dry', meta: '75 min · Party makeup with bouncy waves', price: 12000, img: I('makeup') },
        { id: 'cc-05', name: 'French Bob & Fringe', meta: '60 min · Sharp bob, curtain fringe & style', price: 6500, img: I('studio') },
        { id: 'cc-06', name: 'The Gentlemen’s Crop', meta: '45 min · Scissor cut, fade & hot towel', price: 4000, img: I('fade') },
      ], note: 'Every price includes wash, chai and a styling finish', cta: { label: 'Book on WhatsApp', href: wa('Assalam o Alaikum Crown & Comb, I would like to book an appointment at the studio.') } },
      { kind: 'showcase', nav: 'Transformations', eyebrow: 'Before you leave the chair', title: 'Little changes, _big_ mood', layout: 'flip', rows: [
        { title: 'The colour glow-up', text: 'We keep your base natural and hand-paint honey or auburn pieces around the face — no rooty stripes, no brassy ends by week three.', img: I('glam'), tag: '01 · Colour' },
        { title: 'The spa afternoon', text: 'Scalp scrub, steam, a bond-building mask and a twenty-minute head, neck and shoulder massage. You will float out.', img: I('massage'), tag: '02 · Hair spa' },
        { title: 'The sangeet-ready blow-dry', text: 'Brushed-out waves, soft glam and a setting spray that survives dholki dancing and a July wedding.', img: I('makeup'), tag: '03 · Occasion' },
      ], cta: { label: 'Ask for a shade consult', href: wa('Assalam o Alaikum Crown & Comb, I would like a colour or hair spa consultation.') } },
      { kind: 'features', nav: 'Promises', eyebrow: 'The Crown & Comb promise', title: 'Honest chairs, *happy* hair', layout: 'pillars', features: [
        { icon: 'scissors', title: 'Curls are not a problem', text: 'Every stylist is trained to cut curl-by-curl, dry, and to teach a routine that fits your morning.' },
        { icon: 'droplet', title: 'Bond care with colour', text: 'Every lightening service includes bond protection and a gloss, so hair stays strong as it gets brighter.' },
        { icon: 'heart', title: 'Prices quoted upfront', text: 'Your consultation ends with a clear, written estimate. No surprise add-ons at the counter, ever.' },
        { icon: 'coffee', title: 'Chai is on us', text: 'Every appointment starts with chai and a proper chat. Bring pictures, bring your history, bring your questions.' },
      ] },
      { kind: 'gallery', eyebrow: 'Studio diary', title: 'Good hair days, _documented_', layout: 'grid2', imgs: [I('styling'), I('glam'), I('makeup'), I('mirrors'), I('studio')] },
      { kind: 'testimonials', eyebrow: 'Studio regulars', title: 'Kind words, _great_ hair', layout: 'editorial', quotes: [
        { quote: 'First time in my life a stylist cut my curls dry and explained why. I walked out with volume instead of a triangle.', name: 'Zainab Raza', role: 'Content lead, F-10' },
        { quote: 'The balayage still looks expensive three months later. They gave me a mini mask schedule and it actually works.', name: 'Noor Fatima', role: 'Architect, Islamabad' },
        { quote: 'Booked a hair spa after a brutal exam month. Left with a soft scalp, a 20-minute massage and a serious chai habit.', name: 'Hamza Qureshi', role: 'Medical student' },
        { quote: 'I brought my mum for her first colour at 58. They listened, showed her the shade first, and she has not stopped smiling.', name: 'Ayesha Siddiqui', role: 'Teacher, Rawalpindi' },
      ] },
      { kind: 'contact', nav: 'Visit', eyebrow: 'Find the studio', title: 'Save your seat for a _chai._', lead: 'We are on the first floor above the bakery in F-7 Markaz, with free basement parking and a diffuser behind every chair.', bullets: ['Studio 3, First Floor, F-7 Markaz, Islamabad', 'Tue – Sun · 11:00 AM – 8:00 PM'], note: 'Tell us your hair history, preferred stylist and date…' },
    ],
    cart: { style: 'sheet', label: 'Basket', note: 'Demo basket — your services open in WhatsApp so we can confirm a stylist, date and time. No payment is taken here.' },
    footer: { blurb: 'Sunny hair studio and hair spa in F-7, Islamabad — curly cuts, lived-in colour and Sunday resets.', note: 'Fictional concept hair studio — demo content, prices in PKR.' },
  },
];
