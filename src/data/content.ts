// Site copy. Testimonials, contact details and statistics are placeholders for the
// frontend build: replace them with real, approved content before going live.

export const COMPANY = {
  name: 'Smart Stack Home Care',
  short: 'Smart Stack',
  phone: '0121 000 0000',
  phoneHref: 'tel:+441210000000',
  email: 'careers@smartstackhomecare.co.uk',
  address: ['Smart Stack Home Care', 'Recruitment Office', 'Birmingham, West Midlands', 'United Kingdom'],
  hours: [
    ['Monday – Friday', '8:30am – 6:00pm'],
    ['Saturday', '10:00am – 2:00pm (recruitment line)'],
    ['Sunday', 'Closed – on-call for staff only'],
  ] as [string, string][],
};

export const STATS = [
  { value: 19, suffix: '', label: 'Care & treatment services at home' },
  { value: 100, suffix: '%', label: 'Paid induction & shadowing' },
  { value: 24, suffix: '/7', label: 'On-call support for carers' },
  { value: 5, suffix: '', label: 'Career levels to grow through' },
];

export const SERVICES = [
  'Personal Care',
  'Elderly Care',
  'Dementia Care',
  'Respite Care',
  'Live-in Care',
  'Companionship Care',
  'Medication Assistance',
  'Disability Support',
  'Post-Hospital Discharge Support',
  'Overnight Care',
  'Palliative Care Support',
  'Home Nursing & Treatment',
];

export interface ServiceItem {
  icon: string;
  title: string;
  text: string;
}

/** Everyday care services (from the company proposal). */
export const CARE_SERVICES: ServiceItem[] = [
  { icon: 'heart', title: 'Personal Care', text: 'Washing, dressing, bathing and continence care with dignity.' },
  { icon: 'users', title: 'Elderly Care', text: 'Daily support so older people can stay safe and independent at home.' },
  { icon: 'sparkle', title: 'Dementia Care', text: 'Calm, familiar routines and person-centred support.' },
  { icon: 'calendar', title: 'Respite Care', text: 'Short-term cover so family carers can rest.' },
  { icon: 'pin', title: 'Live-in Care', text: 'One-to-one care from a carer who lives in the home.' },
  { icon: 'phone', title: 'Companionship Care', text: 'Company, conversation, outings and social activities.' },
  { icon: 'clock', title: 'Medication Assistance', text: 'Prompting and support to take medicines on time.' },
  { icon: 'shield', title: 'Disability Support', text: 'Support for physical and learning disabilities and autism.' },
  { icon: 'car', title: 'Post-Hospital Discharge', text: 'Help settling back home safely after a hospital stay.' },
  { icon: 'sun', title: 'Overnight Care', text: 'Waking or sleeping nights for peace of mind.' },
  { icon: 'star', title: 'Palliative Care Support', text: 'Comfort and dignity at the end of life, alongside nurses and hospices.' },
];

/** Treatment delivered at home by registered nurses and trained clinical staff. */
export const TREATMENT_SERVICES: ServiceItem[] = [
  { icon: 'plus', title: 'Home Nursing Visits', text: 'Registered nurses visit to assess, treat and monitor health at home.' },
  { icon: 'shield', title: 'Wound Care & Dressings', text: 'Cleaning, dressing and reviewing wounds, leg ulcers and pressure sores.' },
  { icon: 'clock', title: 'Injections & Medication Administration', text: 'Insulin, B12 and other prescribed injections given safely at home.' },
  { icon: 'heart', title: 'Catheter & Stoma Care', text: 'Catheter changes, stoma care and continence management.' },
  { icon: 'calendar', title: 'Health Monitoring', text: 'Blood pressure, blood sugar, oxygen levels and other observations.' },
  { icon: 'stairs', title: 'Physiotherapy & Rehabilitation', text: 'Exercises and mobility support to rebuild strength after illness or a fall.' },
  { icon: 'pin', title: 'Post-Operative Care', text: 'Recovery care after surgery, including drain and stitch care.' },
  { icon: 'users', title: 'Complex & Long-term Conditions', text: 'Support for diabetes, COPD, stroke recovery, PEG feeding and more.' },
];

