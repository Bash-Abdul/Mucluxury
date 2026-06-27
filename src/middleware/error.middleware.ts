import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";
import { logger } from "../config/logger.js";

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    // console.error(err);

    // const statusCode = err.statusCode || 500;
    // const message = err.message || "Internal Server Error";

      const statusCode = err instanceof AppError ? err.statusCode : 500
  const message = err instanceof AppError ? err.message : 'Internal Server Error'
  const code = err instanceof AppError ? err.code : 'INTERNAL_ERROR'

    logger.error({
      method: req.method,
      path: req.originalUrl,
      statusCode,
      message,
      code,
    //   details: err.details,  // NEW: include validation details
      stack: err.stack
    },'Unhandled error')
  
    
    
    res.status(statusCode).json({
      success: false,
      message: message,
    //   ...(err.details && { errors: err.details }),  // NEW: include validation errors
    ...(err instanceof AppError && err.details ? { errors: err.details } : {}),
      ...(env.NODE_ENV === "development" && { stack: err.stack })
    }); 
  }
  