import type { Kysely } from 'kysely'
import { DB } from '../database.types.js'

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(db: Kysely<DB>): Promise<void> {
	await db.schema
		.alterTable('image')
		.addUniqueConstraint('image_url_unique', ['url'])
		.execute();
	await db.schema
		.alterTable('image_picture')
		.addUniqueConstraint('image_picture_unique', ['image_id', 'picture_id'])
		.execute();
	await db.schema
		.alterTable('order_item')
		.addUniqueConstraint('order_item_unique', ['order_id', 'picture_id'])
		.execute();
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(db: Kysely<DB>): Promise<void> {
	await db.schema.alterTable('image').dropConstraint('image_url_unique').execute();
	await db.schema.alterTable('image_picture').dropConstraint('image_picture_unique').execute();
	await db.schema.alterTable('order_item').dropConstraint('order_item_unique').execute();
}
