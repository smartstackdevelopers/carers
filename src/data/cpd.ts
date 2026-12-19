// Content for the Professional Development page, from the CPD accreditation checklist:
// the criteria every course is built to, our first course, what CPD accreditation is and is not,
// who the training is for, how it works, and the FAQs.

export interface Criterion {
  title: string;
  text: string;
}

/** The ten criteria an independent CPD body assesses, in three groups. */
export const CRITERIA: { group: string; intro: string; items: Criterion[] }[] = [
  {
    group: 'What you learn',
    intro: 'Content that is planned, accurate and current.',
    items: [
      {
        title: 'A defined need',
        text: 'Each course states who it is for (carers supplied to care homes), the gap it fills and the guidance it follows.',
      },
      {
        title: 'Clear learning outcomes',
        text: 'Three to eight outcomes per course, written as what you will be able to do afterwards, not just the topics covered.',
      },
      {
        title: 'Current content, honest hours',
        text: 'A syllabus with timings that add up to the stated CPD hours (usually one CPD credit per hour), current UK guidance and references.',
      },
    ],
  },
  {
    group: 'How you learn',
    intro: 'Delivery that suits the skill being taught.',
    items: [
      {
        title: 'The right delivery',
        text: 'Online, classroom or blended, with a record of how engagement and completion are evidenced. Practical skills are taught hands-on and checked in person.',
      },
      {
        title: 'Qualified trainers',
        text: 'Trainers with documented qualifications, care experience and either a teaching qualification or evidence of being qualified by experience.',
      },
      {
        title: 'Support and policies',
        text: 'A complaints policy, equality and accessibility, safeguarding, data protection (GDPR) and insurance, so learners know where they stand.',
      },
    ],
  },
  {
    group: 'Proof of learning',
    intro: 'Evidence that stands up to a care home audit.',
    items: [
      {
        title: 'Assessment',
        text: 'A quiz or task with a pass mark (commonly 80%), clear retake rules, and identity and completion checks for online learning.',
      },
      {
        title: 'Learner feedback',
        text: 'Every learner can give feedback, and we use it to update the course.',
      },
      {
        title: 'A proper certificate',
        text: 'Your name, the course title, the date, the CPD hours, the provider and, once approved, the accreditor and its number. A refresher date is shown where one applies.',
      },
      {
        title: 'Records per worker',
        text: 'Attendance, assessment results, certificates, the trainer and the version of the materials are kept for each worker, so a care home can audit the file.',
      },
    ],
  },
];

/** The first course, as set out in its outline. */
export const FLAGSHIP = {
  title: 'Adult Safeguarding for Care Home Carers',
  intro:
    'Built for carers who cover shifts at short notice in homes they do not know: what to look for, how to respond to a disclosure, and who to report it to.',
  facts: [
    ['Length', '3 hours of learning (3 CPD hours)'],
    ['Delivery', 'Blended: online or in a classroom'],
    ['Modules', '6 modules, 180 minutes in total'],
    ['Learning outcomes', '6, each written as what you will be able to do, including responding to a disclosure and reporting through the right route'],
    ['Assessment', '20 scenario questions drawn from a bank of 40, with an 80% pass mark'],
    [
      'Critical questions',
      'Responding immediately to a disclosure, calling 999 and using the correct reporting route must all be answered correctly. Otherwise it is a fail, whatever the score.',
    ],
    ['Mapped to', 'Care Certificate Standard 10 and Skills for Care'],
  ] as [string, string][],
};

/** What CPD accreditation is, and what it is not. */
export const CPD_IS = [
  'An independent review of a course by a CPD body, against that body’s own criteria.',
  'A sign that the learning is planned, assessed and worth the CPD hours it states.',
  'Useful evidence of training quality for employers and inspectors.',
];
export const CPD_IS_NOT = [
  'A regulated qualification. It has no Ofqual or RQF status.',
  'A replacement for the Care Certificate, an enhanced DBS check, references and the practical competency checks care homes audit.',
  'A government licence. There are several CPD bodies, and each sets its own criteria and fees.',
];

export const AUDIENCES: Criterion[] = [
  {
    title: 'Carers we place',
    text: 'Keep your mandatory training in date so you can be placed without delay. We check it before every placement.',
  },
  {
    title: 'New to care',
    text: 'Cover the core subjects care homes expect before your first placement, from safeguarding to infection control.',
  },
  {
    title: 'Care homes and providers',
    text: 'See exactly what each carer we supply has completed. Training records are kept per worker and ready to audit.',
  },
];

/** "Three steps to your certificate". */
export const STEPS: Criterion[] = [
  {
    title: 'Apply',
    text: "Tell us which courses you need using the form below. We'll reply within one business day with dates, how it is delivered and the fee.",
  },
  {
    title: 'Learn and be assessed',
    text: 'Study the theory online or in a classroom. Practical skills are taught hands-on and checked in person. The assessment pass mark is 80%.',
  },
  {
    title: 'Certificate and worker file',
    text: 'Your certificate shows your name, the course, the date, the CPD hours and the provider. Your results are recorded on your worker file.',
  },
];

/** "CPD, clearly explained". */
export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is CPD?',
    a: 'CPD stands for Continuing Professional Development. It is the learning you do throughout your career to keep your skills and knowledge up to date, so the care you give stays safe and follows current good practice.',
  },
  {
    q: 'What does "built to CPD criteria" mean?',
    a: 'Each course is designed to meet what independent CPD bodies assess: clear learning outcomes, accurate and current content, timings that match the CPD hours, an assessment, qualified trainers and proper records. We are preparing our courses for independent CPD accreditation, and will show the accreditor and our provider number here once a course has been approved.',
  },
  {
    q: 'Is a CPD certificate a qualification?',
    a: 'No. CPD accreditation is not a regulated qualification and has no Ofqual or RQF status. It helps show the quality of training, but it does not replace the Care Certificate, an enhanced DBS check, references or the practical competency checks care homes audit.',
  },
  {
    q: 'Which courses do I need before I can be placed?',
    a: 'Care homes expect the mandatory core: health and safety, fire safety, moving and handling objects, infection prevention and control, adult safeguarding, child safeguarding, and learning disability and autism awareness. Depending on the role, we also need basic life support or first aid, assisting and moving people, food hygiene and medication administration. We check these are in date before we supply anyone.',
  },
  {
    q: 'Can I do the practical skills online?',
    a: 'No. Assisting and moving people, basic life support and medication need hands-on training and an observed competency check. Online theory alone is not enough.',
  },
  {
    q: 'How often do I need to refresh my training?',
    a: 'Most core subjects every three years, basic life support at least every year, and medication competency reviewed every year. Some care homes ask for annual refreshers. If they do, we follow the stricter requirement.',
  },
  {
    q: 'Can a care home see my training record?',
    a: 'We keep your attendance, assessment results, certificates and the version of the materials you studied on your worker file, so a care home auditing the file can see exactly what you have completed.',
  },
];
