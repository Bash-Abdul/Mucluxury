import { createUser, findUserByEmail, insertToken } from "./auth.repository.js";
import { conflict } from "../../utils/AppError.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { query } from "../../config/db.js";
import { env } from "../../config/env.js";


export async function createUserService(email: string, password: string){

    const emailCheck = await findUserByEmail(email)

    if(emailCheck){
        throw conflict('An account with this email already exists')
    }

    const hashedPassword = await argon2.hash(password)

    const create = await createUser(email, hashedPassword)

    const accessToken = jwt.sign(
        { id: create.id, email: create.email, role: create.role },
        env.JWT_ACCESS_SECRET,
        { expiresIn: env.JWT_ACCESS_EXPIRES_IN } as jwt.SignOptions
      )

      const refreshToken = jwt.sign(
        { id: create.id, email: create.email, role: create.role },
        env.JWT_REFRESH_SECRET,
        { expiresIn: env.JWT_REFRESH_EXPIRES_IN } as jwt.SignOptions
      )

     const hashedRefreshToken = await argon2.hash(refreshToken)

     await insertToken(create.id, hashedRefreshToken)

      // await query(  `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)`,
      // [create.id, hashedRefreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)])

      return {
        accessToken, refreshToken, user: create
      }
      
}