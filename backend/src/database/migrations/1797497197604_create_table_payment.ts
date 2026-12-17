import { sql, type Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function up(db: Kysely<DB>): Promise<void> {
  await db.schema
    .createTable('payment')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('order_id', 'uuid', (col) =>
      col.notNull().references('order.id').onDelete('cascade'),
    )
    .addColumn('status', 'varchar(50)', (col) => col.notNull().defaultTo('pending'))
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();
}

export async function down(db: Kysely<DB>): Promise<void> {
  await db.schema.dropTable('payment').execute();
}
