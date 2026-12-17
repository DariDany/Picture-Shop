import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

// replace `any` with your database interface.
export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('order_item')
    .values([
      {
        order_id: '9aa3e509-d5d0-4573-ace5-5593fd72b6bc',
        picture_id: '1bbf2e69-a48a-4601-abf6-75a3a7f87bea',
        quantity: 1,
        price: 100,
      },
      {
        order_id: 'a4be4635-3f7c-4f32-8230-0e1701bb0212',
        picture_id: '65544f23-d901-4e06-9781-0f138923acb4',
        quantity: 1,
        price: 150,
      },
      {
        order_id: 'b502a44d-90e9-4d4b-b5d6-d5ecb617d992',
        picture_id: '9e65a3b1-95ee-4d41-90b8-703ce1c10bb1',
        quantity: 1,
        price: 200,
      },
    ])
    .execute();
}
