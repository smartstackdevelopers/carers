import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/* ------------------------------------------------------------------ */
/* Staff                                                               */
/* ------------------------------------------------------------------ */

export enum StaffRole {
  /** Everything, including managing staff accounts and site settings. */
  Admin = 'admin',
  /** Vacancies, applications, messages and content. */
  Recruiter = 'recruiter',
}

@Entity('staff_users')
export class StaffUser {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Index({ unique: true })
  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'text', select: false })
  password_hash: string;

  @Column({ type: 'text' }) full_name: string;

  @Column({ type: 'enum', enum: StaffRole, enumName: 'staff_role', default: StaffRole.Recruiter })
  role: StaffRole;

  @Column({ type: 'boolean', default: true }) is_active: boolean;

  /** Bumped on password change / deactivation so older tokens stop working. */
  @Column({ type: 'int', default: 0, select: false }) token_version: number;

  @Column({ type: 'timestamptz', nullable: true }) last_login_at: Date | null;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

/* ------------------------------------------------------------------ */
/* Vacancies                                                           */
/* ------------------------------------------------------------------ */

export enum VacancyStatus {
  Draft = 'draft',
  Published = 'published',
  Closed = 'closed',
}

@Entity('vacancies')
export class Vacancy {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Index({ unique: true })
  @Column({ type: 'text' })
  slug: string;

  @Column({ type: 'text' }) title: string;
  @Column({ type: 'text' }) category: string;
  @Column({ type: 'text' }) location: string;
  @Column({ type: 'text', array: true, default: '{}' }) types: string[];
  @Column({ type: 'text' }) pay: string;
  @Column({ type: 'text' }) hours: string;
  @Column({ type: 'text' }) experience: string;
  @Column({ type: 'text' }) driver: string;
  @Column({ type: 'date' }) posted: string;
  @Column({ type: 'date', nullable: true }) closing: string | null;
  @Column({ type: 'text', default: 'var(--indigo)' }) accent: string;
  @Column({ type: 'text' }) summary: string;
  @Column({ type: 'text' }) about: string;
  @Column({ type: 'jsonb', default: () => "'[]'" }) responsibilities: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) requirements: string[];
  @Column({ name: 'nice_to_have', type: 'jsonb', default: () => "'[]'" }) niceToHave: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) perks: string[];

  @Index()
  @Column({ type: 'enum', enum: VacancyStatus, enumName: 'vacancy_status', default: VacancyStatus.Draft })
  status: VacancyStatus;

  @Column({ type: 'int', default: 0 }) sort_order: number;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

/* ------------------------------------------------------------------ */
/* Applications                                                        */
/* ------------------------------------------------------------------ */

export enum ApplicationStatus {
  New = 'new',
  Reviewing = 'reviewing',
  PhoneScreen = 'phone_screen',
  Interview = 'interview',
  Checks = 'checks',
  Offer = 'offer',
  Hired = 'hired',
  Rejected = 'rejected',
  Withdrawn = 'withdrawn',
}

@Entity('applications')
@Index(['status', 'created_at'])
export class Application {
  @PrimaryGeneratedColumn('uuid') id: string;

  /** Shown to the applicant, e.g. SSHC-7K2Q9D. */
  @Index({ unique: true })
  @Column({ type: 'text' })
  reference: string;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  vacancy_id: string | null;

  @ManyToOne(() => Vacancy, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'vacancy_id' })
  vacancy?: Vacancy | null;

  /** Snapshot of the role at the time of applying ("general" for a general application). */
  @Column({ type: 'text' }) role_slug: string;
  @Column({ type: 'text' }) role_title: string;

  @Column({ type: 'text' }) first_name: string;
  @Column({ type: 'text' }) last_name: string;
  @Index()
  @Column({ type: 'text' })
  email: string;
  @Column({ type: 'text' }) phone: string;
  @Column({ type: 'text' }) postcode: string;
  @Column({ type: 'boolean' }) over_18: boolean;

  @Column({ type: 'text', array: true, default: '{}' }) work_types: string[];
  @Column({ type: 'text', array: true, default: '{}' }) days: string[];
  @Column({ type: 'text' }) start_availability: string;
  @Column({ type: 'boolean' }) driving_licence: boolean;
  @Column({ type: 'boolean', nullable: true }) has_car: boolean | null;

  @Column({ type: 'text' }) experience: string;
  @Column({ type: 'text', array: true, default: '{}' }) qualifications: string[];
  @Column({ type: 'text' }) dbs: string;
  @Column({ type: 'text' }) right_to_work: string;
  @Column({ type: 'text', nullable: true }) about: string | null;
  @Column({ type: 'text', nullable: true }) heard: string | null;

  @Column({ type: 'timestamptz' }) consent_at: Date;
  @Column({ type: 'boolean', default: false }) job_alerts: boolean;

  /** Path inside UPLOAD_DIR. Never served publicly. */
  @Column({ type: 'text', nullable: true, select: false }) cv_path: string | null;
  @Column({ type: 'text', nullable: true }) cv_name: string | null;
  @Column({ type: 'text', nullable: true }) cv_mime: string | null;
  @Column({ type: 'int', nullable: true }) cv_size: number | null;

  @Column({ type: 'enum', enum: ApplicationStatus, enumName: 'application_status', default: ApplicationStatus.New })
  status: ApplicationStatus;

  @Column({ type: 'uuid', nullable: true }) assigned_to: string | null;

  @ManyToOne(() => StaffUser, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'assigned_to' })
  assignee?: StaffUser | null;

  @Column({ type: 'smallint', nullable: true }) rating: number | null;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

