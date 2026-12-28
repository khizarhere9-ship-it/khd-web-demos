import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { DemoNotice, Marquee, SiteFooter, SiteHeader, SubPageHeader } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/education';

interface Program {
  slug: string;
  name: string;
  desc: string;
  stage: string;
  ages: string;
  grades: string;
  img: string;
  lead: string;
  overview: string[];
  subjects: string[];
  highlights: string[];
  day: { time: string; label: string }[];
}

const PROGRAMS: Program[] = [
  {
    slug: 'early-years',
    name: 'Early Years Foundation',
    desc: 'Play-led literacy, numeracy, and social curiosity.',
    stage: 'Early Years',
    ages: '3 – 5 years',
    grades: 'Pre-Nursery – KG',
    img: 'friends',
    lead: 'Warm, play-led beginnings where children learn to wonder out loud, take turns and fall in love with stories.',
    overview: [
      'The Early Years Foundation is built around rhythm and reassurance: short, joyful learning blocks, plenty of outdoor time and adults who listen closely.',
      'Children meet early literacy and numeracy through stories, songs, sand, blocks and questions — never worksheets for their own sake. Families receive a short, plain-language note each week so learning carries on naturally at home.',
    ],
    subjects: ['Early literacy & storytelling', 'Numbers through play', 'Music, movement & art', 'Social confidence & sharing'],
    highlights: [
      'Maximum 18 children per class (demo)',
      'Two adults in every room (sample)',
      'Daily outdoor & garden time',
      'Termly family progress conversations',
    ],
    day: [
      { time: '8:15 AM', label: 'Welcome circle & free choice' },
      { time: '9:15 AM', label: 'Sounds, stories & early literacy' },
      { time: '10:15 AM', label: 'Snack and garden play' },
      { time: '11:30 AM', label: 'Numbers through blocks & games' },
      { time: '12:30 PM', label: 'Music, movement & home time' },
    ],
  },
  {
    slug: 'primary-school',
    name: 'Primary School',
    desc: 'Core sciences, languages, art, and foundational inquiry.',
    stage: 'Primary',
    ages: '6 – 10 years',
    grades: 'Grades 1 – 5',
    img: 'classroom',
    lead: 'Foundations laid with care: reading fluently, thinking clearly and asking better questions every term.',
    overview: [
      'Primary years at Westbridge balance explicit teaching with purposeful projects. Reading and number sense are practised daily, while science, art and music give children many ways to show what they understand.',
      'Class teachers stay with a group for two years where possible, so no child has to start from zero each September. Assessment is continuous and shared with families in plain language.',
    ],
    subjects: ['English & Urdu', 'Mathematics', 'General Science', 'Art & Physical Education'],
    highlights: [
      'Daily guided reading groups',
      'Hands-on science in the junior lab',
      'Swimming & athletics afternoons',
      'Showcase portfolio each term',
    ],
    day: [
      { time: '8:00 AM', label: 'Assembly & morning circle' },
      { time: '8:30 AM', label: 'Literacy block — reading & writing' },
      { time: '10:00 AM', label: 'Mathematics workshop' },
      { time: '11:30 AM', label: 'Science or topic inquiry' },
      { time: '1:15 PM', label: 'Art, music or sports afternoon' },
    ],
  },
  {
    slug: 'middle-school',
    name: 'Middle School',
    desc: 'Interdisciplinary projects, coding, and critical thinking.',
    stage: 'Middle School',
    ages: '11 – 13 years',
    grades: 'Grades 6 – 8',
    img: 'study',
    lead: 'The bridge years, handled with structure and humour — subject depth grows without losing the joy of discovery.',
    overview: [
      'Middle School introduces specialist teachers while keeping a consistent pastoral group and one interdisciplinary project per term.',
      'Students learn to plan longer pieces of work, give and receive feedback, and document their thinking in a personal portfolio that families review during conferences.',
    ],
    subjects: ['Sciences', 'Mathematics', 'Computer Studies', 'Languages & Humanities'],
    highlights: [
      'Term-long interdisciplinary project',
      'Coding & robotics electives',
      'Debate, Model UN & literary clubs',
      'Study-skills and wellbeing seminars',
    ],
    day: [
      { time: '8:00 AM', label: 'Pastoral check-in' },
      { time: '8:25 AM', label: 'Mathematics' },
      { time: '9:45 AM', label: 'Science laboratory' },
      { time: '11:15 AM', label: 'Languages — English / Urdu' },
      { time: '1:00 PM', label: 'Electives: robotics, debate, art' },
    ],
  },
  {
    slug: 'o-level-track',
    name: 'Secondary Track (Demo)',
    desc: 'Structured sciences, humanities, and exam preparation.',
    stage: 'Senior School',
    ages: '14 – 15 years',
    grades: 'Grades 9 – 10',
    img: 'library',
    lead: 'A focused, well-supported path through the final years of school — preparation without panic.',
    overview: [
      'The Secondary Track spans a broad core of sciences, mathematics, languages and humanities, with regular low-stakes assessments that show progress before it becomes a verdict.',
      'Subject teachers publish clear topic maps each term, and dedicated study periods in the library help students build revision habits that last.',
    ],
    subjects: ['Physics, Chemistry & Biology', 'Mathematics', 'English Language & Literature', 'Islamiyat & Pakistan Studies'],
    highlights: [
      'Sample topic maps at the start of term',
      'Weekly clinic periods with subject teachers',
      'Structured revision & past-paper practice',
      'Careers conversations before College Track',
    ],
    day: [
      { time: '8:00 AM', label: 'Form period & weekly goals' },
      { time: '8:30 AM', label: 'Double science module' },
      { time: '10:30 AM', label: 'Mathematics' },
      { time: '12:00 PM', label: 'Language & literature' },
      { time: '1:45 PM', label: 'Independent study or sports' },
    ],
  },
  {
    slug: 'a-level-track',
    name: 'College Track (Demo)',
    desc: 'Focused pre-university seminars and research skills.',
    stage: 'Senior School',
    ages: '16 – 18 years',
    grades: 'Grades 11 – 12',
    img: 'grad',
    lead: 'Seminar-style classes, independent research and honest guidance for whatever comes after school.',
    overview: [
      'College Track students choose a compact set of subjects and go deeper, meeting in small seminars where discussion and written argument are part of daily work.',
      'Every student completes a sample research essay and benefits from structured university and careers guidance — cradle-to-application, without the theatre.',
    ],
    subjects: ['Sciences, Commerce or Humanities', 'Research & Extended Essay', 'Critical Seminars', 'University & Careers Guidance'],
    highlights: [
      'Small seminar groups (sample: 12 max)',
      'Extended research essay with mentoring',
      'Mock interviews & application workshops',
      'Alumni-style panel evenings (demo)',
    ],
    day: [
      { time: '8:15 AM', label: 'Mentor check-in' },
      { time: '8:45 AM', label: 'Major subject seminar' },
      { time: '10:30 AM', label: 'Second subject workshop' },
      { time: '12:30 PM', label: 'Research & study window' },
      { time: '2:00 PM', label: 'Critical seminar or university guidance' },
    ],
  },
  {
    slug: 'stem-enrichment',
    name: 'STEM & Robotics Lab',
    desc: 'Hands-on engineering workshops and teamwork.',
    stage: 'Enrichment',
    ages: '8 – 16 years',
    grades: 'Clubs & Electives',
    img: 'collab',
    lead: 'Where curiosity gets its hands dirty — design, build, test and explain, as part of a team.',
    overview: [
      'The STEM & Robotics Lab runs as a timetabled elective and an after-school club programme, open to students from Primary through College Track.',
      'Teams follow a full design cycle — define, prototype, test and present — and take part in friendly inter-house challenges. No prior coding experience is expected.',
    ],
    subjects: ['Robotics & Microcontrollers', 'Design Thinking', 'Coding & Logic', 'Competitions & Showcases'],
    highlights: [
      'Beginner-friendly coding projects',
      'Inter-house robotics challenges',
      'Prototyping with recycled materials',
      'Annual showcase at the Science Exhibition',
    ],
    day: [
      { time: '3:30 PM', label: 'Club sign-in & team brief' },
      { time: '3:45 PM', label: 'Build session at the workbenches' },
      { time: '4:45 PM', label: 'Testing & feedback loop' },
      { time: '5:20 PM', label: 'Team log & tidy-up' },
    ],
  },
];

