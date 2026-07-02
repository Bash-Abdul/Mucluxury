import { query } from "../../config/db.js";

export async function findUserByEmail(email: string){
    const result = await query(
        `   SELECT id, email, role, created_at FROM users WHERE email = $1
        `, [email]
    );

    return result.rows[0] ?? null
}

export async function createUser(email: string, passwordHash: string){
    const result = await query(
        `
        INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, role, created_at
        `, [email, passwordHash]
    )

    return result.rows[0];
}


export async function insertToken(userId: string, hashedRefreshToken: string){
          await query(  `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)`,
      [userId, hashedRefreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)])
}