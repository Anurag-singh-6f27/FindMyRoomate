import pg from 'pg'
import { env } from './env.js'

export const pool = new pg.Pool({
  ...env.db,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
})

pool.on('error', (err) => console.error('Unexpected Postgres error:', err.message))

export const query = (text, params) => pool.query(text, params)
