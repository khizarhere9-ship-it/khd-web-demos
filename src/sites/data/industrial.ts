import type { SiteConfig } from '../types';
import { P, img, wa } from './helpers';

const I = (n: string) => img('industrial', n);

/** INDUSTRIAL, ELECTRICAL & SOLAR — 4 concept directions (+ QILA INDUSTRIES flagship = 5) */
export const INDUSTRIAL_SITES: SiteConfig[] = [
  /* ─────────────────────────────────────────────────────────────
     01 · AAHANG HEAVY INDUSTRIES — steel, machining & plant works (Brut)
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'aahang-heavy',
    category: 'industrial',
    variant: 1,
    brand: 'Aahang Heavy Industries',
    tagline: 'Precision steel fabrication, CNC machining and plant engineering forged for Pakistan’s heavy industry.',
    about:
      'A Lahore works founded in 1984, cutting, machining and welding structural steel, process piping, pressure vessels and machine parts for cement, sugar, textile and energy plants across Pakistan.',
    house: 'brut',
    defaultTheme: 'dark',
    light: P('#ECE8E1', '#141619', '#B4451C'),
    dark: P('#0E1012', '#F0EBE1', '#E8703A', '#0E1012'),
    display: 'Archivo Black',
    body: 'Red Hat Text',
    services: ['Structural steel fabrication', 'CNC machining & turning', 'Process piping & pressure vessels', 'Plant shutdown maintenance', 'Industrial shed erection'],
    navCta: { label: 'Request a quote', href: '#s-8' },
    hero: {
      kind: 'poster',
      eyebrow: 'Aahang Heavy Industries · Kot Lakhpat, Lahore',
      title: ['Steel that', '*holds*', 'the load.'],
      lead:
        'For four decades our Kot Lakhpat works has cut, machined and welded the parts that keep Pakistani factories running — from 40-tonne crane girders to tolerance-tight CNC spindles, delivered on the day we promise.',
      images: [I('welder'), I('forge-sparks')],
      caption: 'Kot Lakhpat Works, Lahore · Since 1984',
      ctas: [
        { label: 'See our capabilities', href: '#s-2' },
        { label: 'Send drawings for a quote', href: wa('Assalam o Alaikum Aahang Heavy Industries, I would like a quotation for a fabrication or machining job.') },
      ],
      stats: [
        { v: '40', l: 'Years at the works' },
        { v: '18,500', l: 'Tonnes fabricated' },
        { v: '140', l: 'Craftsmen on the floor' },
        { v: '72 hr', l: 'Typical quote turnaround' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The Works',
        eyebrow: 'Since 1984',
        title: 'A foundry raised on *deadlines.*',
        lead:
          'Aahang began as a two-furnace foundry behind Railway Road and grew into a six-acre works with its own fabrication bays, CNC shop and heat-treatment line. What has not changed is the habit that built it: take the drawing, promise a date, and beat it.',
        img: I('robot-line'),
        layout: 'right',
        bullets: [
          'Every plate and section is traceable to its mill certificate before it reaches the shop floor.',
          'In-house stress relieving and heat treatment mean no job waits on an outside vendor.',
          'A dedicated planning desk gives you one contact from drawing approval to dispatch.',
        ],
        cta: { label: 'Browse what we make', href: '#s-2' },
        note: 'Since 1984 | 140 craftsmen | Six-acre works in Lahore',
      },
      {
        kind: 'collection',
        nav: 'Capabilities',
        eyebrow: 'Capabilities & indicative rates',
        title: 'Send us a *drawing.*',
        lead:
          'These are the jobs our bays run every week. Add what you need to your RFQ list and our estimating desk will reply with a firm price, lead time and material breakdown.',
        layout: 'list',
        items: [
          { id: 'ahn-01', name: 'Structural Steel Fabrication', meta: 'Per tonne · girders, trusses & crane beams', price: 385000, img: I('weld-close'), tag: 'Fabrication' },
          { id: 'ahn-02', name: 'CNC Machined Components', meta: 'Per batch · turning, milling & boring to 2 m', price: 265000, img: I('engine-detail'), tag: 'Machining' },
          { id: 'ahn-03', name: 'Process Piping Spools', meta: 'Per lot · carbon & stainless steel, TIG welded', price: 540000, img: I('steel-pipes'), tag: 'Piping' },
          { id: 'ahn-04', name: 'Pressure Vessel Fabrication', meta: 'Per unit · up to 40 bar, hydro-tested & certified', price: 1850000, img: I('plant'), tag: 'Vessels' },
          { id: 'ahn-05', name: 'Plant Shutdown Crew', meta: 'Per day · 12-man mechanical crew with rigging', price: 420000, img: I('robot-line'), tag: 'Maintenance' },
        ],
        note: 'Indicative demo rates in PKR. Every firm quotation follows a drawing review and site survey.',
        cta: { label: 'Send a drawing for pricing', href: wa('Assalam o Alaikum Aahang Heavy Industries, I would like to send a drawing for a fabrication quotation.') },
      },
      {
        kind: 'showcase',
        nav: 'Projects',
        eyebrow: 'Recent work',
        title: 'Heavy jobs, *handled.*',
        layout: 'stack',
        rows: [
          {
            title: 'Process piping for a dairy plant',
            text: 'Fourteen stainless spools, prefabricated and TIG-welded in our bay, then installed over one weekend so the pasteuriser line never lost a shift.',
            img: I('steel-pipes'),
            tag: 'Piping',
          },
          {
            title: 'Robot cell guarding for a tractor line',
            text: 'Thirty-two tonnes of folded plate, mesh and safety gates fabricated and powder-coated to the integrator’s tolerances within five weeks.',
            img: I('robot-line'),
            tag: 'Fabrication',
          },
          {
            title: 'Turnaround at a Port Qasim process plant',
            text: 'A 60-strong crew, working round the clock for nine days, replaced a heat-exchanger bundle and repiped two headers ahead of restart.',
            img: I('plant'),
            tag: 'Shutdown',
          },
        ],
        cta: { label: 'Discuss a similar job', href: '#s-8' },
      },
      {
        kind: 'features',
        nav: 'Why Aahang',
        eyebrow: 'Why Aahang',
        title: 'Old-school craft. *Modern* discipline.',
        layout: 'cards',
        features: [
          { icon: 'flame', title: 'Foundry in the back yard', text: 'Casting, stress relieving and heat treatment happen under our own roof, so nothing waits in a queue at another workshop.' },
          { icon: 'layers', title: 'Material you can trace', text: 'Every plate, pipe and forging carries its mill certificate into the final dossier we hand over with the job.' },
          { icon: 'clock', title: 'Dates we actually keep', text: 'Planning is done on the shop floor, not in a spreadsheet. If we promise four weeks, the steel is usually loaded in three.' },
          { icon: 'shield', title: 'Welds that pass inspection', text: 'Our welders hold ASME IX and ISO 9606 qualifications, with ultrasonic and dye-penetrant testing on request.' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'On the floor',
        title: 'Sparks, steel and *swarf.*',
        layout: 'strip',
        imgs: [I('weld-close'), I('forge-sparks'), I('steel-pipes'), I('engine-detail'), I('plant'), I('welder')],
        note: 'A normal week inside the Kot Lakhpat works.',
      },
      {
        kind: 'testimonials',
        eyebrow: 'From the plant floor',
        title: 'What engineers say *after* the restart.',
        layout: 'cards',
        quotes: [
          { quote: 'Aahang rebuilt our kiln support frame in eleven days while the line kept running. The welds were cleaner than the drawings asked for.', name: 'Engr. Tariq Mahmood', role: 'Plant Director, cement works near Chakwal' },
          { quote: 'We sent them a worn-out gearbox shaft on a Tuesday and had a reverse-engineered replacement on Friday morning. That is unheard of here.', name: 'Sobia Rauf', role: 'Maintenance Manager, sugar mill in Faisalabad' },
          { quote: 'Three shutdowns with Aahang and not one slipped past the restart date. Their crew reads drawings properly and asks before guessing.', name: 'Hasan Raza', role: 'Projects Lead, process plant at Port Qasim' },
        ],
      },
      {
        kind: 'faq',
        eyebrow: 'Before you send a drawing',
        title: 'Lead times, tolerances and *terms*',
        layout: 'split',
        faqs: [
          { q: 'What information do you need for a quotation?', a: 'A PDF or DWG drawing, the material grade, quantity and delivery city are enough to start. If the part is worn rather than drawn, send photographs and key dimensions and our team can reverse-engineer it.' },
          { q: 'How long do fabrication jobs usually take?', a: 'Standard structural and piping work runs three to six weeks depending on tonnage and material availability. Shutdown and breakdown jobs are priced with a round-the-clock schedule and a named site supervisor.' },
          { q: 'What tolerances can you hold?', a: 'Our CNC shop machines to plus or minus 0.05 mm on turning and 0.1 mm on milling. Fabricated assemblies follow ISO 13920 class B unless your drawing specifies something tighter.' },
          { q: 'What are your payment terms?', a: 'Typically 40 percent with the purchase order, 50 percent on dispatch and 10 percent after installation or third-party inspection. Long-standing plant clients can be invoiced on credit where agreed in writing.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Request a Quote',
        eyebrow: 'Request a quote',
        title: 'Send the drawing. We will *price* it.',
        lead: 'Share your drawings, quantity and delivery date on WhatsApp. Our estimating desk replies within one working day with a firm rate, lead time and the name of the engineer who will run the job.',
        bullets: ['Aahang Heavy Industries, Plot 14-C, Kot Lakhpat Industrial Estate, Lahore', 'Mon – Sat · 8:00 AM – 6:00 PM · Night shift during shutdowns'],
        note: 'Fictional concept industrial company — demo content, rates in PKR.',
      },
    ],
    cart: {
      style: 'drawer',
      label: 'RFQ',
      note: 'Demo RFQ list — your selected jobs open in WhatsApp so our estimating desk can review drawings and confirm pricing.',
    },
    footer: {
      blurb: 'Steel fabrication, CNC machining and plant maintenance from a family-run Lahore works trusted by Pakistani industry since 1984.',
      note: 'Fictional concept industrial company — demo content, rates in PKR.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     02 · AFTAB ENERGY — luxury solar atelier (Lumen)
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'aftab-energy',
    category: 'industrial',
    variant: 2,
    brand: 'Aftab Energy',
    tagline: 'Luxury solar architecture for homes, farms and factories — engineered to turn sunlight into quiet savings.',
    about:
      'A solar design-and-build atelier from Karachi and Lahore crafting rooftop arrays, tube-well systems and hybrid estates — engineered for twenty-five years of clean output and a considered roofline.',
    house: 'lumen',
    defaultTheme: 'light',
    light: P('#F7F1E4', '#16231D', '#A9711A'),
    dark: P('#0B1A16', '#F4ECDC', '#E8B341', '#0B1A16'),
    display: 'Instrument Serif',
    body: 'Jost',
    services: ['Rooftop solar design', 'Solar tube-well systems', 'Hybrid battery estates', 'Commercial solar parks', 'Monitoring & maintenance'],
    navCta: { label: 'Book a solar survey', href: '#s-9' },
    hero: {
      kind: 'frame',
      eyebrow: 'Aftab Energy · Karachi & Lahore',
      title: ['Sunlight,', 'quietly', '*engineered.*'],
      lead:
        'We design solar roofs that flatter your building as much as they lower your bill — high-efficiency panels, hidden cabling and battery-ready inverters, installed by our own in-house crews.',
      images: [I('solar-rooftop')],
      caption: 'Net-metering certified · 25-year performance warranty',
      ctas: [
        { label: 'Explore systems', href: '#s-2' },
        { label: 'Book a solar survey', href: '#s-9' },
      ],
      stats: [
        { v: '9.4 MW', l: 'Installed across Pakistan' },
        { v: '2,400+', l: 'Roofs and farms energised' },
        { v: '25 yr', l: 'Performance warranty' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The Atelier',
        eyebrow: 'The atelier',
        title: 'A solar array should *disappear* into the architecture.',
        lead:
          'Aftab Energy was founded by two power engineers who kept seeing beautiful homes dressed in tangled cables and tilted panels. We plan every array around the roof’s geometry, the sun’s path and the way you actually live — so the system looks like it was always meant to be there.',
        img: I('solar-rows'),
        layout: 'wide',
        bullets: [
          'A shading study and structural check come before any panel is ordered.',
          'Panels, rails and inverters are specified for twenty-five years of Karachi heat and monsoon rain.',
          'One project engineer stays with you from first survey to net-metering approval.',
        ],
        cta: { label: 'See our systems', href: '#s-2' },
        note: 'Founded 2014 | 2,400+ roofs | Karachi & Lahore ateliers',
      },
      {
        kind: 'collection',
        nav: 'Systems',
        eyebrow: 'Signature systems',
        title: 'Five ways to *harvest* the sun.',
        lead:
          'Each system is a complete turnkey package: panels, inverter, mounting, wiring, earthing and paperwork. Add the ones that suit your roof or farm to your solar quote and we will refine them after a survey.',
        layout: 'mosaic',
        items: [
          { id: 'aft-01', name: 'Aftab Home · 5 kW', meta: 'Rooftop array, hybrid inverter & smart meter', price: 745000, img: I('solar-rooftop'), tag: 'Home' },
          { id: 'aft-02', name: 'Aftab Villa · 15 kW', meta: 'Three-phase hybrid, battery-ready, 30 bifacial panels', price: 2150000, img: I('solar-rows'), tag: 'Villa' },
          { id: 'aft-03', name: 'Aftab Farm · 25 kW', meta: 'Solar tube-well drive for pumps up to 15 HP', price: 3250000, img: I('solar-field'), tag: 'Agriculture' },
          { id: 'aft-04', name: 'Aftab Estate · 100 kW', meta: 'Commercial rooftop or carport, about 142 MWh a year', price: 8900000, img: I('solar-aerial'), tag: 'Commercial' },
          { id: 'aft-05', name: 'Aftab Grove · 12 kW', meta: 'Elevated canopy for orchards and farmhouse lawns', price: 1690000, img: I('solar-pines'), tag: 'Country' },
        ],
        note: 'Demo prices in PKR for turnkey supply and installation. Final quotes follow a roof survey and load assessment.',
        cta: { label: 'Build my solar quote', href: wa('Assalam o Alaikum Aftab Energy, I would like a solar quotation for my home or farm.') },
      },
      {
        kind: 'showcase',
        nav: 'Method',
        eyebrow: 'The Aftab method',
        title: 'Laid out like *furniture.* Wired like a power station.',
        layout: 'rows',
        rows: [
          {
            title: 'A shading study before a single panel is ordered',
            text: 'We record the roof through a full day, model nearby trees and parapets, and place every panel where it earns its keep.',
            img: I('solar-field'),
            tag: 'Survey',
          },
          {
            title: 'Panels, hybrid inverters and concealed cable runs',
            text: 'Tier-1 bifacial panels, aluminium rails and UV-rated cable routed through the building fabric rather than stapled across the wall.',
            img: I('solar-rows'),
            tag: 'Engineering',
          },
          {
            title: 'Monitoring, cleaning and net-metering paperwork',
            text: 'You watch production on a phone app while our service desk files the net-metering application and schedules annual cleaning.',
            img: I('solar-aerial'),
            tag: 'Care',
          },
        ],
        cta: { label: 'Book a roof survey', href: '#s-9' },
      },
      {
        kind: 'features',
        nav: 'Why Aftab',
        eyebrow: 'Why Aftab',
        title: 'Quiet roofs. *Loud* results.',
        layout: 'pillars',
        features: [
          { icon: 'sun', title: 'Tier-1 bifacial panels', text: 'We fit authenticated Tier-1 modules with linear performance warranties, matched to hybrid inverters that keep working when the grid drops.' },
          { icon: 'shield', title: 'Waterproof mounting', text: 'Flashing and rail systems designed by our own engineers, with a written leak warranty on every roof we touch.' },
          { icon: 'zap', title: 'Hybrid-ready from day one', text: 'Every inverter we install is battery-ready, so adding storage later takes an afternoon rather than a rewiring.' },
          { icon: 'leaf', title: 'Cooler roofs, cleaner air', text: 'The array shades the slab beneath it, trimming summer cooling loads while every megawatt-hour displaces grid carbon.' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'From the rooftops',
        title: 'Golden hours, *kilowatt* by kilowatt.',
        layout: 'masonry',
        imgs: [I('solar-rows'), I('solar-meadow'), I('solar-pines'), I('wind-hills'), I('wind-sunset'), I('solar-field')],
        note: 'Rooftops, solar parks and hybrid wind-and-sun sites from our portfolio.',
      },
      {
        kind: 'process',
        eyebrow: 'From survey to switch-on',
        title: 'Four calm steps to *sunrise.*',
        layout: 'flow',
        steps: [
          { title: 'Site visit & load review', text: 'An engineer measures the roof, checks wiring and reads twelve months of bills to size the array honestly.' },
          { title: 'Design & written proposal', text: 'You receive a layout drawing, production estimate and itemised quote — no hidden civil or net-metering charges.' },
          { title: 'Installation in three to seven days', text: 'Our own crews mount, wire and commission the system, then clean the site before they leave.' },
          { title: 'Net metering & handover', text: 'We file the utility application, hand over warranty cards and set up monitoring on your phone.' },
        ],
      },
      {
        kind: 'testimonials',
        eyebrow: 'Homeowner notes',
        title: 'What our clients *tell* their neighbours.',
        layout: 'cards',
        quotes: [
          { quote: 'The array sits so neatly on our roof that guests think it came with the house. Our summer bill has dropped by nearly three-quarters.', name: 'Ayesha & Faraz Qureshi', role: 'Homeowners, DHA Phase VI, Karachi' },
          { quote: 'Aftab sized a 25 kW system for our tube-well and we have not run the diesel pump since March. The paperwork was handled without a single visit to the office.', name: 'Dr. Salman Yousuf', role: 'Farm owner, Sahiwal' },
          { quote: 'As facilities manager I care about downtime. Their team commissioned our rooftop in five days and the monitoring app has flagged every dip before we noticed.', name: 'Nida Ahmed', role: 'Facilities Manager, textile mill in Korangi' },
        ],
      },
      {
        kind: 'faq',
        eyebrow: 'Before you go solar',
        title: 'Bills, roofs and *cloudy* days',
        layout: 'split',
        faqs: [
          { q: 'How much of my bill can solar actually remove?', a: 'A well-sized rooftop system under net metering typically offsets 60 to 85 percent of a household’s annual consumption. We size the array from your last twelve bills rather than a sales target.' },
          { q: 'Will panels damage my roof or leak?', a: 'No. We survey the slab first, mount on sealed flashing or ballasted structures where appropriate, and back every penetration with a written leak warranty.' },
          { q: 'What happens on cloudy days or at night?', a: 'The hybrid inverter draws from the grid or your optional battery. Panels still produce 25 to 50 percent of rated output under light cloud, and battery storage can be added at any time.' },
          { q: 'How do I claim net metering?', a: 'We prepare the complete application for the utility with your load sanction, system single-line diagram and inverter certificates, and follow it through until the bi-directional meter is installed.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Book a Survey',
        eyebrow: 'Book a solar survey',
        title: 'Tell us where the sun *lands.*',
        lead: 'Share your city, roof type and average monthly bill. Our engineer will call to schedule a site survey and send a no-obligation design with production estimates within three working days.',
        bullets: ['Aftab Energy Studio, 12-C, Khayaban-e-Shamsheer, DHA Phase V, Karachi', 'Mon – Sat · 10:00 AM – 7:00 PM'],
        note: 'Fictional concept solar company — demo content, prices in PKR.',
      },
    ],
    cart: {
      style: 'tray',
      label: 'Solar Quote',
      note: 'Demo solar quote — your chosen systems open in WhatsApp so our engineers can prepare a roof-specific proposal.',
    },
    footer: {
      blurb: 'Turnkey rooftop, farm and commercial solar systems designed, installed and maintained by our own engineers in Karachi and Lahore.',
      note: 'Fictional concept solar company — demo content, prices in PKR.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     03 · ARCLINE ELECTRICAL — switchgear, substations & automation (Tech)
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'arcline-electrical',
    category: 'industrial',
    variant: 3,
    brand: 'Arcline Electrical',
    tagline: 'Industrial switchgear, building automation and backup power engineered for zero-downtime factories.',
    about:
      'An electrical engineering contractor in Faisalabad and Karachi building LT panels, 11 kV substations, BMS and UPS rooms for textile mills, hospitals and high-rise towers — tested, documented and commissioned on schedule.',
    house: 'tech',
    defaultTheme: 'dark',
    light: P('#F0F2F0', '#0D1514', '#0B7D74'),
    dark: P('#07100F', '#E7F1EE', '#43E0C4', '#07100F'),
    display: 'Tomorrow',
    body: 'Urbanist',
    services: ['LT switchgear & panels', '11 kV substations', 'Factory wiring & retrofits', 'Building automation & BMS', 'UPS & backup power rooms'],
    navCta: { label: 'Request a site audit', href: '#s-9' },
    hero: {
      kind: 'type',
      eyebrow: 'Arcline Electrical · Faisalabad & Karachi',
      title: ['Power that', 'never *blinks.*'],
      lead:
        'From a single distribution board to a complete 11 kV substation, we engineer, build and commission electrical systems that keep production lines moving and towers lit through the hottest afternoon of the year.',
      images: [I('control-panel'), I('powerlines'), I('circuit')],
      caption: 'Load studies · Panel building · Commissioning · Annual maintenance',
      ctas: [
        { label: 'See systems & rates', href: '#s-2' },
        { label: 'Book a site audit', href: '#s-9' },
      ],
      stats: [
        { v: '310+', l: 'Panels built & tested' },
        { v: '14', l: 'Years in the field' },
        { v: '99.98%', l: 'Uptime across AMC clients' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The Practice',
        eyebrow: 'Engineering first',
        title: 'We do not just wire buildings. We *future-proof* them.',
        lead:
          'Arcline started in a two-room panel workshop on Susan Road and now runs a 20,000 square foot fabrication facility with its own test bay. We stay small enough that a director signs off on every single-line diagram, and big enough to deliver a substation from scratch.',
        img: I('engineering-lab'),
        layout: 'left',
        bullets: [
          'Load studies, single-line diagrams and short-circuit calculations come before any equipment is ordered.',
          'Panels are assembled, wired and factory-tested in our own workshop.',
          'Every handover folder includes as-built drawings, test sheets and relay settings.',
        ],
        cta: { label: 'Explore our systems', href: '#s-2' },
        note: 'Since 2012 | 46 engineers & technicians | 310+ panels delivered',
      },
      {
        kind: 'collection',
        nav: 'Systems',
        eyebrow: 'Systems & packages',
        title: 'Built, tested and *signed off.*',
        lead:
          'Choose a package to add to your work order. Our engineers will review your load list and existing drawings, then issue a fixed scope with a commissioning date.',
        layout: 'grid',
        items: [
          { id: 'arc-01', name: 'LT Switchgear Panel', meta: '630–3200 A · ACB, MCCB & digital metering', price: 685000, img: I('control-panel'), tag: 'Panels' },
          { id: 'arc-02', name: '11 kV Substation Package', meta: 'Transformer, RMU, earthing & commissioning', price: 3450000, img: I('powerlines'), tag: 'Substation' },
          { id: 'arc-03', name: 'Factory Wiring & Retrofit', meta: 'Per production bay · conduit, busbar & LED lighting', price: 1250000, img: I('engineering-lab'), tag: 'Retrofit' },
          { id: 'arc-04', name: 'Building Automation & BMS', meta: 'Per floor · HVAC, lighting & access integration', price: 890000, img: I('breadboard'), tag: 'Automation' },
          { id: 'arc-05', name: 'UPS & Backup Power Room', meta: 'Turnkey 60 kVA room with 30-minute autonomy', price: 1680000, img: I('automation-rig'), tag: 'Backup' },
        ],
        note: 'Demo prices in PKR. Every package begins with a load audit and single-line diagram review.',
        cta: { label: 'Add systems to my work order', href: wa('Assalam o Alaikum Arcline Electrical, I would like a quotation for panels or electrical works.') },
      },
      {
        kind: 'showcase',
        nav: 'Projects',
        eyebrow: 'Inside the work',
        title: 'From single-line *diagram* to switch-on.',
        layout: 'rows',
        rows: [
          {
            title: 'Power distribution for a spinning mill',
            text: 'Two 2500 A main panels, capacitor banks and a full earthing grid installed over a scheduled ten-day shutdown.',
            img: I('powerlines'),
            tag: 'Distribution',
          },
          {
            title: 'Motor control centre for a cold chain',
            text: 'Forty-two feeders with soft starters and SCADA logging, built and factory-tested in nineteen days.',
            img: I('control-panel'),
            tag: 'MCC',
          },
          {
            title: 'Commissioning an automation rig',
            text: 'PLC, safety interlocks and variable-speed drives tuned on site until the line cycled flawlessly for 72 hours.',
            img: I('automation-rig'),
            tag: 'Commissioning',
          },
        ],
        cta: { label: 'Talk to an engineer', href: '#s-9' },
      },
      {
        kind: 'features',
        nav: 'Why Arcline',
        eyebrow: 'Why Arcline',
        title: 'Documented, tested, *guaranteed.*',
        layout: 'bento',
        features: [
          { icon: 'zap', title: 'Own panel workshop', text: 'Busbar bending, wiring, labelling and routine testing all happen in-house, so your switchboard is never outsourced to the lowest bidder.' },
          { icon: 'activity', title: 'Thermography & load logging', text: 'Before handover we scan every termination under load and log a full thermal report for your maintenance file.' },
          { icon: 'shield', title: 'Type-tested components', text: 'We build only with IEC-rated switchgear and cabling from authorised distributors, with test certificates filed against your project.' },
          { icon: 'clock', title: '24/7 breakdown line', text: 'Annual maintenance clients reach a duty engineer day or night, with critical spares held in our stores for their panels.' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'Field notes',
        title: 'Where the current *lives.*',
        layout: 'grid2',
        imgs: [I('circuit'), I('breadboard'), I('control-panel'), I('automation-rig'), I('engineering-lab'), I('powerlines')],
        note: 'Panels, rigs and substations from recent Arcline projects.',
      },
      {
        kind: 'process',
        eyebrow: 'How we work',
        title: 'Four stages, *zero* guesswork.',
        layout: 'timeline',
        steps: [
          { title: 'Audit & load study', text: 'We walk the site, clamp the feeders, review existing drawings and list every risk in a short written report.' },
          { title: 'Design & approval', text: 'Single-line diagrams, cable schedules and panel layouts are issued for your review before procurement begins.' },
          { title: 'Build & factory testing', text: 'Your panels are assembled and tested in our workshop; you are invited to witness the FAT before dispatch.' },
          { title: 'Installation & commissioning', text: 'Our crews install, terminate and energise, then hand over test sheets, as-builts and operator training.' },
        ],
      },
      {
        kind: 'testimonials',
        eyebrow: 'Client feedback',
        title: 'Trusted when the line *cannot* stop.',
        layout: 'cards',
        quotes: [
          { quote: 'Arcline replaced our main distribution board without losing a single shift. The thermal report they handed over was better than our insurer expected.', name: 'Muhammad Adnan Sheikh', role: 'General Manager, spinning mill in Faisalabad' },
          { quote: 'Their engineers found a neutral issue that two previous contractors had missed. The UPS room has run cleanly for three years since.', name: 'Dr. Hina Zubair', role: 'Chief Operating Officer, private hospital in Karachi' },
          { quote: 'Ninety-six apartments, one BMS and a hard handover deadline. They commissioned the building a week early.', name: 'Kamran Ali', role: 'Project Director, high-rise tower in Clifton' },
        ],
      },
      {
        kind: 'faq',
        eyebrow: 'Before you ask',
        title: 'Scope, timelines and *compliance*',
        layout: 'split',
        faqs: [
          { q: 'Do you handle both design and installation?', a: 'Yes. Arcline is a single-point EPC contractor: load study, drawings, panel building, installation, testing and handover all sit with one project engineer who reports to you directly.' },
          { q: 'How quickly can you attend to a breakdown?', a: 'Annual maintenance contract clients in Karachi and Faisalabad receive a two-hour response during working hours and a four-hour response at night, with duty engineers reachable on a dedicated number.' },
          { q: 'Are your panels compliant with Pakistan’s wiring regulations?', a: 'Our panels are built to IEC 61439 and tested against the latest National Electric Code of Pakistan, and we coordinate with the local inspection authority for energisation approvals.' },
          { q: 'Can you integrate solar and generators with our existing switchgear?', a: 'Yes. We design changeover schemes, synchronising panels and solar-ready distribution boards so new generation sources connect safely without back-feeding the grid.' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Book an Audit',
        eyebrow: 'Book a site audit',
        title: 'Bring us the problem *before* the blackout.',
        lead: 'Send us your site location, connected load and the issue you are facing. An Arcline engineer will call within one working day to arrange a walk-through and a fixed-fee audit.',
        bullets: ['Arcline Electrical, 7-B, Susan Road, Madina Town, Faisalabad', 'Mon – Sat · 9:00 AM – 7:00 PM · 24/7 breakdown line for AMC clients'],
        note: 'Fictional concept electrical contractor — demo content, prices in PKR.',
      },
    ],
    cart: {
      style: 'ticket',
      label: 'Work Order',
      note: 'Demo work order — your selected packages open in WhatsApp so our engineers can schedule a site audit.',
    },
    footer: {
      blurb: 'Switchgear, substations, automation and backup power — engineered, built and commissioned by one accountable team.',
      note: 'Fictional concept electrical contractor — demo content, prices in PKR.',
    },
  },

  /* ─────────────────────────────────────────────────────────────
     04 · BOLT & BRASS — precision hardware & tools house (Swiss)
     ───────────────────────────────────────────────────────────── */
  {
    slug: 'bolt-brass',
    category: 'industrial',
    variant: 4,
    brand: 'Bolt & Brass',
    tagline: 'Precision hardware, architectural fittings and workshop tools for makers who notice the details.',
    about:
      'A Karachi hardware house stocking solid brass fittings, grade-10.9 fasteners, precision hand tools and heavy-duty storage — supplied to joiners, contractors, workshops and careful home renovators.',
    house: 'swiss',
    defaultTheme: 'light',
    light: P('#F0F0EE', '#14181C', '#9A6A2E'),
    dark: P('#0E1114', '#ECEDE8', '#D9A45B', '#0E1114'),
    display: 'Epilogue',
    body: 'Manrope',
    services: ['Architectural hardware', 'Fasteners & fixings', 'Precision hand tools', 'Workshop storage', 'Trade & bulk supply'],
    navCta: { label: 'Browse the catalogue', href: '#s-2' },
    hero: {
      kind: 'duo',
      eyebrow: 'Bolt & Brass · Karachi hardware house',
      title: ['Good work', 'starts with *good*', 'hardware.'],
      lead:
        'Every hinge, pull, anchor and drill bit on our shelves has been chosen by people who build for a living. Order by the piece, the box or the pallet — packed the same day and delivered across Pakistan.',
      images: [I('cad-desk'), I('warehouse-bins')],
      caption: 'Since 2008 · 4,200+ lines in stock · Same-day dispatch',
      ctas: [
        { label: 'Browse the catalogue', href: '#s-2' },
        { label: 'Open a trade account', href: '#s-8' },
      ],
      stats: [
        { v: '4,200+', l: 'Product lines in stock' },
        { v: '16', l: 'Years serving the trade' },
        { v: '24 hr', l: 'Nationwide dispatch' },
      ],
    },
    sections: [
      {
        kind: 'story',
        nav: 'The House',
        eyebrow: 'The house',
        title: 'A hardware store that behaves like a *workshop.*',
        lead:
          'Bolt & Brass began as a single counter on Tipu Sultan Road, run by a joiner who was tired of selling screws he would not use himself. Today the shelves hold more than four thousand lines, but the rule on the wall has not changed: if it would not go into our own bench, it does not go into your box.',
        img: I('pallet-racks'),
        layout: 'overlap',
        bullets: [
          'Every fastener carries its grade and mill certificate on the bin.',
          'Architectural finishes are stocked in matched batches so a second order still matches the first.',
          'Trade customers get a named counter contact, tiered pricing and thirty-day invoicing.',
        ],
        cta: { label: 'See what we stock', href: '#s-2' },
        note: 'Since 2008 | 4,200+ lines | Karachi & Lahore counters',
      },
      {
        kind: 'collection',
        nav: 'Catalogue',
        eyebrow: 'Stocked & ready',
        title: 'Built to be *picked up* and put to work.',
        lead:
          'Add items to your parts list and our counter team will confirm stock, packing and delivery the same day. Trade accounts receive tiered pricing on every line.',
        layout: 'rail',
        items: [
          { id: 'bbh-01', name: 'Tool Roll No. 24 — Precision Hand Tools', meta: 'Chrome-vanadium set in waxed canvas roll', price: 18500, img: I('cad-desk'), tag: 'Tools' },
          { id: 'bbh-02', name: 'Contractor Pro Box — 1,200 Fixings', meta: 'Zinc & stainless assortment with compartment organiser', price: 28900, img: I('warehouse-bins'), tag: 'Fixings' },
          { id: 'bbh-03', name: 'Pallet Rack Shelving Kit — 2 Bays', meta: '2,000 kg per level · boltless steel, powder-coated', price: 64500, img: I('pallet-racks'), tag: 'Storage' },
          { id: 'bbh-04', name: 'High-Bay Bin Organiser — 48 Bins', meta: 'Stackable polypropylene bins with steel frame', price: 42000, img: I('warehouse-aisle'), tag: 'Storage' },
          { id: 'bbh-05', name: 'Engine & Chassis Fastener Kit', meta: 'Grade 10.9 bolts, washers & clips, 320 pieces', price: 23500, img: I('engine-detail'), tag: 'Automotive' },
        ],
        note: 'Demo prices in PKR. Bulk and trade prices are confirmed against your account tier.',
        cta: { label: 'Reserve these items', href: wa('Assalam o Alaikum Bolt & Brass, I would like to check stock and prices for hardware items.') },
      },
      {
        kind: 'showcase',
        eyebrow: 'Inside the house',
        title: 'Three aisles, *one* standard.',
        layout: 'flip',
        rows: [
          {
            title: 'The tool bench',
            text: 'Hand tools laid out for inspection before they ever reach a shelf. Anything that slips, chips or feels hollow goes back to the supplier.',
            img: I('cad-desk'),
            tag: 'Tools',
          },
          {
            title: 'The fittings wall',
            text: 'Brass pulls, hinges, anchors and fixings sorted by finish and grade, with sample boards so you can match a handle to a door before you buy.',
            img: I('warehouse-bins'),
            tag: 'Fixings',
          },
          {
            title: 'The pallet racks',
            text: 'Bulk cartons and shelving kits stored high and dry, picked to order and wrapped for the road the same afternoon.',
            img: I('pallet-racks'),
            tag: 'Storage',
          },
        ],
        cta: { label: 'Plan a trade visit', href: '#s-8' },
      },
      {
        kind: 'features',
        nav: 'Trade Accounts',
        eyebrow: 'Why the trade buys here',
        title: 'Stock you can *plan* around.',
        layout: 'list',
        features: [
          { icon: 'layers', title: 'Deep, real stock', text: 'We hold depth in the lines that stop a job — not just one box for the catalogue photograph. Stock levels are visible on your trade portal.' },
          { icon: 'truck', title: 'Same-day dispatch', text: 'Orders placed before 4:00 PM leave the warehouse the same day, packed by counter staff who check every line twice.' },
          { icon: 'shield', title: 'Traceable grades', text: 'Fasteners and structural fixings are stored by grade with mill certificates on file, so your inspector sees the paperwork they expect.' },
          { icon: 'wrench', title: 'Advice from makers', text: 'Most of our counter team spent years on site. Ask them which anchor suits a hollow slab and you will get a straight answer.' },
        ],
      },
      {
        kind: 'gallery',
        eyebrow: 'From the floor',
        title: 'Order, *labelled,* out the door.',
        layout: 'strip',
        imgs: [I('warehouse-aisle'), I('warehouse-bins'), I('pallet-racks'), I('cad-desk'), I('design-review'), I('engine-detail')],
        note: 'A look around our Karachi warehouse and workbench.',
      },
      {
        kind: 'process',
        nav: 'Ordering',
        eyebrow: 'Ordering & delivery',
        title: 'From shelf to site in *four* steps.',
        layout: 'cards',
        steps: [
          { title: 'Send your list', text: 'Message your parts list or add items to the parts sheet here. Partial line items and substitutions are confirmed before packing.' },
          { title: 'Picked and checked twice', text: 'A picker gathers your order and a second member of the counter team checks quantities, grades and finishes against the list.' },
          { title: 'Packed for the road', text: 'Fixings are boxed by size, tools are wrapped and brassware is sleeved to arrive without a scratch — whether it travels to Lahore or a site in Hub.' },
          { title: 'Invoiced your way', text: 'Cash on delivery, bank transfer or thirty-day trade account. Every order comes with a printed and WhatsApp copy of the invoice.' },
        ],
      },
      {
        kind: 'testimonials',
        eyebrow: 'Trade notes',
        title: 'What the *trade* says.',
        layout: 'cards',
        quotes: [
          { quote: 'I fit out restaurants across Karachi. Bolt & Brass is the only counter where the brass pulls arrive in matched finishes every single time.', name: 'Owais Kamal', role: 'Joinery contractor, Clifton' },
          { quote: 'Pallet racking for a new depot, delivered in two days and assembled by my own team without a missing bolt. The packing list was exact.', name: 'Farah Nawaz', role: 'Operations Manager, logistics company in Lahore' },
          { quote: 'Their counter staff talked me out of the wrong anchor and into the right one. That is why my workshop has an account there.', name: 'Shehryar Baig', role: 'Owner, fabrication workshop in Islamabad' },
        ],
      },
      {
        kind: 'contact',
        nav: 'Open an Account',
        eyebrow: 'Open a trade account',
        title: 'Come in for a *chai* and a trade card.',
        lead: 'Send us your business name, NTN and the kind of work you do. Our trade desk will set up your account, share the price list and arrange a first delivery the same week.',
        bullets: ['Bolt & Brass, 148-B, Tipu Sultan Road, Muhammad Ali Society, Karachi', 'Mon – Sat · 9:30 AM – 8:00 PM · Trade counter opens at 8:30 AM'],
        note: 'Fictional concept hardware company — demo content, prices in PKR.',
      },
    ],
    cart: {
      style: 'sheet',
      label: 'Parts List',
      note: 'Demo parts list — your selected items open in WhatsApp so our counter team can confirm stock and delivery.',
    },
    footer: {
      blurb: 'Precision hardware, architectural fittings, tools and storage for Pakistan’s makers — stocked deep and dispatched the same day.',
      note: 'Fictional concept hardware company — demo content, prices in PKR.',
    },
  },
];
