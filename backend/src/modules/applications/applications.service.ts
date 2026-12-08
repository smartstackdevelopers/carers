import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'node:crypto';
import { Brackets, DataSource, Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { likeEscape, toPage } from '../../common/pagination.js';
import { formatPostcode, makeReference, phoneOk } from '../../common/validation.js';
import {
  Application,
  ApplicationEvent,
  ApplicationEventType,
  ApplicationStatus,
  StaffUser,
} from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import { esc, MailService } from '../core/mail.service.js';
import { JobAlertsService } from '../messages/job-alerts.service.js';
import { VacanciesService } from '../vacancies/vacancies.service.js';
import type { AddNoteDto, ApplicationQuery, SubmitApplicationDto, UpdateApplicationDto } from './applications.dto.js';
import { CvStorageService } from './cv-storage.service.js';

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  phone_screen: 'Phone screen',
  interview: 'Interview',
  checks: 'DBS & references',
  offer: 'Offer made',
  hired: 'Hired',
  rejected: 'Not progressed',
  withdrawn: 'Withdrawn',
};

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application) private readonly repo: Repository<Application>,
    @InjectRepository(ApplicationEvent) private readonly events: Repository<ApplicationEvent>,
    @InjectRepository(StaffUser) private readonly staff: Repository<StaffUser>,
    private readonly db: DataSource,
    private readonly vacancies: VacanciesService,
    private readonly cvs: CvStorageService,
    private readonly jobAlerts: JobAlertsService,
    private readonly mail: MailService,
    private readonly audit: AuditService,
  ) {}

  /* ------------------------------------------------------------------ */
  /* Public: submit                                                      */
  /* ------------------------------------------------------------------ */

  async submit(dto: SubmitApplicationDto, cv?: Express.Multer.File) {
    // Bots fill the hidden field: pretend it worked and store nothing.
    if (dto.website) return { reference: makeReference(randomBytes(6)) };

    if (!phoneOk(dto.phone))
      throw new BadRequestException({ message: 'Please enter a valid UK phone number, like 07700 900123.', field: 'phone' });

    let roleSlug = 'general';
    let roleTitle = 'General application';
    let vacancyId: string | null = null;
    if (dto.role && dto.role !== 'general') {
      const v = await this.vacancies.findOpenBySlug(dto.role);
      if (!v) throw new BadRequestException({ message: 'This role is no longer open. Please choose another role.', field: 'role' });
      roleSlug = v.slug;
      roleTitle = v.title;
      vacancyId = v.id;
    }

    if (cv) this.cvs.validate(cv);
    const cvName = cv ? await this.cvs.save(cv) : null;

    try {
      const saved = await this.db.transaction(async (m) => {
        let reference = makeReference(randomBytes(6));
        while (await m.exists(Application, { where: { reference } })) reference = makeReference(randomBytes(6));
        const app = await m.save(
          m.create(Application, {
            reference,
            vacancy_id: vacancyId,
            role_slug: roleSlug,
            role_title: roleTitle,
            first_name: dto.firstName,
            last_name: dto.lastName,
            email: dto.email.toLowerCase(),
            phone: dto.phone,
            postcode: formatPostcode(dto.postcode),
            over_18: true,
            work_types: dto.workTypes,
            days: dto.days,
            start_availability: dto.start,
            driving_licence: dto.licence === 'yes',
            has_car: dto.licence === 'yes' ? dto.car === 'yes' : null,
            experience: dto.experience,
            qualifications: dto.quals ?? [],
            dbs: dto.dbs,
            right_to_work: dto.rightToWork,
            about: dto.about || null,
            heard: dto.heard || null,
            consent_at: new Date(),
            job_alerts: !!dto.alerts,
            cv_path: cvName,
            cv_name: cv ? cv.originalname.slice(0, 200) : null,
            cv_mime: cv?.mimetype ?? null,
            cv_size: cv?.size ?? null,
          }),
        );
        await m.save(m.create(ApplicationEvent, { application_id: app.id, type: ApplicationEventType.Created, to_status: app.status }));
        return app;
      });

      if (dto.alerts) await this.jobAlerts.subscribe({ email: dto.email, postcode: dto.postcode, firstName: dto.firstName }, 'application');
      this.sendSubmissionEmails(saved);
      return { reference: saved.reference };
    } catch (err) {
      await this.cvs.remove(cvName);
      throw err;
    }
  }

  private sendSubmissionEmails(a: Application) {
    this.mail.send({
      to: a.email,
      subject: `We have your application (${a.reference})`,
      text: [
        `Hi ${a.first_name},`,
        '',
        `Thank you for applying to Smart Stack Home Care for: ${a.role_title}.`,
        `Your reference is ${a.reference}.`,
        '',
        'What happens next:',
        '1. We review your application within 2 working days.',
        `2. A recruiter calls you on ${a.phone} for a friendly chat.`,
        '3. We arrange your interview at a time that suits you.',
        '',
        'Smart Stack Home Care Recruitment',
      ].join('\n'),
      html: `<p>Hi ${esc(a.first_name)},</p>
<p>Thank you for applying to Smart Stack Home Care for <strong>${esc(a.role_title)}</strong>.<br>Your reference is <strong>${esc(a.reference)}</strong>.</p>
<ol><li>We review your application within 2 working days.</li><li>A recruiter calls you on ${esc(a.phone)} for a friendly chat.</li><li>We arrange your interview at a time that suits you.</li></ol>
<p>Smart Stack Home Care Recruitment</p>`,
    });
    if (this.mail.recruitmentInbox.length)
      this.mail.send({
        to: this.mail.recruitmentInbox,
        replyTo: a.email,
        subject: `New application: ${a.first_name} ${a.last_name} – ${a.role_title} (${a.reference})`,
        text: [
          `${a.first_name} ${a.last_name} applied for ${a.role_title}.`,
          `Email: ${a.email}`,
          `Phone: ${a.phone}`,
          `Postcode: ${a.postcode}`,
          `Experience: ${a.experience}`,
          `Right to work: ${a.right_to_work}`,
          `CV attached: ${a.cv_name ? 'yes' : 'no'}`,
          '',
          `Reference: ${a.reference}`,
        ].join('\n'),
      });
  }

  /* ------------------------------------------------------------------ */
  /* Staff                                                               */
  /* ------------------------------------------------------------------ */

  private filtered(q: ApplicationQuery) {
    const qb = this.repo.createQueryBuilder('a').leftJoin('a.assignee', 's').addSelect(['s.id', 's.full_name']);
    if (q.status) qb.andWhere('a.status = :status', { status: q.status });
    if (q.vacancy_id) qb.andWhere('a.vacancy_id = :vid', { vid: q.vacancy_id });
    if (q.role) qb.andWhere('a.role_slug = :role', { role: q.role });
    if (q.assigned_to) qb.andWhere('a.assigned_to = :as', { as: q.assigned_to });
    if (q.from) qb.andWhere('a.created_at >= :from', { from: q.from });
    if (q.to) qb.andWhere("a.created_at < (:to::date + interval '1 day')", { to: q.to });
    if (q.q) {
      const like = `%${likeEscape(q.q.trim())}%`;
      qb.andWhere(
        new Brackets((w) =>
          w
            .where("(a.first_name || ' ' || a.last_name) ILIKE :like", { like })
            .orWhere('a.email ILIKE :like', { like })
            .orWhere('a.phone ILIKE :like', { like })
            .orWhere('a.postcode ILIKE :like', { like })
            .orWhere('a.reference ILIKE :like', { like }),
        ),
      );
    }
    return qb.orderBy('a.created_at', q.sort === 'oldest' ? 'ASC' : 'DESC');
  }

  async list(q: ApplicationQuery) {
    const page = await this.filtered(q).take(q.limit).skip(q.offset).getManyAndCount();
    return toPage(page, q);
  }

  async get(id: string) {
    const a = await this.repo.findOne({ where: { id }, relations: { assignee: true } });
    if (!a) throw new NotFoundException('Application not found.');
    const timeline = await this.events.find({
      where: { application_id: id },
      relations: { actor: true },
      order: { created_at: 'ASC' },
    });
    return {
      ...a,
      assignee: a.assignee ? { id: a.assignee.id, full_name: a.assignee.full_name } : null,
      timeline: timeline.map((e) => ({
        id: e.id,
        type: e.type,
        from_status: e.from_status,
        to_status: e.to_status,
        note: e.note,
        created_at: e.created_at,
        actor: e.actor ? { id: e.actor.id, full_name: e.actor.full_name } : null,
      })),
    };
  }

  async update(actor: AuthUser, id: string, dto: UpdateApplicationDto) {
    const a = await this.repo.findOneBy({ id });
    if (!a) throw new NotFoundException('Application not found.');
    const events: Partial<ApplicationEvent>[] = [];

    if (dto.status && dto.status !== a.status) {
      events.push({ type: ApplicationEventType.StatusChanged, from_status: a.status, to_status: dto.status, note: dto.note ?? null });
      a.status = dto.status;
    } else if (dto.note) {
      events.push({ type: ApplicationEventType.Note, note: dto.note });
    }
    if (dto.assigned_to !== undefined && dto.assigned_to !== a.assigned_to) {
      let name = 'nobody';
      if (dto.assigned_to) {
        const s = await this.staff.findOneBy({ id: dto.assigned_to, is_active: true });
        if (!s) throw new BadRequestException('That staff member does not exist or is inactive.');
        name = s.full_name;
      }
      events.push({ type: ApplicationEventType.Assigned, note: `Assigned to ${name}` });
      a.assigned_to = dto.assigned_to;
    }
    if (dto.rating !== undefined) a.rating = dto.rating;

    await this.db.transaction(async (m) => {
      await m.update(Application, id, { status: a.status, assigned_to: a.assigned_to, rating: a.rating });
      for (const e of events) await m.save(m.create(ApplicationEvent, { ...e, application_id: id, actor_id: actor.id }));
    });
    await this.audit.record(actor, 'update', 'application', id, dto);
    return this.get(id);
  }

  async addNote(actor: AuthUser, id: string, dto: AddNoteDto) {
    if (!(await this.repo.exists({ where: { id } }))) throw new NotFoundException('Application not found.');
    await this.events.save(this.events.create({ application_id: id, actor_id: actor.id, type: ApplicationEventType.Note, note: dto.note }));
    return this.get(id);
  }

  async cv(actor: AuthUser, id: string) {
    const a = await this.repo.createQueryBuilder('a').addSelect('a.cv_path').where('a.id = :id', { id }).getOne();
    if (!a) throw new NotFoundException('Application not found.');
    const stream = a.cv_path ? this.cvs.open(a.cv_path) : null;
    if (!stream) throw new NotFoundException('No CV was uploaded with this application.');
    await this.audit.record(actor, 'download_cv', 'application', id);
    return { stream, name: a.cv_name ?? 'cv', mime: a.cv_mime ?? 'application/octet-stream' };
  }

  /** GDPR erasure: removes the application, its timeline and the CV file. */
  async remove(actor: AuthUser, id: string) {
    const a = await this.repo.createQueryBuilder('a').addSelect('a.cv_path').where('a.id = :id', { id }).getOne();
    if (!a) throw new NotFoundException('Application not found.');
    await this.repo.delete(id);
    await this.cvs.remove(a.cv_path);
    await this.audit.record(actor, 'delete', 'application', id, { reference: a.reference });
    return { ok: true };
  }

  async exportCsv(actor: AuthUser, q: ApplicationQuery) {
    const rows = await this.filtered(q).take(10_000).getMany();
    const cols: [string, (a: Application) => unknown][] = [
      ['Reference', (a) => a.reference],
      ['Received', (a) => a.created_at.toISOString()],
      ['Status', (a) => STATUS_LABELS[a.status]],
      ['Role', (a) => a.role_title],
      ['First name', (a) => a.first_name],
      ['Last name', (a) => a.last_name],
      ['Email', (a) => a.email],
      ['Phone', (a) => a.phone],
      ['Postcode', (a) => a.postcode],
      ['Work types', (a) => a.work_types.join('; ')],
      ['Days', (a) => a.days.join('; ')],
      ['Could start', (a) => a.start_availability],
      ['Driving licence', (a) => (a.driving_licence ? 'Yes' : 'No')],
      ['Car', (a) => (a.has_car == null ? '' : a.has_car ? 'Yes' : 'No')],
      ['Experience', (a) => a.experience],
      ['Qualifications', (a) => a.qualifications.join('; ')],
      ['DBS', (a) => a.dbs],
      ['Right to work', (a) => a.right_to_work],
      ['Heard about us', (a) => a.heard],
      ['CV', (a) => (a.cv_name ? 'Yes' : 'No')],
      ['Assigned to', (a) => a.assignee?.full_name ?? ''],
      ['Rating', (a) => a.rating ?? ''],
    ];
    const cell = (v: unknown) => {
      let s = String(v ?? '');
      // Stop spreadsheet formula injection.
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = [cols.map(([h]) => h).join(','), ...rows.map((a) => cols.map(([, f]) => cell(f(a))).join(','))].join('\r\n');
    await this.audit.record(actor, 'export', 'application', null, { count: rows.length, filters: q });
    return `﻿${csv}`;
  }
}
