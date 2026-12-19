// Jobs on the Jobs page and on each job's own page (/jobs/:slug).
// When the API is reachable, the published vacancies from the staff dashboard replace this list
// (see src/api.ts); this copy is the fallback and the starting data for `npm run seed` in backend/.

export type RoleCategory = 'Care & Support' | 'Senior & Specialist' | 'Office & Management' | 'Cleaning';
export type JobType = 'Full-time' | 'Part-time' | 'Live-in' | 'Nights' | 'Weekends' | 'Flexible';

export interface Role {
  slug: string;
  title: string;
  category: RoleCategory;
  location: string;
  types: JobType[];
  pay: string;
  /** Shown under the title, e.g. "Full time or Part time". */
  hours: string;
  experience: 'No experience needed' | 'Some experience' | 'Experienced';
  /** "Required" shows "Driver needed". */
  driver: 'Required' | 'Preferred' | 'Not required';
  posted: string; // ISO date
  closing: string; // ISO date, or '' for no closing date
  accent: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  perks: string[];
}

/** What every Smart Care candidate gets (from the Jobs page). */
const PERKS = [
  'Consistent, same-person consultant support throughout',
  'Help getting placement-ready if your certificates need updating',
  '24/7 team availability — we don’t disappear after 5pm',
];

const CHECKS = [
  'Enhanced DBS check (or willing to apply for one — we’ll guide you)',
  'Right to work in the UK',
  'Two professional references, one from your most recent UK employer',
];

const DRIVING = 'Full UK driving licence and access to your own car';

/** Description, duties and requirements for each kind of job. */
const TEMPLATES: Record<string, (location: string) => Pick<Role, 'summary' | 'about' | 'responsibilities' | 'requirements' | 'niceToHave'>> = {
  'Support Worker': (location) => ({
    summary: `Support adults with learning disabilities, autism or mental health needs to live as independently as possible in ${location}.`,
    about:
      `We’re looking for a caring, reliable Support Worker to join one of our partner services in ${location}. ` +
      'You’ll support adults with a range of needs — including learning disabilities, autism and mental health — to live full, independent lives at home and in their community.\n\n' +
      'You’ll be placed through Smart Care, so the same consultant will support you from your first conversation to your hundredth shift.',
    responsibilities: [
      'Support people with personal care, meals and medication, following each person’s care plan',
      'Help people take part in activities, appointments and community life',
      'Encourage independence, choice and dignity in everything you do',
      'Keep accurate daily notes and report any concerns straight away',
      'Work as part of a team, following safeguarding and health & safety policies',
    ],
    requirements: [
      'Minimum one year of hands-on care experience in the UK',
      ...CHECKS,
      'Up-to-date mandatory training certificates (Manual Handling, Safeguarding Adults, Medication Administration and more)',
    ],
    niceToHave: [
      'Level 2 or 3 Diploma in Health & Social Care',
      'Experience supporting people with autism or learning disabilities',
      'Positive Behaviour Support (PBS) training',
    ],
  }),
  'Nursery Nurse': (location) => ({
    summary: `Plan and lead play-based learning for babies and young children at a nursery in ${location}.`,
    about:
      `A nursery in ${location} is looking for a qualified Nursery Nurse to join their team. ` +
      'You’ll plan and lead play-based learning for babies and young children, keep them safe, happy and engaged, and build strong relationships with their families.',
    responsibilities: [
      'Plan and lead activities that follow the Early Years Foundation Stage (EYFS)',
      'Care for children’s everyday needs, including meals, nappy changes and sleep',
      'Observe and record each child’s progress as their key person',
      'Keep the room safe, clean and welcoming',
      'Share updates with parents and carers at drop-off and collection',
    ],
    requirements: [
      'Level 3 Early Years qualification (or equivalent)',
      'Experience working in a UK nursery or early years setting',
      ...CHECKS,
      'Paediatric First Aid and Safeguarding Children certificates',
    ],
    niceToHave: ['Experience with babies (0–2 years)', 'SENCO experience or training', 'Food Hygiene certificate'],
  }),
  'Live in Carer': (location) => ({
    summary: `Live in your client’s home in ${location} and give one-to-one support so they can stay safe and independent.`,
    about:
      `We’re looking for an experienced Live in Carer for a client in ${location}. ` +
      'You’ll live in the client’s home and give one-to-one support with daily life, so they can stay safe, comfortable and independent in the place they know best.',
    responsibilities: [
      'Give personal care, including washing, dressing and continence care',
      'Prepare healthy meals and help with eating and drinking',
      'Prompt or give medication, following the care plan',
      'Keep the home clean, tidy and safe',
      'Offer companionship and support with hobbies, outings and appointments',
      'Keep daily records and report any changes in health or wellbeing',
    ],
    requirements: [
      'Minimum one year of UK care experience, ideally including live-in work',
      ...CHECKS,
      'Up-to-date training certificates, including Manual Handling and Medication Administration',
      'Good spoken and written English',
    ],
    niceToHave: ['Experience supporting people living with dementia', 'Full UK driving licence', 'Level 2 or 3 Diploma in Health & Social Care'],
  }),
  'Care Home Cleaner': (location) => ({
    summary: `Keep a care home in ${location} clean, safe and welcoming for the people who live there.`,
    about:
      `A care home in ${location} needs a reliable Care Home Cleaner. ` +
      'You’ll keep bedrooms, bathrooms, kitchens and communal areas spotless, so residents are comfortable and protected from infection.\n\n' +
      'You’ll be placed through Smart Care, so the same consultant will support you from your first conversation to your hundredth shift.',
    responsibilities: [
      'Clean bedrooms, bathrooms, lounges, corridors and the kitchen to the home’s cleaning schedule',
      'Follow infection prevention and control procedures, including colour-coded equipment and high-touch surfaces',
      'Use cleaning products safely and store them securely',
      'Deal with spillages and waste properly',
      'Report any damage, hazard or concern to the senior on shift',
      'Respect residents’ privacy, dignity and belongings',
    ],
    requirements: [
      'Cleaning experience, ideally in a care home, hospital or similar setting',
      ...CHECKS,
      'Up-to-date training in infection prevention and control, health & safety, fire safety and moving and handling objects. We can help you get these in date',
    ],
    niceToHave: ['Experience cleaning in a care home or hospital', 'Food Hygiene certificate (for kitchen work)', 'Full UK driving licence'],
  }),
  'Domestic Cleaner': (location) => ({
    summary: `Clean the homes of the people we support in ${location}, so they can stay comfortable and independent.`,
    about:
      `We’re looking for a trustworthy Domestic Cleaner for clients in ${location}. ` +
      'Many of our clients are older or have a disability, so a kind, reliable visit makes a real difference to how safe and comfortable they feel at home.\n\n' +
      'You’ll be placed through Smart Care, so the same consultant will support you from your first conversation to your hundredth shift.',
    responsibilities: [
      'Clean kitchens, bathrooms, bedrooms and living areas',
      'Change bed linen and help with laundry when asked',
      'Empty bins and keep floors clear and safe',
      'Follow infection prevention and control practice, especially in the kitchen and bathroom',
      'Respect each client’s home, belongings and routines',
      'Tell the office straight away about any concern for a client’s safety or wellbeing',
    ],
    requirements: [
      'Previous cleaning experience',
      ...CHECKS,
      'Up-to-date training in infection prevention and control and health & safety. We can help you get these in date',
      'A reliable way to travel to clients’ homes',
    ],
    niceToHave: ['Experience supporting older people or people with disabilities', 'Full UK driving licence', 'Safeguarding Adults training'],
  }),
};

