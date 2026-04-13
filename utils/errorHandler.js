class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const formatErrorResponse = (message) => {
  return {
    status: 'error',
    message: message
  };
};

module.exports = { AppError, formatErrorResponse };