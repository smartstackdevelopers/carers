/**
 * The mandatory training we run for the carers we supply to care homes
 * (the Skills for Care statutory and mandatory training list).
 */
export interface Course {
  title: string;
  text: string;
  /** Needs hands-on training and an observed competency check: online theory alone is not enough. */
  practical: boolean;
  /** When it needs refreshing. */
  refresh: string;
}

const EVERY_3_YEARS = 'Every 3 years';

/** What care homes expect every carer to have. */
export const CORE_COURSES: Course[] = [
  {
    title: 'Health & Safety',
    text: 'Keeping people, colleagues and visitors safe at work: risk awareness, safe working and the responsibilities everyone shares.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Fire Safety',
    text: 'Preventing fire, raising the alarm and helping people to safety in a setting where many cannot leave unaided.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Moving & Handling Objects',
    text: 'Lifting, carrying and moving equipment and supplies safely, protecting staff from the long-term harm of poor technique.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Infection Prevention & Control',
    text: 'Stopping the spread of infection through sound everyday practice, protecting the people in care who are most at risk.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Adult Safeguarding',
    text: 'Recognising the signs of abuse and neglect, responding to a disclosure and reporting a concern through the right route.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Child Safeguarding',
    text: 'Protecting children and young people: spotting the signs, responding properly and knowing who to tell.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Learning Disability & Autism Awareness',
    text: 'Understanding learning disability and autism, and supporting people with patience, respect and the right approach.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
];

/** Added for the role you are placed in. */
export const ROLE_COURSES: Course[] = [
  {
    title: 'Basic Life Support / First Aid',
    text: 'The practical skills to respond when someone is hurt or collapses: recognising what is happening, acting quickly and knowing your limits until help arrives.',
    practical: true,
    refresh: 'Every year',
  },
  {
    title: 'Assisting & Moving People',
    text: 'Helping people to move, transfer and reposition safely and with dignity, using equipment correctly and protecting both of you from injury.',
    practical: true,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Food Hygiene',
    text: 'The safe preparation, handling and storage of food, protecting people in care who are more vulnerable to the harm poor hygiene can cause.',
    practical: false,
    refresh: EVERY_3_YEARS,
  },
  {
    title: 'Medication Administration',
    text: 'Handling, giving and recording medication safely, so each person receives the right medicine, at the right dose, at the right time.',
    practical: true,
    refresh: 'Competency reviewed every year',
  },
];

/** Everything above, for the site search. */
export const COURSES: Course[] = [...CORE_COURSES, ...ROLE_COURSES];
