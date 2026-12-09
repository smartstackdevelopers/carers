import { describe, expect, it } from 'vitest';
import { CV_EXT, EMAIL_RE, formatPostcode, makeReference, phoneOk, POSTCODE_RE } from './validation.js';

describe('phoneOk', () => {
  it.each(['07700 900123', '+44 7700 900123', '0044 7700 900123', '(0121) 496 0000', '0800 123 4567'])('accepts %s', (v) =>
    expect(phoneOk(v)).toBe(true),
  );
  it.each(['12345', 'abc', '08001', '+1 202 555 0100', ''])('rejects %s', (v) => expect(phoneOk(v)).toBe(false));
});

describe('postcodes', () => {
  it.each(['B1 1AA', 'b11aa', 'SW1A 1AA', 'M60 1NW'])('accepts %s', (v) => expect(POSTCODE_RE.test(v)).toBe(true));
  it.each(['1234', 'AAA 1AA', 'B1'])('rejects %s', (v) => expect(POSTCODE_RE.test(v)).toBe(false));
  it('formats with the space in the right place', () => {
    expect(formatPostcode('sw1a1aa')).toBe('SW1A 1AA');
    expect(formatPostcode('b11aa')).toBe('B1 1AA');
  });
});

describe('email and CV filename rules', () => {
  it('validates emails', () => {
    expect(EMAIL_RE.test('a@b.co')).toBe(true);
    expect(EMAIL_RE.test('a@b')).toBe(false);
    expect(EMAIL_RE.test('a b@c.com')).toBe(false);
  });
  it('only allows document extensions for CVs', () => {
    expect(CV_EXT.test('cv.pdf')).toBe(true);
    expect(CV_EXT.test('cv.DOCX')).toBe(true);
    expect(CV_EXT.test('virus.exe')).toBe(false);
    expect(CV_EXT.test('cv.pdf.exe')).toBe(false);
  });
});

describe('makeReference', () => {
  it('builds an SSHC- reference without confusing characters', () => {
    const ref = makeReference(Uint8Array.from([0, 1, 2, 3, 4, 5]));
    expect(ref).toMatch(/^SSHC-[A-HJ-NP-Z2-9]{6}$/);
  });
});
