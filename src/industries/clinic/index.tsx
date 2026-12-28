import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bone,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { DemoNotice, Marquee, SiteFooter, SiteHeader, SubPageHeader } from '../../shared/industry/IndustryKit';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/clinic';

interface Department {
  slug: string;
  name: string;
  desc: string;
  img: string;
  lead: string;
  hours: string;
  helps: string[];
}

const DEPARTMENTS: Department[] = [
  {
    slug: 'general-medicine',
    name: 'General Medicine',
    desc: 'Routine checkups and primary consultations (fictional demo).',
    img: 'consult',
    lead: 'Your first stop for everyday health questions: routine checkups, ongoing condition reviews and sensible guidance on what to do next.',
    hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
    helps: ['Routine wellness checkups', 'Fever, flu & seasonal illness', 'Ongoing condition reviews', 'Preventive health advice'],
  },
  {
    slug: 'cardiology',
    name: 'Cardiology',
    desc: 'Preventive heart screening and outpatient consultations.',
    img: 'stethoscope',
    lead: 'A calm, preventive approach to heart health — sample outpatient consultations and screening pathways built around listening first.',
    hours: 'Tue & Thu · 10:00 AM – 5:00 PM',
    helps: ['Blood pressure reviews', 'Preventive heart screening', 'Cholesterol & lifestyle guidance', 'Follow-up consultation planning'],
  },
  {
    slug: 'pediatrics',
    name: 'Pediatrics',
    desc: 'Child wellness schedules and family guidance.',
    img: 'care',
    lead: 'Gentle, unhurried consultations for growing children — sample wellness schedules, growth reviews and practical guidance for parents.',
    hours: 'Mon, Wed & Sat · 9:00 AM – 4:00 PM',
    helps: ['Well-child checkups', 'Growth & development reviews', 'Vaccination schedule advice', 'Parent coaching & reassurance'],
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    desc: 'Skin health evaluations and non-invasive care.',
    img: 'doctor',
    lead: 'Evidence-minded skin care for everyday concerns — sample evaluations for acne, eczema, pigmentation and sun protection.',
    hours: 'Tue & Fri · 11:00 AM – 6:00 PM',
    helps: ['Acne & breakout reviews', 'Eczema & sensitivity care', 'Pigmentation advice', 'Sun protection routines'],
  },
  {
    slug: 'orthopedics',
    name: 'Orthopedics',
    desc: 'Joint mobility consultations and recovery advice.',
    img: 'stetho-bw',
    lead: 'Helping you move comfortably again — sample consultations for joint pain, posture and staged recovery after strain or injury.',
    hours: 'Mon & Thu · 10:00 AM – 5:00 PM',
    helps: ['Joint & back pain reviews', 'Posture & mobility advice', 'Injury recovery planning', 'Exercise referral guidance'],
  },
  {
    slug: 'dental',
    name: 'Dental Care',
    desc: 'Routine hygiene and restorative dental appointments.',
    img: 'dental',
    lead: 'A bright, modern dental suite for sample hygiene visits, restorative consultations and nervous-patient-friendly appointments.',
    hours: 'Mon – Sat · 10:00 AM – 6:00 PM',
    helps: ['Routine hygiene reviews', 'Restorative consultation planning', 'Sensitivity & gum advice', 'Children’s dental habits'],
  },
];

interface Doctor {
  slug: string;
  name: string;
  dept: string;
  img: string;
  role: string;
  quals: string;
  focus: string;
  bio: string;
  experience: string;
  languages: string;
  days: string;
  slots: string[];
}

