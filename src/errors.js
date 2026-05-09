/**
 * Custom error classes for the application.
 * Agents may choose to use these, extend them, or create their own.
 */

class AppError extends Error {
  constructor(code, message, statusCode = 500) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

module.exports = { AppError };
