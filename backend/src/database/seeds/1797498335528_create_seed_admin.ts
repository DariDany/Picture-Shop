import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

// replace `any` with your database interface.
export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('admin')
    .values({
      name: 'Admin',
      surname: 'User',
      email: 'admin@example.com',
      password_hash: '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', // hashed password for 'password'
    })
    .execute();
}
