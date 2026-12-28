import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Globe2,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Mountain,
  Phone,
  Plus,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { DemoNotice, Marquee, SiteFooter, SiteHeader, SubPageHeader } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/travel';

type Region = 'Pakistan' | 'International';

interface Destination {
  slug: string;
  name: string;
  region: Region;
  season: string;
  desc: string;
  img: string;
  tagline: string;
  lead: string;
  highlights: string[];
  bestFor: string;
  base: string;
  stay: string;
}

const DESTINATIONS: Destination[] = [
  {
    slug: 'hunza-valley',
    name: 'Hunza Valley',
    region: 'Pakistan',
    season: 'Apr – Oct',
    desc: 'Glacier valleys, apricot blossoms, and mountain passes in Gilgit-Baltistan.',
    img: 'lake',
    tagline: 'Apricot orchards & glacier blue',
    lead: 'A wide, generous valley where the Karakoram stays in view all day and the water shifts between jade and deep turquoise by the hour. In this fictional itinerary, Hunza is the place to slow down first.',
    highlights: ['Karimabad ridge walk at dusk', 'Baltit & Altit fort heritage tour', 'Attabad Lake boat crossing', 'Khunjerab Pass high-altitude drive (sample)'],
    bestFor: 'Slow spring & autumn road trips',
    base: 'Karimabad (fictional base)',
    stay: '5 – 7 nights (sample)',
  },
  {
    slug: 'skardu',
    name: 'Skardu & Deosai',
    region: 'Pakistan',
    season: 'May – Sep',
    desc: 'High-altitude plateaus, turquoise lakes, and granite peaks.',
    img: 'clouds',
    tagline: 'Granite giants & cloud seas',
    lead: 'Skardu opens onto some of the highest, widest country on earth — cold desert dunes, glassy lakes and the Deosai plateau where clouds seem to sit at eye level.',
    highlights: ['Sunset over the Deosai plateau', 'Shangrila & Upper Kachura lakes', 'Shigar Fort & Cold Desert dunes', 'Khaplu valley river drive'],
    bestFor: 'Travellers chasing big sky and quiet',
    base: 'Skardu town (fictional base)',
    stay: '6 – 7 nights (sample)',
  },
  {
    slug: 'swat-kalam',
    name: 'Swat & Kalam',
    region: 'Pakistan',
    season: 'May – Oct',
    desc: 'Alpine pine forests, river valleys, and quiet cedar lodges.',
    img: 'mist',
    tagline: 'Pine air & river hush',
    lead: 'Swat rises from orchards and riverside towns into dense deodar forest, where mornings arrive wrapped in mist and the loudest sound is water over stone.',
    highlights: ['Malam Jabba ridge views', 'Kalam riverbank walks', 'Mahodand Lake jeep excursion (demo)', 'Cedar forest picnic stops'],
    bestFor: 'Families & slow forest retreats',
    base: 'Kalam (fictional base)',
    stay: '4 – 5 nights (sample)',
  },
  {
    slug: 'naran-kaghan',
    name: 'Naran & Kaghan',
    region: 'Pakistan',
    season: 'Jun – Sep',
    desc: 'Glacial lakes and winding mountain highways north of Mansehra.',
    img: 'boat',
    tagline: 'Alpine lakes off the highway',
    lead: 'The road north of Mansehra climbs through pine and glacier melt to alpine lakes that look hand-painted. A short, classic northern loop imagined for travellers who want mountains without a long expedition.',
    highlights: ['Saif-ul-Malook lake boat ride (demo)', 'Lulusar lake viewpoint stop', 'Babussar Pass jeep track (sample)', 'Trout dinner by the river'],
    bestFor: 'Short summer escapes',
    base: 'Naran (fictional base)',
    stay: '3 – 4 nights (sample)',
  },
  {
    slug: 'gwadar-coast',
    name: 'Gwadar & Makran Coast',
    region: 'Pakistan',
    season: 'Nov – Mar',
    desc: 'Dramatic coastal cliffs, quiet beaches, and desert horizons.',
    img: 'road',
    tagline: 'Where desert meets ocean',
    lead: 'A long, cinematic drive along the Makran Coastal Highway — dry rocky ridges on one side, a huge pale-blue sea on the other, and beaches that stay almost empty.',
    highlights: ['Makran Coastal Highway drive', 'Kund Malir cliff viewpoints', 'Hammerhead & Gwadar beach walk', 'Fresh seafood by the harbour (demo)'],
    bestFor: 'Winter road trips & long horizons',
    base: 'Gwadar (fictional base)',
    stay: '3 – 4 nights (sample)',
  },
  {
    slug: 'fairy-meadows',
    name: 'Fairy Meadows',
    region: 'Pakistan',
    season: 'May – Sep',
    desc: 'Pine meadows facing the Nanga Parbat massif (sample route).',
    img: 'hiker',
    tagline: 'A meadow below a giant',
    lead: 'A small green clearing of pine and wildflowers looking straight at Nanga Parbat — reached by a rough jeep track and a slow walk, which is exactly the point.',
    highlights: ['Nanga Parbat sunrise viewpoint', 'Pine meadow slow walk', 'Jeep track & Raikot bridge crossing (demo)', 'Campfire evening under stars (sample)'],
    bestFor: 'Walkers & photographers',
    base: 'Fairy Meadows (fictional camp)',
    stay: '2 – 3 nights (sample)',
  },
  {
    slug: 'istanbul',
    name: 'Istanbul',
    region: 'International',
    season: 'Apr – Nov',
    desc: 'Historic bazaars, Bosphorus ferries, and layered architecture.',
    img: 'istanbul',
    tagline: 'Two continents, one skyline',
    lead: 'Minarets and domes stacked on a peninsula, ferries stitching Europe to Asia, and tea gardens tucked into every lane. Istanbul rewards walking — slowly, and with time for a second glass of çay.',
    highlights: ['Historic peninsula walking day', 'Bosphorus ferry crossing', 'Grand Bazaar & hammam afternoon', 'Karaköy café quarter evening'],
    bestFor: 'First-time city wanderers',
    base: 'Sultanahmet (fictional base)',
    stay: '4 – 5 nights (sample)',
  },
  {
    slug: 'baku',
    name: 'Baku',
    region: 'International',
    season: 'Apr – Oct',
    desc: 'Caspian seafront promenades and sandstone old-city quarters.',
    img: 'hero',
    tagline: 'Old stone & Caspian wind',
    lead: 'Baku is a city of contrasts — a walled old town of honey-coloured stone beside flame-shaped towers on the Caspian seafront. Dusk is when the whole bay lights up.',
    highlights: ['Icherisheher old-city evening walk', 'Baku Boulevard promenade', 'Gobustan rock art & mud volcanoes (demo)', 'Flame Towers viewpoint at dusk'],
    bestFor: 'Long weekend city breaks',
    base: 'Old City (fictional base)',
    stay: '3 – 4 nights (sample)',
  },
  {
    slug: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    region: 'International',
    season: 'Year-round',
    desc: 'Modern skylines, rainforest parks, and culinary neighborhoods.',
    img: 'tokyo',
    tagline: 'Neon streets & rainforest air',
    lead: 'Glass towers rise out of tropical green, hawker stalls sit in the shadow of skyscrapers and cool highland escapes are a day trip away. A sample city break with room for both.',
    highlights: ['Cultural district & street-food walk', 'Rainforest park canopy morning', 'Highland day excursion (demo)', 'Evening skyline viewpoints'],
    bestFor: 'Food-first city breaks',
    base: 'City centre (fictional base)',
    stay: '4 – 5 nights (sample)',
  },
  {
    slug: 'cappadocia',
    name: 'Cappadocia',
    region: 'International',
    season: 'Apr – Oct',
    desc: 'Volcanic rock valleys, cave hotels, and sunrise landscapes.',
    img: 'balloons',
    tagline: 'Balloons above rose valleys',
    lead: 'Soft volcanic rock has been carved into houses, chapels and entire valleys. At dawn, balloons drift over the fairy chimneys — one of those mornings that stays vivid for years.',
    highlights: ['Sunrise balloon watch (demo)', 'Göreme rock-cut valleys walk', 'Pottery village afternoon', 'Cave-hotel stay (sample)'],
    bestFor: 'Sunrise chasers & couples',
    base: 'Göreme (fictional base)',
    stay: '3 – 4 nights (sample)',
  },
];

interface ItineraryDay {
  day: string;
  title: string;
  detail: string;
}

interface TourPackage {
  slug: string;
  name: string;
  duration: string;
  price: number;
  region: Region;
  itinerary: ItineraryDay[];
  img: string;
  gallery: string[];
  destSlug: string;
  tagline: string;
  pace: string;
  includes: string[];
}

