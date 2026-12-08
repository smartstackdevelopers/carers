import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';

export interface MailMessage {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

/**
 * Sends email through SMTP when SMTP_HOST is set; otherwise logs it, so the API works
 * locally without a mail server. Sending never fails the request that triggered it.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transport: Transporter | null;
  private readonly from: string;
  readonly recruitmentInbox: string[];

  constructor(config: ConfigService) {
    const host = config.get<string>('SMTP_HOST');
    this.from = config.get('MAIL_FROM', 'Smart Stack Home Care Careers <no-reply@localhost>');
    this.recruitmentInbox = config
      .get<string>('RECRUITMENT_INBOX', '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    this.transport = host
      ? nodemailer.createTransport({
          host,
          port: Number(config.get('SMTP_PORT', 587)),
          secure: config.get('SMTP_SECURE') === 'true',
          auth: config.get('SMTP_USER')
            ? { user: config.get<string>('SMTP_USER'), pass: config.get<string>('SMTP_PASSWORD') }
            : undefined,
        })
      : null;
    if (!this.transport) this.logger.warn('SMTP_HOST is not set: emails will be logged, not sent.');
  }

  /** Fire-and-forget. */
  send(msg: MailMessage): void {
    void this.deliver(msg);
  }

  private async deliver(msg: MailMessage) {
    const to = Array.isArray(msg.to) ? msg.to.join(', ') : msg.to;
    if (!to) return;
    if (!this.transport) {
      this.logger.log(`[email not sent: no SMTP] to=${to} subject="${msg.subject}"`);
      return;
    }
    try {
      await this.transport.sendMail({ from: this.from, ...msg, to });
    } catch (err) {
      this.logger.error(`Email to ${to} failed: ${(err as Error).message}`);
    }
  }
}

/** Minimal HTML escaping for values placed in email bodies. */
export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
