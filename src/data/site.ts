// Company details, navigation and photos for the Smart Care website.

export const COMPANY = {
  name: 'Smart Care',
  address: '104 College Road, Third Floor Rear, Harrow, HA1 1BQ',
  addressLines: ['104 College Road', 'Third Floor Rear', 'Harrow, HA1 1BQ', 'United Kingdom'],
  phone: '+44 7710 063944',
  phoneHref: 'tel:+447710063944',
  email: 'jobs@pstgroup.uk.com',
  /** Direct line and email on the Contact page. */
  directLine: '+44 7399 223 539',
  directLineHref: 'tel:+447399223539',
  directEmail: 'corrine@pstgroup.uk.com',
  /** Recruitment line ("Call us on ..." on Jobs and How to apply). */
  recruitLine: '+44 7523 995106',
  recruitLineHref: 'tel:+447523995106',
  clientTeamHref: 'tel:+442080500051',
  recruiterHref: 'tel:+442080500015',
  /**
   * CPD accreditation shown on the Professional Development page.
   * Leave `accredited` false until an independent CPD body (e.g. "The CPD Certification Service") has approved a course;
   * the page then says "built to CPD criteria". Once approved, set it to true and fill in the body and provider number.
   */
  cpd: { accredited: false, body: '', providerNumber: '' },
  whatsapp: 'https://wa.me/447523995106',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbBC9LTCMY0FObi0io1L',
  hours: [
    ['Mon', '09:00 – 17:00'],
    ['Tue', '09:00 – 17:00'],
    ['Wed', '09:00 – 17:00'],
    ['Thu', '09:00 – 17:00'],
    ['Fri', '09:00 – 17:00'],
    ['Sat', 'Closed'],
    ['Sun', 'Closed'],
  ] as [string, string][],
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61577905703327' },
    { name: 'Instagram', href: 'https://www.instagram.com/pstgroupuk/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/107561100/' },
    { name: 'X', href: 'https://www.x.com/PSTGroupUK' },
  ] as const,
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/cleaning-services', label: 'Cleaning Services' },
  { to: '/professional-development', label: 'Training' },
  { to: '/contact-us', label: 'Contact Us' },
];

/** Links under "More" in the header. */
export const MORE_NAV = [
  { to: '/how-to-apply', label: 'How to apply' },
  { to: '/our-clients', label: 'Our Clients' },
];

export const FOOTER_NAV = [
  { to: '/jobs', label: 'Jobs' },
  { to: '/cleaning-services', label: 'Cleaning Services' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/modern-slavery-statement', label: 'Modern Slavery Statement' },
  { to: '/terms-and-conditions', label: 'Terms and Conditions' },
];

/*
 * Photos are served from the previous website's image service (img1.wsimg.com),
 * which resizes on request: `${url}/:/rs=w:1200`.
 * - The files in the first folder are mostly Pexels photos, free to use.
 * - Files under GD/getty and GD/stock are licensed through GoDaddy for use on the GoDaddy site.
 *   Replace them with your own or licensed photos before this site replaces the GoDaddy one.
 */
const GD = 'https://img1.wsimg.com/isteam';
const SITE_IMG = `${GD}/ip/83856e2e-c8cc-461b-95d7-1b0679c96029`;

/** Resized photo URL. */
/** The old site's host resizes on request; photos kept in this project's public/ folder (paths starting with /) are used as they are. */
export const img = (url: string, width: number) => (url.startsWith('/') ? url : `${url}/:/rs=w:${width}`);

export const IMAGES = {
  homeVideo: 'https://player.vimeo.com/video/1085618966?h=9f327e4ed9&background=1&autoplay=1&loop=1&muted=1&dnt=1',
  homePoster: 'https://i.vimeocdn.com/video/2017222473-c2d570706af1836459b830c1f249e1985bb78b7d7ee99ba9dd9b80980e0e1548-d_1920x1080',
  homeWho: `${SITE_IMG}/pexels-jsme-mila-523821574-18459199.jpg`,
  homeRoles: `${SITE_IMG}/pexels-jsme-mila-523821574-18429415.jpg`,
  whatsapp: `${SITE_IMG}/whatsapp.webp`,
  employer: `${GD}/stock/pYR4zYn`,
  professional: `${SITE_IMG}/pexels-cliff-booth-4058053.jpg`,
  training: `${SITE_IMG}/pexels-cottonbro-6964475.jpg`,
  contact: `${GD}/getty/1296176738`,
  jobs: `${SITE_IMG}/pexels-jsme-mila-523821574-18459207.jpg`,
  howToApply: `${GD}/stock/4084`,
  letsTalk: `${SITE_IMG}/pexels-karola-g-5398936.jpg`,
  clientsHero: `${SITE_IMG}/pexels-jsme-mila-523821574-18429308.jpg`,
  londonCouncils: `${SITE_IMG}/London_Councils_logo.svg.png`,
  nhs: `${SITE_IMG}/nhs-logo-880x4951.jpeg`,
  app: `${SITE_IMG}/pexels-antonius-ferret-5253864.jpg`,
  modernSlavery: `${GD}/getty/1296601764`,
  areas: {
    mentalHealth: `${GD}/getty/2148483705`,
    elderly: `${GD}/getty/1387432191`,
    autism: `${GD}/getty/2053443085`,
    learning: `${GD}/getty/854540334`,
    physical: `${GD}/getty/2194170278`,
    substance: `${GD}/getty/1058516948`,
    homelessness: `${GD}/getty/2164452131`,
    brainInjury: `${GD}/getty/2182565489`,
  },
};
