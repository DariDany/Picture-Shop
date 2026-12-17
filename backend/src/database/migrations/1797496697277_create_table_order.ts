import { sql, type Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function up(db: Kysely<DB>): Promise<void> {
  await db.schema
    .createTable('order')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('customer_name', 'varchar(255)', (col) => col.notNull())
    .addColumn('customer_surname', 'varchar(255)', (col) => col.notNull())
    .addColumn('customer_email', 'varchar(255)', (col) => col.notNull())
    .addColumn('customer_phone', 'varchar(20)', (col) => col.notNull())
    .addColumn('customer_address', 'varchar(255)', (col) => col.notNull())
    .addColumn('total_price', 'numeric(10, 2)', (col) => col.notNull())
    .addColumn('status', 'varchar(50)', (col) => col.notNull().defaultTo('pending'))
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();
}

export async function down(db: Kysely<DB>): Promise<void> {
  await db.schema.dropTable('order').execute();
}