const STAGES = ['All', 'Early Years', 'Primary', 'Middle School', 'Senior School', 'Enrichment'];

interface FacultyMember {
  slug: string;
  name: string;
  role: string;
  dept: string;
  initials: string;
  years: string;
  focus: string;
  bio: string;
  quals: string;
}

const FACULTY: FacultyMember[] = [
  {
    slug: 'khalid-mahmood',
    name: 'Prof. Khalid Mahmood',
    role: 'Principal (Demo)',
    dept: 'Leadership',
    initials: 'KM',
    years: '26 years (sample)',
    focus: 'School culture & academic strategy',
    bio: 'Khalid writes a short note to families every Friday and still teaches one middle-school seminar each week — a reminder that leadership lives in classrooms, not only offices.',
    quals: 'PhD Education Leadership (fictional)',
  },
  {
    slug: 'nadia-siddiqui',
    name: 'Ms. Nadia Siddiqui',
    role: 'Head of Primary (Demo)',
    dept: 'Primary',
    initials: 'NS',
    years: '18 years (sample)',
    focus: 'Early literacy & teacher coaching',
    bio: 'Nadia believes every child can become a reader when the right book arrives at the right moment; she keeps a rotating library on her desk for exactly that reason.',
    quals: 'MEd Early Childhood Education (fictional)',
  },
  {
    slug: 'salman-qazi',
    name: 'Mr. Salman Qazi',
    role: 'Mathematics Lead (Demo)',
    dept: 'Mathematics',
    initials: 'SQ',
    years: '15 years (sample)',
    focus: 'Problem-solving & mathematical reasoning',
    bio: 'Salman designs lessons around puzzles and mistakes worth discussing, helping students see mathematics as a language rather than a list of rules to memorise.',
    quals: 'MSc Applied Mathematics (fictional)',
  },
  {
    slug: 'saima-raza',
    name: 'Ms. Saima Raza',
    role: 'English Literature (Demo)',
    dept: 'Languages',
    initials: 'SR',
    years: '12 years (sample)',
    focus: 'Literature circles & creative writing',
    bio: 'Saima runs the student literary journal and the lunchtime poetry circle, where drafts are shared, questioned and improved together.',
    quals: 'MA English Literature (fictional)',
  },
  {
    slug: 'adeel-hassan',
    name: 'Mr. Adeel Hassan',
    role: 'Computer Science (Demo)',
    dept: 'Computing',
    initials: 'AH',
    years: '10 years (sample)',
    focus: 'Computational thinking & robotics',
    bio: 'Adeel coaches the robotics team and teaches coding through projects that solve small, real problems around campus.',
    quals: 'BS Computer Science, PGCE (fictional)',
  },
  {
    slug: 'farwa-javed',
    name: 'Ms. Farwa Javed',
    role: 'Sciences Coordinator (Demo)',
    dept: 'Sciences',
    initials: 'FJ',
    years: '13 years (sample)',
    focus: 'Laboratory inquiry & science communication',
    bio: 'Farwa turns lab safety briefings into detective stories and leads the annual Science Exhibition, where every question is treated as a good one.',
    quals: 'MSc Biology, BEd (fictional)',
  },
  {
    slug: 'usman-tariq',
    name: 'Mr. Usman Tariq',
    role: 'Athletics Director (Demo)',
    dept: 'Sports',
    initials: 'UT',
    years: '11 years (sample)',
    focus: 'Team sport & student wellbeing',
    bio: 'Usman thinks the sports field teaches as much as any classroom — starting with how you shake hands after a close match.',
    quals: 'BSc Sports Science (fictional)',
  },
  {
    slug: 'huma-nasir',
    name: 'Ms. Huma Nasir',
    role: 'Arts & Design (Demo)',
    dept: 'Arts',
    initials: 'HN',
    years: '9 years (sample)',
    focus: 'Studio practice & visual storytelling',
    bio: 'Huma curates the corridor galleries that rotate student work every term, from miniature painting to speculative architecture.',
    quals: 'BFA Visual Arts (fictional)',
  },
];

const DEPTS = ['Leadership', 'Primary', 'Mathematics', 'Languages', 'Computing', 'Sciences', 'Sports', 'Arts'];

interface NewsItem {
  title: string;
  date: string;
  tag: string;
  img: string;
  excerpt: string;
}

const NEWS: NewsItem[] = [
  {
    title: 'Annual Science Exhibition — March 15',
    date: 'March 15 · Demo date',
    tag: 'Campus Event',
    img: 'collab',
    excerpt: 'Middle and senior school students present projects on robotics, water testing and solar energy in the main hall.',
  },
  {
    title: 'Spring Admissions Open House',
    date: 'Demo notice',
    tag: 'Admissions',
    img: 'campus',
    excerpt: 'A guided sample walkthrough of classrooms, the library and laboratories — with time for questions from families.',
  },
  {
    title: 'Student Literary Journal Issue 04 Published',
    date: 'Issue 04 · Demo',
    tag: 'Publication',
    img: 'reading',
    excerpt: 'Thirty-two poems, essays and short stories selected by the student editorial board, now available in the reading room.',
  },
  {
    title: 'Inter-School Debate Invitational Highlights',
    date: 'Season recap · Demo',
    tag: 'Competitions',
    img: 'classroom',
    excerpt: 'Hosted in the assembly hall, the invitational welcomed six fictional schools for a day of motions, rebuttals and handshakes.',
  },
  {
    title: 'Campus Library Quiet Wing Renovation Complete',
    date: 'Campus update · Demo',
    tag: 'Facilities',
    img: 'library',
    excerpt: 'New reading nooks, better study lighting and a dedicated archive corner for the school’s printed journals.',
  },
  {
    title: 'Parent-Teacher Curriculum Briefing Schedule',
    date: 'Term briefing · Demo',
    tag: 'Community',
    img: 'hall',
    excerpt: 'Subject leads walk families through the coming term’s units, assessments and home-reading expectations.',
  },
];

const NEWS_TAGS = ['All', 'Campus Event', 'Admissions', 'Publication', 'Competitions', 'Facilities', 'Community'];

interface Step {
  n: number;
  title: string;
  text: string;
  detail: string;
  duration: string;
  checklist: string[];
}

const STEPS: Step[] = [
  {
    n: 1,
    title: 'Submit Inquiry',
    text: 'Complete the demo admissions inquiry with student level and contact details.',
    detail:
      'Share a few details about your child’s current level and preferred start term. In this demo the inquiry form is a frontend preview — nothing is sent, stored or processed.',
    duration: 'About 2 minutes (demo)',
    checklist: ['Short demo enquiry form', 'Mobile number validation (03XXXXXXXXX)', 'Choice of academic track'],
  },
  {
    n: 2,
    title: 'Campus Tour',
    text: 'Schedule a sample guided visit across classrooms, labs, and library.',
    detail:
      'Visits would normally cover classrooms, laboratories, the reading library and the sports ground. Here the tour is imaginary — the page simply shows how a booking step could feel.',
    duration: 'Approx. 60 minutes (sample)',
    checklist: ['Classrooms & labs preview', 'Library and quiet wing', 'Sports ground & arts studio'],
  },
  {
    n: 3,
    title: 'Academic Review',
    text: 'Friendly readiness interaction and placement guidance.',
    detail:
      'A relaxed conversation with the relevant head of section about readiness, interests and the right starting point. Early Years has no formal assessment at all.',
    duration: '30 – 45 minutes (sample)',
    checklist: ['Age-appropriate placement chat', 'Parent questions welcome', 'No formal test for Early Years'],
  },
  {
    n: 4,
    title: 'Enrollment Offer',
    text: 'Receive fee schedule and term orientation calendar.',
    detail:
      'Successful applicants receive a sample fee schedule, term dates and an orientation calendar. Everything shown in this demo is illustrative content inside KH Digital Showroom.',
    duration: 'Offer shared within a week (demo)',
    checklist: ['Sample fee illustration', 'Term orientation events', 'Uniform & book list preview'],
  },
];

