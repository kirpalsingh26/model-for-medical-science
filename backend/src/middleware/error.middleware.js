const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
  logger.error(`Error processing ${req.method} ${req.originalUrl}: ${err.message}`);

  const statusCode = err.statusCode || err.response?.status || 500;
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';
  const errorMessage = err.response?.data?.detail || err.message || 'An unexpected error occurred.';

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: errorMessage
    }
  });
}

module.exports = errorHandler;
