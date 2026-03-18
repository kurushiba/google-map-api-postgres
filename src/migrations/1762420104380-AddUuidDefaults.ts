import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUuidDefaults1762420104380 implements MigrationInterface {
  name = 'AddUuidDefaults1762420104380';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text`,
    );
    await queryRunner.query(
      `ALTER TABLE "spot" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text`,
    );
    await queryRunner.query(
      `ALTER TABLE "favorite" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "favorite" ALTER COLUMN "id" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "spot" ALTER COLUMN "id" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ALTER COLUMN "id" DROP DEFAULT`,
    );
  }
}