const SAMPLE_FEES = [
  { track: 'Early Years Foundation', monthly: 14500, admission: 25000 },
  { track: 'Primary School', monthly: 18500, admission: 30000 },
  { track: 'Middle School', monthly: 22000, admission: 35000 },
  { track: 'Secondary Track (Demo)', monthly: 26500, admission: 40000 },
  { track: 'College Track (Demo)', monthly: 31500, admission: 45000 },
];

const FAQS = [
  {
    q: 'Is Westbridge Academy a real school?',
    a: 'No. Westbridge Academy is a fictional academic concept created for KH Digital Showroom. Programs, faculty, news, fees and campus facilities are sample content for demonstration only.',
  },
  {
    q: 'Do you store admissions enquiries?',
    a: 'Never. The enquiry form is a frontend demonstration — nothing you type is transmitted, stored or processed. Please do not enter real student or family information.',
  },
  {
    q: 'Are the fees shown real?',
    a: 'No. Every figure in the sample fee illustration is invented demo data and does not represent any real school’s pricing, discounts or payment terms.',
  },
  {
    q: 'Can the tracker tell me my child’s placement?',
    a: 'No. The four-step admissions tracker is an interactive illustration of how a school’s process could be explained clearly online. It does not assess or place anyone.',
  },
  {
    q: 'Can I use this design for my real school?',
    a: 'Yes — the KH Digital Showroom desk builds real, tailored websites. Use the contact page to prepare a demo message about your school or project.',
  },
];

const FACILITIES = [
  {
    name: 'Reading Library',
    tag: 'Literacy & quiet study',
    img: 'library',
    desc: 'Tall shelves, generous reading tables and a story corner where Early Years classes gather every morning.',
  },
  {
    name: 'Science Labs',
    tag: 'Inquiry & experiments',
    img: 'study',
    desc: 'Two demonstration laboratory spaces for biology, chemistry and physics investigations with clear safety briefings.',
  },
  {
    name: 'Robotics Studio',
    tag: 'Design & engineering',
    img: 'collab',
    desc: 'A project studio with workbenches, microcontrollers and a small arena for student-built robots.',
  },
  {
    name: 'Sports Ground',
    tag: 'Movement & teamwork',
    img: 'friends',
    desc: 'A fictional field, two courts and a sprint track — home to athletics afternoons and inter-house matches.',
  },
  {
    name: 'Creative Arts Studio',
    tag: 'Studio practice',
    img: 'apple',
    desc: 'Open studio tables for drawing, painting and printmaking, with student work rotating through corridor galleries.',
  },
  {
    name: 'Assembly Hall',
    tag: 'Music & gatherings',
    img: 'hall',
    desc: 'A venue for assemblies, debates and performances, with seating for a fictional audience of four hundred.',
  },
];

const GALLERY = [
  { img: 'campus', caption: 'The main campus approach — illustrative photography' },
  { img: 'library', caption: 'Reading Library shelving and study tables' },
  { img: 'classroom', caption: 'A ready classroom before first period' },
  { img: 'hall', caption: 'Assembly Hall from the stage' },
  { img: 'collab', caption: 'Students collaborating on a group project' },
  { img: 'reading', caption: 'Quiet reading time in the library' },
  { img: 'books', caption: 'Course readers and reference shelves' },
  { img: 'grad', caption: 'A sample graduation moment' },
  { img: 'sign', caption: 'Campus signage at the entrance' },
  { img: 'hero', caption: 'Illustrative campus learning environment' },
];

const VALUES = [
  {
    no: '01',
    title: 'Inquiry first',
    text: 'Questions are treated as serious work. Students learn to research, test ideas and change their minds gracefully.',
  },
  {
    no: '02',
    title: 'Character in practice',
    text: 'Honesty, service and self-discipline are practised daily — in classrooms, on the field and in the corridors.',
  },
  {
    no: '03',
    title: 'Discipline with warmth',
    text: 'High expectations sit alongside kindness. Structure gives young people the safety to take intellectual risks.',
  },
  {
    no: '04',
    title: 'Expression & belonging',
    text: 'Art, music, sport and debate give every student a place to be known and a way to contribute.',
  },
];

const NAV = [
  { label: 'Academics', to: '/education/academics' },
  { label: 'Admissions', to: '/education/admissions' },
  { label: 'Faculty', to: '/education/faculty' },
  { label: 'Campus', to: '/education/campus' },
  { label: 'News', to: '/education/news' },
  { label: 'About', to: '/education/about' },
];

function EducationHeader() {
  return (
    <SiteHeader
      brandName="Westbridge Academy"
      categoryName="School & Education"
      mark="education"
      homePath="/education"
      nav={NAV}
      announcement="Admissions Demo · Fictional Academic Institution · No real accreditation claimed"
      cta={{ label: 'Enquire (Demo)', to: '/education/contact' }}
      wordmarkClass="text-[17px] xl:text-[19px] tracking-[0.06em]"
    />
  );
}