export const WHY = [
  {
    icon: 'heart',
    title: 'Care that feels like home',
    text: 'We plan visits around people, not stopwatches. You get the time you need to care properly and build real relationships.',
    color: 'var(--magenta)',
  },
  {
    icon: 'shield',
    title: 'Never on your own',
    text: 'A care manager, a senior carer and a 24/7 on-call line are always one tap away, day or night.',
    color: 'var(--indigo)',
  },
  {
    icon: 'calendar',
    title: 'Rotas that respect your life',
    text: 'Tell us your availability and we build around it. School runs, study and second jobs are all welcome.',
    color: 'var(--teal)',
  },
  {
    icon: 'stairs',
    title: 'A real career, stacked',
    text: 'Funded qualifications from the Care Certificate to Level 5, with a clear path from carer to manager.',
    color: 'var(--orange)',
  },
  {
    icon: 'phone',
    title: 'Modern tools, less paperwork',
    text: 'A secure staff portal and care app for your rota, visit notes, training records and messages.',
    color: 'var(--sky)',
  },
  {
    icon: 'star',
    title: 'Recognised and rewarded',
    text: 'Carer of the Month awards, refer-a-friend bonuses and pay reviews tied to your training.',
    color: 'var(--yellow)',
  },
];

export const JOURNEY = [
  {
    time: '07:30',
    title: 'Your day, on your phone',
    text: 'Open the staff portal to see today\'s visits, care plan updates and travel times, all in one place.',
  },
  {
    time: '08:15',
    title: 'First visit: a good start',
    text: 'Help Margaret get ready for the day with breakfast, medication prompts and a chat about her grandson\'s football.',
  },
  {
    time: '11:00',
    title: 'Learning on the job',
    text: 'Join a short training session at the office, then grab a coffee with the team before your afternoon calls.',
  },
  {
    time: '14:30',
    title: 'Making a difference',
    text: 'Support a client home from hospital. Your notes help the care manager adjust their plan the same day.',
  },
  {
    time: '18:00',
    title: 'Home, knowing it mattered',
    text: 'Log off with your visits recorded and tomorrow\'s rota ready. Support is still there overnight if anyone needs it.',
  },
];

export const CAREER_LEVELS = [
  { level: 1, title: 'Care Assistant', text: 'Paid induction, Care Certificate and shadow shifts.', color: '#4f46e5' },
  { level: 2, title: 'Carer (Level 2)', text: 'Funded Level 2 Diploma in Health and Social Care.', color: '#0f9b8e' },
  { level: 3, title: 'Senior Carer', text: 'Level 3 Diploma, mentoring and medication competency.', color: '#fbbf24' },
  { level: 4, title: 'Field Supervisor / Coordinator', text: 'Assessments, care planning and team leadership.', color: '#ea580c' },
  { level: 5, title: 'Care Manager', text: 'Level 5 Diploma in Leadership and CQC registration.', color: '#db2777' },
];

export const BENEFITS = [
  { icon: 'pound', title: 'Competitive pay', text: 'Above-minimum hourly rates with weekend, night and bank holiday enhancements.' },
  { icon: 'car', title: 'Paid mileage & travel', text: 'We pay for travel time between visits and mileage for drivers.' },
  { icon: 'graduation', title: 'Free qualifications', text: 'Care Certificate and Level 2 to Level 5 Diplomas, fully funded.' },
  { icon: 'shield', title: 'Free enhanced DBS', text: 'We cover the cost of your DBS check and the Update Service.' },
  { icon: 'sun', title: '28 days holiday', text: 'Statutory holiday including bank holidays, pro-rata for part-time.' },
  { icon: 'piggy', title: 'Workplace pension', text: 'Auto-enrolment with employer contributions from day one of eligibility.' },
  { icon: 'heart', title: 'Wellbeing support', text: 'Free, confidential employee assistance line and wellbeing days.' },
  { icon: 'gift', title: 'Refer-a-friend bonus', text: 'Earn a bonus for every friend who joins and completes probation.' },
  { icon: 'shirt', title: 'Uniform & PPE', text: 'Smart uniform, PPE and a starter kit provided free of charge.' },
  { icon: 'clock', title: 'Weekly or monthly pay', text: 'Choose the pay cycle that suits you, with an early pay option.' },
  { icon: 'phone', title: 'Staff app', text: 'Rota, visit notes, training and messages in one secure app.' },
  { icon: 'star', title: 'Recognition awards', text: 'Monthly and annual awards voted for by clients and colleagues.' },
];