export enum ApplicationEventType {
  Created = 'created',
  StatusChanged = 'status_changed',
  Note = 'note',
  Assigned = 'assigned',
  Updated = 'updated',
}

/** Timeline of everything that happened to an application (notes, status moves). */
@Entity('application_events')
export class ApplicationEvent {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Index()
  @Column({ type: 'uuid' })
  application_id: string;

  @ManyToOne(() => Application, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'application_id' })
  application?: Application;

  @Column({ type: 'uuid', nullable: true }) actor_id: string | null;

  @ManyToOne(() => StaffUser, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'actor_id' })
  actor?: StaffUser | null;

  @Column({ type: 'enum', enum: ApplicationEventType, enumName: 'application_event_type' })
  type: ApplicationEventType;

  @Column({ type: 'text', nullable: true }) from_status: string | null;
  @Column({ type: 'text', nullable: true }) to_status: string | null;
  @Column({ type: 'text', nullable: true }) note: string | null;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
}

/* ------------------------------------------------------------------ */
/* Contact messages & job alerts                                       */
/* ------------------------------------------------------------------ */

export enum MessageStatus {
  New = 'new',
  InProgress = 'in_progress',
  Replied = 'replied',
  Closed = 'closed',
}

@Entity('contact_messages')
export class ContactMessage {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'text' }) name: string;
  @Column({ type: 'text' }) email: string;
  @Column({ type: 'text', nullable: true }) phone: string | null;
  @Column({ type: 'text' }) message: string;
  @Column({ type: 'timestamptz' }) consent_at: Date;

  @Index()
  @Column({ type: 'enum', enum: MessageStatus, enumName: 'message_status', default: MessageStatus.New })
  status: MessageStatus;

  @Column({ type: 'text', nullable: true }) staff_note: string | null;

  /** Optional CV sent with the website's simple application forms. */
  @Column({ type: 'text', nullable: true, select: false }) cv_path: string | null;
  @Column({ type: 'text', nullable: true }) cv_name: string | null;
  @Column({ type: 'text', nullable: true }) cv_mime: string | null;
  @Column({ type: 'int', nullable: true }) cv_size: number | null;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

@Entity('job_alert_subscriptions')
export class JobAlertSubscription {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Index({ unique: true })
  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'text', nullable: true }) postcode: string | null;
  @Column({ type: 'text', nullable: true }) first_name: string | null;

  @Index({ unique: true })
  @Column({ type: 'text', select: false })
  unsubscribe_token: string;

  @Column({ type: 'boolean', default: true }) active: boolean;
  @Column({ type: 'text', default: 'website' }) source: string;

  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

/* ------------------------------------------------------------------ */
/* Editable site content                                               */
/* ------------------------------------------------------------------ */

@Entity('faqs')
export class Faq {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'text' }) q: string;
  @Column({ type: 'text' }) a: string;
  @Column({ type: 'int', default: 0 }) sort_order: number;
  @Column({ type: 'boolean', default: true }) published: boolean;
  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

@Entity('testimonials')
export class Testimonial {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'text' }) quote: string;
  @Column({ type: 'text' }) name: string;
  @Column({ type: 'text' }) role: string;
  @Column({ type: 'text', default: 'var(--indigo)' }) color: string;
  @Column({ type: 'int', default: 0 }) sort_order: number;
  @Column({ type: 'boolean', default: true }) published: boolean;
  @CreateDateColumn({ type: 'timestamptz' }) created_at: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

/** Key/value settings, e.g. `company` (phone, email, address, hours) and `stats`. */
@Entity('site_settings')
export class SiteSetting {
  @PrimaryColumn({ type: 'text' }) key: string;
  @Column({ type: 'jsonb' }) value: unknown;
  @UpdateDateColumn({ type: 'timestamptz' }) updated_at: Date;
}

/** Who changed what in the staff dashboard. */
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid', nullable: true }) actor_id: string | null;
  @Column({ type: 'text', nullable: true }) actor_email: string | null;
  @Column({ type: 'text' }) action: string;
  @Column({ type: 'text' }) entity: string;
  @Column({ type: 'text', nullable: true }) entity_id: string | null;
  @Column({ type: 'jsonb', nullable: true }) details: unknown;
  @Index()
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}

export const ALL_ENTITIES = [
  StaffUser,
  Vacancy,
  Application,
  ApplicationEvent,
  ContactMessage,
  JobAlertSubscription,
  Faq,
  Testimonial,
  SiteSetting,
  AuditLog,
];