const role = (
  slug: string,
  title: string,
  location: string,
  types: JobType[],
  hours: string,
  pay: string,
  extra: Partial<Pick<Role, 'driver' | 'category' | 'experience'>> = {},
): Role => {
  const t = TEMPLATES[title](location);
  const driver = extra.driver ?? 'Not required';
  return {
    slug,
    title,
    category: extra.category ?? 'Care & Support',
    location,
    types,
    pay,
    hours,
    experience: extra.experience ?? 'Experienced',
    driver,
    posted: '2026-12-01',
    closing: '2027-03-31',
    accent: '#007b8a',
    ...t,
    requirements: driver === 'Required' ? [...t.requirements, DRIVING] : t.requirements,
    perks: [`${pay} — clearly stated upfront`, hours, ...(types.includes('Live-in') ? ['Accommodation in your client’s home while you work'] : []), ...PERKS],
  };
};

export const ROLES: Role[] = [
  role('support-worker-hythe', 'Support Worker', 'Hythe', ['Full-time'], 'Full time only', '£13 per hour'),
  role('support-worker-gloucester', 'Support Worker', 'Gloucester', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
  role('nursery-nurse-sheffield', 'Nursery Nurse', 'Sheffield', ['Full-time', 'Part-time'], 'Full time or Part time', '£14 per hour'),
  role('support-worker-nottingham', 'Support Worker', 'Nottingham NG17', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour', { driver: 'Required' }),
  role('live-in-carer-cambridgeshire', 'Live in Carer', 'Cambridgeshire', ['Live-in'], 'Live in', '£1100 per week'),
  role('support-worker-tonbridge', 'Support Worker', 'Tonbridge', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour', { driver: 'Required' }),
  role('support-worker-preston', 'Support Worker', 'Preston', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
  role('support-worker-blackburn', 'Support Worker', 'Blackburn', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
  role('care-home-cleaner-harrow', 'Care Home Cleaner', 'Harrow', ['Full-time', 'Part-time'], 'Full time or Part time', '£12.75 per hour', {
    category: 'Cleaning',
    experience: 'Some experience',
  }),
  role('domestic-cleaner-preston', 'Domestic Cleaner', 'Preston', ['Part-time', 'Flexible'], 'Part time or flexible hours', '£12.75 per hour', {
    category: 'Cleaning',
    experience: 'Some experience',
  }),
];

/** The order of the job areas on the Jobs page. */
export const CATEGORY_ORDER: RoleCategory[] = ['Care & Support', 'Senior & Specialist', 'Office & Management', 'Cleaning'];

/** Readable date, e.g. "1 Dec 2026". */
export const fmtJobDate = (iso: string) =>
  iso ? new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

/** Short labels shown as tags on a job. */
export const jobTags = (r: Role) => [
  ...(r.category === 'Cleaning' ? ['Cleaning'] : []),
  ...r.types,
  ...(r.driver === 'Required' ? ['Driver needed'] : r.driver === 'Preferred' ? ['Driver preferred'] : []),
];
