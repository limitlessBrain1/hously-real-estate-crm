/**
 * 404 Not Found handler for unmatched API routes
 */
export const notFoundHandler = (req, res, _next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found at ${req.method} ${req.originalUrl}`
  });
};

const DB_UNAVAILABLE_CODES = new Set([
  'ECONNRESET',
  'PROTOCOL_CONNECTION_LOST',
  'ETIMEDOUT',
  'EPIPE',
  'ECONNREFUSED',
  'ER_SERVER_SHUTDOWN',
  'ER_ACCESS_DENIED_ERROR'
]);

/**
 * Centralized application error handling middleware
 */
export const errorHandler = (err, req, res, _next) => {
  let statusCode = err.statusCode || err.status || (res.statusCode === 200 ? 500 : res.statusCode);
  let isOperational = Boolean(err.isOperational);
  let customMessage = err.message;

  // Handle malformed JSON request bodies cleanly
  if (err instanceof SyntaxError && statusCode === 400 && 'body' in err) {
    isOperational = true;
    customMessage = 'Invalid JSON request payload.';
  } else if (DB_UNAVAILABLE_CODES.has(err?.code)) {
    statusCode = 503;
    isOperational = true;
    customMessage = 'Database service is temporarily unavailable. Please try again.';
  } else if (err?.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    isOperational = true;
    customMessage = 'A record with this unique value already exists.';
  }

  // Safe sanitized message - do not expose DB connection credentials or internal connection strings
  const message = isOperational || process.env.NODE_ENV !== 'production'
    ? customMessage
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