const PACKAGES: TourPackage[] = [
  {
    slug: 'hunza-autumn-escape',
    name: 'Hunza Autumn Escape',
    duration: '6 Days / 5 Nights',
    price: 89000,
    region: 'Pakistan',
    img: 'lake',
    gallery: ['lake', 'boat', 'clouds'],
    destSlug: 'hunza-valley',
    tagline: 'Apricot orchards, fortress walls and glacier lakes — six unhurried days in the Karakoram.',
    pace: 'Easy · plenty of free time',
    includes: ['5 nights demo stay', 'Sample airport transfers', 'Daily breakfast & 2 picnic lunches', 'Fort & lake day excursions (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Arrival & Karimabad', detail: 'Transfer from Gilgit airport, evening ridge walk.' },
      { day: 'Day 02', title: 'Baltit & Altit Forts', detail: 'Guided heritage tour and local apricot orchard tea.' },
      { day: 'Day 03', title: 'Attabad Lake & Passu', detail: 'Scenic boat ride and suspension bridge stop.' },
      { day: 'Day 04', title: 'Khunjerab Pass Excursion', detail: 'High-altitude drive with packed lunch and viewpoints.' },
      { day: 'Day 05', title: 'Duikar Sunset & Leisure', detail: 'Free afternoon for craft markets and sunset terrace.' },
      { day: 'Day 06', title: 'Departure', detail: 'Morning transfer to Gilgit for return journey.' },
    ],
  },
  {
    slug: 'skardu-highland-tour',
    name: 'Skardu Highland Circuit',
    duration: '7 Days / 6 Nights',
    price: 105000,
    region: 'Pakistan',
    img: 'clouds',
    gallery: ['clouds', 'boat', 'hiker'],
    destSlug: 'skardu',
    tagline: 'Lakes, cold-desert dunes and the wide Deosai plateau — high-altitude scenery at a human pace.',
    pace: 'Moderate · full days, gentle walks',
    includes: ['6 nights demo stay', 'Sample airport transfers', 'Daily breakfast', 'Deosai & Shigar day drives (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Skardu Arrival', detail: 'Check-in at lakefront lodge and evening rest.' },
      { day: 'Day 02', title: 'Shangrila & Upper Kachura', detail: 'Gentle hikes around alpine waters.' },
      { day: 'Day 03', title: 'Deosai Plains Day Trip', detail: 'Summer plateau crossing and picnic by Sheosar Lake.' },
      { day: 'Day 04', title: 'Shigar Fort & Cold Desert', detail: 'Heritage architecture and golden dunes at sunset.' },
      { day: 'Day 05', title: 'Khaplu Valley', detail: 'Mountain river drive and historic mosque visit.' },
      { day: 'Day 06', title: 'Free Day in Skardu', detail: 'Optional kayaking or local bazaar walk.' },
      { day: 'Day 07', title: 'Return Transfer', detail: 'Checkout and airport drop-off.' },
    ],
  },
  {
    slug: 'swat-family-retreat',
    name: 'Swat Family Retreat',
    duration: '4 Days / 3 Nights',
    price: 54000,
    region: 'Pakistan',
    img: 'hut',
    gallery: ['hut', 'mist', 'lake'],
    destSlug: 'swat-kalam',
    tagline: 'River valleys, pine forests and a lakeside hut pace — built for families who want to unwind.',
    pace: 'Relaxed · family friendly',
    includes: ['3 nights demo stay', 'Sample road transfers', 'Daily breakfast & 2 dinners', 'Kalam & Mahodand jeep days (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Mingora to Malam Jabba', detail: 'Mountain drive and evening bonfire.' },
      { day: 'Day 02', title: 'Kalam Valley', detail: 'Riverbank walk and forest picnic.' },
      { day: 'Day 03', title: 'Mahodand Lake', detail: 'Jeep excursion and afternoon return.' },
      { day: 'Day 04', title: 'Departure', detail: 'Breakfast and return drive.' },
    ],
  },
  {
    slug: 'makran-coastal-drive',
    name: 'Makran Coastal Drive',
    duration: '3 Days / 2 Nights',
    price: 42000,
    region: 'Pakistan',
    img: 'road',
    gallery: ['road', 'hero', 'clouds'],
    destSlug: 'gwadar-coast',
    tagline: 'A winter road trip along the Arabian Sea — cliffs, empty beaches and salt in the air.',
    pace: 'Easy · long scenic drives',
    includes: ['2 nights demo stay', 'Sample coastal highway transfers', 'Daily breakfast', 'Kund Malir & Gwadar viewpoint stops'],
    itinerary: [
      { day: 'Day 01', title: 'Karachi to Kund Malir', detail: 'Coastal highway stops and sunset cliffs.' },
      { day: 'Day 02', title: 'Gwadar Peninsula', detail: 'Hammerhead viewpoint and quiet beach walk.' },
      { day: 'Day 03', title: 'Return to Karachi', detail: 'Morning departure along the shoreline.' },
    ],
  },
  {
    slug: 'istanbul-classic',
    name: 'Istanbul Heritage Edit',
    duration: '5 Days / 4 Nights',
    price: 245000,
    region: 'International',
    img: 'istanbul',
    gallery: ['istanbul', 'flatlay', 'hero'],
    destSlug: 'istanbul',
    tagline: 'Domes, ferries and bazaar lanes — a slow first look at the city that spans two continents.',
    pace: 'Easy · walking heavy',
    includes: ['4 nights demo hotel', 'Sample airport transfers', 'Daily breakfast', 'Guided walking days & ferry crossing (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Arrival & Sultanahmet', detail: 'Hotel transfer and evening courtyard dinner.' },
      { day: 'Day 02', title: 'Historic Peninsula', detail: 'Guided walking tour of classic monuments.' },
      { day: 'Day 03', title: 'Bosphorus & Karaköy', detail: 'Private ferry crossing and café quarter.' },
      { day: 'Day 04', title: 'Grand Bazaar & Leisure', detail: 'Shopping and optional hammam session.' },
      { day: 'Day 05', title: 'Departure', detail: 'Airport transfer.' },
    ],
  },
  {
    slug: 'baku-weekend',
    name: 'Baku City Break',
    duration: '4 Days / 3 Nights',
    price: 185000,
    region: 'International',
    img: 'hero',
    gallery: ['hero', 'istanbul', 'flatlay'],
    destSlug: 'baku',
    tagline: 'Walled old town, a glowing Caspian promenade and a day trip into rocky Gobustan.',
    pace: 'Relaxed · city & day trips',
    includes: ['3 nights demo hotel', 'Sample airport transfers', 'Daily breakfast', 'Old city & Gobustan excursions (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Old City Arrival', detail: 'Check-in and Icherisheher evening walk.' },
      { day: 'Day 02', title: 'Modern Baku', detail: 'Boulevard promenade and cultural centers.' },
      { day: 'Day 03', title: 'Gobustan Day Tour', detail: 'Landscapes and mud volcanoes.' },
      { day: 'Day 04', title: 'Departure', detail: 'Checkout and transfer.' },
    ],
  },
  {
    slug: 'cappadocia-valleys',
    name: 'Cappadocia Valleys',
    duration: '4 Days / 3 Nights',
    price: 225000,
    region: 'International',
    img: 'balloons',
    gallery: ['balloons', 'clouds', 'mist'],
    destSlug: 'cappadocia',
    tagline: 'Rose-coloured rock, cave stays and a sky full of balloons at first light.',
    pace: 'Easy · early one morning',
    includes: ['3 nights demo cave hotel', 'Sample airport transfers', 'Daily breakfast', 'North & South valley tours (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'Goreme Arrival', detail: 'Stone hotel check-in.' },
      { day: 'Day 02', title: 'North Valley Tour', detail: 'Rock-cut architecture and pottery village.' },
      { day: 'Day 03', title: 'South Valley & Sunrise', detail: 'Optional sunrise viewing and valley trail.' },
      { day: 'Day 04', title: 'Departure', detail: 'Transfer to Kayseri airport.' },
    ],
  },
  {
    slug: 'malaysia-urban-coast',
    name: 'Kuala Lumpur Discovery',
    duration: '5 Days / 4 Nights',
    price: 215000,
    region: 'International',
    img: 'tokyo',
    gallery: ['tokyo', 'thailand', 'flatlay'],
    destSlug: 'kuala-lumpur',
    tagline: 'Hawker food, glass towers and a cool highland escape — the city at an easy pace.',
    pace: 'Easy · food-first',
    includes: ['4 nights demo hotel', 'Sample airport transfers', 'Daily breakfast', 'Cultural district & highlands day trip (demo)'],
    itinerary: [
      { day: 'Day 01', title: 'City Arrival', detail: 'Check-in and evening city walk.' },
      { day: 'Day 02', title: 'Cultural District', detail: 'Markets, temples, and street dining.' },
      { day: 'Day 03', title: 'Highlands Excursion', detail: 'Cooler mountain retreat day trip.' },
      { day: 'Day 04', title: 'Free Day', detail: 'Shopping and leisure.' },
      { day: 'Day 05', title: 'Departure', detail: 'Airport transfer.' },
    ],
  },
];

interface JournalEntry {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  img: string;
  excerpt: string;
  body: string[];
  takeaway: string;
}

