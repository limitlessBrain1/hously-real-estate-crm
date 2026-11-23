import { testDatabaseConnection } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Health check controller
 * Checks both the Express runtime and the MySQL database connectivity
 * Route: GET /api/health
 */
export const getHealth = asyncHandler(async (req, res) => {
  const dbStatus = await testDatabaseConnection();

  if (!dbStatus.connected) {
    return res.status(503).json({
      success: false,
      message: 'Hously CRM API is running, but database connection failed',
      database: 'disconnected',
      error: process.env.NODE_ENV === 'development' ? dbStatus.message : 'Database unavailable'
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Hously CRM API is running',
    database: 'connected'
  });
});

export default { getHealth };
