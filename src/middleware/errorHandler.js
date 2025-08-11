const { AppError } = require('../utils/errors');
const logger = require('../config/logger'); // Import the logger

// Handle 404 Not Found errors
exports.notFound = (req, res, next) => {
  const error = new AppError(`Can't find ${req.originalUrl} on this server!`, 404);
  next(error);
};

// Global error handling middleware
exports.globalErrorHandler = (err, req, res, next) => {
  // Log the error
  logger.error(err);

  // Default error values
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Handle specific AppError instances
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // Handle Sequelize validation errors
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const errors = err.errors.map((el) => el.message);
    return res.status(400).json({
      status: 'fail',
      message: errors.join('; '),
    });
  }

  // For all other unexpected errors, send a generic message
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong!',
  });
};
