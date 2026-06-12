import { MigrationInterface, QueryRunner } from 'typeorm';

export class Created1781196447132 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS pg_trgm`);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_projects_search_gin
      ON projects
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(description, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_learning_classes_search_gin
      ON learning_classes
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(title, '') || ' ' || coalesce(description, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_mentor_profiles_search_gin
      ON mentor_profiles
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(headline, '') || ' ' || coalesce(bio, '') || ' ' || coalesce(expertise, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_completion_criteria_search_gin
      ON completion_criteria
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(title, '') || ' ' || coalesce(description, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_media_objects_search_gin
      ON media_objects
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(original_file_name, '') || ' ' || coalesce(original_name, '') || ' ' || coalesce(object_key, '') || ' ' || coalesce(mime_type, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_attachments_search_gin
      ON attachments
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(original_file_name, '') || ' ' || coalesce(object_key, '') || ' ' || coalesce(content_type, '') || ' ' || coalesce(file_category, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_categories_search_gin
      ON categories
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(name, '') || ' ' || coalesce(slug, '') || ' ' || coalesce(description, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_subscription_plans_search_gin
      ON subscription_plans
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(name, '') || ' ' || coalesce(slug, '') || ' ' || coalesce(description, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_notifications_search_gin
      ON notifications
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(title, '') || ' ' || coalesce(message, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_traffic_events_search_gin
      ON traffic_events
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(path, '') || ' ' || coalesce(referrer, '') || ' ' || coalesce(search_term, ''))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_users_search_gin
      ON users
      USING gin (
        to_tsvector('simple'::regconfig, coalesce(name, '') || ' ' || coalesce(email, ''))
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS idx_users_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_traffic_events_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_notifications_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_subscription_plans_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_categories_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_attachments_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_media_objects_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_completion_criteria_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_mentor_profiles_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_learning_classes_search_gin`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_projects_search_gin`);
  }
}
