import { MigrationInterface, QueryRunner } from 'typeorm';

/** Lets a contact message carry an optional CV (the website's Jobs and How to apply forms). */
export class ContactMessageCv1797600000000 implements MigrationInterface {
  name = 'ContactMessageCv1797600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "contact_messages" ADD "cv_path" text, ADD "cv_name" text, ADD "cv_mime" text, ADD "cv_size" integer`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "contact_messages" DROP COLUMN "cv_size", DROP COLUMN "cv_mime", DROP COLUMN "cv_name", DROP COLUMN "cv_path"`,
    );
  }
}
