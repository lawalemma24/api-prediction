const { formatErrorResponse } = require('../utils/errorHandler');

const errorMiddleware = (err, req, res, next) => {

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  if (statusCode === 500) {
    message = 'Internal server error';
  }

  res.status(statusCode).json(formatErrorResponse(message));
};

module.exports = errorMiddleware;