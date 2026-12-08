import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { compact, likeEscape, toPage } from '../../common/pagination.js';
import { Application, Vacancy, VacancyStatus } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import type { AdminVacancyQuery, CreateVacancyDto, UpdateVacancyDto } from './vacancies.dto.js';

const today = () => new Date().toISOString().slice(0, 10);

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'role';

/** Shape the website expects (same fields as `Role` in src/data/roles.ts). */
export function toPublicRole(v: Vacancy) {
  return {
    slug: v.slug,
    title: v.title,
    category: v.category,
    location: v.location,
    types: v.types,
    pay: v.pay,
    hours: v.hours,
    experience: v.experience,
    driver: v.driver,
    posted: v.posted,
    closing: v.closing ?? '',
    accent: v.accent,
    summary: v.summary,
    about: v.about,
    responsibilities: v.responsibilities,
    requirements: v.requirements,
    niceToHave: v.niceToHave,
    perks: v.perks,
  };
}

@Injectable()
export class VacanciesService {
  constructor(
    @InjectRepository(Vacancy) private readonly repo: Repository<Vacancy>,
    @InjectRepository(Application) private readonly applications: Repository<Application>,
    private readonly audit: AuditService,
  ) {}

  /** Published roles whose closing date has not passed. */
  private openQuery() {
    return this.repo
      .createQueryBuilder('v')
      .where('v.status = :s', { s: VacancyStatus.Published })
      .andWhere('(v.closing IS NULL OR v.closing >= CURRENT_DATE)');
  }

  async listOpen() {
    const rows = await this.openQuery().orderBy('v.sort_order', 'ASC').addOrderBy('v.posted', 'DESC').getMany();
    return rows.map(toPublicRole);
  }

  async getOpen(slug: string) {
    const v = await this.openQuery().andWhere('v.slug = :slug', { slug }).getOne();
    if (!v) throw new NotFoundException('This role is not open any more.');
    return toPublicRole(v);
  }

  findOpenBySlug(slug: string) {
    return this.openQuery().andWhere('v.slug = :slug', { slug }).getOne();
  }

  /* ---------- admin ---------- */

  async adminList(q: AdminVacancyQuery) {
    const qb = this.repo
      .createQueryBuilder('v')
      .orderBy('v.sort_order', 'ASC')
      .addOrderBy('v.created_at', 'DESC')
      .take(q.limit)
      .skip(q.offset);
    if (q.status) qb.andWhere('v.status = :status', { status: q.status });
    if (q.q) {
      const like = `%${likeEscape(q.q.trim())}%`;
      qb.andWhere(new Brackets((w) => w.where('v.title ILIKE :like', { like }).orWhere('v.location ILIKE :like', { like })));
    }
    const [rows, total] = await qb.getManyAndCount();
    const counts = rows.length
      ? await this.applications
          .createQueryBuilder('a')
          .select('a.vacancy_id', 'id')
          .addSelect('COUNT(*)::int', 'n')
          .where('a.vacancy_id IN (:...ids)', { ids: rows.map((r) => r.id) })
          .groupBy('a.vacancy_id')
          .getRawMany<{ id: string; n: number }>()
      : [];
    const data = rows.map((v) => ({ ...v, application_count: Number(counts.find((c) => c.id === v.id)?.n ?? 0) }));
    return toPage([data, total], q);
  }

  async adminGet(id: string) {
    const v = await this.repo.findOneBy({ id });
    if (!v) throw new NotFoundException('Vacancy not found.');
    return v;
  }

  async create(actor: AuthUser, dto: CreateVacancyDto) {
    const slug = dto.slug ?? (await this.uniqueSlug(slugify(dto.title)));
    if (await this.repo.exists({ where: { slug } })) throw new ConflictException('Another vacancy already uses this slug.');
    const saved = await this.repo.save(
      this.repo.create({
        ...dto,
        slug,
        posted: dto.posted ?? today(),
        closing: dto.closing ?? null,
        niceToHave: dto.niceToHave ?? [],
        perks: dto.perks ?? [],
        status: dto.status ?? VacancyStatus.Draft,
      }),
    );
    await this.audit.record(actor, 'create', 'vacancy', saved.id, { title: saved.title, status: saved.status });
    return saved;
  }

  async update(actor: AuthUser, id: string, dto: UpdateVacancyDto) {
    const v = await this.adminGet(id);
    if (dto.slug && dto.slug !== v.slug && (await this.repo.exists({ where: { slug: dto.slug } })))
      throw new ConflictException('Another vacancy already uses this slug.');
    await this.repo.save(Object.assign(v, compact(dto)));
    await this.audit.record(actor, 'update', 'vacancy', id, dto);
    return this.adminGet(id);
  }

  async duplicate(actor: AuthUser, id: string) {
    const v = await this.adminGet(id);
    const { id: _id, created_at: _c, updated_at: _u, ...rest } = v;
    void _id; void _c; void _u;
    const copy = await this.repo.save(
      this.repo.create({
        ...rest,
        slug: await this.uniqueSlug(`${v.slug}-copy`),
        title: `${v.title} (copy)`,
        status: VacancyStatus.Draft,
        posted: today(),
      }),
    );
    await this.audit.record(actor, 'duplicate', 'vacancy', copy.id, { from: id });
    return copy;
  }

  async remove(actor: AuthUser, id: string) {
    const v = await this.adminGet(id);
    // Applications keep their role snapshot (role_slug / role_title); vacancy_id becomes NULL.
    await this.repo.delete(id);
    await this.audit.record(actor, 'delete', 'vacancy', id, { title: v.title });
    return { ok: true };
  }

  private async uniqueSlug(base: string) {
    let slug = base;
    for (let i = 2; await this.repo.exists({ where: { slug } }); i++) slug = `${base}-${i}`;
    return slug;
  }
}
