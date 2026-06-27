export class AppError extends Error {
  statusCode: number
  isOperational: boolean
  details: unknown
  code: string

  constructor(message: string, statusCode: number, code: string, details: unknown = null) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
    this.details = details
    this.code = code
  }
}
  
  // Helper functions for common errors
export const badRequest = (message: string, details?: unknown) => 
  new AppError(message, 400, 'BAD_REQUEST', details)

export const notFound = (message: string) => 
  new AppError(message, 404, 'NOT_FOUND')

export const conflict = (message: string) => 
  new AppError(message, 409, 'CONFLICT')

export const unauthorized = (message: string) => 
  new AppError(message, 401, 'UNAUTHORIZED')

export const forbidden = (message = 'Forbidden') => 
  new AppError(message, 403, 'FORBIDDEN')