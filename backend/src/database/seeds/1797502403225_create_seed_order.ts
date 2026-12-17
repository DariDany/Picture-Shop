import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('order')
    .values([
      {
        customer_name: 'John Doe',
        customer_surname: 'Smith',
        customer_email: 'john.doe@example.com',
        customer_phone: '1234567890',
        customer_address: '123 Main St, Anytown, USA',
        total_price: 250.0,
        status: 'pending',
      },
      {
        customer_name: 'Mary',
        customer_surname: 'Johnson',
        customer_email: 'mary.johnson@example.com',
        customer_phone: '0987654321',
        customer_address: '456 Oak Ave, AnotherTown, USA',
        total_price: 300.0,
        status: 'pending',
      },
      {
        customer_name: 'Bob',
        customer_surname: 'Williams',
        customer_email: 'bob.williams@example.com',
        customer_phone: '5551234567',
        customer_address: '789 Pine Rd, YetAnotherTown, USA',
        total_price: 350.0,
        status: 'pending',
      },
    ])
    .execute();
}