const DOCTORS: Doctor[] = [
  {
    slug: 'dr-imran-siddiqui',
    name: 'Dr. Imran Siddiqui',
    dept: 'General Medicine',
    img: 'doctor-phone',
    role: 'Consultant, General Medicine',
    quals: 'MBBS, FCPS (Internal Medicine) — fictional',
    focus: 'Preventive health, diabetes care & family medicine',
    bio: 'Imran takes a plain-language approach to adult health: listening to the full story, explaining the options and agreeing a next step that fits everyday life.',
    experience: '14 years (sample)',
    languages: 'English · Urdu',
    days: 'Mon, Wed, Fri',
    slots: ['10:00 AM', '12:30 PM', '05:00 PM'],
  },
  {
    slug: 'dr-sana-tariq',
    name: 'Dr. Sana Tariq',
    dept: 'Cardiology',
    img: 'doctor',
    role: 'Consultant Cardiologist',
    quals: 'MBBS, FCPS (Cardiology) — fictional',
    focus: 'Preventive cardiology & hypertension',
    bio: 'Sana focuses on prevention first — helping patients understand blood pressure, cholesterol and lifestyle changes without fear or jargon.',
    experience: '11 years (sample)',
    languages: 'English · Urdu',
    days: 'Tue, Thu',
    slots: ['10:30 AM', '01:00 PM', '04:00 PM'],
  },
  {
    slug: 'dr-kamran-ali',
    name: 'Dr. Kamran Ali',
    dept: 'Pediatrics',
    img: 'masked',
    role: 'Consultant Paediatrician',
    quals: 'MBBS, FCPS (Paediatrics) — fictional',
    focus: 'Newborn care, growth & immunisation',
    bio: 'Kamran is known for a patient, playful manner with children — and for taking the time to answer every parent’s question properly.',
    experience: '12 years (sample)',
    languages: 'English · Urdu',
    days: 'Mon, Wed, Sat',
    slots: ['09:30 AM', '11:30 AM', '03:00 PM'],
  },
  {
    slug: 'dr-mahnoor-zafar',
    name: 'Dr. Mahnoor Zafar',
    dept: 'Dermatology',
    img: 'doctor',
    role: 'Consultant Dermatologist',
    quals: 'MBBS, MD (Dermatology) — fictional',
    focus: 'Acne, eczema & pigmentation',
    bio: 'Mahnoor believes good skin care should be simple and sustainable, building routines around what a patient will actually keep doing.',
    experience: '9 years (sample)',
    languages: 'English · Urdu',
    days: 'Tue, Fri',
    slots: ['11:00 AM', '01:30 PM', '05:00 PM'],
  },
  {
    slug: 'dr-salman-raza',
    name: 'Dr. Salman Raza',
    dept: 'Orthopedics',
    img: 'doctor-phone',
    role: 'Consultant Orthopaedic Surgeon',
    quals: 'MBBS, FCPS (Orthopedics) — fictional',
    focus: 'Joint pain, posture & sports recovery',
    bio: 'Salman’s clinic is built around movement: accurate assessment, conservative care first and clear milestones for getting back to activity.',
    experience: '15 years (sample)',
    languages: 'English · Urdu',
    days: 'Mon, Thu',
    slots: ['10:00 AM', '12:00 PM', '04:30 PM'],
  },
  {
    slug: 'dr-hina-kamal',
    name: 'Dr. Hina Kamal',
    dept: 'Dental Care',
    img: 'doctor',
    role: 'Consultant Dental Surgeon',
    quals: 'BDS, FCPS (Operative Dentistry) — fictional',
    focus: 'Preventive dentistry & gentle hygiene',
    bio: 'Hina is especially good with nervous patients — explaining each step in advance and keeping appointments calm and unrushed.',
    experience: '8 years (sample)',
    languages: 'English · Urdu',
    days: 'Mon – Sat',
    slots: ['10:00 AM', '12:30 PM', '03:30 PM'],
  },
  {
    slug: 'dr-faisal-noor',
    name: 'Dr. Faisal Noor',
    dept: 'General Medicine',
    img: 'masked',
    role: 'Consultant, General Medicine',
    quals: 'MBBS, MRCP (UK) — fictional',
    focus: 'Respiratory health & routine screening',
    bio: 'Faisal enjoys the detective work of general medicine: joining the dots between symptoms and building a clear, manageable plan.',
    experience: '10 years (sample)',
    languages: 'English · Urdu',
    days: 'Tue, Thu, Sat',
    slots: ['09:30 AM', '11:00 AM', '05:30 PM'],
  },
  {
    slug: 'dr-ayesha-rashid',
    name: 'Dr. Ayesha Rashid',
    dept: 'Pediatrics',
    img: 'doctor',
    role: 'Consultant Paediatrician',
    quals: 'MBBS, DCH — fictional',
    focus: 'Child nutrition & growth',
    bio: 'Ayesha supports families with practical feeding and growth advice, delivered in a warm and unhurried consultation.',
    experience: '7 years (sample)',
    languages: 'English · Urdu',
    days: 'Tue, Fri',
    slots: ['10:00 AM', '12:30 PM', '04:00 PM'],
  },
  {
    slug: 'dr-bilal-hassan',
    name: 'Dr. Bilal Hassan',
    dept: 'Cardiology',
    img: 'doctor-phone',
    role: 'Consultant Cardiologist',
    quals: 'MBBS, FCPS (Cardiology) — fictional',
    focus: 'Heart rhythm & preventive screening',
    bio: 'Bilal takes time to explain test results clearly, focusing on what they mean for day-to-day life rather than just the numbers.',
    experience: '13 years (sample)',
    languages: 'English · Urdu',
    days: 'Wed, Sat',
    slots: ['10:30 AM', '01:00 PM', '04:00 PM'],
  },
  {
    slug: 'dr-nida-farooq',
    name: 'Dr. Nida Farooq',
    dept: 'Dental Care',
    img: 'doctor',
    role: 'Consultant Dental Surgeon',
    quals: 'BDS, MSc (Orthodontics) — fictional',
    focus: 'Restorative & children’s dentistry',
    bio: 'Nida balances aesthetics with function, making every treatment plan easy to understand and easy to say yes to.',
    experience: '9 years (sample)',
    languages: 'English · Urdu',
    days: 'Mon, Wed, Fri',
    slots: ['10:30 AM', '01:30 PM', '04:30 PM'],
  },
];

const PATIENT_SERVICES = [
  { img: 'consult', name: 'Outpatient Consultations', desc: 'Unhurried consultations across six departments, with clear explanations and sensible next steps.', points: ['Sample 30-minute slots', 'Plain-language care plans', 'Family-friendly guidance'] },
  { img: 'stethoscope', name: 'Diagnostic & Lab Coordination', desc: 'We help you understand which sample tests might be discussed and how results are typically reviewed.', points: ['Sample test guidance', 'Result review conversations', 'Coordinated follow-ups'] },
  { img: 'care', name: 'Family & Child Wellness', desc: 'Supportive checkups for every age — from newborn questions to adult preventive reviews.', points: ['Growth & wellness reviews', 'Vaccination schedule advice', 'Parent coaching'] },
  { img: 'dental', name: 'Dental Hygiene & Restorations', desc: 'Preventive hygiene visits and restorative consultations in a bright, calming dental suite.', points: ['Gentle hygiene reviews', 'Clear treatment options', 'Nervous-patient friendly'] },
  { img: 'stetho-bw', name: 'Preventive Health Screening', desc: 'Structured sample screening reviews designed around your age, family history and lifestyle.', points: ['Blood pressure & BMI', 'Lifestyle review', 'Personalised checklist'] },
  { img: 'hands', name: 'Minor Procedure Support', desc: 'Calm, well-explained support for minor procedures with clear aftercare instructions (demo content).', points: ['Pre-procedure briefing', 'Aftercare guidance', 'Follow-up planning'] },
];

const VISIT_STEPS = [
  { no: '01', title: 'Choose a department', text: 'Six fictional departments, each with a clear focus and a simple overview of what they help with.' },
  { no: '02', title: 'Pick a doctor & slot', text: 'Every profile shows sample clinic days and time slots, so you know what to expect before you ask.' },
  { no: '03', title: 'Send a demo request', text: 'Share only your name, phone and slot preference. No medical history is ever collected in this demo.' },
];

const SLOTS = ['09:30 AM', '11:00 AM', '12:30 PM', '03:00 PM', '05:00 PM'];

const FAQS = [
  { q: 'Is Nova Care Clinic a real clinic?', a: 'No. Nova Care Clinic is a fictional healthcare website concept built inside KH Digital Showroom. Departments, doctors, schedules and services are sample content for demonstration.' },
  { q: 'Do you store medical details?', a: 'Never. This demo form does not collect medical history, test results or any sensitive health data, and nothing you type is sent or stored. Please do not enter real medical information.' },
  { q: 'How does the demo appointment request work?', a: 'Pick a department, doctor, date and sample slot, add your name and mobile number, and the final step prepares a demonstration summary you can continue on WhatsApp if you would like a website like this.' },
  { q: 'Can I use this design for my own clinic?', a: 'Yes — the KH Digital Showroom desk can build a real website tailored to your practice. Use the contact page to prepare a message about your project.' },
];

