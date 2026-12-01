/**
 * 404 Not Found handler for unmatched API routes
 */
export const notFoundHandler = (req, res, _next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found at ${req.method} ${req.originalUrl}`
  });
};

/**
 * Centralized application error handling middleware
 */
export const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);

  // Safe sanitized message - do not expose DB connection credentials or internal connection strings
  const message = err.isOperational || process.env.NODE_ENV !== 'production'
    ? err.message
    : 'An unexpected internal server error occurred';

  console.error(`[Error] ${req.method} ${req.originalUrl} - Status ${statusCode}:`, {
    name: err?.name || 'Error',
    code: err?.code,
    errno: err?.errno,
    sqlState: err?.sqlState,
    message: err?.message || 'Unknown error',
    ...(err?.stack ? { stack: err.stack } : {})
  });

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export default errorHandler;
