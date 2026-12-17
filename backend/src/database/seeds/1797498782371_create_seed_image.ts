import type { Kysely } from 'kysely';
import { DB } from '../database.types.js';

export async function seed(db: Kysely<DB>): Promise<void> {
  await db
    .insertInto('image')
    .values([
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499284/europeana-VsnDYMWollM-unsplash_1.jpg',
        is_main: true,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499376/adrianna-geo-1rBg5YSi00c-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499411/national-gallery-of-art-Q4szGmSfZwc-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499467/europeana-YIfFVwDcgu8-unsplash.jpg',
        is_main: true,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499515/europeana-TjegK_z-0j8-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499566/national-gallery-of-art-DRlIvJvY8eA-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499647/europeana-6c43FgRt0Dw-unsplash.jpg',
        is_main: true,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499678/tamara-menzi-n-vnWQmmVoY-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499721/steve-a-johnson-e5LdlAMpkEw-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499754/mcgill-library-y4PqRPqSako-unsplash.jpg',
        is_main: true,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499798/europeana-5TK1F5VfdIk-unsplash.jpg',
        is_main: false,
      },
      {
        url: 'https://res.cloudinary.com/cecygy17/image/upload/v1797499827/birmingham-museums-trust-sJr8LDyEf7k-unsplash.jpg',
        is_main: false,
      },
    ])
    .execute();
}
