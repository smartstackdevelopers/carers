import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { compact, likeEscape, toPage } from '../../common/pagination.js';
import { phoneOk } from '../../common/validation.js';
import { ContactMessage } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import { MailService } from '../core/mail.service.js';
import type { ContactDto, MessageQuery, UpdateMessageDto } from './messages.dto.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage) private readonly repo: Repository<ContactMessage>,
    private readonly mail: MailService,
    private readonly audit: AuditService,
  ) {}

  async create(dto: ContactDto) {
    if (dto.website) return { ok: true };
    if (dto.phone && !phoneOk(dto.phone))
      throw new BadRequestException({ message: 'Please enter a valid UK phone number.', fields: { phone: 'Please enter a valid UK phone number.' } });
    const msg = await this.repo.save(
      this.repo.create({
        name: dto.name,
        email: dto.email.toLowerCase(),
        phone: dto.phone || null,
        message: dto.message,
        consent_at: new Date(),
      }),
    );
    if (this.mail.recruitmentInbox.length)
      this.mail.send({
        to: this.mail.recruitmentInbox,
        replyTo: msg.email,
        subject: `Website message from ${msg.name}`,
        text: `${msg.name} <${msg.email}>${msg.phone ? `, ${msg.phone}` : ''} wrote:\n\n${msg.message}`,
      });
    return { ok: true };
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

  async remove(actor: AuthUser, id: string) {
    const res = await this.repo.delete(id);
    if (!res.affected) throw new NotFoundException('Message not found.');
    await this.audit.record(actor, 'delete', 'contact_message', id);
    return { ok: true };
  }
}
