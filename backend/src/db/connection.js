import pg from 'pg';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

/**
 * Run schema.sql to create tables if they don't exist.
 */
export async function initDB() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf8');
  const client = await pool.connect();
  try {
    await client.query(schema);
    console.log('✅ Database ready');
  } finally {
    client.release();
  }
}

/**
 * Save a generated path to the DB.
 */
export async function savePath(profile, generatedPath) {
  const result = await pool.query(
    `INSERT INTO generated_paths
       (skill_level, track, hours_per_day, goal, technologies, path_data)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, created_at`,
    [
      profile.skillLevel,
      profile.track,
      profile.hoursPerDay,
      profile.goal,
      profile.technologies || '',
      JSON.stringify(generatedPath),
    ]
  );
  return result.rows[0];
}

/**
 * Get the most recently generated paths (summary only, no full JSON).
 */
export async function getRecentPaths(limit = 20) {
  const result = await pool.query(
    `SELECT id, skill_level, track, hours_per_day, goal, created_at
     FROM generated_paths
     ORDER BY created_at DESC
     LIMIT $1`,
    [limit]
  );
  return result.rows;
}

export default pool;