export const TRAINING = [
  { title: 'Week 1: Induction', text: 'Three paid days covering safeguarding, moving and handling, infection control, medication and first aid.' },
  { title: 'Weeks 2 – 3: Shadowing', text: 'Paid shadow shifts with an experienced senior carer until you feel confident.' },
  { title: 'Weeks 1 – 12: Care Certificate', text: 'Complete all 15 standards with support from your supervisor.' },
  { title: 'Month 3+: Specialist modules', text: 'Dementia, end-of-life, learning disability, catheter and stoma care, and more.' },
  { title: 'Year 1+: Diplomas', text: 'Funded Level 2, 3 and 5 Diplomas in Health and Social Care.' },
];

export const TESTIMONIALS = [
  {
    quote:
      'I had never worked in care before. The shadow shifts meant I was never thrown in at the deep end, and now I am halfway through my Level 3.',
    name: 'Amara O.',
    role: 'Senior Carer, 2 years',
    color: 'var(--indigo)',
  },
  {
    quote:
      'My rota actually works around my children. If something comes up, the coordinators sort it out without making me feel bad.',
    name: 'Joanne P.',
    role: 'Home Care Assistant, 18 months',
    color: 'var(--teal)',
  },
  {
    quote:
      'Live-in care with Smart Stack feels properly supported. There is always someone to call, and the handovers are excellent.',
    name: 'Tomasz W.',
    role: 'Live-in Carer, 3 years',
    color: 'var(--orange)',
  },
  {
    quote:
      'I started as a carer and now I coordinate a team of thirty. They genuinely promote from within.',
    name: 'Priya S.',
    role: 'Care Coordinator, 4 years',
    color: 'var(--magenta)',
  },
];

export const APPLY_STEPS = [
  { title: 'Apply online', text: 'Choose a role and complete our short form. It takes about 5 minutes, and a CV is optional.' },
  { title: 'Friendly chat', text: 'We call you within 2 working days for an informal chat about the role and your availability.' },
  { title: 'Interview', text: 'Meet us in person or on video. We will talk about your values, not just your experience.' },
  { title: 'Checks', text: 'We arrange your enhanced DBS, references and right-to-work checks, at no cost to you.' },
  { title: 'Induction & start', text: 'Paid induction, shadow shifts and your uniform, then your first visits.' },
];

export const FAQS = [
  {
    q: 'Do I need previous care experience?',
    a: 'No. Many of our best carers started with no experience. If you are kind, reliable and willing to learn, we will give you paid training and shadow shifts before you work alone.',
  },
  {
    q: 'Do I need a driving licence?',
    a: 'It depends on the role and area. Many roles prefer a driver, but we also have walking rounds and live-in roles that do not need a car. Each vacancy says whether driving is required.',
  },
  {
    q: 'Who pays for my DBS check?',
    a: 'We do. We pay for your enhanced DBS check and help you register with the DBS Update Service.',
  },
  {
    q: 'Is training paid?',
    a: 'Yes. Your induction, shadow shifts and mandatory training are all paid, and diplomas are fully funded.',
  },
  {
    q: 'How long does the application process take?',
    a: 'Most people go from application to first shift in 2 to 4 weeks. The main factor is how quickly DBS and references come back.',
  },
  {
    q: 'Can I choose my hours?',
    a: 'Yes. You tell us your availability when you apply and we build your rota around it. We offer full-time, part-time, weekend, night and live-in work.',
  },
  {
    q: 'Can you sponsor a visa?',
    a: 'Sponsorship rules change, so we confirm this role by role. If you need sponsorship, tell us in your application and we will be clear with you from the start.',
  },
  {
    q: 'How is my personal data used?',
    a: 'We only use your information to process your application, in line with UK GDPR and the Data Protection Act 2018. You can ask us to delete it at any time.',
  },
];
