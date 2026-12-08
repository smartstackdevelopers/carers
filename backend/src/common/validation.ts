/** Same rules as the website (src/validation.ts), enforced again on the server. */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** UK phone: 07xxx mobile or 01/02/03 landline, with optional +44, spaces, dashes or brackets. */
export const phoneOk = (v: string) => {
  const digits = v.replace(/[\s()-]/g, '').replace(/^\+44/, '0').replace(/^0044/, '0');
  return /^0(7\d{9}|[1-3]\d{8,9}|800\d{6,7})$/.test(digits);
};

export const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export const formatPostcode = (v: string) => {
  const s = v.replace(/\s+/g, '').toUpperCase();
  return s.length > 3 ? `${s.slice(0, -3)} ${s.slice(-3)}` : s;
};

export const CV_MIME = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/rtf',
  'text/rtf',
  'text/plain',
];
export const CV_EXT = /\.(pdf|docx?|rtf|txt)$/i;
export const CV_MAX = 5 * 1024 * 1024;

/** Allowed answers on the application form (kept in step with src/pages/Apply.tsx). */
export const OPTIONS = {
  workTypes: ['Full-time', 'Part-time', 'Weekends', 'Nights', 'Live-in'],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  start: ['Immediately', 'Within 2 weeks', 'Within a month', 'More than a month'],
  quals: [
    'Care Certificate',
    'Level 2 Diploma in Health & Social Care',
    'Level 3 Diploma',
    'Level 5 Diploma',
    'Medication training',
    'Moving & handling',
    'First aid',
  ],
  experience: ['No care experience yet', 'Less than 1 year', '1 to 3 years', 'More than 3 years'],
  dbs: ['No, I do not have one', 'Yes, and it is on the DBS Update Service', 'Yes, but not on the Update Service'],
  rightToWork: [
    'Yes, I have the right to work in the UK',
    'Yes, with a visa that allows this work',
    'No, I would need sponsorship',
  ],
  heard: ['Job website', 'Social media', 'Friend or family', 'Search engine', 'Job centre', 'Other'],
};

/** Upper-case, unambiguous characters (no 0/O, 1/I). */
const REF_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function makeReference(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += REF_CHARS[b % REF_CHARS.length];
  return `SSHC-${s}`;
}
