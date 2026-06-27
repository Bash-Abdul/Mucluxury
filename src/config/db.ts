// import { Pool } from "pg";
import pg from "pg";
import { env } from "./env.js";
import { logger } from "./logger.js";

const { Pool } = pg

export const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis:10000,
    ssl: {
      rejectUnauthorized: false
    }
})

pool.on('connect', () => {
    // fires when a new connection is opened
    logger.info('db connection open')
  })
  
  pool.on('error', (err) => {
    // fires when something goes wrong with a connection
    logger.error({error: err.message},'db error')
  })

  export async function query(text: string, params?: unknown[]){
    const result = await pool.query(text, params);  
    return result
  }