import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { AppDataSource } from './data-source.js';
import { Faq, SiteSetting, Testimonial, Vacancy, VacancyStatus } from './entities.js';

/**
 * Loads the website's starting content (vacancies, FAQs, testimonials, company details, stats)
 * into an empty database. Each table is only filled when it is empty, so running it again is safe
 * and never overwrites edits made in the staff dashboard.
 *
 *   npm run seed
 */
interface SeedData {
  vacancies: (Omit<Vacancy, 'id' | 'status' | 'sort_order' | 'created_at' | 'updated_at'>)[];
  company: unknown;
  stats: unknown;
  faqs: { q: string; a: string }[];
  testimonials: { quote: string; name: string; role: string; color: string }[];
}

const data = JSON.parse(
  readFileSync(new URL('../../src/database/seed-data.json', import.meta.url), 'utf8'),
) as SeedData;

await AppDataSource.initialize();
try {
  await AppDataSource.transaction(async (m) => {
    if (!(await m.count(Vacancy))) {
      await m.save(
        data.vacancies.map((v, i) => m.create(Vacancy, { ...v, status: VacancyStatus.Published, sort_order: i })),
      );
      console.log(`Vacancies: ${data.vacancies.length} added.`);
    } else console.log('Vacancies: already present, skipped.');

    if (!(await m.count(Faq))) {
      await m.save(data.faqs.map((f, i) => m.create(Faq, { ...f, sort_order: i })));
      console.log(`FAQs: ${data.faqs.length} added.`);
    } else console.log('FAQs: already present, skipped.');

    if (!(await m.count(Testimonial))) {
      await m.save(data.testimonials.map((t, i) => m.create(Testimonial, { ...t, sort_order: i })));
      console.log(`Testimonials: ${data.testimonials.length} added.`);
    } else console.log('Testimonials: already present, skipped.');

    for (const [key, value] of [
      ['company', data.company],
      ['stats', data.stats],
    ] as const) {
      if (!(await m.exists(SiteSetting, { where: { key } }))) {
        await m.save(m.create(SiteSetting, { key, value }));
        console.log(`Setting "${key}": added.`);
      }
    }
  });
} finally {
  await AppDataSource.destroy();
}
