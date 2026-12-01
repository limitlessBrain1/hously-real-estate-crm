import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

/**
 * Middleware to verify JWT token in Authorization header
 */
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authentication token provided.'
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Malformed token.'
    });
  }

  const rawSecret = process.env.JWT_SECRET;
  const cleanedSecret = typeof rawSecret === 'string' ? rawSecret.trim().replace(/^['"]|['"]$/g, '') : '';
  const secret = cleanedSecret || 'hously_fallback_secret_change_in_production';

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Authentication session expired. Please log in again.'
        });
      }
      return res.status(403).json({
        success: false,
        message: 'Invalid or forged authentication token.'
      });
    }

    // Attach decoded token payload to req.user
    req.user = decoded;
    next();
  });
};

export default authenticateToken;