function EducationFooter() {
  return (
    <SiteFooter
      brandName="Westbridge Academy"
      categoryName="School & Education"
      mark="education"
      tagline="A fictional school concept inside KH Digital Showroom — parchment warmth, oxblood accents and an academic rhythm built around inquiry, character and clarity."
      nav={[
        { label: 'Home', to: '/education' },
        { label: 'Academics (6)', to: '/education/academics' },
        { label: 'Admissions', to: '/education/admissions' },
        { label: 'Faculty (8)', to: '/education/faculty' },
        { label: 'Campus', to: '/education/campus' },
      ]}
      secondaryNav={[
        { label: 'News & Events', to: '/education/news' },
        { label: 'About', to: '/education/about' },
        { label: 'Contact Admissions', to: '/education/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Westbridge Academy is a fictional academic showcase inside KH Digital Showroom. Programs, faculty, news, fees and facilities are sample content — no real institution, accreditation, admission or fee is represented."
    />
  );
}

function Crest({ initials, className = 'h-14 w-14 text-lg' }: { initials: string; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--ik-accent-2)] bg-[var(--ik-surface)] font-semibold uppercase tracking-[0.04em] text-[var(--ik-accent-text)] ${className}`}
      style={{ fontFamily: 'var(--ik-display)' }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function EducationHome() {
  return (
    <div>
      {/* Editorial hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full border border-[var(--ik-accent-2)] opacity-30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-10 top-16 h-[220px] w-[220px] rounded-full border border-[var(--ik-accent)] opacity-15"
          aria-hidden="true"
        />
        <div className="ik-wrap relative grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="ik-rise lg:col-span-7">
            <p className="ik-eyebrow">
              <span className="inline-block h-px w-8 bg-[var(--ik-accent-2)]" aria-hidden="true" />
              Fictional academy · Est. demo
            </p>
            <h1 className="ik-display mt-5 text-[3.1rem] leading-[0.96] tracking-[-0.02em] sm:text-[4.3rem] lg:text-[5.2rem]">
              Inquiry, character &amp;
              <br />
              <span className="text-[var(--ik-accent-text)]">academic discipline.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted sm:text-base">
              Westbridge Academy is a fictional school imagined for KH Digital Showroom: six academic tracks, eight
              sample faculty members, a campus of quiet corners and a four-step admissions tracker that explains the
              process before it asks for anything.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/education/academics" className="ik-btn ik-btn-lg">
                Explore Academics <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/education/admissions" className="ik-btn ik-btn-lg ik-btn-outline">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Admissions Tracker
              </Link>
            </div>

            <dl className="mt-11 grid max-w-xl grid-cols-3 gap-6 border-t border-[var(--ik-line)] pt-6">
              {[
                ['06', 'Academic tracks'],
                ['08', 'Fictional faculty'],
                ['04', 'Demo admissions steps'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="ik-display text-[2.4rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-5">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              <div
                className="absolute -inset-3 border border-[var(--ik-accent-2)] opacity-50"
                style={{ borderRadius: 'var(--ik-radius)' }}
                aria-hidden="true"
              />
              <div className="relative overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Westbridge Academy — illustrative students learning together in a campus environment"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/70">Demo campus visual</p>
                    <p className="ik-display mt-1 text-2xl leading-none text-white">Learn slowly, think deeply.</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--ik-accent)] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)]">
                    Fictional
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-4 hidden w-[46%] max-w-[200px] overflow-hidden border-4 border-[var(--ik-bg)] bg-[var(--ik-surface)] shadow-[0_20px_45px_-28px_rgba(0,0,0,0.5)] sm:block">
                <img
                  src={`${IMG}/classroom.jpg`}
                  alt="Illustrative classroom prepared for a lesson"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="absolute -right-3 top-6 hidden items-center gap-3 border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-3 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.6)] sm:flex" style={{ borderRadius: 'var(--ik-radius)' }}>
                <Crest initials="WA" className="h-10 w-10 text-xs" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Est. demo</p>
                  <p className="ik-display text-base leading-none">Parchment &amp; purpose</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Early Years', 'Primary School', 'Middle School', 'Secondary Track', 'College Track', 'STEM & Robotics']} />

      {/* Pillars */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">The Westbridge way</p>
            <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
              Four habits we hope <span className="italic text-[var(--ik-accent-text)]">outlast every exam.</span>
            </h2>
          </div>
          <Link to="/education/about" className="ik-link shrink-0">
            Our fictional story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-2 lg:grid-cols-4" style={{ borderRadius: 'var(--ik-radius)' }}>
          {VALUES.map((v) => (
            <article key={v.no} className="flex flex-col bg-[var(--ik-surface)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="ik-display text-3xl leading-none tabular-nums text-[var(--ik-accent-2)]">{v.no}</span>
                <span className="h-px w-10 bg-[var(--ik-line)]" aria-hidden="true" />
              </div>
              <h3 className="ik-display mt-6 text-[1.55rem] leading-tight tracking-[-0.01em]">{v.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed ik-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Programs preview */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Academics · Six academic tracks</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
                One continuous journey, <span className="italic text-[var(--ik-accent-text)]">six clear stages.</span>
              </h2>
            </div>
            <Link to="/education/academics" className="ik-btn ik-btn-outline shrink-0">
              All Programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <Link
                key={p.slug}
                to={`/education/programs/${p.slug}`}
                className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="ik-zoom relative overflow-hidden">
                  <img
                    src={`${IMG}/${p.img}.jpg`}
                    alt={`${p.name} — illustrative school photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                    {p.stage}
                  </span>
                  <span className="ik-display absolute right-4 top-3 text-3xl leading-none text-white/85 tabular-nums drop-shadow">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="ik-display text-[1.65rem] leading-none tracking-[-0.01em] group-hover:text-[var(--ik-accent-text)]">
                    {p.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{p.desc}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                    <span className="text-[11px] font-semibold tabular-nums ik-muted">{p.ages} · {p.grades}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ik-accent-text)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <DemoNotice className="mt-6">
            All six programs, age ranges, subjects and daily rhythms are fictional sample content created for KH Digital
            Showroom. No real curriculum, accreditation or enrolment is represented.
          </DemoNotice>
        </div>
      </section>

      {/* Admissions journey */}
      <section className="ik-wrap grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-14 md:py-24">
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[520px]">
            <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/campus.jpg`}
                alt="Illustrative school campus building and grounds"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 w-[44%] max-w-[210px] overflow-hidden border-4 border-[var(--ik-bg)] bg-[var(--ik-surface)] shadow-[0_22px_45px_-28px_rgba(0,0,0,0.55)]">
              <img
                src={`${IMG}/sign.jpg`}
                alt="Illustrative campus sign and entrance"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -left-3 top-6 border border-[var(--ik-line)] bg-[var(--ik-accent)] px-5 py-4 text-[var(--ik-accent-ink)] shadow-[0_18px_40px_-26px_rgba(0,0,0,0.6)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <p className="ik-display text-4xl leading-none tabular-nums">04</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] opacity-85">Demo steps</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Admissions · Interactive tracker</p>
          <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
            From first hello to <span className="italic text-[var(--ik-accent-text)]">first morning.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed ik-muted">
            Applying to a school should feel like being guided, not processed. Here is the four-step path this fictional
            academy would walk a family through — every stage explained in plain language.
          </p>

          <ol className="mt-8 space-y-4">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-5 border-b border-[var(--ik-line)] pb-4 last:border-0 last:pb-0">
                <span className="ik-display shrink-0 text-[2rem] leading-none tabular-nums text-[var(--ik-accent-2)]">
                  {String(s.n).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-bold leading-tight">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/education/admissions" className="ik-btn">
              Open the Step Tracker <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/education/contact" className="ik-btn ik-btn-outline">Talk to Admissions</Link>
          </div>
        </div>
      </section>

      {/* Campus preview */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Campus &amp; facilities</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
                A campus imagined for <span className="italic text-[var(--ik-accent-text)]">curiosity.</span>
              </h2>
            </div>
            <Link to="/education/campus" className="ik-btn ik-btn-outline shrink-0">
              Explore Campus <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.slice(0, 4).map((f) => (
              <Link
                key={f.name}
                to="/education/campus"
                className="group relative block overflow-hidden border border-[var(--ik-line)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <img
                  src={`${IMG}/${f.img}.jpg`}
                  alt={`${f.name} — illustrative campus photography`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/65">{f.tag}</p>
                  <h3 className="ik-display mt-1 text-[1.6rem] leading-none text-white">{f.name}</h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                    View campus <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News preview */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">News &amp; notices</p>
            <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
              Life at Westbridge, <span className="italic text-[var(--ik-accent-text)]">in brief.</span>
            </h2>
          </div>
          <Link to="/education/news" className="ik-link shrink-0">
            All news &amp; events <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS.slice(0, 3).map((n) => (
            <article
              key={n.title}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <img
                src={`${IMG}/${n.img}.jpg`}
                alt={`${n.title} — illustrative school photography`}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="ik-tag ik-tag-accent">{n.tag}</span>
                  <span className="text-[11px] font-semibold ik-muted">{n.date}</span>
                </div>
                <h3 className="ik-display mt-3 text-[1.5rem] leading-[1.08]">{n.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Admissions demo · Fictional campus</p>
            <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.02em] sm:text-5xl">
              Come see what a thoughtful school website can feel like.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              Walk the four-step admissions tracker, browse the six academic tracks — or talk to the KH Digital Showroom
              desk about building a website for your real institution.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <Link to="/education/admissions" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">
              Start the Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/education/contact" className="ik-btn ik-btn-lg w-full !border-white/25 !text-white sm:w-auto">
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Academics                                                                 */
/* -------------------------------------------------------------------------- */

function EducationAcademics() {
  const [stageFilter, setStageFilter] = useState('All');
  const filtered = useMemo(
    () => PROGRAMS.filter((p) => stageFilter === 'All' || p.stage === stageFilter),
    [stageFilter],
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Academics · Six academic tracks"
        title="A curriculum that grows with the child."
        lead="From play-led Early Years to seminar-style College Track, each stage at this fictional academy has its own rhythm, subjects and clear expectations. Filter by stage to explore."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div>
            <p className="ik-label">Filter by stage</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {STAGES.map((s) => {
                const count = s === 'All' ? PROGRAMS.length : PROGRAMS.filter((p) => p.stage === s).length;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStageFilter(s)}
                    aria-pressed={stageFilter === s}
                    className={`ik-chip ${stageFilter === s ? 'ik-chip-active' : ''}`}
                  >
                    {s}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="shrink-0 text-sm font-semibold tabular-nums" role="status">
            Showing {filtered.length} of {PROGRAMS.length} tracks
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const idx = PROGRAMS.indexOf(p);
            return (
              <article
                key={p.slug}
                className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <Link to={`/education/programs/${p.slug}`} className="ik-zoom relative block overflow-hidden">
                  <img
                    src={`${IMG}/${p.img}.jpg`}
                    alt={`${p.name} — illustrative school photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                    {p.stage}
                  </span>
                  <span className="ik-display absolute right-4 top-3 text-3xl leading-none text-white/85 tabular-nums drop-shadow">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <Link to={`/education/programs/${p.slug}`}>
                    <h2 className="ik-display text-[1.7rem] leading-[1.05] tracking-[-0.01em] hover:text-[var(--ik-accent-text)]">
                      {p.name}
                    </h2>
                  </Link>
                  <p className="mt-2.5 text-sm leading-relaxed ik-muted">{p.lead}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--ik-line)] pt-4 text-xs">
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Ages</dt>
                      <dd className="mt-0.5 font-bold tabular-nums">{p.ages}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Grades</dt>
                      <dd className="mt-0.5 font-bold">{p.grades}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.subjects.slice(0, 2).map((s) => (
                      <span key={s} className="ik-tag">{s}</span>
                    ))}
                    {p.subjects.length > 2 && <span className="ik-tag">+{p.subjects.length - 2} more</span>}
                  </div>

                  <Link to={`/education/programs/${p.slug}`} className="ik-btn ik-btn-outline ik-btn-sm mt-5 w-full">
                    Explore Track <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice className="mt-6">
          Every program, age range, subject list and daily rhythm shown here is fictional demonstration content for
          Westbridge Academy inside KH Digital Showroom. No real curriculum, accreditation or enrolment is represented.
        </DemoNotice>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">How learning is framed</p>
            <h2 className="ik-display mt-3 text-[2.3rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              Three commitments behind every classroom.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <BookOpen className="h-5 w-5" aria-hidden="true" />,
                title: 'Knowledge with context',
                text: 'Facts matter, but so does the question behind them. Units begin with a provocation and end with students explaining what changed in their thinking.',
              },
              {
                icon: <Users className="h-5 w-5" aria-hidden="true" />,
                title: 'Practice with feedback',
                text: 'Low-stakes practice, clear rubrics and regular conferences mean students always know where they stand and what the next step looks like.',
              },
              {
                icon: <Compass className="h-5 w-5" aria-hidden="true" />,
                title: 'Character in action',
                text: 'Service, teamwork and honest reflection are built into the timetable — not added on as an afterthought.',
              },
            ].map((c) => (
              <article key={c.title} className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
                <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {c.icon}
                </span>
                <h3 className="ik-display mt-5 text-[1.6rem] leading-none">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Program detail                                                            */
/* -------------------------------------------------------------------------- */

function EducationProgramDetail() {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Academics</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.02em]">Program not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">
          That fictional academic track is not part of the Westbridge Academy demo.
        </p>
        <Link to="/education/academics" className="ik-btn mt-7">All Academic Tracks</Link>
      </div>
    );
  }

  const idx = PROGRAMS.indexOf(program);
  const prev = PROGRAMS[(idx - 1 + PROGRAMS.length) % PROGRAMS.length];
  const next = PROGRAMS[(idx + 1) % PROGRAMS.length];
  const whatsapp = buildDemoInquiryUrl(
    `WESTBRIDGE ACADEMY (Admissions enquiry · ${program.name})`,
    'School & Education',
  );

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/education" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/education/academics" className="hover:text-[var(--ik-ink)]">Academics</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{program.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">
              {program.stage} · Track {String(idx + 1).padStart(2, '0')} of {String(PROGRAMS.length).padStart(2, '0')}
            </p>
            <h1 className="ik-display mt-4 text-[2.9rem] leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-[4rem]">
              {program.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed ik-muted">{program.lead}</p>

            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-6 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Ages</dt>
                <dd className="mt-1 text-base font-bold tabular-nums">{program.ages}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Grades</dt>
                <dd className="mt-1 text-base font-bold">{program.grades}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Stage</dt>
                <dd className="mt-1 text-base font-bold">{program.stage}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/education/admissions" className="ik-btn ik-btn-lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Apply via Demo Tracker
              </Link>
              <Link to="/education/contact" className="ik-btn ik-btn-lg ik-btn-outline">
                Enquire About This Track
              </Link>
            </div>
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
                  src={`${IMG}/${program.img}.jpg`}
                  alt={`${program.name} — illustrative school photography`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  Fictional curriculum
                </span>
              </div>
            </div>
            <p className="mt-5 text-[11px] leading-relaxed ik-muted">
              Illustrative stock photography only — it does not depict a real classroom or the fictional program
              described.
            </p>
          </div>
        </div>

        {/* Overview + expectations */}
        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">A closer look</p>
            <h2 className="ik-display mt-2 text-[2.2rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              What learning looks like here.
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed ik-muted">
              {program.overview.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>

            <div className="mt-9">
              <p className="ik-eyebrow">Subjects &amp; strands</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {program.subjects.map((s, i) => (
                  <div
                    key={s}
                    className="flex items-center gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-3.5"
                    style={{ borderRadius: 'var(--ik-radius)' }}
                  >
                    <span className="ik-display text-2xl leading-none tabular-nums text-[var(--ik-accent-2)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
              <p className="ik-eyebrow">What families can expect</p>
              <h2 className="ik-display mt-2 text-[1.8rem] leading-none">Sample highlights</h2>
              <ul className="mt-5 space-y-3.5">
                {program.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-[var(--ik-line)] pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Related stage</p>
                <Link to="/education/academics" className="ik-link mt-2">
                  Compare all six tracks <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-4 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5" style={{ borderRadius: 'var(--ik-radius)' }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Admissions desk (demo)</p>
              <p className="mt-1.5 text-sm leading-relaxed ik-muted">
                Questions about starting {program.name}? The demo WhatsApp desk can prepare a message for you.
              </p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn ik-btn-outline ik-btn-sm mt-4">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Ask on WhatsApp (Demo)
              </a>
            </div>
          </aside>
        </div>

        {/* Sample day */}
        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">Sample rhythm</p>
            <h2 className="ik-display mt-2 text-[2.2rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              A day, paced with intention.
            </h2>
            <p className="mt-4 text-sm leading-relaxed ik-muted">
              An illustrative timetable sketch for {program.name} — invented to show how the day might breathe, not a
              real schedule. Every time and activity here is demo content.
            </p>
          </div>
          <ol className="lg:col-span-7">
            {program.day.map((d, i) => (
              <li
                key={d.time}
                className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 ${
                  i === 0 ? 'border-t' : ''
                } border-b border-[var(--ik-line)] ${i % 2 === 0 ? 'bg-[var(--ik-surface)]' : 'bg-transparent'}`}
              >
                <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums text-[var(--ik-accent-text)]">
                  {d.time}
                </span>
                <span className="text-sm font-semibold sm:text-[15px]">{d.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Prev / next */}
        <div className="mt-12 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link
            to={`/education/programs/${prev.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous track
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link
            to={`/education/programs/${next.slug}`}
            className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">
              Next track <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <DemoNotice className="mt-6">
          {program.name} is a fictional academic track inside KH Digital Showroom. Curriculum details, subjects,
          highlights and timetable sketches are illustrative sample content — no real program, qualification or
          placement is offered.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Admissions                                                                */
/* -------------------------------------------------------------------------- */

function EducationAdmissions() {
  const [step, setStep] = useState(1);
  const active = STEPS[step - 1];

  return (
    <div>
      <SubPageHeader
        eyebrow="Admissions · Interactive step tracker (demo)"
        title="Four steps, laid out plainly."
        lead="An interactive illustration of how the fictional Westbridge admissions journey could be explained online. Click a step to preview what happens at each stage — nothing is applied for, assessed or stored."
      />

      <section className="ik-wrap py-12 md:py-16">
        {/* Step buttons (preserved interaction) */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" role="group" aria-label="Admissions steps">
          {STEPS.map((s) => {
            const isActive = step === s.n;
            const isPast = s.n < step;
            return (
              <button
                key={s.n}
                type="button"
                onClick={() => setStep(s.n)}
                aria-pressed={isActive}
                aria-current={isActive ? 'step' : undefined}
                className={`flex flex-col items-start gap-1.5 border p-4 text-left transition-colors sm:p-5 ${
                  isActive
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                    : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                }`}
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <span className="flex w-full items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                  Step {String(s.n).padStart(2, '0')}
                  {isPast && !isActive && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ik-accent-text)]" aria-hidden="true" />
                  )}
                </span>
                <span className="ik-display text-lg leading-tight sm:text-xl">{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active step panel */}
        <div
          className="mt-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-10"
          style={{ borderRadius: 'var(--ik-radius)' }}
          role="region"
          aria-live="polite"
          aria-label={`Step ${active.n}: ${active.title}`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="ik-display text-[3.4rem] leading-none tabular-nums text-[var(--ik-accent-2)]">
                  {String(active.n).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">
                    Step {active.n} of {STEPS.length} · Demo journey
                  </p>
                  <h2 className="ik-display mt-1 text-[2.1rem] leading-none tracking-[-0.015em] sm:text-[2.5rem]">
                    {active.title}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-base font-semibold leading-relaxed">{active.text}</p>
              <p className="mt-3 text-sm leading-relaxed ik-muted">{active.detail}</p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--ik-line)] bg-[var(--ik-surface-2)] px-3.5 py-1.5 text-[11px] font-semibold ik-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {active.duration}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="ik-eyebrow">At this step</p>
                <ul className="mt-4 space-y-3.5">
                  {active.checklist.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface)] text-[var(--ik-accent-text)]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[var(--ik-line)] pt-4 text-[11px] leading-relaxed ik-muted">
                  Sample checklist for illustration. No real requirement, deadline or assessment is represented.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="ik-btn ik-btn-outline ik-btn-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous Step
            </button>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
              {step} / {STEPS.length}
            </p>
            {step < STEPS.length ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                className="ik-btn ik-btn-sm"
              >
                Next Step <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <Link to="/education/contact" className="ik-btn ik-btn-sm">
                Start Demo Enquiry <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* Sample fees + caveat */}
        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="ik-eyebrow">Transparency preview</p>
            <h2 className="ik-display mt-2 text-[2.2rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              Sample fee illustration.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed ik-muted">
              A fictional fee table, shown to demonstrate how schools can present costs clearly. Every figure below is
              invented demo data — not a quote, and no real fee, discount or payment term is represented.
            </p>

            <div className="mt-6 overflow-x-auto border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[var(--ik-surface-2)]">
                    <th scope="col" className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Track</th>
                    <th scope="col" className="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Monthly (demo)</th>
                    <th scope="col" className="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Admission (one-time)</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_FEES.map((f, i) => (
                    <tr key={f.track} className={i % 2 === 0 ? 'bg-[var(--ik-surface)]' : 'bg-[var(--ik-surface-2)]'}>
                      <th scope="row" className="px-4 py-3.5 font-semibold">{f.track}</th>
                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums">{formatPKR(f.monthly)}</td>
                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums">{formatPKR(f.admission)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed ik-muted">
              Illustrative sample figures in PKR only. No real fee schedule, sibling discount, transport charge or
              refund policy is implied.
            </p>
          </div>

          <aside className="min-w-0 lg:col-span-5">
            <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
              <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="ik-display mt-5 text-[1.9rem] leading-none">What this tracker is — and isn&rsquo;t.</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed ik-muted">
                <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />An interactive illustration of a school&rsquo;s admissions process.</li>
                <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />A frontend demonstration — nothing is sent, stored or assessed.</li>
                <li className="flex gap-3"><span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center text-[var(--ik-accent-text)]" aria-hidden="true"><X className="h-4 w-4" /></span>Not a real application, placement decision or fee quotation.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--ik-line)] pt-5">
                <Link to="/education/contact" className="ik-btn ik-btn-sm">Ask a Question</Link>
                <Link to="/education/academics" className="ik-btn ik-btn-outline ik-btn-sm">View Tracks</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">Admissions FAQ</p>
            <h2 className="ik-display mt-2 text-[2.2rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              Questions, answered plainly.
            </h2>
            <p className="mt-3 text-sm leading-relaxed ik-muted">
              A few notes on what this fictional academy demo is — and what it is not.
            </p>
            <Link to="/education/contact" className="ik-btn ik-btn-outline mt-6">Contact Admissions</Link>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="ik-faq border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <summary className="flex items-center justify-between gap-4 text-base font-bold sm:text-lg">
                  {f.q}
                  <Plus className="ik-faq-plus h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed ik-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="ik-wrap py-8">
        <DemoNotice>
          Westbridge Academy&rsquo;s admissions tracker, steps, checklists and sample fees are fictional demonstration
          content for KH Digital Showroom. No application is received, no student is assessed and no enrolment or fee
          is represented.
        </DemoNotice>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Faculty                                                                   */
/* -------------------------------------------------------------------------- */

function EducationFaculty() {
  const [searchParams, setSearchParams] = useSearchParams();
  const deptParam = searchParams.get('dept');
  const activeDept = deptParam && DEPTS.includes(deptParam) ? deptParam : 'All';

  const updateDept = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') next.delete('dept');
    else next.set('dept', value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(
    () => FACULTY.filter((f) => activeDept === 'All' || f.dept === activeDept),
    [activeDept],
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Faculty directory · Eight fictional educators"
        title="Teachers with clear points of view."
        lead="Eight sample faculty members imagined for Westbridge Academy — each with a subject focus, a short biography and a plain-language teaching philosophy. Use the department chips to narrow the directory."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="ik-label">Filter by department</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateDept('All')}
                  aria-pressed={activeDept === 'All'}
                  className={`ik-chip ${activeDept === 'All' ? 'ik-chip-active' : ''}`}
                >
                  All
                  <span className="ml-1 text-[10px] tabular-nums opacity-60">{FACULTY.length}</span>
                </button>
                {DEPTS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => updateDept(d)}
                    aria-pressed={activeDept === d}
                    className={`ik-chip ${activeDept === d ? 'ik-chip-active' : ''}`}
                  >
                    {d}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">
                      {FACULTY.filter((f) => f.dept === d).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <p className="text-sm font-semibold tabular-nums" role="status">
                Showing {filtered.length} of {FACULTY.length} faculty
              </p>
              {activeDept !== 'All' && (
                <button type="button" onClick={() => updateDept('All')} className="ik-btn ik-btn-outline ik-btn-sm">
                  Clear filter
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filtered.map((f) => (
            <article
              key={f.slug}
              className="flex flex-col border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 transition-colors hover:border-[var(--ik-accent)] sm:p-7"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <div className="flex items-start justify-between gap-4">
                <Crest initials={f.initials} className="h-16 w-16 text-xl" />
                <span className="ik-tag ik-tag-accent">{f.dept}</span>
              </div>
              <h2 className="ik-display mt-5 text-[1.9rem] leading-none tracking-[-0.015em]">{f.name}</h2>
              <p className="mt-1.5 text-sm font-semibold text-[var(--ik-accent-text)]">{f.role}</p>
              <p className="mt-3 text-sm font-medium">{f.focus}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{f.bio}</p>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--ik-line)] pt-4 text-xs">
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Experience (sample)</dt>
                  <dd className="mt-1 font-bold tabular-nums">{f.years}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Qualification (fictional)</dt>
                  <dd className="mt-1 font-bold leading-snug">{f.quals}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-6 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:p-8 lg:grid-cols-12" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">Monogram portraits · No stock faces</p>
            <h2 className="ik-display mt-2 text-[2rem] leading-none tracking-[-0.015em] sm:text-[2.3rem]">
              A fictional faculty, drawn with typography.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed ik-muted">
              Rather than attaching stock photographs to invented people, each profile uses a brass-ringed monogram.
              Names, roles, biographies, experience and qualifications are all sample content created for this demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link to="/education/academics" className="ik-btn">Explore Academics <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/education/contact" className="ik-btn ik-btn-outline">Contact Desk</Link>
          </div>
        </div>

        <DemoNotice className="mt-6">
          All eight faculty members, their roles, qualifications, biographies and experience are fictional sample
          content for KH Digital Showroom. Monograms are decorative initials, not photographs of real people.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Campus & gallery                                                          */
/* -------------------------------------------------------------------------- */

function EducationCampus() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const activeImg = lightbox !== null ? GALLERY[lightbox] : null;

  const stepImage = (dir: 1 | -1) => {
    setLightbox((i) => (i === null ? null : (i + dir + GALLERY.length) % GALLERY.length));
  };

  return (
    <div>
      <SubPageHeader
        eyebrow="Campus &amp; facilities · Fictional grounds"
        title="Spaces designed for wonder and quiet."
        lead="A fictional campus built from reading corners, laboratories, a robotics studio and generous grounds. Explore six sample facilities, then open the gallery to preview the illustrative photography."
      />

      <section className="ik-wrap py-12 md:py-16">
        {/* Collage */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative overflow-hidden border border-[var(--ik-line)] lg:col-span-8" style={{ borderRadius: 'var(--ik-radius)' }}>
            <img
              src={`${IMG}/campus.jpg`}
              alt="Westbridge Academy — illustrative campus building and grounds"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">Illustrative campus view</p>
                <p className="ik-display mt-1 text-[2rem] leading-none text-white sm:text-4xl">A place to linger and learn.</p>
              </div>
              <span className="bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)]">
                Fictional campus
              </span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img src={`${IMG}/sign.jpg`} alt="Illustrative campus entrance sign" loading="lazy" className="aspect-[16/10] w-full object-cover lg:aspect-[16/9]" />
            </div>
            <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img src={`${IMG}/grad.jpg`} alt="Illustrative graduation celebration" loading="lazy" className="aspect-[16/10] w-full object-cover lg:aspect-[16/9]" />
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Campus facilities · Demo overview</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.02em] sm:text-[2.9rem]">
              Six spaces, each with a <span className="italic text-[var(--ik-accent-text)]">clear purpose.</span>
            </h2>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((f) => (
              <article
                key={f.name}
                className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="overflow-hidden">
                  <img
                    src={`${IMG}/${f.img}.jpg`}
                    alt={`${f.name} — illustrative campus photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">{f.tag}</p>
                  <h3 className="ik-display mt-2 text-[1.65rem] leading-none tracking-[-0.01em]">{f.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{f.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery + lightbox */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Campus gallery · Demo lightbox</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.02em] sm:text-[2.9rem]">
                Ten frames from an <span className="italic text-[var(--ik-accent-text)]">imagined campus.</span>
              </h2>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">Click any image to enlarge</p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g, i) => (
              <button
                key={`${g.img}-${i}`}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open image: ${g.caption}`}
                className={`group relative block overflow-hidden border border-[var(--ik-line)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ik-accent)] ${
                  i === 0 ? 'col-span-2 row-span-2 min-h-[220px]' : 'aspect-[4/3]'
                }`}
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <img
                  src={`${IMG}/${g.img}.jpg`}
                  alt={g.caption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute left-3 top-3 bg-black/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white tabular-nums backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3.5 text-[11px] font-semibold leading-snug text-white sm:text-xs">
                  {g.caption}
                </span>
              </button>
            ))}
          </div>

          <DemoNotice className="mt-6">
            All gallery images are illustrative stock photography and do not depict a real Westbridge campus or real
            students. The lightbox is a frontend demonstration that runs entirely in your browser.
          </DemoNotice>
        </div>
      </section>

      {activeImg && lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Campus gallery preview"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-[var(--ik-radius)] border border-white/15 bg-black">
              <img
                src={`${IMG}/${activeImg.img}.jpg`}
                alt={activeImg.caption}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Campus gallery · {lightbox + 1} / {GALLERY.length}
                </p>
                <p className="mt-1 text-sm font-semibold">{activeImg.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => stepImage(-1)} aria-label="Previous image" className="ik-icon-btn !border-white/25 !text-white">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => stepImage(1)} aria-label="Next image" className="ik-icon-btn !border-white/25 !text-white">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setLightbox(null)} aria-label="Close gallery preview" className="ik-icon-btn !border-white/25 !text-white">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  News & events                                                             */
/* -------------------------------------------------------------------------- */

function EducationNews() {
  const [tagFilter, setTagFilter] = useState('All');
  const filtered = useMemo(
    () => NEWS.filter((n) => tagFilter === 'All' || n.tag === tagFilter),
    [tagFilter],
  );
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <SubPageHeader
        eyebrow="News &amp; events · Six demo notices"
        title="Life at Westbridge, in brief."
        lead="Exhibitions, open houses, publications and campus updates — six fictional notices written to show how a school’s newsroom could feel calm and readable. Filter by category to narrow the list."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="ik-label">Filter by category</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {NEWS_TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTagFilter(t)}
                    aria-pressed={tagFilter === t}
                    className={`ik-chip ${tagFilter === t ? 'ik-chip-active' : ''}`}
                  >
                    {t}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">
                      {t === 'All' ? NEWS.length : NEWS.filter((n) => n.tag === t).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <p className="shrink-0 text-sm font-semibold tabular-nums" role="status">
              Showing {filtered.length} of {NEWS.length} notices
            </p>
          </div>
        </div>

        {featured && (
          <article
            className="mt-8 grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <div className="relative lg:col-span-7">
              <img
                src={`${IMG}/${featured.img}.jpg`}
                alt={`${featured.title} — illustrative school photography`}
                className="h-full min-h-[240px] w-full object-cover lg:absolute lg:inset-0"
              />
              <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                Featured notice
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="ik-tag ik-tag-accent">{featured.tag}</span>
                <span className="text-[11px] font-semibold ik-muted">{featured.date}</span>
              </div>
              <h2 className="ik-display mt-4 text-[2rem] leading-[1.06] tracking-[-0.015em] sm:text-[2.4rem]">
                {featured.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed ik-muted sm:text-[15px]">{featured.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--ik-line)] pt-5">
                <Link to="/education/contact" className="ik-btn ik-btn-sm">
                  Ask About This Notice <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link to="/education/admissions" className="ik-btn ik-btn-outline ik-btn-sm">Admissions Tracker</Link>
              </div>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((n) => (
              <article
                key={n.title}
                className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="overflow-hidden">
                  <img
                    src={`${IMG}/${n.img}.jpg`}
                    alt={`${n.title} — illustrative school photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="ik-tag">{n.tag}</span>
                    <span className="text-[11px] font-semibold ik-muted">{n.date}</span>
                  </div>
                  <h3 className="ik-display mt-3 text-[1.5rem] leading-[1.08] tracking-[-0.01em]">{n.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{n.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center" style={{ borderRadius: 'var(--ik-radius)' }}>
            <h2 className="ik-display text-3xl">No demo notices in this category</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Try another category to see the sample notices.</p>
            <button type="button" onClick={() => setTagFilter('All')} className="ik-btn mt-6">Show All Notices</button>
          </div>
        )}

        <div
          className="mt-10 flex flex-col items-start justify-between gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ borderRadius: 'var(--ik-radius)' }}
        >
          <div>
            <p className="ik-eyebrow">Demo newsroom</p>
            <h2 className="ik-display mt-2 text-[1.9rem] leading-none tracking-[-0.015em] sm:text-[2.2rem]">
              Every notice here is fictional sample content.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed ik-muted">
              Dates, events, publications and announcements are invented for KH Digital Showroom. Nothing is a real
              school event, result or communication.
            </p>
          </div>
          <Link to="/education/contact" className="ik-btn shrink-0">
            Contact the Desk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function EducationAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Westbridge Academy · Fictional institution"
        title="A school imagined around attention."
        lead="Westbridge Academy is a fictional academic concept created for KH Digital Showroom — a study in how a school website can feel like parchment, purpose and quiet confidence rather than a brochure."
      />

      <section className="ik-wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/library.jpg`}
                alt="Illustrative school library shelves and reading space"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-12">
              <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/apple.jpg`}
                  alt="Illustrative still life with books and an apple"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="ik-display text-4xl leading-none tabular-nums">13</p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Illustrative frames</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.02] tracking-[-0.02em] sm:text-5xl">
            Parchment warmth. <span className="italic text-[var(--ik-accent-text)]">Oxblood confidence.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Most school websites try to say everything at once. Westbridge Academy starts from the opposite instinct:
            one clear thought per section, generous margins, a serif voice that sounds like a head teacher who reads,
            and brass details that reward a closer look.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            The palette pairs warm parchment with a deep oxblood accent and archival navy bands, set in Marcellus and DM
            Sans. Every interaction — the admissions tracker, the faculty filter, the campus lightbox — is designed to
            inform first and impress second.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-4">
            {[
              ['06', 'Academic tracks'],
              ['08', 'Fictional faculty'],
              ['13', 'Demo images'],
              ['04', 'Admissions steps'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-[2.1rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/education/academics" className="ik-btn">Explore Academics <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/education/contact" className="ik-btn ik-btn-outline">Contact Admissions</Link>
          </div>
        </div>
      </section>

      {/* Principal quote */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <Crest initials="KM" className="h-16 w-16 text-xl" />
              <div>
                <p className="ik-display text-xl leading-none">Prof. Khalid Mahmood</p>
                <p className="mt-1.5 text-xs font-semibold text-[var(--ik-accent-text)]">Principal (Demo) · Fictional profile</p>
              </div>
            </div>
            <div className="mt-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/reading.jpg`}
                alt="Illustrative student reading quietly"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <Quote className="h-8 w-8 text-[var(--ik-accent-2)]" aria-hidden="true" />
            <blockquote className="ik-display mt-4 text-[1.9rem] leading-[1.18] tracking-[-0.015em] sm:text-[2.5rem]">
              “A good school is not loud about its values. You can hear them in the way children ask questions, and in
              the way they answer each other.”
            </blockquote>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] ik-muted">
              Fictional quote · Demonstration content
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="ik-eyebrow">What we stand for (in this demo)</p>
          <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.9rem]">
            Four commitments, written for the wall.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.no} className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
              <span className="ik-display text-4xl leading-none tabular-nums text-[var(--ik-accent-2)]">{v.no}</span>
              <h3 className="ik-display mt-5 text-[1.55rem] leading-tight tracking-[-0.01em]">{v.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed ik-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Data note */}
      <section className="ik-wrap pb-16 md:pb-20">
        <div className="grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="ik-eyebrow">Imagery &amp; data note</p>
            <h2 className="ik-display mt-2 text-[2rem] leading-[1.05] tracking-[-0.015em] sm:text-4xl">
              This is a demonstration, not a school.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted">
              Westbridge Academy, its programs, faculty, news, fees, facilities and admissions process are fictional
              sample content created for KH Digital Showroom. Photographs are illustrative stock imagery and do not
              depict the fictional people or places described. No real accreditation, admission, curriculum or fee is
              represented anywhere on this site.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/education/admissions" className="ik-btn ik-btn-outline">See the Demo Tracker</Link>
              <Link to="/education/campus" className="ik-btn ik-btn-outline">Browse the Campus</Link>
            </div>
          </div>
          <div className="relative min-h-[240px] lg:col-span-5">
            <img
              src={`${IMG}/books.jpg`}
              alt="Illustrative stack of books and study materials"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function EducationContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Admissions enquiry');
  const [level, setLevel] = useState('Not sure yet');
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
    setTopic('Admissions enquiry');
    setLevel('Not sure yet');
    setMessage('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `WESTBRIDGE ACADEMY (${topic}${level !== 'Not sure yet' ? ` · ${level}` : ''}${message.trim() ? `: ${message.slice(0, 90)}` : ''})`,
    'School & Education',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Admissions desk (demo)"
        title="Begin with a simple hello."
        lead="Ask about this fictional academy, request a sample campus visit or talk about building a real website for your school. This form is a demonstration — nothing is sent, stored or booked."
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
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Admissions desk hours (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Friday · 9:00 AM – 3:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Fictional campus · Lahore (no real address)
            </p>
            <div className="mt-5 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/sign.jpg`}
                alt="Illustrative campus sign at the entrance"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Demo content only. For a real school enquiry, please contact the KH Digital Showroom desk directly.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10" style={{ borderRadius: 'var(--ik-radius)' }}>
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.02em] sm:text-4xl">
                Thank you, {name.trim().split(' ')[0]}.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample note about <strong className="text-[var(--ik-ink)]">{topic}</strong> is
                ready if you would like to continue on WhatsApp — about this fictional academy or a real website for your
                school.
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
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Interested stage</dt>
                  <dd className="mt-0.5 font-semibold">{level}</dd>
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
                Demo only — no enquiry, application or visit is transmitted, stored or booked.
              </p>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <p className="ik-eyebrow">Admissions &amp; general enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-[2rem] leading-[1.05] tracking-[-0.02em] sm:text-4xl">
                Tell us a little about you.
              </h2>
              <p className="mt-2 text-sm leading-relaxed ik-muted">
                Demonstration only — please do not enter real student or family details.
              </p>

              {err && (
                <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {err}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="edu-name" className="ik-label">Your name *</label>
                  <input
                    id="edu-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sanaullah Khan"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="edu-phone" className="ik-label">Pakistani mobile *</label>
                  <input
                    id="edu-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XXXXXXXXX"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="edu-topic" className="ik-label">I&rsquo;m writing about</label>
                  <select id="edu-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                    {[
                      'Admissions enquiry',
                      'Campus tour (demo)',
                      'Academic programmes',
                      'Sample fees & tracker',
                      'Build a website like this',
                      'General question',
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="edu-level" className="ik-label">Interested stage</label>
                  <select id="edu-level" value={level} onChange={(e) => setLevel(e.target.value)} className="ik-input">
                    <option>Not sure yet</option>
                    {PROGRAMS.map((p) => (
                      <option key={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="edu-msg" className="ik-label">Message (optional)</label>
                  <textarea
                    id="edu-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A short note — preferred start term, questions about a track, or your project..."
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
          Westbridge Academy is a fictional academic demonstration inside KH Digital Showroom. No real school,
          accreditation, admission, fee or campus is represented.
        </DemoNotice>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function EducationIndustryRoute() {
  return (
    <IndustryShell brandId="education" brandName="WESTBRIDGE ACADEMY" categoryName="School & Education">
      <EducationHeader />
      <main>
        <Routes>
          <Route index element={<EducationHome />} />
          <Route path="academics" element={<EducationAcademics />} />
          <Route path="programs/:slug" element={<EducationProgramDetail />} />
          <Route path="admissions" element={<EducationAdmissions />} />
          <Route path="faculty" element={<EducationFaculty />} />
          <Route path="campus" element={<EducationCampus />} />
          <Route path="news" element={<EducationNews />} />
          <Route path="about" element={<EducationAbout />} />
          <Route path="contact" element={<EducationContact />} />
          <Route
            path="*"
            element={
              <div className="ik-wrap py-24 text-center">
                <p className="ik-eyebrow justify-center">404</p>
                <h1 className="ik-display mt-3 text-5xl tracking-[-0.02em]">Page not found</h1>
                <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That page is not part of the Westbridge Academy demo.</p>
                <Link to="/education" className="ik-btn mt-7">Back to Westbridge Academy</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <EducationFooter />
    </IndustryShell>
  );
}
