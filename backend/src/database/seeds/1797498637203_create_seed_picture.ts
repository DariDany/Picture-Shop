import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('picture')
    .values([
      {
        title: 'Sample Picture',
        description: 'A beautiful sample picture',
        price: 100,
        size: '10x15',
        technique: 'Oil Painting',
        year: '2023',
        is_available: true,
        added_by: 'd5869f1f-e8b8-435f-a9fc-0dfeb172c895',
      },
      {
        title: 'Another Picture',
        description: 'Another beautiful picture',
        price: 150,
        size: '20x30',
        technique: 'Watercolor',
        year: '2022',
        is_available: true,
        added_by: 'd5869f1f-e8b8-435f-a9fc-0dfeb172c895',
      },
      {
        title: 'Third Picture',
        description: 'Yet another beautiful picture',
        price: 200,
        size: '30x40',
        technique: 'Acrylic',
        year: '2021',
        is_available: true,
        added_by: 'd5869f1f-e8b8-435f-a9fc-0dfeb172c895',
      },
      {
        title: 'Fourth Picture',
        description: 'A fourth beautiful picture',
        price: 250,
        size: '40x50',
        technique: 'Pastel',
        year: '2020',
        is_available: true,
        added_by: 'd5869f1f-e8b8-435f-a9fc-0dfeb172c895',
      },
    ])
    .execute();
}
