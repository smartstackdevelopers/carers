export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** UK phone: 07xxx mobile or 01/02/03 landline, with optional +44, spaces, dashes or brackets. */
export const phoneOk = (v: string) => {
  const digits = v.replace(/[\s()-]/g, '').replace(/^\+44/, '0').replace(/^0044/, '0');
  return /^0(7\d{9}|[1-3]\d{8,9}|800\d{6,7})$/.test(digits);
};

/** UK postcode (format check only). */
export const postcodeOk = (v: string) => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(v.trim());

export const formatPostcode = (v: string) => {
  const s = v.replace(/\s+/g, '').toUpperCase();
  return s.length > 3 ? `${s.slice(0, -3)} ${s.slice(-3)}` : s;
};

export const CV_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
export const CV_EXT = /\.(pdf|docx?|rtf|txt)$/i;
export const CV_MAX = 5 * 1024 * 1024;
