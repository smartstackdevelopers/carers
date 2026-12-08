import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'node:crypto';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { likeEscape, toPage } from '../../common/pagination.js';
import { formatPostcode } from '../../common/validation.js';
import { JobAlertSubscription } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import { MailService } from '../core/mail.service.js';
import type { SubscriberQuery } from './messages.dto.js';

@Injectable()
export class JobAlertsService {
  private readonly siteUrl: string;

  constructor(
    @InjectRepository(JobAlertSubscription) private readonly repo: Repository<JobAlertSubscription>,
    private readonly mail: MailService,
    private readonly audit: AuditService,
    config: ConfigService,
  ) {
    this.siteUrl = config.get('SITE_URL', 'http://localhost:5180').replace(/\/$/, '');
  }

  /** Creates or re-activates a subscription. Always answers the same way, so it can't reveal who is subscribed. */
  async subscribe(input: { email: string; postcode?: string; firstName?: string }, source = 'website') {
    const email = input.email.trim().toLowerCase();
    const existing = await this.repo.createQueryBuilder('s').addSelect('s.unsubscribe_token').where('s.email = :email', { email }).getOne();
    let token: string;
    if (existing) {
      token = existing.unsubscribe_token;
      await this.repo.update(existing.id, {
        active: true,
        postcode: input.postcode ? formatPostcode(input.postcode) : existing.postcode,
        first_name: input.firstName ?? existing.first_name,
      });
      if (existing.active) return { ok: true };
    } else {
      token = randomBytes(24).toString('base64url');
      await this.repo.insert({
        email,
        postcode: input.postcode ? formatPostcode(input.postcode) : null,
        first_name: input.firstName ?? null,
        unsubscribe_token: token,
        source,
      });
    }
    const link = `${this.siteUrl}/unsubscribe?token=${token}`;
    this.mail.send({
      to: email,
      subject: 'You are signed up for Smart Stack Home Care job alerts',
      text: `${input.firstName ? `Hi ${input.firstName},\n\n` : ''}We will email you when new care roles open near you.\n\nTo stop these emails at any time: ${link}`,
    });
    return { ok: true };
  }

  async unsubscribe(token: string) {
    const res = await this.repo.update({ unsubscribe_token: token }, { active: false });
    if (!res.affected) throw new NotFoundException('This unsubscribe link is not valid.');
    return { ok: true };
  }

  async list(q: SubscriberQuery) {
    const qb = this.repo.createQueryBuilder('s').orderBy('s.created_at', 'DESC').take(q.limit).skip(q.offset);
    if (q.active !== undefined) qb.andWhere('s.active = :a', { a: q.active });
    if (q.q) qb.andWhere('(s.email ILIKE :like OR s.postcode ILIKE :like)', { like: `%${likeEscape(q.q.trim())}%` });
    return toPage(await qb.getManyAndCount(), q);
  }

  async remove(actor: AuthUser, id: string) {
    const res = await this.repo.delete(id);
    if (!res.affected) throw new NotFoundException('Subscriber not found.');
    await this.audit.record(actor, 'delete', 'job_alert_subscription', id);
    return { ok: true };
  }
}
