import { sql, type Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function up(db: Kysely<DB>): Promise<void> {
  await db.schema
    .createTable('image')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('url', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('is_main', 'boolean', (col) => col.notNull().defaultTo(false))
    .execute();
}

export async function down(db: Kysely<DB>): Promise<void> {
  await db.schema.dropTable('image').execute();
}
