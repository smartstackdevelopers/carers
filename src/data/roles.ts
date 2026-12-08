// Built-in vacancies. At start-up the live list from the API (GET /api/site) replaces
// the contents of ROLES and LOCATIONS (see src/api.ts); this copy is only the fallback
// and the starting data loaded by `npm run seed` in backend/. Manage real vacancies in the API.

export type RoleCategory = 'Care & Support' | 'Senior & Specialist' | 'Office & Management';
export type JobType = 'Full-time' | 'Part-time' | 'Live-in' | 'Nights' | 'Weekends' | 'Flexible';

export interface Role {
  slug: string;
  title: string;
  category: RoleCategory;
  location: string;
  types: JobType[];
  pay: string;
  hours: string;
  experience: 'No experience needed' | 'Some experience' | 'Experienced';
  driver: 'Required' | 'Preferred' | 'Not required';
  posted: string; // ISO date
  closing: string; // ISO date
  accent: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  perks: string[];
}

export const ROLES: Role[] = [
  {
    slug: 'home-care-assistant',
    title: 'Home Care Assistant',
    category: 'Care & Support',
    location: 'Birmingham',
    types: ['Full-time', 'Part-time', 'Flexible'],
    pay: '£12.75 – £13.60 per hour',
    hours: '16 – 40 hours a week, you choose',
    experience: 'No experience needed',
    driver: 'Preferred',
    posted: '2026-11-24',
    closing: '2027-01-15',
    accent: 'var(--indigo)',
    summary: 'Help people stay safe, comfortable and independent in their own homes. Full paid training from day one.',
    about:
      'As a Home Care Assistant you will visit clients in their own homes and support them with the everyday things that matter most: personal care, meals, medication prompts and good company. You will work from a clear care plan, with a care manager and a 24/7 on-call team behind you.',
    responsibilities: [
      'Support clients with personal care, washing, dressing and continence care with dignity',
      'Prepare meals and drinks and encourage healthy eating and hydration',
      'Prompt and record medication in line with the care plan',
      'Help with light housework, shopping and social activities',
      'Record each visit accurately and report any changes or concerns',
    ],
    requirements: [
      'A kind, patient and reliable nature',
      'Right to work in the UK',
      'Willing to complete an enhanced DBS check (we pay for it)',
      'Good spoken and written English for care records',
    ],
    niceToHave: ['UK driving licence and access to a car', 'Care Certificate or previous care experience'],
    perks: ['Paid induction and Care Certificate', 'Paid mileage and travel time', 'Rotas built around school runs'],
  },
  {
    slug: 'live-in-carer',
    title: 'Live-in Carer',
    category: 'Care & Support',
    location: 'Nationwide (UK)',
    types: ['Live-in'],
    pay: '£850 – £1,050 per week',
    hours: '2 weeks on, 1 week off (flexible patterns)',
    experience: 'Some experience',
    driver: 'Not required',
    posted: '2026-11-20',
    closing: '2027-01-31',
    accent: 'var(--teal)',
    summary: 'Live alongside one client and give consistent, one-to-one care so they can stay in the home they love.',
    about:
      'Live-in care gives clients the continuity of one familiar face. You will live in the client\'s home during your placement, with your own private room and daily breaks, providing personal care, companionship and household support.',
    responsibilities: [
      'Provide personal care and mobility support, including use of hoists where trained',
      'Plan and cook meals that match dietary needs and preferences',
      'Support with medication, appointments and staying socially connected',
      'Keep the home safe, clean and comfortable',
      'Keep clear daily notes and liaise with family and the care manager',
    ],
    requirements: [
      'At least 6 months of care experience (paid or family carer)',
      'Right to work in the UK and an enhanced DBS check',
      'Confident communicator and comfortable living in a client\'s home',
    ],
    niceToHave: ['Dementia or moving-and-handling training', 'Level 2 or 3 Diploma in Health and Social Care'],
    perks: ['Free accommodation and food allowance during placements', 'Travel to placements paid', 'Dedicated live-in support line'],
  },
  {
    slug: 'senior-carer',
    title: 'Senior Carer',
    category: 'Senior & Specialist',
    location: 'Manchester',
    types: ['Full-time'],
    pay: '£14.10 – £15.20 per hour',
    hours: '37.5 hours a week, rota includes 1 in 3 weekends',
    experience: 'Experienced',
    driver: 'Required',
    posted: '2026-11-28',
    closing: '2027-01-10',
    accent: 'var(--magenta)',
    summary: 'Lead by example on complex visits, mentor new carers and help keep care quality high across your area.',
    about:
      'Senior Carers take on more complex care packages and are the first point of support for newer team members. You will shadow and mentor new starters, carry out spot checks and help the care manager keep care plans up to date.',
    responsibilities: [
      'Deliver care on complex and double-handed visits',
      'Shadow, mentor and support new carers through their first weeks',
      'Carry out spot checks and competency observations',
      'Help review care plans and risk assessments with the care manager',
      'Escalate safeguarding and clinical concerns quickly and correctly',
    ],
    requirements: [
      'At least 1 year of experience in domiciliary or residential care',
      'Level 2 Diploma in Health and Social Care (or working towards Level 3)',
      'Full UK driving licence and access to a car',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['Medication competency assessor experience', 'Experience of electronic care planning systems'],
    perks: ['Funded Level 3 Diploma', 'Senior pay uplift on weekends', 'Clear route to Field Care Supervisor'],
  },
  {
    slug: 'dementia-care-specialist',
    title: 'Dementia Care Specialist',
    category: 'Senior & Specialist',
    location: 'Leeds',
    types: ['Full-time', 'Part-time'],
    pay: '£13.90 – £14.80 per hour',
    hours: '20 – 37.5 hours a week',
    experience: 'Some experience',
    driver: 'Preferred',
    posted: '2026-11-18',
    closing: '2027-01-20',
    accent: 'var(--orange)',
    summary: 'Give calm, person-centred support to people living with dementia, and help their families feel supported too.',
    about:
      'You will support a small, consistent group of clients living with dementia. Continuity matters here, so we keep your rota steady and give you extra time per visit to build trust and routine.',
    responsibilities: [
      'Provide personal care using person-centred, dementia-aware approaches',
      'Use life-story work and familiar routines to reduce distress',
      'Encourage meaningful activity, nutrition and hydration',
      'Spot and report changes in behaviour, health or wellbeing',
      'Support and reassure family members',
    ],
    requirements: [
      'Experience supporting people living with dementia',
      'Patient, observant and calm under pressure',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['Dementia Friends or accredited dementia training', 'UK driving licence'],
    perks: ['Longer visit times', 'Accredited dementia training paid for', 'Small, consistent client group'],
  },
  {
    slug: 'home-visiting-nurse',
    title: 'Registered Nurse – Home Visits',
    category: 'Senior & Specialist',
    location: 'Birmingham',
    types: ['Full-time', 'Part-time'],
    pay: '£19.50 – £23.00 per hour',
    hours: '22.5 – 37.5 hours a week, flexible shifts',
    experience: 'Experienced',
    driver: 'Required',
    posted: '2026-12-01',
    closing: '2027-01-29',
    accent: 'var(--teal)',
    summary: 'Give proper nursing treatment in people\'s own homes: wound care, injections, catheter care and health checks.',
    about:
      'As a Registered Nurse in our home treatment team you will visit clients at home and deliver the clinical care they would otherwise have to travel for. You will follow treatment plans agreed with GPs and hospital teams, lead the clinical side of care plans and support our carers and healthcare assistants.',
    responsibilities: [
      'Carry out nursing assessments and write clinical care plans',
      'Provide wound care, dressings, leg ulcer and pressure area care',
      'Give prescribed injections, including insulin and B12',
      'Manage catheter, stoma and PEG care',
      'Monitor observations and escalate changes to GPs and specialist teams',
      'Train and sign off healthcare assistants on delegated clinical tasks',
    ],
    requirements: [
      'Active NMC registration (RGN or RNLD)',
      'Community, district or home care nursing experience',
      'Full UK driving licence and access to a car',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['Tissue viability or diabetes training', 'Mentor or practice assessor experience'],
    perks: ['NMC fee paid each year', 'Revalidation support and CPD budget', 'Fully paid mileage and travel time'],
  },
  {
    slug: 'clinical-healthcare-assistant',
    title: 'Healthcare Assistant – Home Treatment Team',
    category: 'Senior & Specialist',
    location: 'Birmingham',
    types: ['Full-time', 'Part-time'],
    pay: '£14.50 – £15.80 per hour',
    hours: '24 – 37.5 hours a week',
    experience: 'Some experience',
    driver: 'Required',
    posted: '2026-12-01',
    closing: '2027-01-29',
    accent: 'var(--sky)',
    summary: 'Work alongside our nurses on home treatment visits: health checks, simple dressings and recovery support.',
    about:
      'You will join nurse-led visits and carry out delegated clinical tasks once trained and signed off by a Registered Nurse. It is a great step for carers who want to move towards clinical work or nursing.',
    responsibilities: [
      'Take and record observations such as blood pressure, blood sugar and oxygen levels',
      'Carry out simple dressings and skin checks under nurse supervision',
      'Support catheter and stoma care once trained',
      'Help clients with rehabilitation exercises after hospital or surgery',
      'Report any changes quickly to the visiting nurse',
    ],
    requirements: [
      'At least 6 months of care experience',
      'Care Certificate or Level 2 Diploma in Health and Social Care',
      'Full UK driving licence and access to a car',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['Clinical skills training (observations, venepuncture)', 'Level 3 Diploma or Nursing Associate ambitions'],
    perks: ['Clinical skills training paid for', 'Route to Nursing Associate apprenticeship', 'Paid mileage and travel time'],
  },
  {
    slug: 'night-care-worker',
    title: 'Night Care Worker',
    category: 'Care & Support',
    location: 'Birmingham',
    types: ['Nights', 'Part-time'],
    pay: '£14.00 – £15.00 per hour',
    hours: '3 – 4 nights a week, 10pm – 7am',
    experience: 'Some experience',
    driver: 'Preferred',
    posted: '2026-11-26',
    closing: '2027-01-12',
    accent: 'var(--sky)',
    summary: 'Provide waking and sleeping night support so clients and their families can rest easy.',
    about:
      'Overnight care keeps people safe at home through the night. You will provide waking or sleep-in support, helping with repositioning, toileting and reassurance, and hand over clearly to the day team.',
    responsibilities: [
      'Provide waking night or sleep-in support as set out in the care plan',
      'Help with repositioning, continence care and settling',
      'Monitor wellbeing and respond calmly to falls or distress',
      'Write clear overnight notes and hand over to the day team',
    ],
    requirements: [
      'Previous care experience',
      'Comfortable working independently overnight with on-call support',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['Moving and handling certificate', 'Experience with end-of-life care'],
    perks: ['Night enhancement on every shift', 'Fixed nights you can plan around', '24/7 senior on-call support'],
  },
  {
    slug: 'palliative-care-support-worker',
    title: 'Palliative Care Support Worker',
    category: 'Senior & Specialist',
    location: 'Nottingham',
    types: ['Full-time', 'Part-time'],
    pay: '£14.20 – £15.30 per hour',
    hours: '24 – 37.5 hours a week',
    experience: 'Experienced',
    driver: 'Required',
    posted: '2026-11-15',
    closing: '2027-01-08',
    accent: 'var(--magenta)',
    summary: 'Support people at the end of life with comfort and dignity, working closely with district nurses and families.',
    about:
      'This role is for experienced carers who want to make a real difference at the most important time. You will work as part of a wider team with district nurses, GPs and hospices, with regular reflective supervision.',
    responsibilities: [
      'Provide comfort-focused personal care and symptom observation',
      'Work alongside district nurses, GPs and hospice teams',
      'Offer emotional support to clients and families',
      'Follow advance care plans and respect individual wishes',
    ],
    requirements: [
      'At least 1 year of care experience, ideally including end-of-life care',
      'Full UK driving licence and access to a car',
      'Right to work in the UK and an enhanced DBS check',
    ],
    niceToHave: ['End-of-life care training', 'Level 3 Diploma in Health and Social Care'],
    perks: ['Monthly reflective supervision', 'Specialist palliative training', 'Wellbeing days'],
  },
  {
    slug: 'learning-disability-support-worker',
    title: 'Learning Disability Support Worker',
    category: 'Care & Support',
    location: 'Coventry',
    types: ['Full-time', 'Part-time', 'Weekends'],
    pay: '£12.90 – £13.80 per hour',
    hours: '16 – 40 hours a week',
    experience: 'No experience needed',
    driver: 'Preferred',
    posted: '2026-11-29',
    closing: '2027-01-25',
    accent: 'var(--teal)',
    summary: 'Help adults with learning disabilities and autism live the lives they choose, at home and in the community.',
    about:
      'You will support people to build independence: cooking, budgeting, going to college or work, keeping up hobbies and friendships. Every person has their own goals and you will help them get there.',
    responsibilities: [
      'Support with daily living skills, cooking and budgeting',
      'Help people access the community, education, work and hobbies',
      'Follow positive behaviour support plans',
      'Celebrate progress and record outcomes',
    ],
    requirements: ['A positive, respectful attitude', 'Right to work in the UK and an enhanced DBS check'],
    niceToHave: ['Experience in learning disability or autism support', 'UK driving licence'],
    perks: ['Paid induction and shadowing', 'Specialist autism awareness training', 'Days out are part of the job'],
  },
  {
    slug: 'weekend-care-assistant',
    title: 'Weekend Care Assistant',
    category: 'Care & Support',
    location: 'Wolverhampton',
    types: ['Weekends', 'Part-time'],
    pay: '£13.40 – £14.20 per hour',
    hours: 'Saturdays and Sundays, 8 – 16 hours',
    experience: 'No experience needed',
    driver: 'Preferred',
    posted: '2026-11-30',
    closing: '2027-01-30',
    accent: 'var(--yellow)',
    summary: 'A weekend-only role that fits around study or another job, with a weekend pay enhancement.',
    about:
      'Ideal for students, parents or anyone looking for extra income. You will cover regular weekend visits for the same clients, so you get to know them well.',
    responsibilities: [
      'Support clients with personal care, meals and medication prompts',
      'Provide friendly company and help with small household tasks',
      'Record visits accurately on our care app',
    ],
    requirements: ['Available both days of the weekend', 'Right to work in the UK and an enhanced DBS check'],
    niceToHave: ['UK driving licence', 'Previous care or customer service experience'],
    perks: ['Weekend pay enhancement', 'Same clients each weekend', 'Free Care Certificate'],
  },
  {
    slug: 'field-care-supervisor',
    title: 'Field Care Supervisor',
    category: 'Senior & Specialist',
    location: 'Birmingham',
    types: ['Full-time'],
    pay: '£28,500 – £31,000 per year',
    hours: '37.5 hours a week plus on-call rota',
    experience: 'Experienced',
    driver: 'Required',
    posted: '2026-11-22',
    closing: '2027-01-05',
    accent: 'var(--indigo)',
    summary: 'Split your week between the community and the office: assessments, spot checks, reviews and mentoring.',
    about:
      'Field Care Supervisors are the link between our carers, clients and office team. You will carry out initial assessments, write care plans, complete spot checks and step in to deliver care when needed.',
    responsibilities: [
      'Complete client assessments, care plans and risk assessments',
      'Carry out spot checks, supervisions and competency checks',
      'Support new carers in the field',
      'Join the on-call rota and cover visits when needed',
    ],
    requirements: [
      'Level 3 Diploma in Health and Social Care (or equivalent)',
      'At least 2 years of domiciliary care experience',
      'Full UK driving licence and access to a car',
    ],
    niceToHave: ['Experience as a senior carer or team leader', 'Train-the-trainer qualification'],
    perks: ['Company laptop and phone', 'Funded Level 5 pathway', 'Mileage paid'],
  },
  {
    slug: 'care-coordinator',
    title: 'Care Coordinator',
    category: 'Office & Management',
    location: 'Birmingham (office)',
    types: ['Full-time'],
    pay: '£26,000 – £29,000 per year',
    hours: 'Monday to Friday, 9am – 5:30pm plus on-call rota',
    experience: 'Some experience',
    driver: 'Not required',
    posted: '2026-11-27',
    closing: '2027-01-14',
    accent: 'var(--orange)',
    summary: 'Build the rotas that make great care happen, matching the right carer to the right client at the right time.',
    about:
      'You will plan and manage visit schedules on our electronic rostering system, keep clients and families updated, and make sure every visit is covered. Calm problem-solving is the heart of this role.',
    responsibilities: [
      'Plan and maintain weekly rotas and fill gaps quickly',
      'Match carers to clients for continuity and compatibility',
      'Monitor visit times and follow up on late or missed calls',
      'Be a friendly first point of contact for clients, families and carers',
    ],
    requirements: [
      'Experience in scheduling, coordination or a busy office role',
      'Confident with computers and rostering software',
      'Excellent phone manner',
    ],
    niceToHave: ['Domiciliary care scheduling experience', 'Knowledge of CQC standards'],
    perks: ['Office-based with hybrid days after probation', 'On-call allowance', 'Free parking'],
  },
  {
    slug: 'recruitment-compliance-officer',
    title: 'Recruitment & Compliance Officer',
    category: 'Office & Management',
    location: 'Birmingham (hybrid)',
    types: ['Full-time'],
    pay: '£25,000 – £28,000 per year',
    hours: 'Monday to Friday, 37.5 hours',
    experience: 'Some experience',
    driver: 'Not required',
    posted: '2026-11-19',
    closing: '2027-01-09',
    accent: 'var(--sky)',
    summary: 'Find and welcome brilliant carers, and keep every staff file safe, complete and inspection-ready.',
    about:
      'You will manage the full recruitment journey: advertising, screening, interviews, references, DBS and right-to-work checks, then onboarding. You will also keep training and compliance records up to date.',
    responsibilities: [
      'Advertise roles and screen applications',
      'Arrange interviews, references, DBS and right-to-work checks',
      'Run onboarding and induction scheduling',
      'Track training, supervision and certificate expiry dates',
    ],
    requirements: ['Recruitment, HR or compliance experience', 'Strong attention to detail', 'Good understanding of UK GDPR'],
    niceToHave: ['Safer recruitment training', 'Experience in health and social care'],
    perks: ['Hybrid working', 'Professional development budget', '28 days holiday including bank holidays'],
  },
  {
    slug: 'registered-care-manager',
    title: 'Registered Care Manager',
    category: 'Office & Management',
    location: 'Birmingham',
    types: ['Full-time'],
    pay: '£40,000 – £46,000 per year + bonus',
    hours: 'Monday to Friday, 40 hours',
    experience: 'Experienced',
    driver: 'Required',
    posted: '2026-11-12',
    closing: '2027-01-18',
    accent: 'var(--magenta)',
    summary: 'Lead the branch, champion care quality and be our CQC Registered Manager.',
    about:
      'You will lead a growing domiciliary care branch: people, quality, compliance and growth. You will register with the CQC as Registered Manager and lead a team of coordinators, supervisors and carers.',
    responsibilities: [
      'Lead, support and develop the branch team',
      'Own quality assurance, audits and CQC compliance',
      'Oversee safeguarding, incidents and complaints',
      'Build relationships with local authorities and health partners',
    ],
    requirements: [
      'Level 5 Diploma in Leadership for Health and Social Care (or working towards)',
      'Proven management experience in domiciliary care',
      'In-depth knowledge of CQC regulations',
      'Full UK driving licence',
    ],
    niceToHave: ['Previous CQC registration', 'Experience growing a branch'],
    perks: ['Quality and growth bonus', 'Company car allowance', 'Private medical cover'],
  },
];

export const CATEGORIES: RoleCategory[] = ['Care & Support', 'Senior & Specialist', 'Office & Management'];
export const JOB_TYPES: JobType[] = ['Full-time', 'Part-time', 'Live-in', 'Nights', 'Weekends', 'Flexible'];
export const LOCATIONS = Array.from(new Set(ROLES.map((r) => r.location.replace(/ \(.*\)$/, '')))).sort();

export const getRole = (slug: string | undefined) => ROLES.find((r) => r.slug === slug);

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
