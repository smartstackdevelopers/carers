// Content for the Professional Development page: the CPD criteria every course meets,
// who the training is for, how it works, and "CPD, clearly explained" (FAQs).

export interface Criterion {
  title: string;
  text: string;
}

/** The criteria, in three groups. */
export const CRITERIA: { group: string; intro: string; items: Criterion[] }[] = [
  {
    group: 'What you learn',
    intro: 'Content that is accurate, current and built for real care settings.',
    items: [
      {
        title: 'Clear learning outcomes',
        text: 'Every course starts by setting out what you will know and be able to do by the end, so you and your employer can see exactly what it covers.',
      },
      {
        title: 'Up to date with UK law and guidance',
        text: 'Content follows current UK legislation and guidance, such as the Care Act 2014, the Mental Capacity Act 2005, the CQC fundamental standards and the Care Certificate standards. Courses are reviewed at least once a year, and whenever guidance changes.',
      },
      {
        title: 'Written by people who know the work',
        text: 'Courses are built with experienced care and training professionals, using real situations from care homes, supported living and home care.',
      },
    ],
  },
  {
    group: 'How you learn',
    intro: 'Structured, flexible learning that fits around your shifts.',
    items: [
      {
        title: 'Structured learning',
        text: 'Short, clear sections in plain English, with examples and case studies that show what good practice looks like on shift.',
      },
      {
        title: 'Honest CPD hours',
        text: 'Each course states its CPD hours, and the learning matches the time it claims. One CPD point equals one hour of active learning.',
      },
      {
        title: 'Learn anywhere, at your own pace',
        text: 'Study online on your phone, tablet or computer, and pick up where you left off. Our team is here if you need help along the way.',
      },
    ],
  },
  {
    group: 'Proof of learning',
    intro: 'Evidence that stands up with employers, inspectors and regulators.',
    items: [
      {
        title: 'Knowledge check',
        text: 'Each course ends with a short assessment. You pass it before your certificate is issued, so the certificate shows what you understood, not just what you clicked through.',
      },
      {
        title: 'CPD certificate',
        text: 'Your certificate shows your name, the course, the date you completed it, the CPD hours and a unique certificate number.',
      },
      {
        title: 'Ready for your CPD record',
        text: 'Guidance on recording what you learned and how you will use it, ready for supervision, appraisals and NMC revalidation.',
      },
    ],
  },
];

/** "Self-declared versus independently verified": what an accredited course guarantees that a self-declared one does not. */
export const COMPARISON: string[] = [
  'Learning outcomes written down before you start',
  'Content checked against current UK guidance',
  'CPD hours that match the learning',
  'Knowledge check before the certificate',
  'Reviewed by an independent CPD body',
  'A certificate employers and inspectors can trust',
];

export const AUDIENCES: Criterion[] = [
  {
    title: 'New to care',
    text: 'Cover the core topics employers expect before your first placement, from safeguarding to manual handling.',
  },
  {
    title: 'Care assistants & support workers',
    text: 'Keep your mandatory training in date, and add the specialist topics that open up better-paid roles.',
  },
  {
    title: 'Senior carers & team leaders',
    text: 'Build the knowledge behind medication, safeguarding and mental capacity decisions that seniors are trusted with.',
  },
  {
    title: 'Nurses',
    text: 'Add CPD hours towards your NMC revalidation, with certificates that record exactly what you completed.',
  },
];

/** "Three steps to your CPD certificate". */
export const STEPS: Criterion[] = [
  {
    title: 'Apply and pay',
    text: "Fill in the form below with the course or courses you want. We'll send a secure payment link within one business day — just share your proof of payment.",
  },
  {
    title: 'Learn and pass',
    text: 'Your login details land in your inbox. Study at your own pace, then pass the short knowledge check at the end of each course.',
  },
  {
    title: 'Get your CPD certificate',
    text: "We'll email your certificate with your CPD hours. Add it to your CPD record and share it with your employer.",
  },
];

/** "CPD, clearly explained". */
export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is CPD?',
    a: 'CPD stands for Continuing Professional Development. It is the learning you do throughout your career to keep your skills and knowledge up to date, so the care you give stays safe and follows current good practice.',
  },
  {
    q: 'What does "CPD accredited" mean?',
    a: 'It means the course has been reviewed by an independent CPD body against its standards — clear learning outcomes, accurate content, the right amount of learning and a fair assessment — before it can carry the CPD mark. A course someone has made and checked themselves has not been through that review.',
  },
  {
    q: 'What is a CPD point?',
    a: 'One CPD point is usually one hour of active learning. Each course states its CPD hours, and your certificate records them.',
  },
  {
    q: 'Do care workers need CPD?',
    a: 'Care providers must make sure their staff are trained and competent for the work they do (CQC Regulation 18: Staffing). Most employers ask for proof of mandatory training, and many ask for it to be refreshed every year. CPD certificates are how you show it.',
  },
  {
    q: 'I am a nurse. Does this count towards revalidation?',
    a: "The NMC asks for 35 hours of CPD over three years, including 20 hours of participatory learning (learning with other people). Our online courses count towards your CPD hours; study you do on your own usually counts towards the other 15 hours rather than the participatory 20. Check the NMC's revalidation guidance for your own record.",
  },
  {
    q: 'Is a CPD certificate the same as a qualification?',
    a: 'No. Qualifications such as the Level 2 or Level 3 Diploma in Adult Care are regulated qualifications that take months to complete. CPD courses are shorter, focused pieces of learning — the kind employers ask for as mandatory and specialist training.',
  },
  {
    q: 'Does my certificate expire?',
    a: 'Your certificate records the date you completed the course and does not expire. Many employers ask you to refresh mandatory training every year, and some topics have their own refresh periods, so check what your employer needs.',
  },
  {
    q: 'Can I train my whole team?',
    a: 'Yes. Care providers can book courses for a whole team. Call or email us and we will put together the right courses and a price for your team.',
  },
];