const NAV = [
  { label: 'Departments', to: '/clinic/departments' },
  { label: 'Doctors', to: '/clinic/doctors' },
  { label: 'Services', to: '/clinic/services' },
  { label: 'About', to: '/clinic/about' },
  { label: 'Contact', to: '/clinic/contact' },
];

function ClinicHeader() {
  return (
    <SiteHeader
      brandName="Nova Care Clinic"
      categoryName="Clinic & Healthcare"
      mark="clinic"
      homePath="/clinic"
      nav={NAV}
      announcement="Fictional Clinic Demo · Mon–Sat 9:00 AM – 9:00 PM · 6 Departments · 10 Sample Doctors · No Real Medical Advice"
      cta={{ label: 'Appointment', to: '/clinic/appointment' }}
      wordmarkClass="text-[19px] sm:text-[21px] tracking-[0.01em]"
    />
  );
}

function ClinicFooter() {
  return (
    <SiteFooter
      brandName="Nova Care Clinic"
      categoryName="Clinic & Healthcare"
      mark="clinic"
      tagline="A fictional clinic built around calm, rounded design and privacy-first appointment requests — imagined for KH Digital Showroom."
      nav={[
        { label: 'Home', to: '/clinic' },
        { label: 'Departments (6)', to: '/clinic/departments' },
        { label: 'Doctors (10)', to: '/clinic/doctors' },
        { label: 'Patient Services', to: '/clinic/services' },
      ]}
      secondaryNav={[
        { label: 'Appointment Request (Demo)', to: '/clinic/appointment' },
        { label: 'About', to: '/clinic/about' },
        { label: 'Contact', to: '/clinic/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Nova Care Clinic is a fictional healthcare demonstration inside KH Digital Showroom. Departments, doctors, qualifications, schedules and services are sample content. Nothing here is medical advice, no doctor is real and no appointment is booked."
    />
  );
}

function DeptIcon({ slug, className = 'h-5 w-5' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'general-medicine':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'cardiology':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'pediatrics':
      return <Baby className={className} aria-hidden="true" />;
    case 'dermatology':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'orthopedics':
      return <Bone className={className} aria-hidden="true" />;
    default:
      return <Smile className={className} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function ClinicHome() {
  const featuredDoctors = [DOCTORS[0], DOCTORS[1], DOCTORS[2]];

  return (
    <div>
      {/* Calm rounded hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--ik-accent-2)] opacity-20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[var(--ik-accent)] opacity-10 blur-3xl" aria-hidden="true" />
        <div className="ik-wrap relative grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="ik-eyebrow">
              <HeartPulse className="h-4 w-4" aria-hidden="true" />
              Calm, connected care · Fictional demo clinic
            </p>
            <h1 className="ik-display mt-5 text-[3.1rem] leading-[0.98] tracking-[-0.03em] sm:text-[4.2rem] lg:text-[4.9rem]">
              A calmer way to feel <span className="italic text-[var(--ik-accent-text)]">looked after.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted sm:text-base">
              Six fictional departments, ten sample doctors and a gentle appointment request built around one idea:
              healthcare websites should feel reassuring, never overwhelming.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/clinic/appointment" className="ik-btn ik-btn-lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Request an Appointment
              </Link>
              <Link to="/clinic/doctors" className="ik-btn ik-btn-lg ik-btn-outline">
                Find a Doctor <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-9 grid max-w-xl gap-3 text-sm sm:grid-cols-3">
              {['Clear departments', 'Privacy-first forms', 'No medical records'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-[calc(var(--ik-radius)-4px)] border border-[var(--ik-line)] bg-[var(--ik-surface)] px-3.5 py-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
              <div className="overflow-hidden rounded-[calc(var(--ik-radius)+16px)] border border-[var(--ik-line)] bg-[var(--ik-surface)] shadow-[0_40px_80px_-50px_rgba(11,110,105,0.55)]">
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Nova Care Clinic — illustrative calm modern clinic reception"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>

              <div className="absolute -left-2 top-6 hidden w-[190px] rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 shadow-[0_20px_45px_-28px_rgba(14,42,43,0.5)] sm:block lg:-left-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    <Clock className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Demo hours</p>
                    <p className="text-sm font-bold leading-tight">Mon – Sat</p>
                  </div>
                </div>
                <p className="mt-2.5 text-xs font-semibold tabular-nums ik-muted">9:00 AM – 9:00 PM</p>
              </div>

              <div className="absolute -bottom-5 right-2 w-[240px] rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 shadow-[0_24px_50px_-30px_rgba(14,42,43,0.55)] sm:right-6">
                <div className="flex -space-x-2.5">
                  {['doctor', 'doctor-phone', 'masked'].map((img, i) => (
                    <img
                      key={img}
                      src={`${IMG}/${img}.jpg`}
                      alt={`Illustrative sample doctor portrait ${i + 1}`}
                      className="h-10 w-10 rounded-full border-2 border-[var(--ik-surface)] object-cover"
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm font-bold leading-tight">10 fictional doctors</p>
                <p className="mt-0.5 text-[11px] ik-muted">Sample profiles &amp; schedules</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['General Medicine', 'Cardiology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'Dental Care']} />

      {/* Three quick pathways */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { no: '01', title: 'Book a demo visit', text: 'Pick a department, doctor and sample time slot in a short, privacy-first request.', to: '/clinic/appointment', label: 'Request appointment' },
              { no: '02', title: 'Find the right doctor', text: 'Browse ten fictional profiles with clear focus areas, sample days and gentle guidance.', to: '/clinic/doctors', label: 'Open doctor finder' },
              { no: '03', title: 'Explore departments', text: 'Six focused departments — each with an overview of what it helps with and who you might meet.', to: '/clinic/departments', label: 'View departments' },
            ].map((c) => (
              <Link
                key={c.no}
                to={c.to}
                className="group flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 transition-colors hover:border-[var(--ik-accent)] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    {c.no === '01' ? <CalendarDays className="h-5 w-5" aria-hidden="true" /> : c.no === '02' ? <Users className="h-5 w-5" aria-hidden="true" /> : <Stethoscope className="h-5 w-5" aria-hidden="true" />}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">Step {c.no}</span>
                </div>
                <h2 className="ik-display mt-5 text-[1.7rem] leading-tight tracking-[-0.02em]">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{c.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {c.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Departments · Six areas of care</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
                Focused teams for <span className="italic text-[var(--ik-accent-text)]">everyday peace of mind.</span>
              </h2>
            </div>
            <Link to="/clinic/departments" className="ik-btn ik-btn-outline shrink-0">
              All Departments <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((d) => {
              const count = DOCTORS.filter((doc) => doc.dept === d.name).length;
              return (
                <Link
                  key={d.slug}
                  to={`/clinic/departments/${d.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                >
                  <div className="ik-zoom relative overflow-hidden">
                    <img src={`${IMG}/${d.img}.jpg`} alt={`${d.name} — illustrative clinic photography`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                    <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface)] text-[var(--ik-accent-text)] shadow-sm">
                      <DeptIcon slug={d.slug} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="ik-display text-[1.75rem] leading-none tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{d.name}</h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{d.desc}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--ik-line)] pt-4">
                      <span className="ik-tag">{count} sample doctor{count > 1 ? 's' : ''}</span>
                      <span className="text-[11px] font-semibold tabular-nums ik-muted">{d.hours}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Nova Care — split with stats */}
      <section className="ik-section">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/care.jpg`} alt="Illustrative doctor speaking warmly with a patient" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="col-span-5 flex flex-col gap-4 pt-10">
                <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/reception.jpg`} alt="Illustrative calm clinic reception area" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </div>
                <div className="rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]">
                  <p className="ik-display text-4xl leading-none tabular-nums">10</p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Sample doctors</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="ik-eyebrow">The Nova Care approach</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
              Soft on the eyes. <span className="italic text-[var(--ik-accent-text)]">Clear in the details.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed ik-muted">
              Healthcare pages carry enough weight already. This demo keeps the interface light and rounded, uses a
              calm teal palette with a warm coral accent, and makes every next step obvious.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-5 border-t border-[var(--ik-line)] pt-6">
              {[
                ['06', 'Departments'],
                ['10', 'Fictional doctors'],
                ['05', 'Sample slots / day'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="ik-display text-[2.3rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 space-y-4">
              {[
                ['Plain-language care', 'Department overviews describe what each team helps with — no intimidating medical jargon.'],
                ['Privacy by default', 'Appointment and contact forms never ask for medical history, reports or sensitive health details.'],
                ['Rounded, readable design', 'Generous cards, soft corners and large type make the page easy to scan on any screen.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed ik-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Doctors preview */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">People you might meet</p>
              <h2 className="ik-display mt-3 max-w-xl text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
                Ten fictional doctors. <span className="italic text-[var(--ik-accent-text)]">One unhurried standard.</span>
              </h2>
            </div>
            <Link to="/clinic/doctors" className="ik-btn ik-btn-outline shrink-0">
              Doctor Finder <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDoctors.map((doc) => (
              <article key={doc.slug} className="flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <div className="relative overflow-hidden">
                  <img src={`${IMG}/${doc.img}.jpg`} alt={`${doc.name} — illustrative stock portrait for a fictional doctor`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-surface)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)]">
                    {doc.dept}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="ik-display text-[1.7rem] leading-none tracking-[-0.02em]">{doc.name}</h3>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--ik-accent-text)]">{doc.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{doc.focus}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                    <span className="text-xs font-semibold ik-muted">Days: {doc.days}</span>
                    <Link to={`/clinic/doctors/${doc.slug}`} className="ik-link !border-0 !pb-0">
                      Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visit steps + image */}
      <section className="ik-section">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">How a demo visit works</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-[2.9rem]">
              Three small steps. <span className="italic text-[var(--ik-accent-text)]">No clutter.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed ik-muted">
              The appointment request is a frontend demonstration. Nothing is sent, stored or confirmed — you only see a
              clear summary and an optional WhatsApp handoff.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/clinic/appointment" className="ik-btn">Request Appointment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/clinic/services" className="ik-btn ik-btn-outline">Patient Services</Link>
            </div>
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {VISIT_STEPS.map((s) => (
              <li key={s.no} className="flex gap-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6">
                <span className="ik-display shrink-0 text-3xl leading-none text-[var(--ik-accent-text)] tabular-nums">{s.no}</span>
                <div>
                  <h3 className="text-lg font-bold leading-tight">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed ik-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deep teal CTA band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Fictional clinic · Real design craft</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
              Not sure which department to start with?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              Send a general demo enquiry and we&rsquo;ll frame it as if a care coordinator were pointing you in the
              right direction — or reach the KH Digital Showroom desk about building a real clinic website.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <Link to="/clinic/contact" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">
              Contact the Desk <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/clinic/departments" className="ik-btn ik-btn-lg w-full !border-white/25 !text-white sm:w-auto">
              Browse Departments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Departments                                                               */
/* -------------------------------------------------------------------------- */

function ClinicDepartments() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Departments · Six fictional areas of care"
        title="Clear departments, each with a calm focus."
        lead="Every department below is a fictional demonstration with a short overview, sample clinic hours and the doctors you might meet. No real medical services are offered."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((d) => {
            const count = DOCTORS.filter((doc) => doc.dept === d.name).length;
            return (
              <Link
                key={d.slug}
                to={`/clinic/departments/${d.slug}`}
                className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              >
                <div className="ik-zoom relative overflow-hidden">
                  <img src={`${IMG}/${d.img}.jpg`} alt={`${d.name} — illustrative clinic photography`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface)] text-[var(--ik-accent-text)] shadow-sm">
                    <DeptIcon slug={d.slug} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="ik-display text-[1.8rem] leading-none tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{d.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{d.lead}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--ik-line)] pt-4">
                    <span className="ik-tag">{count} doctor{count > 1 ? 's' : ''}</span>
                    <span className="text-[11px] font-semibold tabular-nums ik-muted">{d.hours}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <DemoNotice className="mt-8">
          Department names, overviews, hours and doctor counts are fictional demonstration content. Nothing on this page
          is medical advice, and no real clinic departments exist.
        </DemoNotice>
      </section>
    </div>
  );
}

function ClinicDepartmentDetail() {
  const { slug } = useParams();
  const dept = DEPARTMENTS.find((d) => d.slug === slug);

  if (!dept) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Departments</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.03em]">Department not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That fictional department is not part of this demo clinic.</p>
        <Link to="/clinic/departments" className="ik-btn mt-7">All Departments</Link>
      </div>
    );
  }

  const idx = DEPARTMENTS.indexOf(dept);
  const next = DEPARTMENTS[(idx + 1) % DEPARTMENTS.length];
  const doctors = DOCTORS.filter((doc) => doc.dept === dept.name);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/clinic" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/clinic/departments" className="hover:text-[var(--ik-ink)]">Departments</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{dept.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
              <DeptIcon slug={dept.slug} className="h-6 w-6" />
            </span>
            <p className="ik-eyebrow mt-5">Department {String(idx + 1).padStart(2, '0')} · Demo overview</p>
            <h1 className="ik-display mt-3 text-[3rem] leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-[3.9rem]">{dept.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed ik-muted">{dept.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={`/clinic/appointment?dept=${encodeURIComponent(dept.name)}`} className="ik-btn ik-btn-lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Book Demo Visit
              </Link>
              <Link to="/clinic/doctors" className="ik-btn ik-btn-lg ik-btn-outline">See All Doctors</Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[calc(var(--ik-radius)+8px)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <img src={`${IMG}/${dept.img}.jpg`} alt={`${dept.name} — illustrative healthcare photography`} className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] px-5 py-4">
              <Clock className="h-[18px] w-[18px] shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Sample clinic hours</p>
                <p className="text-sm font-bold tabular-nums">{dept.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="ik-eyebrow">What this department helps with</p>
            <h2 className="ik-display mt-2 text-3xl leading-tight tracking-[-0.025em] sm:text-4xl">A clear list, before you book.</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dept.helps.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 text-sm font-medium">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <DemoNotice className="mt-5">
              This list is illustrative demonstration content for {dept.name}. It is not a clinical service list and
              should not be used for medical decisions.
            </DemoNotice>
          </div>

          <div className="lg:col-span-6">
            <p className="ik-eyebrow">Doctors in this department</p>
            <h2 className="ik-display mt-2 text-3xl leading-tight tracking-[-0.025em] sm:text-4xl">{doctors.length} fictional profile{doctors.length > 1 ? 's' : ''}.</h2>
            <div className="mt-6 space-y-3">
              {doctors.map((doc) => (
                <Link
                  key={doc.slug}
                  to={`/clinic/doctors/${doc.slug}`}
                  className="group flex items-center gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 transition-colors hover:border-[var(--ik-accent)]"
                >
                  <img src={`${IMG}/${doc.img}.jpg`} alt={`${doc.name} — illustrative stock portrait`} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="ik-display truncate text-xl leading-none tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{doc.name}</h3>
                    <p className="mt-1.5 text-xs font-semibold text-[var(--ik-accent-text)]">{doc.role}</p>
                    <p className="mt-0.5 truncate text-xs ik-muted">Sample days: {doc.days}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--ik-line)] pt-8 sm:flex-row">
          <Link to="/clinic/departments" className="ik-link"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All departments</Link>
          <Link to={`/clinic/departments/${next.slug}`} className="ik-link">Next: {next.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Doctors                                                                   */
/* -------------------------------------------------------------------------- */

function ClinicDoctors() {
  const [deptFilter, setDeptFilter] = useState('All');
  const filtered = useMemo(
    () => DOCTORS.filter((d) => deptFilter === 'All' || d.dept === deptFilter),
    [deptFilter],
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Doctor finder · 10 fictional profiles"
        title="Find a doctor by department."
        lead="Ten fictional doctors with sample clinic days, focus areas and stock portrait photography. Filter by department to narrow the list — no real qualifications, schedules or availability are represented."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <div>
            <label htmlFor="clinic-dept-filter" className="ik-label">Filter by department</label>
            <select
              id="clinic-dept-filter"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="ik-input !w-full sm:!w-[260px]"
            >
              <option value="All">All departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.slug} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm font-semibold tabular-nums" role="status">
              Showing {filtered.length} of {DOCTORS.length} doctors
            </p>
            {deptFilter !== 'All' && (
              <button type="button" onClick={() => setDeptFilter('All')} className="ik-btn ik-btn-outline ik-btn-sm">
                Clear filter
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <article key={doc.slug} className="flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]">
              <div className="relative overflow-hidden">
                <img src={`${IMG}/${doc.img}.jpg`} alt={`${doc.name} — illustrative stock portrait for a fictional doctor`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-surface)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)]">
                  {doc.dept}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="ik-display text-[1.75rem] leading-none tracking-[-0.02em]">{doc.name}</h2>
                <p className="mt-1.5 text-sm font-semibold text-[var(--ik-accent-text)]">{doc.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{doc.focus}</p>
                <dl className="mt-5 grid gap-2 border-t border-[var(--ik-line)] pt-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="ik-muted">Sample days</dt>
                    <dd className="font-semibold">{doc.days}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="ik-muted">Experience (sample)</dt>
                    <dd className="font-semibold tabular-nums">{doc.experience}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex gap-2">
                  <Link to={`/clinic/doctors/${doc.slug}`} className="ik-btn ik-btn-outline ik-btn-sm flex-1">
                    View Profile
                  </Link>
                  <Link
                    to={`/clinic/appointment?doctor=${doc.slug}`}
                    aria-label={`Request a demo appointment with ${doc.name}`}
                    className="ik-btn ik-btn-sm flex-1"
                  >
                    Book Demo
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">
          Every doctor, qualification, role, focus area and schedule on this page is fictional sample content.
          Portraits are illustrative stock photography and do not represent the fictional people described.
        </DemoNotice>
      </section>
    </div>
  );
}

function ClinicDoctorDetail() {
  const { slug } = useParams();
  const doc = DOCTORS.find((d) => d.slug === slug);

  if (!doc) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Doctors</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.03em]">Profile not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That fictional doctor is not part of this demo clinic.</p>
        <Link to="/clinic/doctors" className="ik-btn mt-7">Doctor Finder</Link>
      </div>
    );
  }

  const dept = DEPARTMENTS.find((d) => d.name === doc.dept);
  const idx = DOCTORS.indexOf(doc);
  const next = DOCTORS[(idx + 1) % DOCTORS.length];
  const prev = DOCTORS[(idx - 1 + DOCTORS.length) % DOCTORS.length];
  const peers = DOCTORS.filter((d) => d.dept === doc.dept && d.slug !== doc.slug);
  const whatsapp = buildDemoInquiryUrl(`NOVA CARE CLINIC (Demo appointment with ${doc.name} · ${doc.dept})`, 'Clinic & Healthcare');

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/clinic" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/clinic/doctors" className="hover:text-[var(--ik-ink)]">Doctors</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{doc.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[calc(var(--ik-radius)+8px)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <img src={`${IMG}/${doc.img}.jpg`} alt={`${doc.name} — illustrative stock portrait for a fictional doctor`} className="aspect-[4/5] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)]">
                Fictional profile · Stock portrait
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="text-xs leading-relaxed ik-muted">
                This is a demonstration profile. Qualifications and experience are invented sample content.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="ik-eyebrow">{doc.dept} · {doc.slug.startsWith('dr-') ? 'Consultant profile' : 'Profile'}</p>
            <h1 className="ik-display mt-3 text-[3rem] leading-[0.98] tracking-[-0.03em] sm:text-5xl">{doc.name}</h1>
            <p className="mt-2 text-lg font-semibold text-[var(--ik-accent-text)]">{doc.role}</p>
            <p className="mt-5 text-[15px] leading-relaxed ik-muted sm:text-base">{doc.bio}</p>

            <div className="mt-7 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
              <p className="ik-eyebrow">Focus areas</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {doc.focus.split(', ').map((f) => (
                  <span key={f} className="ik-tag">{f}</span>
                ))}
              </div>
              <dl className="mt-6 grid gap-4 border-t border-[var(--ik-line)] pt-5 sm:grid-cols-3">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Experience (sample)</dt>
                  <dd className="mt-1 text-sm font-bold tabular-nums">{doc.experience}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Languages</dt>
                  <dd className="mt-1 text-sm font-bold">{doc.languages}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Sample clinic days</dt>
                  <dd className="mt-1 text-sm font-bold">{doc.days}</dd>
                </div>
              </dl>
              <div className="mt-5 border-t border-[var(--ik-line)] pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Qualifications (fictional)</p>
                <p className="mt-1 text-sm font-semibold">{doc.quals}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/clinic/appointment?dept=${encodeURIComponent(doc.dept)}&doctor=${doc.slug}`} className="ik-btn ik-btn-lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Request Demo Appointment
              </Link>
              {dept && (
                <Link to={`/clinic/departments/${dept.slug}`} className="ik-btn ik-btn-lg ik-btn-outline">
                  {doc.dept} Department
                </Link>
              )}
            </div>

            <div className="mt-7 rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Sample time slots shown for this profile</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {doc.slots.map((s) => (
                  <span key={s} className="rounded-full border border-[var(--ik-line)] bg-[var(--ik-surface)] px-3.5 py-1.5 text-xs font-semibold tabular-nums">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                Slots are illustrative only and are not checked against any real calendar.
              </p>
            </div>
          </div>
        </div>

        {peers.length > 0 && (
          <div className="mt-14 border-t border-[var(--ik-line)] pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="ik-eyebrow">Also in {doc.dept}</p>
                <h2 className="ik-display mt-2 text-3xl leading-tight tracking-[-0.025em]">Other fictional doctors in this department</h2>
              </div>
              <Link to="/clinic/doctors" className="ik-link shrink-0">All 10 doctors <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {peers.map((p) => (
                <Link key={p.slug} to={`/clinic/doctors/${p.slug}`} className="group flex items-center gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 transition-colors hover:border-[var(--ik-accent)]">
                  <img src={`${IMG}/${p.img}.jpg`} alt={`${p.name} — illustrative stock portrait`} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="ik-display truncate text-xl leading-none group-hover:text-[var(--ik-accent-text)]">{p.name}</p>
                    <p className="mt-1.5 truncate text-xs font-semibold ik-muted">{p.focus}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link to={`/clinic/doctors/${prev.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous profile</p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link to={`/clinic/doctors/${next.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">Next profile <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-5 rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-7 text-[var(--ik-band-ink)] sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-2)]">Demo appointment</p>
            <h2 className="ik-display mt-2 text-3xl leading-none tracking-[-0.02em]">Request a sample visit with {doc.name.split(' ')[0]}.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={`/clinic/appointment?dept=${encodeURIComponent(doc.dept)}&doctor=${doc.slug}`} className="ik-btn ik-btn-paper">Book Demo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn !border-white/25 !text-white">
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <DemoNotice className="mt-6">
          {doc.name} is a fictional demonstration profile. The name, qualifications, biography, focus areas and schedule
          are invented sample content, and the portrait is illustrative stock photography.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function ClinicServices() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Patient services · Demo overview"
        title="Support that feels simple from the first click."
        lead="Six fictional patient services showing how a clinic website can explain care clearly before a visit. Nothing here is a real medical service, price or clinical claim."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PATIENT_SERVICES.map((s) => (
            <article key={s.name} className="flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <div className="overflow-hidden">
                <img src={`${IMG}/${s.img}.jpg`} alt={`${s.name} — illustrative healthcare photography`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="ik-display text-[1.75rem] leading-none tracking-[-0.02em]">{s.name}</h2>
                <p className="mt-3 text-sm leading-relaxed ik-muted">{s.desc}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to="/clinic/appointment" className="ik-btn ik-btn-outline ik-btn-sm mt-5 w-full">
                  Request Demo Visit <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-14 grid gap-8 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">Good to know</p>
            <h2 className="ik-display mt-2 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">Questions, answered plainly.</h2>
            <p className="mt-3 text-sm leading-relaxed ik-muted">A few notes about what this demo is — and what it is not.</p>
            <Link to="/clinic/contact" className="ik-btn ik-btn-outline mt-6">Ask Something Else</Link>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="ik-faq rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6">
                <summary className="flex items-center justify-between gap-4 text-base font-bold sm:text-lg">
                  {f.q}
                  <Plus className="ik-faq-plus h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed ik-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <DemoNotice className="mt-8">
          Patient services, inclusions and claims are fictional demonstration content for KH Digital Showroom. No real
          clinical service, diagnosis, treatment or pricing is offered.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Appointment request (preserved + enriched)                                */
/* -------------------------------------------------------------------------- */

function ClinicAppointment() {
  const today = new Date().toISOString().split('T')[0];
  const [searchParams] = useSearchParams();
  const deptParam = searchParams.get('dept');
  const doctorParam = searchParams.get('doctor');

  const initialDoctor = DOCTORS.find((d) => d.slug === doctorParam);
  const initialDept =
    DEPARTMENTS.find((d) => d.name === deptParam)?.name ??
    initialDoctor?.dept ??
    DEPARTMENTS[0].name;

  const [dept, setDept] = useState(initialDept);
  const [doctor, setDoctor] = useState(initialDoctor && initialDoctor.dept === initialDept ? initialDoctor.slug : '');
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const deptDoctors = useMemo(() => DOCTORS.filter((d) => d.dept === dept), [dept]);
  const selectedDoctor = DOCTORS.find((d) => d.slug === doctor);

  const changeDept = (value: string) => {
    setDept(value);
    setDoctor('');
    setErr('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || date < today) return setErr('Please choose today or a future date.');
    if (!slot) return setErr('Please choose a sample time slot.');
    if (name.trim().length < 2) return setErr('Please enter your name.');
    if (!isValidPakistaniPhone(phone)) return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    setErr('');
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setDept(DEPARTMENTS[0].name);
    setDoctor('');
    setDate(today);
    setSlot('');
    setName('');
    setPhone('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `NOVA CARE CLINIC (Demo appointment request · ${dept}${selectedDoctor ? ` · ${selectedDoctor.name}` : ''} · ${date} ${slot})`,
    'Clinic & Healthcare',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Appointment request · Demo only"
        title="Book a sample visit in a few calm steps."
        lead="Choose a department, an optional doctor, a date and a sample time slot. This is a frontend demonstration — nothing is sent, stored or confirmed, and no medical information is requested."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <aside className="space-y-4 lg:col-span-5">
          <div className="flex gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 sm:p-6">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold">Privacy notice</h2>
              <p className="mt-1 text-xs leading-relaxed ik-muted">
                Do not enter medical history, symptoms, reports or any sensitive health information. This demonstration
                form only asks for a name, mobile number and sample slot preference.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[calc(var(--ik-radius)+6px)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <img src={`${IMG}/reception.jpg`} alt="Illustrative calm clinic reception" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            <div className="p-5 sm:p-6">
              <p className="ik-eyebrow">Demo clinic hours</p>
              <p className="mt-2 text-sm font-bold">Monday – Saturday · 9:00 AM – 9:00 PM PKT</p>
              <p className="mt-1 flex items-center gap-2 text-xs ik-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Fictional clinic · Karachi (no real address)
              </p>
              <p className="mt-3 text-xs leading-relaxed ik-muted">
                Appointments are illustrative only. If you need urgent medical help, contact a real emergency service.
              </p>
            </div>
          </div>

          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Direct desk</p>
            <a href={BUSINESS_CONTACT.phoneHref} className="mt-1.5 block text-lg font-bold tabular-nums hover:text-[var(--ik-accent-text)]">
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
            <p className="mt-1 text-xs ik-muted">KH Digital Showroom · demo conversation only</p>
          </div>
        </aside>

        <div className="lg:col-span-7">
          {done ? (
            <div className="rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </span>
              <p className="ik-eyebrow mt-5">Demo request noted</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">Thank you, {name.trim().split(' ')[0]}.</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed ik-muted">
                Demo only. Nothing has been sent, stored or confirmed — no medical data was collected, and no real
                appointment exists.
              </p>

              <dl className="mt-6 grid gap-px overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-2">
                {[
                  ['Department', dept],
                  ['Doctor', selectedDoctor ? selectedDoctor.name : 'Any available (sample)'],
                  ['Preferred date', date],
                  ['Sample time slot', slot],
                  ['Name', name.trim()],
                  ['Mobile (demo)', phone],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[var(--ik-surface-2)] px-4 py-3.5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                    <dd className="mt-0.5 text-sm font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Book Another Demo</button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">
                Demo only — no request is transmitted, stored or scheduled. WhatsApp opens with a prepared message about
                this demonstration.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Appointment request (demo)</p>
              <h2 className="ik-display mt-3 text-[2.1rem] leading-[1.02] tracking-[-0.025em] sm:text-4xl">A few simple choices.</h2>

              {err && (
                <p role="alert" className="mt-5 rounded-[calc(var(--ik-radius)-4px)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold">
                  {err}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ap-dept" className="ik-label">Department *</label>
                  <select id="ap-dept" value={dept} onChange={(e) => changeDept(e.target.value)} className="ik-input">
                    {DEPARTMENTS.map((d) => (
                      <option key={d.slug} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ap-doctor" className="ik-label">Doctor <span className="normal-case tracking-normal">(optional)</span></label>
                  <select id="ap-doctor" value={doctor} onChange={(e) => setDoctor(e.target.value)} className="ik-input">
                    <option value="">Any available (sample)</option>
                    {deptDoctors.map((d) => (
                      <option key={d.slug} value={d.slug}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ap-date" className="ik-label">Preferred date *</label>
                  <input id="ap-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="ik-input" />
                  <p className="mt-1.5 text-[11px] ik-muted">Today or a future date. Sample availability only.</p>
                </div>
                <div>
                  <label htmlFor="ap-name" className="ik-label">Your name *</label>
                  <input id="ap-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" className="ik-input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ap-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="ap-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                  <p className="mt-1.5 text-[11px] ik-muted">Used only inside the prepared demo message — never stored.</p>
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="ik-label">Sample time slot *</legend>
                <div className="mt-1 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      aria-pressed={slot === s}
                      className={`ik-chip justify-center ${slot === s ? 'ik-chip-active' : ''}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-relaxed ik-muted">
                  Slots are illustrative and not connected to any real clinic calendar.
                </p>
              </fieldset>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Submit Demo Request
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — nothing is sent, stored, booked or confirmed, and no medical details are requested.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function ClinicAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Nova Care Clinic · Fictional healthcare concept"
        title="A clinic website that lowers the pulse."
        lead="Nova Care Clinic is a fictional clinic concept imagined for KH Digital Showroom — a study in calm, rounded healthcare design where clarity and privacy come first."
      />

      <section className="ik-wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 overflow-hidden rounded-[calc(var(--ik-radius)+6px)] border border-[var(--ik-line)]">
              <img src={`${IMG}/team.jpg`} alt="Illustrative healthcare team joining hands" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-12">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/hands.jpg`} alt="Illustrative caring hands holding a patient" loading="lazy" className="aspect-square w-full object-cover" />
              </div>
              <div className="rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]">
                <p className="ik-display text-4xl leading-none tabular-nums">06</p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Fictional departments</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
            Designed to feel like a <span className="italic text-[var(--ik-accent-text)]">deep breath.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Most clinic websites ask visitors to hold a lot in their heads at once. Nova Care flips that: one clear idea
            per section, soft rounded cards, generous spacing and wording that explains before it impresses.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            The palette pairs a serene teal with a warm coral highlight, while Fraunces headings and Plus Jakarta Sans
            body text keep things human and easy to read on a phone.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              ['Listen first', 'Every page starts with what a patient might actually be wondering, not with what the clinic wants to say.'],
              ['Never collect what you do not need', 'No medical history, no symptoms, no reports — demo forms ask only for what a demonstration truly requires.'],
              ['Keep the next step small', 'One primary action per section, phrased as an invitation rather than a demand.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/clinic/appointment" className="ik-btn">Request Demo Appointment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/clinic/departments" className="ik-btn ik-btn-outline">Explore Departments</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Inside the fictional clinic</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">Spaces imagined for calm.</h2>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Consultation rooms', 'consult', 'Private, unhurried rooms for sample outpatient conversations.'],
              ['Dental suite', 'dental', 'A bright, modern dental room designed to ease nervous visits.'],
              ['Reception & waiting', 'reception', 'A quiet welcome desk with clear, friendly wayfinding.'],
              ['Inpatient ward', 'ward', 'A fictional ward illustrating clean, restful care spaces.'],
            ].map(([title, img, text]) => (
              <article key={title} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <img src={`${IMG}/${img}.jpg`} alt={`${title} — illustrative clinic photography`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="ik-display text-xl leading-none tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed ik-muted">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid overflow-hidden rounded-[calc(var(--ik-radius)+6px)] border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="ik-eyebrow">Imagery &amp; data note</p>
            <h2 className="ik-display mt-2 text-3xl leading-tight tracking-[-0.025em] sm:text-4xl">This is a demonstration, not a clinic.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted">
              Nova Care Clinic, its departments, doctors, qualifications, schedules, services and hours are fictional
              sample content created for KH Digital Showroom. Photographs are illustrative stock imagery and do not
              depict the fictional people or places described. Nothing on this site is medical advice, and no
              appointments, records or personal health data are collected or stored.
            </p>
            <Link to="/clinic/services" className="ik-btn ik-btn-outline mt-6">Read the Demo Services</Link>
          </div>
          <div className="relative min-h-[230px] lg:col-span-5">
            <img src={`${IMG}/stethoscope.jpg`} alt="Illustrative stethoscope on a clean surface" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function ClinicContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General question');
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
    setTopic('General question');
    setMessage('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `NOVA CARE CLINIC (${topic}${message.trim() ? `: ${message.slice(0, 90)}` : ''})`,
    'Clinic & Healthcare',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Demo clinic desk"
        title="Ask a question or start a conversation."
        lead="A simple demonstration contact form for general questions about this fictional clinic — or about building a real website for your practice. Please do not include medical details."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Demo hours</p>
            <p className="mt-2 text-sm font-bold">Monday – Saturday · 9:00 AM – 9:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Fictional clinic · Karachi (no real address)</p>
            <div className="mt-5 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/doctor-phone.jpg`} alt="Illustrative doctor holding a phone" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-none tracking-[-0.03em] sm:text-4xl">Thank you, {name.trim().split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample message about <strong className="text-[var(--ik-ink)]">{topic}</strong> is
                ready if you would like to continue on WhatsApp — about this demo or a real website for your practice.
              </p>
              {message.trim() && (
                <p className="mt-4 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted">“{message}”</p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Write Another</button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">Demo only — no message is transmitted, stored or booked.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">General enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-[2.1rem] leading-[1.02] tracking-[-0.025em] sm:text-4xl">Send a short note.</h2>
              <p className="mt-2 text-sm leading-relaxed ik-muted">
                For demonstration only. Please do not enter symptoms, medical history or other sensitive health details.
              </p>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold">{err}</p>}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cl-name" className="ik-label">Your name *</label>
                  <input id="cl-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Zara Ahmed" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="cl-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="cl-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cl-topic" className="ik-label">Topic</label>
                  <select id="cl-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                    {['General question', 'How the demo appointment works', 'Departments & services', 'Feedback on this demo', 'Build a website like this'].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cl-msg" className="ik-label">Message (optional)</label>
                  <textarea id="cl-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A short, non-medical note..." className="ik-input resize-y" />
                </div>
              </div>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Message
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — no message is transmitted, stored or booked.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function ClinicIndustryRoute() {
  return (
    <IndustryShell brandId="clinic" brandName="NOVA CARE CLINIC" categoryName="Clinic & Healthcare">
      <ClinicHeader />
      <main>
        <Routes>
          <Route index element={<ClinicHome />} />
          <Route path="departments" element={<ClinicDepartments />} />
          <Route path="departments/:slug" element={<ClinicDepartmentDetail />} />
          <Route path="doctors" element={<ClinicDoctors />} />
          <Route path="doctors/:slug" element={<ClinicDoctorDetail />} />
          <Route path="services" element={<ClinicServices />} />
          <Route path="appointment" element={<ClinicAppointment />} />
          <Route path="about" element={<ClinicAbout />} />
          <Route path="contact" element={<ClinicContact />} />
          <Route
            path="*"
            element={
              <div className="ik-wrap py-24 text-center">
                <p className="ik-eyebrow justify-center">404</p>
                <h1 className="ik-display mt-3 text-5xl tracking-[-0.03em]">Page not found</h1>
                <Link to="/clinic" className="ik-btn mt-7">Back to Nova Care Clinic</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <ClinicFooter />
    </IndustryShell>
  );
}
