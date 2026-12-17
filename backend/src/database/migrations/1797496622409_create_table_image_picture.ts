import { sql, type Kysely } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
	await db.schema
		.createTable('image_picture')
		.addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
		.addColumn('image_id', 'uuid', (col) => col.notNull().references('image.id').onDelete('cascade'))
		.addColumn('picture_id', 'uuid', (col) => col.notNull().references('picture.id').onDelete('cascade'))
		.execute();
}

export async function down(db: Kysely<any>): Promise<void> {
	await db.schema.dropTable('image_picture').execute();
}