const JOURNAL: JournalEntry[] = [
  {
    slug: 'first-light-at-four-thousand-metres',
    title: 'First light at four thousand metres',
    category: 'Highlands',
    readTime: '4 min read',
    date: 'Field note 01 · Demo',
    img: 'clouds',
    excerpt: 'What the Deosai plateau teaches you about horizon lines, thin air and leaving the itinerary in your pocket.',
    body: [
      'You feel the altitude before you see anything: a slight lightness in the head, a reason to walk slower. Then the road crests and the plateau simply continues — a sweep of brown-green plain with clouds pooling at the far edge like water in a shallow bowl.',
      'There is no rush here, and nothing to tick off. In this fictional field note, the whole morning is a picnic blanket, tea from a flask and the slow business of watching light move across a horizon that refuses to end.',
    ],
    takeaway: 'Leave the morning unplanned. The plateau keeps better time than any schedule.',
  },
  {
    slug: 'the-lake-that-changes-colour',
    title: 'The lake that changes colour by noon',
    category: 'Lakes',
    readTime: '3 min read',
    date: 'Field note 02 · Demo',
    img: 'lake',
    excerpt: 'Jade in the morning, turquoise by lunch, slate blue at dusk — a short study of water and mountain light.',
    body: [
      'At eight o’clock the lake is a soft jade. By noon it has turned a bright, almost impossible turquoise, and by dusk it has gone deep slate blue, holding the last of the sky on its surface.',
      'A wooden boat, a quiet jetty, a flask of cardamom tea — the fictional itinerary for a lake day is deliberately small. The lake, it turns out, does most of the entertaining.',
    ],
    takeaway: 'Plan one thing for a lake day. Then let the light do the rest.',
  },
  {
    slug: 'a-case-for-the-slow-ferry',
    title: 'A case for the slow ferry',
    category: 'Cities',
    readTime: '5 min read',
    date: 'Field note 03 · Demo',
    img: 'istanbul',
    excerpt: 'In Istanbul, the best view of the skyline is from the water — and the crossing costs less than a coffee.',
    body: [
      'The ferries leave every few minutes from the Eminönü docks, and each one offers the same slow reveal: minarets on the hill, domes stacked like plates, gulls following the wake.',
      'Locals barely look up from their tea. That is perhaps the best advice for a first visit to this fictional city break — take the short crossing, find a bench, and watch the city rearrange itself from the water.',
    ],
    takeaway: 'Ride at least one ferry at golden hour. Sit on the upper deck, on the side the sun is going down.',
  },
  {
    slug: 'when-the-desert-meets-the-sea',
    title: 'When the desert meets the sea',
    category: 'Coast',
    readTime: '4 min read',
    date: 'Field note 04 · Demo',
    img: 'road',
    excerpt: 'On the Makran coast, the road runs between dry mountains and an ocean that seems to go on forever.',
    body: [
      'The highway curls around one rocky headland after another. On the left, folded brown hills with barely a tree; on the right, a flat, blue sea and a strip of beach where the only footprints are yours.',
      'It is a landscape that makes conversation quieter. This fictional road trip is mostly roadside stops, salt air and the feeling of driving toward the edge of the map.',
    ],
    takeaway: 'Start early and stop often. The viewpoints here are not marked — they are wherever you decide to pull over.',
  },
  {
    slug: 'packing-light-for-fourteen-days',
    title: 'Packing light for fourteen days',
    category: 'Packing',
    readTime: '3 min read',
    date: 'Field note 05 · Demo',
    img: 'flatlay',
    excerpt: 'A notebook, a camera, a warm layer and one good pair of shoes — our fictional packing list is short on purpose.',
    body: [
      'The old rule still holds: lay everything you think you need on the bed, then take half. For mountain mornings and city evenings, the secret is layers — a soft mid-layer, a shell and something warm for tea on the veranda.',
      'Everything else can be found on the way. In this sample packing note, the camera and a paper notebook make the cut; the second pair of shoes does not.',
    ],
    takeaway: 'One notebook, one camera, three layers. You will not miss the rest.',
  },
  {
    slug: 'tea-transit-and-doing-less',
    title: 'Tea, transit and the art of doing less',
    category: 'Cities',
    readTime: '4 min read',
    date: 'Field note 06 · Demo',
    img: 'hut',
    excerpt: 'Why the best hour of a travel day is usually the unplanned one between two trains, beside a pot of tea.',
    body: [
      'Every good travel day has a gap in it: a wait at a station, a rain shower that pushes you under an awning, a bus that leaves ten minutes late. That gap, beside a small glass of tea, is often what you remember.',
      'This fictional journal is a gentle argument for fewer stops, longer stays and one dedicated afternoon of nothing in particular. The mountains and cities are better that way.',
    ],
    takeaway: 'Build a blank hour into every itinerary. Call it a tea stop and mean it.',
  },
];

const JOURNAL_CATS = ['All', 'Highlands', 'Cities', 'Coast', 'Lakes', 'Packing'];

const VALUES = [
  {
    no: '01',
    title: 'Slow over busy',
    text: 'Fewer stops, longer stays. A travel day with one true highlight and an unhurried evening beats six rushed ones.',
  },
  {
    no: '02',
    title: 'Local rhythm',
    text: 'Sample itineraries are shaped around how a place wakes up, eats and winds down — not around a coach timetable.',
  },
  {
    no: '03',
    title: 'Light footprint',
    text: 'Small groups, sample shared transfers and a leave-no-trace rule are written into every fictional route.',
  },
  {
    no: '04',
    title: 'Clear expectations',
    text: 'Every demo day, stay and transfer is described in plain language so families know exactly what they are previewing.',
  },
];

const NAV = [
  { label: 'Destinations', to: '/travel/destinations' },
  { label: 'Packages', to: '/travel/packages' },
  { label: 'Journal', to: '/travel/journal' },
  { label: 'About', to: '/travel/about' },
  { label: 'Contact', to: '/travel/contact' },
];

function TravelHeader() {
  return (
    <SiteHeader
      brandName="Horizon Trails"
      categoryName="Travel & Tourism"
      mark="travel"
      homePath="/travel"
      nav={NAV}
      announcement="Slow Journeys · Fictional Travel Studio · 10 Sample Destinations · 8 Demo Packages"
      cta={{ label: 'Plan a Trip (Demo)', to: '/travel/contact' }}
      wordmarkClass="text-[19px] xl:text-[22px] tracking-[-0.01em]"
    />
  );
}

