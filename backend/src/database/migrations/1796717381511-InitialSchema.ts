import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1796717381511 implements MigrationInterface {
  name = 'InitialSchema1796717381511';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."staff_role" AS ENUM('admin', 'recruiter')`,
    );
    await queryRunner.query(
      `CREATE TABLE "staff_users" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "email" text NOT NULL, "password_hash" text NOT NULL, "full_name" text NOT NULL, "role" "public"."staff_role" NOT NULL DEFAULT 'recruiter', "is_active" boolean NOT NULL DEFAULT true, "token_version" integer NOT NULL DEFAULT '0', "last_login_at" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_c6b167335377df69f7910c2c75e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_4f32dd66546226ea64f5573b77" ON "staff_users"  ("email") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_status" AS ENUM('draft', 'published', 'closed')`,
    );
    await queryRunner.query(
      `CREATE TABLE "vacancies" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "slug" text NOT NULL, "title" text NOT NULL, "category" text NOT NULL, "location" text NOT NULL, "types" text array NOT NULL DEFAULT '{}', "pay" text NOT NULL, "hours" text NOT NULL, "experience" text NOT NULL, "driver" text NOT NULL, "posted" date NOT NULL, "closing" date, "accent" text NOT NULL DEFAULT 'var(--indigo)', "summary" text NOT NULL, "about" text NOT NULL, "responsibilities" jsonb NOT NULL DEFAULT '[]', "requirements" jsonb NOT NULL DEFAULT '[]', "nice_to_have" jsonb NOT NULL DEFAULT '[]', "perks" jsonb NOT NULL DEFAULT '[]', "status" "public"."vacancy_status" NOT NULL DEFAULT 'draft', "sort_order" integer NOT NULL DEFAULT '0', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_3b45154a366568190cc15be2906" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_82d2d3176be73f0cf36a6edb00" ON "vacancies"  ("slug") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_45937a38f79057b809d733657f" ON "vacancies"  ("status") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."application_status" AS ENUM('new', 'reviewing', 'phone_screen', 'interview', 'checks', 'offer', 'hired', 'rejected', 'withdrawn')`,
    );
    await queryRunner.query(
      `CREATE TABLE "applications" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "reference" text NOT NULL, "vacancy_id" uuid, "role_slug" text NOT NULL, "role_title" text NOT NULL, "first_name" text NOT NULL, "last_name" text NOT NULL, "email" text NOT NULL, "phone" text NOT NULL, "postcode" text NOT NULL, "over_18" boolean NOT NULL, "work_types" text array NOT NULL DEFAULT '{}', "days" text array NOT NULL DEFAULT '{}', "start_availability" text NOT NULL, "driving_licence" boolean NOT NULL, "has_car" boolean, "experience" text NOT NULL, "qualifications" text array NOT NULL DEFAULT '{}', "dbs" text NOT NULL, "right_to_work" text NOT NULL, "about" text, "heard" text, "consent_at" TIMESTAMP WITH TIME ZONE NOT NULL, "job_alerts" boolean NOT NULL DEFAULT false, "cv_path" text, "cv_name" text, "cv_mime" text, "cv_size" integer, "status" "public"."application_status" NOT NULL DEFAULT 'new', "assigned_to" uuid, "rating" smallint, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_938c0a27255637bde919591888f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_8e384653e7bcce736b99c9feea" ON "applications"  ("reference") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_98eda645f55272b67d408cc5c9" ON "applications"  ("vacancy_id") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ac02d723199b0ebf2d838a9fc4" ON "applications"  ("email") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_1b41cbfcd3da4bccf87f62b2e5" ON "applications"  ("status", "created_at") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."application_event_type" AS ENUM('created', 'status_changed', 'note', 'assigned', 'updated')`,
    );
    await queryRunner.query(
      `CREATE TABLE "application_events" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "application_id" uuid NOT NULL, "actor_id" uuid, "type" "public"."application_event_type" NOT NULL, "from_status" text, "to_status" text, "note" text, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_fd185969787381d8bf8c529bc00" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_58159d663fba2a48144c5ed3f4" ON "application_events"  ("application_id") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."message_status" AS ENUM('new', 'in_progress', 'replied', 'closed')`,
    );
    await queryRunner.query(
      `CREATE TABLE "contact_messages" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "name" text NOT NULL, "email" text NOT NULL, "phone" text, "message" text NOT NULL, "consent_at" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."message_status" NOT NULL DEFAULT 'new', "staff_note" text, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_b74f96eb2edd977ccfba6533293" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_b45d117b08adbde9e0fe1b259b" ON "contact_messages"  ("status") `,
    );
    await queryRunner.query(
      `CREATE TABLE "job_alert_subscriptions" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "email" text NOT NULL, "postcode" text, "first_name" text, "unsubscribe_token" text NOT NULL, "active" boolean NOT NULL DEFAULT true, "source" text NOT NULL DEFAULT 'website', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_af3fc8ee8381257403d9d44265d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_eb15a043993ec4d6111430bfd5" ON "job_alert_subscriptions"  ("email") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_33b3a20fdfbfa60dc9b13666ed" ON "job_alert_subscriptions"  ("unsubscribe_token") `,
    );
    await queryRunner.query(
      `CREATE TABLE "faqs" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "q" text NOT NULL, "a" text NOT NULL, "sort_order" integer NOT NULL DEFAULT '0', "published" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_2ddf4f2c910f8e8fa2663a67bf0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "testimonials" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "quote" text NOT NULL, "name" text NOT NULL, "role" text NOT NULL, "color" text NOT NULL DEFAULT 'var(--indigo)', "sort_order" integer NOT NULL DEFAULT '0', "published" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_63b03c608bd258f115a0a4a1060" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "site_settings" ("key" text NOT NULL, "value" jsonb NOT NULL, "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_e71167433328a5afb90dda43da0" PRIMARY KEY ("key"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "audit_logs" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "actor_id" uuid, "actor_email" text, "action" text NOT NULL, "entity" text NOT NULL, "entity_id" text, "details" jsonb, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_1bb179d048bbc581caa3b013439" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_2cd10fda8276bb995288acfbfb" ON "audit_logs"  ("created_at") `,
    );
    await queryRunner.query(
      `ALTER TABLE "applications" ADD CONSTRAINT "FK_98eda645f55272b67d408cc5c99" FOREIGN KEY ("vacancy_id") REFERENCES "vacancies"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "applications" ADD CONSTRAINT "FK_2d58d66aa4263082e748c990ae1" FOREIGN KEY ("assigned_to") REFERENCES "staff_users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "application_events" ADD CONSTRAINT "FK_58159d663fba2a48144c5ed3f4d" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "application_events" ADD CONSTRAINT "FK_606f03dbd6169c562fac2bbe183" FOREIGN KEY ("actor_id") REFERENCES "staff_users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "application_events" DROP CONSTRAINT "FK_606f03dbd6169c562fac2bbe183"`,
    );
    await queryRunner.query(
      `ALTER TABLE "application_events" DROP CONSTRAINT "FK_58159d663fba2a48144c5ed3f4d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "applications" DROP CONSTRAINT "FK_2d58d66aa4263082e748c990ae1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "applications" DROP CONSTRAINT "FK_98eda645f55272b67d408cc5c99"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2cd10fda8276bb995288acfbfb"`,
    );
    await queryRunner.query(`DROP TABLE "audit_logs"`);
    await queryRunner.query(`DROP TABLE "site_settings"`);
    await queryRunner.query(`DROP TABLE "testimonials"`);
    await queryRunner.query(`DROP TABLE "faqs"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_33b3a20fdfbfa60dc9b13666ed"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_eb15a043993ec4d6111430bfd5"`,
    );
    await queryRunner.query(`DROP TABLE "job_alert_subscriptions"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_b45d117b08adbde9e0fe1b259b"`,
    );
    await queryRunner.query(`DROP TABLE "contact_messages"`);
    await queryRunner.query(`DROP TYPE "public"."message_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_58159d663fba2a48144c5ed3f4"`,
    );
    await queryRunner.query(`DROP TABLE "application_events"`);
    await queryRunner.query(`DROP TYPE "public"."application_event_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1b41cbfcd3da4bccf87f62b2e5"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ac02d723199b0ebf2d838a9fc4"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_98eda645f55272b67d408cc5c9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8e384653e7bcce736b99c9feea"`,
    );
    await queryRunner.query(`DROP TABLE "applications"`);
    await queryRunner.query(`DROP TYPE "public"."application_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_45937a38f79057b809d733657f"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_82d2d3176be73f0cf36a6edb00"`,
    );
    await queryRunner.query(`DROP TABLE "vacancies"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_4f32dd66546226ea64f5573b77"`,
    );
    await queryRunner.query(`DROP TABLE "staff_users"`);
    await queryRunner.query(`DROP TYPE "public"."staff_role"`);
  }
}
