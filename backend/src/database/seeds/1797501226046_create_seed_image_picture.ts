import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

// replace `any` with your database interface.
export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('image_picture')
    .values([
      {
        image_id: '149bbae7-a9a1-4c3c-bad0-947d8d01c4e5',
        picture_id: '1bbf2e69-a48a-4601-abf6-75a3a7f87bea',
      },
      {
        image_id: 'b0ef38b3-d492-4cf9-af1f-76861e846068',
        picture_id: '1bbf2e69-a48a-4601-abf6-75a3a7f87bea',
      },
      {
        image_id: 'bf44c335-9b78-4cd9-bd38-22ffe17dd0ef',
        picture_id: '1bbf2e69-a48a-4601-abf6-75a3a7f87bea',
      },
      {
        image_id: '86c2c722-9eb2-4c79-af23-42137e678955',
        picture_id: '65544f23-d901-4e06-9781-0f138923acb4',
      },
      {
        image_id: '011d20b7-a34a-4a18-8fab-f2e7a8286078',
        picture_id: '65544f23-d901-4e06-9781-0f138923acb4',
      },
      {
        image_id: '7f1d17cf-5ff2-4d70-96ce-1a75602cdf46',
        picture_id: '65544f23-d901-4e06-9781-0f138923acb4',
      },
      {
        image_id: '4340b7cc-888f-492a-9fc2-cb92640f83a5',
        picture_id: '9e65a3b1-95ee-4d41-90b8-703ce1c10bb1',
      },
      {
        image_id: '3db368d8-5bf8-4371-8727-3cc343fcffdd',
        picture_id: '9e65a3b1-95ee-4d41-90b8-703ce1c10bb1',
      },
      {
        image_id: '4580dd47-0a66-4263-a2e8-e74cf8e0367b',
        picture_id: '9e65a3b1-95ee-4d41-90b8-703ce1c10bb1',
      },
      {
        image_id: '80f1b5c2-e83e-4200-88dd-2b198b79c610',
        picture_id: 'f73ab09b-f06d-48e8-9d7a-e9959452cc93',
      },
      {
        image_id: 'a722b543-f390-4048-817d-529860def8e5',
        picture_id: 'f73ab09b-f06d-48e8-9d7a-e9959452cc93',
      },
      {
        image_id: '8c520908-ec18-4360-a7e0-49e90660348c',
        picture_id: 'f73ab09b-f06d-48e8-9d7a-e9959452cc93',
      },
    ])
    .execute();
}