function TravelFooter() {
  return (
    <SiteFooter
      brandName="Horizon Trails"
      categoryName="Travel & Tourism"
      mark="travel"
      tagline="A fictional travel studio concept inside KH Digital Showroom — deep forest green, warm sand and terracotta, set in Fraunces and DM Sans for the pace of a slow journey."
      nav={[
        { label: 'Home', to: '/travel' },
        { label: 'Destinations (10)', to: '/travel/destinations' },
        { label: 'Packages (8)', to: '/travel/packages' },
        { label: 'Travel Journal', to: '/travel/journal' },
      ]}
      secondaryNav={[
        { label: 'About Horizon Trails', to: '/travel/about' },
        { label: 'Contact', to: '/travel/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Horizon Trails is a fictional travel showcase inside KH Digital Showroom. Destinations, packages, prices, routes, itineraries and journal entries are sample content — no real tour, booking, flight, hotel, price or availability is represented."
    />
  );
}

const getDestination = (slug: string) => DESTINATIONS.find((d) => d.slug === slug);

const packagesForDestination = (slug: string) => PACKAGES.filter((p) => p.destSlug === slug);

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function TravelHome() {
  const featuredDestinations = [
    DESTINATIONS[0],
    DESTINATIONS[1],
    DESTINATIONS[6],
    DESTINATIONS[9],
  ];
  const featuredPackages = [PACKAGES[0], PACKAGES[4], PACKAGES[6]];

  return (
    <div>
      {/* Hero collage */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -left-24 top-24 h-[320px] w-[320px] rounded-full border border-[var(--ik-accent-2)] opacity-20"
          aria-hidden="true"
        />
        <div className="ik-wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="ik-eyebrow">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Northern Pakistan &amp; global routes · Demo studio
            </p>
            <h1 className="ik-display mt-5 text-[3.2rem] leading-[0.94] tracking-[-0.025em] sm:text-[4.4rem] lg:text-[5rem]">
              Slow journeys &amp;
              <br />
              <span className="italic text-[var(--ik-accent-text)]">unhurried horizons.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted sm:text-base">
              Ten curated destinations and eight sample packages across northern Pakistan and beyond — each with a
              day-wise itinerary you can open day by day. A fictional travel studio imagined for KH Digital Showroom.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/travel/packages" className="ik-btn ik-btn-lg">
                Explore 8 Packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/travel/destinations" className="ik-btn ik-btn-lg ik-btn-outline">
                <MapPin className="h-4 w-4" aria-hidden="true" /> 10 Destinations
              </Link>
            </div>

            <dl className="mt-11 grid max-w-xl grid-cols-3 gap-6 border-t border-[var(--ik-line)] pt-6">
              {[
                ['10', 'Sample destinations'],
                ['08', 'Demo tour packages'],
                ['06', 'Journal field notes'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="ik-display text-[2.4rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-6">
            <div className="relative mx-auto max-w-[540px]">
              <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Horizon Trails — illustrative mountain landscape above a sea of clouds at dusk"
                  className="aspect-[5/6] w-full object-cover sm:aspect-[4/4.6]"
                />
              </div>
              <div className="absolute -bottom-8 -left-3 w-[46%] max-w-[230px] overflow-hidden border-4 border-[var(--ik-bg)] bg-[var(--ik-surface)] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.6)] sm:-left-8">
                <img
                  src={`${IMG}/lake.jpg`}
                  alt="Illustrative turquoise mountain lake with a wooden boat"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -right-3 top-8 hidden w-[34%] max-w-[160px] overflow-hidden border-4 border-[var(--ik-bg)] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.6)] sm:block lg:-right-6">
                <img
                  src={`${IMG}/balloons.jpg`}
                  alt="Illustrative hot air balloons rising over a valley at sunrise"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div
                className="absolute -top-4 left-5 flex items-center gap-2.5 bg-[var(--ik-band)] px-4 py-2.5 text-[var(--ik-band-ink)] shadow-[0_18px_40px_-26px_rgba(0,0,0,0.6)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <Mountain className="h-4 w-4 text-[#F5B48F]" aria-hidden="true" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] opacity-70">Fictional routes</p>
                  <p className="ik-display text-base leading-none">Est. on a map, in a daydream</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8">
        <Marquee
          items={[
            'Hunza Valley',
            'Skardu & Deosai',
            'Swat & Kalam',
            'Naran & Kaghan',
            'Gwadar Coast',
            'Fairy Meadows',
            'Istanbul',
            'Baku',
            'Cappadocia',
            'Kuala Lumpur',
          ]}
        />
      </div>

      {/* Featured destinations */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Destinations · Six in Pakistan, four beyond</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3.2rem]">
              A map with room to <span className="italic text-[var(--ik-accent-text)]">wander.</span>
            </h2>
          </div>
          <Link to="/travel/destinations" className="ik-btn ik-btn-outline shrink-0">
            All 10 Destinations <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDestinations.map((d) => (
            <Link
              key={d.slug}
              to={`/travel/destinations/${d.slug}`}
              className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <div className="ik-zoom relative overflow-hidden">
                <img
                  src={`${IMG}/${d.img}.jpg`}
                  alt={`${d.name} — illustrative travel photography`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute left-3.5 top-3.5 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {d.region}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">{d.season}</p>
                  <h3 className="ik-display mt-0.5 text-[1.8rem] leading-[0.98] text-white">{d.name}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm leading-relaxed ik-muted">{d.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 border-t border-[var(--ik-line)] pt-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  Explore destination
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Signature packages */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Tour packages · Eight demo itineraries</p>
              <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3.2rem]">
                Packed loosely, <span className="italic text-[var(--ik-accent-text)]">planned carefully.</span>
              </h2>
            </div>
            <Link to="/travel/packages" className="ik-link shrink-0">
              View all packages <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredPackages.map((p, i) => (
              <article
                key={p.slug}
                className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <Link to={`/travel/packages/${p.slug}`} className="ik-zoom relative block overflow-hidden">
                  <img
                    src={`${IMG}/${p.img}.jpg`}
                    alt={`${p.name} — illustrative destination photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                    {p.region} · Demo package
                  </span>
                  <span className="ik-display absolute right-4 top-3 text-3xl leading-none tabular-nums text-white/85 drop-shadow">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold ik-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {p.duration}
                  </div>
                  <Link to={`/travel/packages/${p.slug}`}>
                    <h3 className="ik-display mt-1.5 text-[1.85rem] leading-[1.0] tracking-[-0.015em] hover:text-[var(--ik-accent-text)]">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{p.tagline}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">From (demo)</p>
                      <p className="text-base font-bold tabular-nums">
                        {formatPKR(p.price)} <span className="text-[11px] font-medium ik-muted">/ person</span>
                      </p>
                    </div>
                    <Link to={`/travel/packages/${p.slug}`} className="ik-btn ik-btn-outline ik-btn-sm">
                      Itinerary <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">The Horizon way</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3rem]">
              Travel, <span className="italic text-[var(--ik-accent-text)]">edited down.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed ik-muted">
              Horizon Trails is a design concept, but its instincts are real: fewer stops, better mornings and enough
              blank space in the day for the trip to surprise you.
            </p>
            <div className="mt-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/hiker.jpg`}
                alt="Illustrative hiker pausing on a mountain trail"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <Link to="/travel/about" className="ik-link mt-5">
              About the studio <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden self-start border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-2 lg:col-span-8" style={{ borderRadius: 'var(--ik-radius)' }}>
            {VALUES.map((v) => (
              <article key={v.no} className="flex flex-col bg-[var(--ik-surface)] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="ik-display text-3xl leading-none tabular-nums text-[var(--ik-accent-2)]">{v.no}</span>
                  <span className="h-px w-10 bg-[var(--ik-line)]" aria-hidden="true" />
                </div>
                <h3 className="ik-display mt-7 text-[1.7rem] leading-none tracking-[-0.015em]">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed ik-muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journal preview */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Travel journal · Seasonal field notes</p>
              <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3.2rem]">
                Notes from the <span className="italic text-[var(--ik-accent-text)]">slow lane.</span>
              </h2>
            </div>
            <Link to="/travel/journal" className="ik-btn ik-btn-outline shrink-0">
              Read the Journal <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {JOURNAL.slice(0, 3).map((j) => (
              <Link
                key={j.slug}
                to="/travel/journal"
                className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="ik-zoom overflow-hidden">
                  <img
                    src={`${IMG}/${j.img}.jpg`}
                    alt={`${j.title} — illustrative travel journal photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="ik-tag ik-tag-accent">{j.category}</span>
                    <span className="text-[11px] font-semibold ik-muted">{j.readTime}</span>
                  </div>
                  <h3 className="ik-display mt-3 text-[1.6rem] leading-[1.05] tracking-[-0.015em] group-hover:text-[var(--ik-accent-text)]">
                    {j.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{j.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Plan a trip · Demo consultation</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3.2rem]">
              The map is open. <span className="italic text-[#F5B48F]">Pick a horizon.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              Open a day-wise itinerary, preview a sample trip total for your travel party, or write to the demo desk
              about a real travel website.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <Link to="/travel/packages" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">
              Browse Packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/travel/contact" className="ik-btn ik-btn-lg w-full !border-white/25 !text-white sm:w-auto">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Destinations                                                              */
/* -------------------------------------------------------------------------- */

const REGIONS = ['All', 'Pakistan', 'International'] as const;
type RegionFilter = (typeof REGIONS)[number];

function TravelDestinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const regionParam = searchParams.get('region');
  const activeRegion: RegionFilter =
    regionParam === 'Pakistan' || regionParam === 'International' ? regionParam : 'All';

  const updateRegion = (value: RegionFilter) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') next.delete('region');
    else next.set('region', value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(
    () => DESTINATIONS.filter((d) => activeRegion === 'All' || d.region === activeRegion),
    [activeRegion],
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Destinations · Ten sample places"
        title="Ten places worth slowing down for."
        lead="Six routes through northern Pakistan and four city-and-valley escapes abroad. Every destination below is a fictional sample entry — filter by region to narrow the map."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div>
            <p className="ik-label">Filter by region</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {REGIONS.map((r) => {
                const count = r === 'All' ? DESTINATIONS.length : DESTINATIONS.filter((d) => d.region === r).length;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => updateRegion(r)}
                    aria-pressed={activeRegion === r}
                    className={`ik-chip ${activeRegion === r ? 'ik-chip-active' : ''}`}
                  >
                    {r}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-sm font-semibold tabular-nums" role="status">
              Showing {filtered.length} of {DESTINATIONS.length} destinations
            </p>
            {activeRegion !== 'All' && (
              <button type="button" onClick={() => updateRegion('All')} className="ik-btn ik-btn-outline ik-btn-sm">
                Clear filter
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <article
              key={d.slug}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <Link to={`/travel/destinations/${d.slug}`} className="ik-zoom relative block overflow-hidden">
                <img
                  src={`${IMG}/${d.img}.jpg`}
                  alt={`${d.name} — illustrative travel photography`}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {d.region}
                </span>
                <span className="absolute right-4 top-4 flex items-center gap-1.5 bg-black/45 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                  <CalendarDays className="h-3 w-3" aria-hidden="true" /> {d.season}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">{d.tagline}</p>
                  <h2 className="ik-display mt-1 text-[2rem] leading-[0.96] text-white">{d.name}</h2>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 text-sm leading-relaxed ik-muted">{d.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {d.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="ik-tag">{h}</li>
                  ))}
                </ul>
                <Link to={`/travel/destinations/${d.slug}`} className="ik-btn ik-btn-outline ik-btn-sm mt-5 w-full">
                  View Destination <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center" style={{ borderRadius: 'var(--ik-radius)' }}>
            <h2 className="ik-display text-3xl">No demo destinations in this region</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Switch back to All to see all ten sample destinations.</p>
            <button type="button" onClick={() => updateRegion('All')} className="ik-btn mt-6">Show All Destinations</button>
          </div>
        )}

        <DemoNotice className="mt-6">
          All ten destinations, seasons, highlights and travel notes are fictional sample content for KH Digital
          Showroom. Photographs are illustrative stock imagery and do not guarantee any real place, route, season or
          condition.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Destination detail                                                        */
/* -------------------------------------------------------------------------- */

function TravelDestinationDetail() {
  const { slug } = useParams();
  const dest = slug ? getDestination(slug) : undefined;

  if (!dest) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Destinations</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.02em]">Destination not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">
          That fictional destination is not part of the Horizon Trails demo.
        </p>
        <Link to="/travel/destinations" className="ik-btn mt-7">All Destinations</Link>
      </div>
    );
  }

  const idx = DESTINATIONS.indexOf(dest);
  const prev = DESTINATIONS[(idx - 1 + DESTINATIONS.length) % DESTINATIONS.length];
  const next = DESTINATIONS[(idx + 1) % DESTINATIONS.length];
  const related = packagesForDestination(dest.slug);
  const extraImgs = (related[0]?.gallery ?? []).filter((g) => g !== dest.img).slice(0, 2);
  const fallbackImgs = dest.slug === 'naran-kaghan' ? ['lake', 'mist'] : ['clouds', 'mist'];
  const sideImgs = extraImgs.length > 0 ? extraImgs : fallbackImgs;

  const whatsapp = buildDemoInquiryUrl(`HORIZON TRAILS (Destination: ${dest.name})`, 'Travel & Tourism');

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/travel" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/travel/destinations" className="hover:text-[var(--ik-ink)]">Destinations</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{dest.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="ik-eyebrow">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {dest.region} · Best season: {dest.season}
            </p>
            <h1 className="ik-display mt-4 text-[3.2rem] leading-[0.94] tracking-[-0.02em] sm:text-[4rem] lg:text-[4.5rem]">
              {dest.name}
            </h1>
            <p className="mt-3 text-lg font-medium italic text-[var(--ik-accent-text)]">{dest.tagline}</p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed ik-muted">{dest.lead}</p>
            <p className="mt-4 max-w-xl border-l-2 border-[var(--ik-accent-2)] pl-4 text-sm leading-relaxed ik-muted">
              {dest.desc}
            </p>

            <dl className="mt-8 grid gap-px overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-3" style={{ borderRadius: 'var(--ik-radius)' }}>
              {[
                ['Best for', dest.bestFor],
                ['Sample base', dest.base],
                ['Suggested stay', dest.stay],
              ].map(([k, v]) => (
                <div key={k} className="bg-[var(--ik-surface)] px-4 py-4">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/travel/packages" className="ik-btn ik-btn-lg">
                Browse Related Packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn ik-btn-lg ik-btn-outline">
                <MessageSquare className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp (Demo)
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="relative col-span-8 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/${dest.img}.jpg`}
                  alt={`${dest.name} — illustrative travel photography`}
                  className="aspect-[4/5] w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  Illustrative frame
                </span>
              </div>
              <div className="col-span-4 flex flex-col gap-4 pt-10">
                {sideImgs.map((g, i) => (
                  <div key={`${g}-${i}`} className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                    <img
                      src={`${IMG}/${g}.jpg`}
                      alt={`Illustrative mood image for ${dest.name} (${i + 1})`}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                ))}
                <div className="bg-[var(--ik-accent)] p-4 text-[var(--ik-accent-ink)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                  <p className="ik-display text-3xl leading-none tabular-nums">{String(idx + 1).padStart(2, '0')}</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] opacity-85">of 10 demo places</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed ik-muted">
              Illustrative stock photography — it sets the mood of this fictional destination rather than documenting
              the exact place named.
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">What a sample day could hold</p>
            <h2 className="ik-display mt-2 text-[2.3rem] leading-[1.0] tracking-[-0.02em] sm:text-[2.8rem]">
              Highlights, <span className="italic text-[var(--ik-accent-text)]">lightly pencilled in.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed ik-muted">
              These are fictional prompts for the imagination — none of them book, reserve or guarantee anything. Real
              itineraries in a live travel website would link each highlight to a day and a local host.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {dest.highlights.map((h, i) => (
              <li
                key={h}
                className="flex items-start gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] px-5 py-4"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <span className="ik-display text-2xl leading-none tabular-nums text-[var(--ik-accent-2)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-semibold leading-snug">{h}</span>
                <Check className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>

        {/* Related packages */}
        <div className="mt-14 border-t border-[var(--ik-line)] pt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Sample itineraries that include {dest.name}</p>
              <h2 className="ik-display mt-2 text-[2.1rem] leading-none tracking-[-0.015em] sm:text-[2.4rem]">
                {related.length > 0 ? 'Related demo packages' : 'No fixed package — build your own'}
              </h2>
            </div>
            <Link to="/travel/packages" className="ik-btn ik-btn-outline shrink-0">
              All Packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {related.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/travel/packages/${p.slug}`}
                  className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] sm:flex-row"
                  style={{ borderRadius: 'var(--ik-radius)' }}
                >
                  <div className="ik-zoom relative overflow-hidden sm:w-[42%]">
                    <img
                      src={`${IMG}/${p.img}.jpg`}
                      alt={`${p.name} — illustrative travel photography`}
                      loading="lazy"
                      className="h-full min-h-[160px] w-full object-cover sm:absolute sm:inset-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                      {p.region} · {p.duration}
                    </p>
                    <h3 className="ik-display mt-1.5 text-[1.7rem] leading-[1.0] group-hover:text-[var(--ik-accent-text)]">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{p.tagline}</p>
                    <p className="mt-4 text-sm font-bold tabular-nums">
                      {formatPKR(p.price)} <span className="text-[11px] font-medium ik-muted">/ person (demo)</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-7 flex flex-col items-start justify-between gap-4 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:flex-row sm:items-center" style={{ borderRadius: 'var(--ik-radius)' }}>
              <p className="max-w-xl text-sm leading-relaxed ik-muted">
                {dest.name} is shown as a standalone sample destination in this demo. Tell the desk what pace and
                season you have in mind and we can sketch a fictional route — or design a real travel website for you.
              </p>
              <Link to="/travel/contact" className="ik-btn shrink-0">Start a Demo Enquiry</Link>
            </div>
          )}
        </div>

        {/* Prev / next */}
        <div className="mt-10 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link
            to={`/travel/destinations/${prev.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous destination
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link
            to={`/travel/destinations/${next.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">
              Next destination <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <DemoNotice className="mt-6">
          {dest.name} is a fictional destination entry inside KH Digital Showroom. Season, highlights, base, stay
          lengths and imagery are illustrative sample content — no real tour, route, accommodation or availability is
          represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Packages                                                                  */
/* -------------------------------------------------------------------------- */

function TravelPackages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const regionParam = searchParams.get('region');
  const activeRegion: RegionFilter =
    regionParam === 'Pakistan' || regionParam === 'International' ? regionParam : 'All';

  const updateRegion = (value: RegionFilter) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') next.delete('region');
    else next.set('region', value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(
    () => PACKAGES.filter((p) => activeRegion === 'All' || p.region === activeRegion),
    [activeRegion],
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Tour packages · Eight demo itineraries"
        title="Packed loosely, planned carefully."
        lead="Four routes through northern Pakistan and four short international escapes. Every package opens into a day-wise itinerary — expandable day by day — with a fictional price in PKR and a trip cost preview for your party."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div>
            <p className="ik-label">Filter by region</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {REGIONS.map((r) => {
                const count = r === 'All' ? PACKAGES.length : PACKAGES.filter((p) => p.region === r).length;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => updateRegion(r)}
                    aria-pressed={activeRegion === r}
                    className={`ik-chip ${activeRegion === r ? 'ik-chip-active' : ''}`}
                  >
                    {r}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-sm font-semibold tabular-nums" role="status">
              Showing {filtered.length} of {PACKAGES.length} packages
            </p>
            {activeRegion !== 'All' && (
              <button type="button" onClick={() => updateRegion('All')} className="ik-btn ik-btn-outline ik-btn-sm">
                Clear filter
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filtered.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] sm:flex-row"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <Link to={`/travel/packages/${p.slug}`} className="ik-zoom relative block overflow-hidden sm:w-[42%]">
                <img
                  src={`${IMG}/${p.img}.jpg`}
                  alt={`${p.name} — illustrative destination photography`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover sm:absolute sm:inset-0 sm:h-full sm:aspect-auto"
                />
                <span className="absolute left-3.5 top-3.5 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {p.region}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {p.duration}
                  <span className="text-[var(--ik-line)]" aria-hidden="true">•</span>
                  <span className="ik-muted">{p.itinerary.length} itinerary days</span>
                </p>
                <Link to={`/travel/packages/${p.slug}`}>
                  <h2 className="ik-display mt-2 text-[2rem] leading-[0.98] tracking-[-0.015em] hover:text-[var(--ik-accent-text)]">
                    {p.name}
                  </h2>
                </Link>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{p.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="ik-tag">{p.pace}</span>
                  <span className="ik-tag">{p.region}</span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">From (demo, per person)</p>
                    <p className="text-base font-bold tabular-nums">{formatPKR(p.price)}</p>
                  </div>
                  <Link to={`/travel/packages/${p.slug}`} className="ik-btn ik-btn-outline ik-btn-sm">
                    Itinerary <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center" style={{ borderRadius: 'var(--ik-radius)' }}>
            <h2 className="ik-display text-3xl">No demo packages in this region</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Switch back to All to see all eight sample packages.</p>
            <button type="button" onClick={() => updateRegion('All')} className="ik-btn mt-6">Show All Packages</button>
          </div>
        )}

        <DemoNotice className="mt-6">
          All eight packages, durations, prices, inclusions and day-wise itineraries are fictional demonstration content
          for KH Digital Showroom. No real tour, flight, hotel, transport or price is represented, and nothing can be
          booked here.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Package detail (accordion interaction preserved + trip estimator)         */
/* -------------------------------------------------------------------------- */

function TravelPackageDetail() {
  const { slug } = useParams();
  const pkg = PACKAGES.find((p) => p.slug === slug);
  const [openDay, setOpenDay] = useState(0);
  const [travellers, setTravellers] = useState(2);

  if (!pkg) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Tour Packages</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.02em]">Package not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">
          That fictional tour package is not part of the Horizon Trails demo.
        </p>
        <Link to="/travel/packages" className="ik-btn mt-7">All Tour Packages</Link>
      </div>
    );
  }

  const idx = PACKAGES.indexOf(pkg);
  const prev = PACKAGES[(idx - 1 + PACKAGES.length) % PACKAGES.length];
  const next = PACKAGES[(idx + 1) % PACKAGES.length];
  const dest = getDestination(pkg.destSlug);
  const related = PACKAGES.filter((p) => p.region === pkg.region && p.slug !== pkg.slug).slice(0, 3);
  const total = pkg.price * travellers;
  const whatsapp = buildDemoInquiryUrl(`HORIZON TRAILS (${pkg.name})`, 'Travel & Tourism');

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/travel" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/travel/packages" className="hover:text-[var(--ik-ink)]">Packages</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{pkg.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-12 md:py-16">
        {/* Overview */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">
              {pkg.region} · {pkg.duration} · Demo Package
            </p>
            <h1 className="ik-display mt-4 text-[3rem] leading-[0.94] tracking-[-0.025em] sm:text-[4rem] lg:text-[4.4rem]">
              {pkg.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed ik-muted">{pkg.tagline}</p>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-[var(--ik-line)] pt-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">From (demo)</p>
                <p className="ik-display text-[2.3rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                  {formatPKR(pkg.price)}
                  <span className="ml-1.5 text-sm font-medium tracking-normal ik-muted" style={{ fontFamily: 'var(--ik-body)' }}>
                    per person (Demo)
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pb-1">
                <span className="ik-tag ik-tag-accent">{pkg.duration}</span>
                <span className="ik-tag">{pkg.pace}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn ik-btn-lg">
                <MessageSquare className="h-4 w-4" aria-hidden="true" /> Inquire on WhatsApp
              </a>
              <Link to={`/travel/contact?package=${pkg.slug}`} className="ik-btn ik-btn-lg ik-btn-outline">
                <Send className="h-4 w-4" aria-hidden="true" /> Enquire via Form
              </Link>
            </div>

            {dest && (
              <p className="mt-5 flex flex-wrap items-center gap-2 text-sm ik-muted">
                <MapPin className="h-4 w-4 text-[var(--ik-accent-text)]" aria-hidden="true" />
                Featured destination:
                <Link to={`/travel/destinations/${dest.slug}`} className="ik-link">
                  {dest.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -inset-3 border border-[var(--ik-accent-2)] opacity-50"
                style={{ borderRadius: 'var(--ik-radius)' }}
                aria-hidden="true"
              />
              <div className="relative overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/${pkg.img}.jpg`}
                  alt={`${pkg.name} — illustrative destination photography`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  Fictional itinerary
                </span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {pkg.gallery.map((g, i) => (
                <div key={`${g}-${i}`} className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                  <img
                    src={`${IMG}/${g}.jpg`}
                    alt={`Illustrative mood image for ${pkg.name} (${i + 1})`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Stock photography is illustrative mood imagery only — it does not document this fictional route.
            </p>
          </div>
        </div>

        {/* Itinerary + estimator */}
        <div className="mt-14 grid items-start gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">Day-wise Itinerary</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <h2 className="ik-display text-[2.3rem] leading-none tracking-[-0.02em] sm:text-[2.8rem]">
                {pkg.itinerary.length} days, <span className="italic text-[var(--ik-accent-text)]">one day at a time.</span>
              </h2>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
                Tap a day to open or close it
              </p>
            </div>

            <div
              className="mt-6 divide-y divide-[var(--ik-line)] overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              {pkg.itinerary.map((step, i) => {
                const isOpen = openDay === i;
                const panelId = `itinerary-panel-${i}`;
                return (
                  <div key={step.day}>
                    <button
                      type="button"
                      onClick={() => setOpenDay(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                        isOpen ? 'bg-[var(--ik-surface-2)]' : 'hover:bg-[var(--ik-surface-2)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-4">
                        <span
                          className={`ik-display shrink-0 text-2xl leading-none tabular-nums ${
                            isOpen ? 'text-[var(--ik-accent-text)]' : 'text-[var(--ik-accent-2)]'
                          }`}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                            {step.day}
                          </span>
                          <span className="mt-0.5 block text-sm font-bold leading-snug sm:text-base">{step.title}</span>
                        </span>
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                            : 'border-[var(--ik-line)] text-[var(--ik-muted)]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div id={panelId} className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] px-5 py-4 sm:px-6">
                        <p className="max-w-2xl text-sm leading-relaxed ik-muted">{step.detail}</p>
                        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] ik-muted">
                          Sample day {i + 1} of {pkg.itinerary.length} · Demo only
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Demo only — no real booking availability, flights, hotels or transport are reserved. Itinerary days are
              fictional sample content created for KH Digital Showroom.
            </p>

            {/* Sample inclusions */}
            <div className="mt-10">
              <p className="ik-eyebrow">What a sample trip could include</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {pkg.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-3.5 text-sm font-medium"
                    style={{ borderRadius: 'var(--ik-radius)' }}
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                Illustrative inclusions only. No real flights, stays, meals, transfers or permits are included or
                arranged.
              </p>
            </div>
          </div>

          {/* Trip estimator rail */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div
                id="trip-cost"
                className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="ik-eyebrow">Trip cost preview</p>
                  <span className="ik-tag ik-tag-accent">Demo</span>
                </div>
                <h3 className="ik-display mt-3 text-[2rem] leading-none tracking-[-0.015em]">
                  Estimate for your party
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">
                  Pick how many travellers are coming and preview an illustrative total for this fictional itinerary.
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-[var(--ik-line)] pt-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Duration</dt>
                    <dd className="font-bold">{pkg.duration}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Per person (demo)</dt>
                    <dd className="font-bold tabular-nums">{formatPKR(pkg.price)}</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-[var(--ik-line)] pt-4">
                  <p className="ik-label">Travellers</p>
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                      disabled={travellers <= 1}
                      aria-label="Decrease travellers"
                      className="ik-icon-btn disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="text-center" role="status" aria-live="polite">
                      <p className="ik-display text-[2.4rem] leading-none tabular-nums">{travellers}</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
                        traveller{travellers === 1 ? '' : 's'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.min(12, t + 1))}
                      disabled={travellers >= 12}
                      aria-label="Increase travellers"
                      className="ik-icon-btn disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-3 text-center text-[11px] ik-muted">1 – 12 travellers · demo range</p>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Estimated total</p>
                    <p className="mt-1 ik-display text-[2.1rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                      {formatPKR(total)}
                    </p>
                  </div>
                  <p className="pb-0.5 text-right text-[11px] leading-snug ik-muted">
                    {travellers} × {formatPKR(pkg.price)}
                  </p>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                  Illustrative multiplication only. No flights, taxes, extras, discounts or real availability are
                  quoted in this demo.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn w-full">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" /> Inquire on WhatsApp
                  </a>
                  <Link to={`/travel/contact?package=${pkg.slug}`} className="ik-btn ik-btn-outline w-full">
                    <Send className="h-4 w-4" aria-hidden="true" /> Enquire via Form
                  </Link>
                </div>
              </div>

              <div className="border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Travel desk · Demo</p>
                <a href={BUSINESS_CONTACT.phoneHref} className="mt-1.5 block text-lg font-bold tabular-nums hover:text-[var(--ik-accent-text)]">
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <p className="mt-1 text-xs ik-muted">KH Digital Showroom · demo conversation only</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related packages */}
        <div className="mt-14 border-t border-[var(--ik-line)] pt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">More {pkg.region} itineraries</p>
              <h2 className="ik-display mt-2 text-[2.1rem] leading-none tracking-[-0.015em] sm:text-[2.4rem]">
                You might also wander here
              </h2>
            </div>
            <Link to="/travel/packages" className="ik-link shrink-0">
              All 8 packages <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/travel/packages/${p.slug}`}
                className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="ik-zoom overflow-hidden">
                  <img
                    src={`${IMG}/${p.img}.jpg`}
                    alt={`${p.name} — illustrative destination photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">{p.duration}</p>
                  <h3 className="ik-display mt-1.5 text-[1.55rem] leading-[1.0] group-hover:text-[var(--ik-accent-text)]">{p.name}</h3>
                  <p className="mt-3 text-sm font-bold tabular-nums">
                    {formatPKR(p.price)} <span className="text-[11px] font-medium ik-muted">/ person (demo)</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Prev / next */}
        <div className="mt-10 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link
            to={`/travel/packages/${prev.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous package
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link
            to={`/travel/packages/${next.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">
              Next package <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <DemoNotice className="mt-6">
          {pkg.name} is a fictional tour package inside KH Digital Showroom. The day-wise itinerary, prices, inclusions,
          trip estimate and imagery are illustrative sample content — no real tour, booking, flight, stay or charge is
          represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Journal                                                                   */
/* -------------------------------------------------------------------------- */

function TravelJournal() {
  const [cat, setCat] = useState('All');
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const filtered = useMemo(
    () => JOURNAL.filter((j) => cat === 'All' || j.category === cat),
    [cat],
  );

  const selectCat = (value: string) => {
    setCat(value);
    setOpenSlug(null);
  };

  return (
    <div>
      <SubPageHeader
        eyebrow="Travel journal · Six field notes (demo)"
        title="Notes from the slow lane."
        lead="Seasonal field notes on high passes, coastal highways, slow ferries and packing lightly — six fictional journal entries written to feel like the inside of a travel notebook. Filter by theme, then open any note to read it."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div>
            <p className="ik-label">Browse by theme</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {JOURNAL_CATS.map((c) => {
                const count = c === 'All' ? JOURNAL.length : JOURNAL.filter((j) => j.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => selectCat(c)}
                    aria-pressed={cat === c}
                    className={`ik-chip ${cat === c ? 'ik-chip-active' : ''}`}
                  >
                    {c}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="shrink-0 text-sm font-semibold tabular-nums" role="status">
            Showing {filtered.length} of {JOURNAL.length} field notes
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filtered.map((j, i) => {
            const isOpen = openSlug === j.slug;
            const wide = i === 0;
            return (
              <article
                key={j.slug}
                className={`overflow-hidden border bg-[var(--ik-surface)] transition-colors ${
                  isOpen ? 'border-[var(--ik-accent)]' : 'border-[var(--ik-line)]'
                } ${wide ? 'lg:col-span-2' : ''}`}
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className={`flex flex-col ${wide ? 'md:flex-row' : ''}`}>
                  <div className={`relative overflow-hidden ${wide ? 'md:w-[44%]' : ''}`}>
                    <img
                      src={`${IMG}/${j.img}.jpg`}
                      alt={`${j.title} — illustrative travel journal photography`}
                      loading="lazy"
                      className={`w-full object-cover ${wide ? 'aspect-[16/10] md:absolute md:inset-0 md:h-full md:aspect-auto' : 'aspect-[16/9]'}`}
                    />
                    <span className="absolute left-3.5 top-3.5 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                      {j.category}
                    </span>
                  </div>

                  <div className={`flex flex-1 flex-col p-6 ${wide ? 'sm:p-8' : ''}`}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold ik-muted">
                      <span>{j.date}</span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" /> {j.readTime}
                      </span>
                    </div>
                    <h2 className={`ik-display mt-2 leading-[1.03] tracking-[-0.015em] ${wide ? 'text-[2rem] sm:text-[2.5rem]' : 'text-[1.7rem]'}`}>
                      {j.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed ik-muted">{j.excerpt}</p>

                    {isOpen && (
                      <div className="mt-5 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm leading-relaxed">
                        {j.body.map((para) => (
                          <p key={para.slice(0, 40)}>{para}</p>
                        ))}
                        <div className="flex items-start gap-3 border-l-2 border-[var(--ik-accent)] bg-[var(--ik-surface-2)] px-4 py-3" style={{ borderRadius: '0 var(--ik-radius) var(--ik-radius) 0' }}>
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                          <p className="text-sm font-medium italic leading-relaxed">{j.takeaway}</p>
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--ik-line)] pt-4">
                      <button
                        type="button"
                        onClick={() => setOpenSlug(isOpen ? null : j.slug)}
                        aria-expanded={isOpen}
                        className={`ik-btn ik-btn-sm ${isOpen ? 'ik-btn-outline' : ''}`}
                      >
                        {isOpen ? 'Close note' : 'Read note'}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <Link to="/travel/destinations" className="ik-link text-xs">
                        Find a destination <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center" style={{ borderRadius: 'var(--ik-radius)' }}>
            <h2 className="ik-display text-3xl">No field notes in this theme</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Try another theme, or read all six fictional journal entries.</p>
            <button type="button" onClick={() => selectCat('All')} className="ik-btn mt-6">Show All Notes</button>
          </div>
        )}

        <div
          className="mt-10 flex flex-col items-start justify-between gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ borderRadius: 'var(--ik-radius)' }}
        >
          <div>
            <p className="ik-eyebrow">Editor&rsquo;s note · Demo journal</p>
            <h2 className="ik-display mt-2 text-[1.9rem] leading-none tracking-[-0.015em] sm:text-[2.2rem]">
              Written for a fictional studio, in a real notebook voice.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed ik-muted">
              All six entries are sample writing created for KH Digital Showroom. Places are real, but every route,
              date, price and tip described here is illustrative and not travel advice.
            </p>
          </div>
          <Link to="/travel/packages" className="ik-btn shrink-0">
            Browse Packages <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="ik-wrap pb-14">
        <DemoNotice>
          Horizon Trails&rsquo; journal is fictional demonstration content. Field notes, tips and descriptions are
          invented for this showcase and should not be used as real travel guidance.
        </DemoNotice>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function TravelAbout() {
  const planningSteps = [
    {
      no: '01',
      icon: <Compass className="h-5 w-5" aria-hidden="true" />,
      title: 'Pick a horizon',
      text: 'Browse ten sample destinations, filter by region and read what a place feels like before checking which demo package covers it.',
    },
    {
      no: '02',
      icon: <CalendarDays className="h-5 w-5" aria-hidden="true" />,
      title: 'Open the itinerary',
      text: 'Every package expands day by day, so you can see the pace of the trip before deciding whether it suits your travel party.',
    },
    {
      no: '03',
      icon: <Users className="h-5 w-5" aria-hidden="true" />,
      title: 'Preview the cost',
      text: 'Set the number of travellers to see an illustrative total for the whole group — simple arithmetic, clearly labelled as demo data.',
    },
    {
      no: '04',
      icon: <MessageSquare className="h-5 w-5" aria-hidden="true" />,
      title: 'Talk it through',
      text: 'Send a prepared demo message on WhatsApp or through the validated form — or ask us to build a website for your real travel business.',
    },
  ];

  return (
    <div>
      <SubPageHeader
        eyebrow="About Horizon Trails · Fictional travel studio"
        title="Travel, edited down to what matters."
        lead="Horizon Trails is a fictional travel studio concept created for KH Digital Showroom — a study in how deep forest green, warm sand, terracotta and a serif voice can make a travel website feel like an unhurried journey."
      />

      <section className="ik-wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="relative col-span-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/hiker.jpg`}
                alt="Illustrative hiker pausing on a mountain trail above the clouds"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                Illustrative frame
              </span>
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-12">
              <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/flatlay.jpg`}
                  alt="Illustrative flat lay of a travel notebook, camera and map"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="ik-display text-4xl leading-none tabular-nums">10</p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Sample destinations</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.02em] sm:text-[3.1rem]">
            Fewer pins on the map, <span className="italic text-[var(--ik-accent-text)]">more time in each.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Horizon Trails began, in this concept, from a small frustration: travel websites that try to sell
            everything at once. So this one behaves differently. It shows ten places it knows well, eight itineraries
            it can explain day by day, and a handful of field notes — then it gets out of the way.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            Visually, the design borrows from old field guides and railway posters: Fraunces for the headline voice,
            DM Sans for clear practical detail, deep forest green for the shaded valleys, terracotta for the road and
            warm sand for all the space in between.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-4">
            {[
              ['10', 'Destinations'],
              ['08', 'Demo packages'],
              ['06', 'Journal notes'],
              ['04', 'Slow values'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-[2.2rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/travel/destinations" className="ik-btn">
              Explore Destinations <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/travel/contact" className="ik-btn ik-btn-outline">Contact the Studio</Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">What we stand for (in this demo)</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.9rem]">
              Four habits of a <span className="italic text-[var(--ik-accent-text)]">slow journey.</span>
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <article
                key={v.no}
                className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <span className="ik-display text-4xl leading-none tabular-nums text-[var(--ik-accent-2)]">{v.no}</span>
                <h3 className="ik-display mt-5 text-[1.65rem] leading-none tracking-[-0.015em]">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Planning steps */}
      <section className="ik-wrap py-16 md:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">How planning works here</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.9rem]">
              Four gentle steps, <span className="italic text-[var(--ik-accent-text)]">no hard sell.</span>
            </h2>
          </div>
          <Link to="/travel/packages" className="ik-btn ik-btn-outline shrink-0">
            Try It With a Package <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {planningSteps.map((s) => (
            <article
              key={s.no}
              className="flex flex-col border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {s.icon}
                </span>
                <span className="ik-display text-3xl leading-none tabular-nums text-[var(--ik-accent-2)]">{s.no}</span>
              </div>
              <h3 className="ik-display mt-5 text-[1.6rem] leading-none tracking-[-0.015em]">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed ik-muted">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Decorative postcards + data note */}
      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">The moodboard</p>
            <h2 className="ik-display mt-3 text-[2.2rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.6rem]">
              Postcards from <span className="italic text-[var(--ik-accent-text)]">the cutting-room floor.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed ik-muted">
              A few extra illustrative stock photographs used purely for atmosphere across the studio pages.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { img: 'santorini', cap: 'Coastal whites & blue' },
              { img: 'taj', cap: 'Monument at first light' },
              { img: 'thailand', cap: 'Temple roofs & heat haze' },
              { img: 'flatlay', cap: 'Notebook, camera, map' },
            ].map((p) => (
              <figure key={p.img} className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/${p.img}.jpg`}
                  alt={`${p.cap} — illustrative stock photography`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-[11px] font-semibold ik-muted">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed ik-muted">
            These decorative images are illustrative stock photography. Some show places outside the ten demo
            destinations and are not used to claim any route, package or destination above.
          </p>

          <div className="mt-12 grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12" style={{ borderRadius: 'var(--ik-radius)' }}>
            <div className="relative min-h-[220px] lg:col-span-5">
              <img
                src={`${IMG}/lake.jpg`}
                alt="Illustrative turquoise mountain lake"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-10 lg:col-span-7">
              <p className="ik-eyebrow">Imagery &amp; data note</p>
              <h2 className="ik-display mt-2 text-[2rem] leading-[1.02] tracking-[-0.015em] sm:text-[2.5rem]">
                This is a demonstration, not a travel agency.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted">
                Horizon Trails, its destinations, packages, prices, itineraries, journal entries and quotes are
                fictional sample content created for KH Digital Showroom. Photographs are illustrative stock imagery
                and may show places outside the destinations listed. No real tour, booking, flight, hotel, transport,
                price or availability is represented anywhere on this site.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/travel/packages" className="ik-btn ik-btn-outline">See Demo Packages</Link>
                <Link to="/travel/contact" className="ik-btn ik-btn-outline">Contact the Desk</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function TravelContact() {
  const [searchParams] = useSearchParams();
  const pkgParam = searchParams.get('package');
  const prefillPackage = PACKAGES.find((p) => p.slug === pkgParam)?.name ?? 'Not sure yet';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Tour package enquiry (demo)');
  const [pkg, setPkg] = useState(prefillPackage);
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr('Please enter your name.');
    if (!isValidPakistaniPhone(phone)) return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    setErr('');
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setName('');
    setPhone('');
    setTopic('Tour package enquiry (demo)');
    setPkg('Not sure yet');
    setMessage('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `HORIZON TRAILS (${topic}${pkg !== 'Not sure yet' ? ` · ${pkg}` : ''}${message.trim() ? `: ${message.slice(0, 90)}` : ''})`,
    'Travel & Tourism',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Travel desk (demo)"
        title="Tell us where you&rsquo;d like to wander."
        lead="Ask about a sample destination or package, share a route idea for this fictional studio — or start a conversation about building a real website for your travel business. This form is a demonstration: nothing is sent, stored or booked."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a
            href={BUSINESS_CONTACT.phoneHref}
            className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>

          <a
            href={BUSINESS_CONTACT.emailHref}
            className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>

          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Travel desk hours (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Saturday · 10:00 AM – 7:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Trail House · Islamabad (fictional, no real address)
            </p>
            <div className="mt-5 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/hero.jpg`}
                alt="Illustrative mountain horizon above a sea of clouds"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Demo content only. For a real travel website or project enquiry, please reach the KH Digital Showroom
              desk directly.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div
              className="flex h-full flex-col justify-center border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[0.98] tracking-[-0.02em] sm:text-4xl">
                Thank you, {name.trim().split(' ')[0]}.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample note about <strong className="text-[var(--ik-ink)]">{topic}</strong> is
                ready if you would like to continue on WhatsApp — about this fictional studio or a real travel website.
              </p>
              {message.trim() && (
                <p className="mt-4 border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted" style={{ borderRadius: 'var(--ik-radius)' }}>
                  “{message}”
                </p>
              )}
              <dl className="mt-6 grid gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-4 text-sm sm:grid-cols-2" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Topic</dt>
                  <dd className="mt-0.5 font-semibold">{topic}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Package of interest</dt>
                  <dd className="mt-0.5 font-semibold">{pkg}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Contact number</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums">{phone}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Status</dt>
                  <dd className="mt-0.5 font-semibold">Demo only · not sent</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Write Another</button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">
                Demo only — no enquiry, booking request or message is transmitted, stored or acted upon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <p className="ik-eyebrow">Trip enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-[2.1rem] leading-[1.02] tracking-[-0.015em] sm:text-[2.5rem]">
                Start with a few details.
              </h2>
              <p className="mt-2 text-sm leading-relaxed ik-muted">
                Demonstration only — nothing is transmitted, stored or booked. Fields marked * are validated for this
                preview.
              </p>

              {err && (
                <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {err}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="trv-name" className="ik-label">Your name *</label>
                  <input
                    id="trv-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Mahnoor Ali"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="trv-phone" className="ik-label">Pakistani mobile *</label>
                  <input
                    id="trv-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XXXXXXXXX"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="trv-topic" className="ik-label">I&rsquo;m writing about</label>
                  <select id="trv-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                    {[
                      'Tour package enquiry (demo)',
                      'Custom route idea (demo)',
                      'Destination question',
                      'Journal / general hello',
                      'Build a website like this',
                      'Something else',
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="trv-pkg" className="ik-label">Package of interest</label>
                  <select id="trv-pkg" value={pkg} onChange={(e) => setPkg(e.target.value)} className="ik-input">
                    <option>Not sure yet</option>
                    {PACKAGES.map((p) => (
                      <option key={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="trv-msg" className="ik-label">Message (optional)</label>
                  <textarea
                    id="trv-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred month, travel party, pace, questions about an itinerary — or your project..."
                    className="ik-input resize-y"
                  />
                </div>
              </div>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Message
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — nothing is transmitted, stored or booked. The final step prepares a demo note for
                WhatsApp.
              </p>
            </form>
          )}
        </div>
      </section>

      <div className="ik-wrap pb-10">
        <DemoNotice>
          Horizon Trails is a fictional travel demonstration inside KH Digital Showroom. No real tour, booking, flight,
          hotel, price or availability is represented, and no enquiry submitted here is sent or stored.
        </DemoNotice>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function TravelIndustryRoute() {
  return (
    <IndustryShell brandId="travel" brandName="HORIZON TRAILS" categoryName="Travel & Tourism">
      <TravelHeader />
      <main>
        <Routes>
          <Route index element={<TravelHome />} />
          <Route path="destinations" element={<TravelDestinations />} />
          <Route path="destinations/:slug" element={<TravelDestinationDetail />} />
          <Route path="packages" element={<TravelPackages />} />
          <Route path="packages/:slug" element={<TravelPackageDetail />} />
          <Route path="journal" element={<TravelJournal />} />
          <Route path="about" element={<TravelAbout />} />
          <Route path="contact" element={<TravelContact />} />
          <Route
            path="*"
            element={
              <div className="ik-wrap py-24 text-center">
                <p className="ik-eyebrow justify-center">404</p>
                <h1 className="ik-display mt-3 text-5xl tracking-[-0.02em]">Page not found</h1>
                <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That page is not part of the Horizon Trails demo.</p>
                <Link to="/travel" className="ik-btn mt-7">Back to Horizon Trails</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <TravelFooter />
    </IndustryShell>
  );
}
