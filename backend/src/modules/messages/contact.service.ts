import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { compact, likeEscape, toPage } from '../../common/pagination.js';
import { phoneOk } from '../../common/validation.js';
import { ContactMessage } from '../../database/entities.js';
import { CvStorageService } from '../applications/cv-storage.service.js';
import { AuditService } from '../core/audit.service.js';
import { MailService } from '../core/mail.service.js';
import type { ContactDto, MessageQuery, UpdateMessageDto } from './messages.dto.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage) private readonly repo: Repository<ContactMessage>,
    private readonly mail: MailService,
    private readonly audit: AuditService,
    private readonly cvs: CvStorageService,
  ) {}

  async create(dto: ContactDto, cv?: Express.Multer.File) {
    if (dto.website) return { ok: true };
    if (dto.phone && !phoneOk(dto.phone))
      throw new BadRequestException({ message: 'Please enter a valid UK phone number.', fields: { phone: 'Please enter a valid UK phone number.' } });
    if (cv) this.cvs.validate(cv);
    const cvPath = cv ? await this.cvs.save(cv) : null;
    let msg: ContactMessage;
    try {
      msg = await this.repo.save(
        this.repo.create({
          name: dto.name,
          email: dto.email.toLowerCase(),
          phone: dto.phone || null,
          message: dto.message,
          consent_at: new Date(),
          cv_path: cvPath,
          cv_name: cv?.originalname ?? null,
          cv_mime: cv?.mimetype ?? null,
          cv_size: cv?.size ?? null,
        }),
      );
    } catch (err) {
      await this.cvs.remove(cvPath);
      throw err;
    }
    if (this.mail.recruitmentInbox.length)
      this.mail.send({
        to: this.mail.recruitmentInbox,
        replyTo: msg.email,
        subject: `Website message from ${msg.name}`,
        text:
          `${msg.name} <${msg.email}>${msg.phone ? `, ${msg.phone}` : ''} wrote:\n\n${msg.message}` +
          (cv ? `\n\nA CV is attached to this message (${cv.originalname}). Download it from Messages in the staff dashboard.` : ''),
      });
    return { ok: true };
  }

  async cv(actor: AuthUser, id: string) {
    const m = await this.repo.createQueryBuilder('m').addSelect('m.cv_path').where('m.id = :id', { id }).getOne();
    if (!m) throw new NotFoundException('Message not found.');
    const stream = m.cv_path ? this.cvs.open(m.cv_path) : null;
    if (!stream) throw new NotFoundException('No CV was sent with this message.');
    await this.audit.record(actor, 'download_cv', 'contact_message', id);
    return { stream, name: m.cv_name ?? 'cv', mime: m.cv_mime ?? 'application/octet-stream' };
  }

  async list(q: MessageQuery) {
    const qb = this.repo.createQueryBuilder('m').orderBy('m.created_at', 'DESC').take(q.limit).skip(q.offset);
    if (q.status) qb.andWhere('m.status = :s', { s: q.status });
    if (q.q)
      qb.andWhere('(m.name ILIKE :like OR m.email ILIKE :like OR m.message ILIKE :like)', { like: `%${likeEscape(q.q.trim())}%` });
    return toPage(await qb.getManyAndCount(), q);
  }

  async get(id: string) {
    const m = await this.repo.findOneBy({ id });
    if (!m) throw new NotFoundException('Message not found.');
    return m;
  }

  async update(actor: AuthUser, id: string, dto: UpdateMessageDto) {
    await this.get(id);
    await this.repo.update(id, compact(dto));
    await this.audit.record(actor, 'update', 'contact_message', id, dto);
    return this.get(id);
  }

  /** Removes the message and any CV file sent with it. */
  async remove(actor: AuthUser, id: string) {
    const m = await this.repo.createQueryBuilder('m').addSelect('m.cv_path').where('m.id = :id', { id }).getOne();
    if (!m) throw new NotFoundException('Message not found.');
    await this.repo.delete(id);
    await this.cvs.remove(m.cv_path);
    await this.audit.record(actor, 'delete', 'contact_message', id);
    return { ok: true };
  }
}
