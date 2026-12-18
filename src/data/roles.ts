// Jobs on the Jobs page and on each job's own page (/jobs/:slug).
// When the API is reachable, the published vacancies from the staff dashboard replace this list
// (see src/api.ts); this copy is the fallback and the starting data for `npm run seed` in backend/.

export type RoleCategory = 'Care & Support' | 'Senior & Specialist' | 'Office & Management';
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

/** What every PST Group candidate gets (from the Jobs page). */
const PST_PERKS = [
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
      'You’ll be placed through PST Group, so the same consultant will support you from your first conversation to your hundredth shift.',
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
};

const role = (
  slug: string,
  title: string,
  location: string,
  types: JobType[],
  hours: string,
  pay: string,
  driver: Role['driver'] = 'Not required',
): Role => {
  const t = TEMPLATES[title](location);
  return {
    slug,
    title,
    category: 'Care & Support',
    location,
    types,
    pay,
    hours,
    experience: 'Experienced',
    driver,
    posted: '2026-12-01',
    closing: '2027-03-31',
    accent: '#007b8a',
    ...t,
    requirements: driver === 'Required' ? [...t.requirements, DRIVING] : t.requirements,
    perks: [`${pay} — clearly stated upfront`, hours, ...(types.includes('Live-in') ? ['Accommodation in your client’s home while you work'] : []), ...PST_PERKS],
  };
};

export const ROLES: Role[] = [
  role('support-worker-hythe', 'Support Worker', 'Hythe', ['Full-time'], 'Full time only', '£13 per hour'),
  role('support-worker-gloucester', 'Support Worker', 'Gloucester', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
  role('nursery-nurse-sheffield', 'Nursery Nurse', 'Sheffield', ['Full-time', 'Part-time'], 'Full time or Part time', '£14 per hour'),
  role('support-worker-nottingham', 'Support Worker', 'Nottingham NG17', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour', 'Required'),
  role('live-in-carer-cambridgeshire', 'Live in Carer', 'Cambridgeshire', ['Live-in'], 'Live in', '£1100 per week'),
  role('support-worker-tonbridge', 'Support Worker', 'Tonbridge', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour', 'Required'),
  role('support-worker-preston', 'Support Worker', 'Preston', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
  role('support-worker-blackburn', 'Support Worker', 'Blackburn', ['Full-time', 'Part-time'], 'Full time or Part time', '£13 per hour'),
];

/** Readable date, e.g. "1 Dec 2026". */
export const fmtJobDate = (iso: string) =>
  iso ? new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

/** Short labels shown as tags on a job. */
export const jobTags = (r: Role) => [...r.types, ...(r.driver === 'Required' ? ['Driver needed'] : r.driver === 'Preferred' ? ['Driver preferred'] : [])];
