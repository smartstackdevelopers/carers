import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { compact } from '../../common/pagination.js';
import { Faq, SiteSetting, Testimonial } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import { HOME_VIDEO_KEY, toPublicHomeVideo } from '../media/home-video.js';
import { VacanciesService } from '../vacancies/vacancies.service.js';
import type { CompanyDto, FaqDto, StatsDto, TestimonialDto, UpdateFaqDto, UpdateTestimonialDto } from './content.dto.js';

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(Faq) private readonly faqs: Repository<Faq>,
    @InjectRepository(Testimonial) private readonly testimonials: Repository<Testimonial>,
    @InjectRepository(SiteSetting) private readonly settings: Repository<SiteSetting>,
    private readonly vacancies: VacanciesService,
    private readonly audit: AuditService,
  ) {}

  /** Everything the public website needs in one request. */
  async site() {
    const [roles, faqs, testimonials, settings] = await Promise.all([
      this.vacancies.listOpen(),
      this.faqs.find({ where: { published: true }, order: { sort_order: 'ASC', created_at: 'ASC' } }),
      this.testimonials.find({ where: { published: true }, order: { sort_order: 'ASC', created_at: 'ASC' } }),
      this.settings.find(),
    ]);
    const setting = (k: string) => settings.find((s) => s.key === k)?.value ?? null;
    return {
      roles,
      faqs: faqs.map(({ q, a }) => ({ q, a })),
      testimonials: testimonials.map(({ quote, name, role, color }) => ({ quote, name, role, color })),
      company: setting('company'),
      stats: setting('stats'),
      /** null: the website shows its own video. */
      homeVideo: toPublicHomeVideo(setting(HOME_VIDEO_KEY)),
    };
  }

  /* ---------- FAQs ---------- */

  listFaqs() {
    return this.faqs.find({ order: { sort_order: 'ASC', created_at: 'ASC' } });
  }

  async createFaq(actor: AuthUser, dto: FaqDto) {
    const saved = await this.faqs.save(this.faqs.create({ ...dto, sort_order: dto.sort_order ?? (await this.faqs.count()) }));
    await this.audit.record(actor, 'create', 'faq', saved.id);
    return saved;
  }

  async updateFaq(actor: AuthUser, id: string, dto: UpdateFaqDto) {
    const res = await this.faqs.update(id, compact(dto));
    if (!res.affected) throw new NotFoundException('FAQ not found.');
    await this.audit.record(actor, 'update', 'faq', id, dto);
    return this.faqs.findOneBy({ id });
  }

  async removeFaq(actor: AuthUser, id: string) {
    const res = await this.faqs.delete(id);
    if (!res.affected) throw new NotFoundException('FAQ not found.');
    await this.audit.record(actor, 'delete', 'faq', id);
    return { ok: true };
  }

  /* ---------- Testimonials ---------- */

  listTestimonials() {
    return this.testimonials.find({ order: { sort_order: 'ASC', created_at: 'ASC' } });
  }

  async createTestimonial(actor: AuthUser, dto: TestimonialDto) {
    const saved = await this.testimonials.save(
      this.testimonials.create({ ...dto, sort_order: dto.sort_order ?? (await this.testimonials.count()) }),
    );
    await this.audit.record(actor, 'create', 'testimonial', saved.id);
    return saved;
  }

  async updateTestimonial(actor: AuthUser, id: string, dto: UpdateTestimonialDto) {
    const res = await this.testimonials.update(id, compact(dto));
    if (!res.affected) throw new NotFoundException('Testimonial not found.');
    await this.audit.record(actor, 'update', 'testimonial', id, dto);
    return this.testimonials.findOneBy({ id });
  }

  async removeTestimonial(actor: AuthUser, id: string) {
    const res = await this.testimonials.delete(id);
    if (!res.affected) throw new NotFoundException('Testimonial not found.');
    await this.audit.record(actor, 'delete', 'testimonial', id);
    return { ok: true };
  }

  /* ---------- Settings ---------- */

  async getSettings() {
    const rows = await this.settings.find();
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  }

  async setCompany(actor: AuthUser, dto: CompanyDto) {
    if (!dto.hours.every((h) => Array.isArray(h) && h.length === 2 && h.every((x) => typeof x === 'string' && x.length <= 80)))
      throw new BadRequestException('Each opening-hours row must be [day, hours].');
    await this.settings.save({ key: 'company', value: { ...dto } });
    await this.audit.record(actor, 'update', 'setting', 'company');
    return this.getSettings();
  }

  async setStats(actor: AuthUser, dto: StatsDto) {
    await this.settings.save({ key: 'stats', value: dto.items.map((s) => ({ ...s })) });
    await this.audit.record(actor, 'update', 'setting', 'stats');
    return this.getSettings();
  }
}
