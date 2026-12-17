import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

// replace `any` with your database interface.
export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('payment')
    .values([
      {
        order_id: '9aa3e509-d5d0-4573-ace5-5593fd72b6bc',
        status: 'completed',
      },
      {
        order_id: 'a4be4635-3f7c-4f32-8230-0e1701bb0212',
        status: 'pending',
      },
      {
        order_id: 'b502a44d-90e9-4d4b-b5d6-d5ecb617d992',
        status: 'failed',
      },
    ])
    .execute();
}
