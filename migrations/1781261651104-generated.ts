import { MigrationInterface, QueryRunner } from "typeorm";

export class Generated1781261651104 implements MigrationInterface {
    name = 'Generated1781261651104'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projects" ADD "content_json" jsonb`);
        await queryRunner.query(`ALTER TABLE "projects" ADD "toc_json" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projects" DROP COLUMN "toc_json"`);
        await queryRunner.query(`ALTER TABLE "projects" DROP COLUMN "content_json"`);
    }

}
