import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from 'vitest';
import { SubmitApplicationDto } from './applications.dto.js';

const valid = {
  firstName: 'Test',
  lastName: 'Applicant',
  email: 'applicant@example.test',
  phone: '07700900123',
  postcode: 'B1 1AA',
  over18: 'yes',
  role: 'general',
  workTypes: ['Full-time'],
  days: ['Mon'],
  start: 'Immediately',
  licence: 'no',
  experience: 'No care experience yet',
  dbs: 'No, I do not have one',
  rightToWork: 'Yes, I have the right to work in the UK',
  consent: true,
};

const errorsFor = async (body: Record<string, unknown>) =>
  (await validate(plainToInstance(SubmitApplicationDto, body), { whitelist: true, forbidNonWhitelisted: true })).map((e) => e.property);

describe('SubmitApplicationDto', () => {
  it('accepts a complete application', async () => {
    expect(await errorsFor(valid)).toEqual([]);
  });

  it('requires consent and over-18', async () => {
    const errs = await errorsFor({ ...valid, consent: false, over18: 'no' });
    expect(errs).toContain('consent');
    expect(errs).toContain('over18');
  });

  it('rejects a bad email, postcode and unknown option', async () => {
    const errs = await errorsFor({ ...valid, email: 'nope', postcode: '12', start: 'Whenever' });
    expect(errs).toEqual(expect.arrayContaining(['email', 'postcode', 'start']));
  });

  it('needs at least one work type and day', async () => {
    const errs = await errorsFor({ ...valid, workTypes: [], days: [] });
    expect(errs).toEqual(expect.arrayContaining(['workTypes', 'days']));
  });

  it('asks about a car only when there is a licence', async () => {
    expect(await errorsFor({ ...valid, licence: 'yes' })).toContain('car');
    expect(await errorsFor({ ...valid, licence: 'yes', car: 'yes' })).toEqual([]);
  });

  it('rejects unknown fields', async () => {
    expect(await errorsFor({ ...valid, isAdmin: true })).toContain('isAdmin');
  });
});
