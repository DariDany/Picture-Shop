import 'dotenv/config';
import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { sql } from 'kysely';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = new Kysely({
  dialect: new PostgresDialect({
    pool,
  }),
});


export async function testDatabaseConnection(): Promise<void> {
  try {
    await sql`SELECT 1`.execute(db);
    console.log('Database connection successful!');
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}
