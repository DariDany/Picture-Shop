import { sql, Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function up(db: Kysely<DB>): Promise<void> {
  await db.schema
    .createTable('picture')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('title', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('year', 'varchar(4)', (col) => col.notNull())
    .addColumn('size', 'varchar(255)', (col) => col.notNull())
    .addColumn('description', 'text', (col) => col.notNull())
    .addColumn('technique', 'varchar(255)', (col) => col.notNull())
    .addColumn('price', 'numeric(10, 2)', (col) => col.notNull())
    .addColumn('is_available', 'boolean', (col) => col.notNull().defaultTo(true))
    .addColumn('added_by', 'uuid', (col) =>
      col.notNull().references('admin.id').onDelete('restrict'),
    )
    .addColumn('added_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();
}

export async function down(db: Kysely<DB>): Promise<void> {
  await db.schema.dropTable('picture').execute();
}
