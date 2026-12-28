import type { SiteConfig } from '../types';
import { P, img, wa } from './helpers';

const I = (n: string) => img('industrial', n);

/**
 * INDUSTRIAL, ELECTRICAL & SOLAR — flagship (16th category)
 * Qila Industries: a family-owned industrial group uniting mechanical works,
 * electrical systems, utility solar and precision hardware. Built on the same
 * engine as the 64 concepts, but registered separately from ALL_SITES so it
 * stands as the category's 5th (flagship) website rather than a concept.
 */
export const INDUSTRIAL_FLAGSHIP: SiteConfig[] = [
  {
    slug: 'qila-industries',
    category: 'industrial',
    variant: 5,
    brand: 'Qila Industries',
    tagline: 'A Pakistani industrial house uniting heavy engineering, power systems, solar energy and precision hardware.',
    about:
      'Founded in Lahore in 1978, Qila Industries is a family-owned industrial group delivering mechanical works, electrical systems, utility-scale solar and precision hardware under one roof — with a single standard of finish across all four.',
    house: 'deco',
    cursor: true,
    smooth: true,
    defaultTheme: 'dark',
    light: P('#F4EFE3', '#0F1F1A', '#8A6A24'),
    dark: P('#08120F', '#F1E9D8', '#D4AF5E', '#08120F'),
    display: 'Limelight',
    body: 'Jost',
    services: ['Heavy mechanical works', 'Power & electrical systems', 'Utility-scale solar', 'Precision hardware', 'Turnkey EPC contracts'],
    navCta: { label: 'Request a consultation', href: '#s-8' },
    hero: {
      kind: 'slider',
      eyebrow: 'Qila Industries · Lahore · Since 1978',
      title: ['Four disciplines.', 'One *standard.*', 'Built to outlast.'],
      lead:
        'For nearly five decades Qila Industries has built the quiet machinery behind Pakistan’s growth: the cranes that lift, the switchgear that protects, the solar farms that power and the hardware that holds it all together.',
      images: [I('robot-line'), I('powerlines'), I('solar-rooftop'), I('warehouse-bins')],
      caption: 'Mechanical · Electrical · Solar · Hardware · Est. 1978',
      ctas: [
        { label: 'Explore our divisions', href: '#s-2' },
        { label: 'Request a consultation', href: '#s-8' },
      ],
      stats: [
        { v: '1978', l: 'Founded in Lahore' },
        { v: '4', l: 'Divisions under one roof' },
        { v: '1,200+', l: 'People across Pakistan' },
      ],
      slides: [
        {
          tag: '01 · Mechanical',
          title: 'Heavy *engineering*',
          text: 'Foundry, fabrication and precision machining for cement, sugar and power plants across the country.',
        },
        {
          tag: '02 · Electrical',
          title: 'Power, *uninterrupted*',
          text: 'Switchgear, substations and automation engineered and commissioned by our own certified engineers.',
        },
        {
          tag: '03 · Solar',
          title: 'Energy from *first light*',
          text: 'Utility-scale and rooftop solar systems designed for twenty-five years of quiet, dependable yield.',
        },
        {
          tag: '04 · Hardware',
          title: 'Details that *hold*',
          text: 'Precision hardware, structural fixings and workshop tools supplied to the trade from our Karachi house.',
        },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The House',
        eyebrow: 'The house',
        title: 'A fort is only as strong as its *foundations.*',
        lead:
          'Qila means fort. Our grandfather chose the name in 1978 for a small foundry on Brandreth Road, and it still describes how we build: four divisions, each strong enough to stand alone, joined so that a client can hand us a site and receive a finished, tested, documented plant.',
        img: I('plant'),
        layout: 'wide',
        bullets: [
          'Four divisions share one engineering standards board, one safety culture and one project director for every client.',
          'In-house foundry, panel shop, solar EPC crews and hardware warehouse keep quality and timelines under our control.',
          'Every project is handed over with full test dossiers, as-built drawings and a named aftercare manager.',
        ],
        cta: { label: 'See the four divisions', href: '#s-2' },
        note: 'Established 1978 | Four divisions | 1,200+ people across Pakistan',
      },
      {
        kind: 'collection',
        nav: 'Divisions',
        eyebrow: 'Divisions & signature packages',
        title: 'Four houses under *one* roof.',
        lead:
          'Each division is a specialist in its own right, and each can be appointed alone or as part of a turnkey contract. Add the divisions that match your brief to your enquiry and our corporate desk will arrange a discovery session.',
        layout: 'feature',
        items: [
          { id: 'qil-01', name: 'Qila Mechanical — Plant & Fabrication', meta: 'Fabrication, machining & shutdown works · from', price: 2500000, img: I('robot-line'), tag: 'Mechanical' },
          { id: 'qil-02', name: 'Qila Electrical — Power & Automation', meta: 'Switchgear, substations & BMS · from', price: 3200000, img: I('powerlines'), tag: 'Electrical' },
          { id: 'qil-03', name: 'Qila Solar — Utility & Rooftop EPC', meta: '1 MW and above solar parks · from', price: 48000000, img: I('solar-rooftop'), tag: 'Solar' },
          { id: 'qil-04', name: 'Qila Hardware — Trade Supply', meta: 'Architectural fittings, fixings & site consumables · from', price: 450000, img: I('warehouse-bins'), tag: 'Hardware' },
          { id: 'qil-05', name: 'Qila Care — Annual Maintenance', meta: 'Integrated mechanical, electrical & solar AMC · from', price: 1800000, img: I('control-panel'), tag: 'Aftercare' },
        ],
        note: 'Demo prices in PKR; project values depend on scope, site and specification. All packages are fictional examples.',
        cta: { label: 'Discuss a multi-division brief', href: wa('Assalam o Alaikum Qila Industries, I would like to discuss a project across one or more divisions.') },
      },
      {
        kind: 'features',
        nav: 'Our Standard',
        eyebrow: 'One standard',
        title: 'The Qila *standard.*',
        layout: 'pillars',
        features: [
          { icon: 'shield', title: 'Engineered, never assembled', text: 'Every design is checked by a chartered engineer and every component is traceable to its mill certificate or type test.' },
          { icon: 'award', title: 'Five decades, one family', text: 'Second and third-generation leadership, with the same founding promise: a quoted date is a commitment, not an estimate.' },
          { icon: 'globe', title: 'Nationwide aftercare', text: 'Service teams in Lahore, Karachi, Faisalabad and Islamabad respond round the clock, with critical spares stocked locally.' },
          { icon: 'leaf', title: 'Building for the next fifty years', text: 'From waste-heat recovery to utility-scale solar, every division is measured on efficiency and emissions as well as output.' },
        ],
      },
      {
        kind: 'showcase',
        nav: 'Landmarks',
        eyebrow: 'Selected landmarks',
        title: 'Projects that *hold* their ground.',
        layout: 'flip',
        rows: [
          {
            title: 'A 12 MW captive solar park in Bahawalpur',
            text: 'Qila Solar engineered and built the array, Qila Electrical delivered the grid interface and Qila Mechanical fabricated the mounting structures — energised in eleven months.',
            img: I('solar-rooftop'),
            tag: 'Solar',
          },
          {
            title: 'Cement line upgrade near Dera Ghazi Khan',
            text: 'Qila Mechanical replaced a 140-tonne cooler frame and associated ducting during a 21-day shutdown, finishing two days early.',
            img: I('plant'),
            tag: 'Mechanical',
          },
          {
            title: 'Grid interface for a textile estate in Faisalabad',
            text: 'A complete 11 kV switching station with protection relays, SCADA and a thermographic baseline delivered by Qila Electrical.',
            img: I('powerlines'),
            tag: 'Electrical',
          },
        ],
        cta: { label: 'Request our project portfolio', href: '#s-8' },
      },
      {
        kind: 'gallery',
        eyebrow: 'The Qila portfolio',
        title: 'Four disciplines, *one* signature.',
        layout: 'masonry',
        imgs: [I('robot-line'), I('solar-aerial'), I('control-panel'), I('warehouse-bins'), I('weld-close'), I('wind-sunset')],
        note: 'Selected frames from Qila mechanical, solar, electrical and hardware projects.',
      },
      {
        kind: 'testimonials',
        eyebrow: 'In their words',
        title: 'Why boards keep *coming back.*',
        layout: 'editorial',
        quotes: [
          { quote: 'Handing Qila a site means one director, one schedule and one standard from foundation to switch-on. They have delivered three plants for us without a missed date.', name: 'Shahid Anwar', role: 'Chairman, textile group in Faisalabad' },
          { quote: 'Their solar and electrical teams share drawings and hold joint reviews. We have never had to referee between contractors on a Qila project.', name: 'Rabia Hassan', role: 'Projects Director, energy developer in Karachi' },
          { quote: 'Even their hardware division behaves like a partner. Our maintenance stores stay stocked with the exact grades our engineers specify.', name: 'Colonel (R) Javed Iqbal', role: 'Head of Operations, industrial estate in Rawalpindi' },
        ],
      },
      {
        kind: 'process',
        eyebrow: 'Working with Qila',
        title: 'From first conversation to *fiftieth* year.',
        layout: 'timeline',
        steps: [
          { title: 'Discovery & site walk', text: 'A division director visits your site with our engineers to understand operations, constraints and the outcome you are measured on.' },
          { title: 'Integrated proposal', text: 'You receive one proposal drawn across all relevant divisions — scope, specification, programme and a single guaranteed price.' },
          { title: 'Execution under one director', text: 'A named project director runs the schedule across divisions with weekly reporting, one safety regime and one quality file.' },
          { title: 'Testing, handover & aftercare', text: 'Commissioning data, as-builts and training are handed over together, and a Qila Care manager stays accountable for the first year.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Consultation',
        eyebrow: 'Request a consultation',
        title: 'Let us build what *outlasts* us.',
        lead: 'Share a few lines about your site, timeline and which divisions you need. Our corporate desk will arrange a consultation at your office or ours within three working days.',
        bullets: ['Qila House, 24-A, Gulberg III, Lahore', 'Mon – Sat · 9:00 AM – 6:00 PM'],
        note: 'Fictional concept industrial group — demo content, prices in PKR.',
      },
    ],
    cart: {
      style: 'panel',
      label: 'Enquiry',
      note: 'Demo enquiry — your selected divisions open in WhatsApp so our corporate desk can arrange a consultation.',
    },
    footer: {
      blurb: 'A family-owned Pakistani industrial house uniting mechanical works, electrical systems, solar energy and precision hardware under one standard since 1978.',
      note: 'Fictional concept industrial group — demo content, prices in PKR.',
    },
  },
];
