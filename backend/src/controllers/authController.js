import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool, queryWithRetry } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const FALLBACK_JWT_SECRET = 'hously_fallback_secret_change_in_production';

const getJwtSecret = () => {
  const raw = process.env.JWT_SECRET;
  const cleaned = typeof raw === 'string' ? raw.trim().replace(/^['"]|['"]$/g, '') : '';
  if (!cleaned && process.env.NODE_ENV === 'production') {
    console.warn('[Auth] Warning: JWT_SECRET is not configured in production environment.');
  }
  return cleaned || FALLBACK_JWT_SECRET;
};

const getJwtExpiresIn = () => {
  const raw = process.env.JWT_EXPIRES_IN;
  const cleaned = typeof raw === 'string' ? raw.trim().replace(/^['"]|['"]$/g, '') : '';
  return cleaned || '24h';
};

const signAuthToken = (payload) => {
  const secret = getJwtSecret();
  const expiresIn = getJwtExpiresIn();
  try {
    return jwt.sign(payload, secret, { expiresIn });
  } catch (err) {
    console.warn('[Auth] Invalid JWT_EXPIRES_IN configuration, falling back to 24h:', {
      configuredType: typeof process.env.JWT_EXPIRES_IN,
      message: err.message
    });
    return jwt.sign(payload, secret, { expiresIn: '24h' });
  }
};

const logAuthDbError = (operation, error) => {
  console.error(`[Auth] ${operation} database error:`, {
    name: error?.name,
    code: error?.code || 'UNKNOWN',
    errno: error?.errno,
    sqlState: error?.sqlState,
    message: error?.message || 'Database operation failed'
  });
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Register a new user
 * Route: POST /api/auth/register
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body || {};

  // 1. Validation checks
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Full name is required.'
    });
  }

  if (name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Full name must be 100 characters or fewer.'
    });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 150) {
    return res.status(400).json({
      success: false,
      message: 'Email address must be 150 characters or fewer.'
    });
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.'
    });
  }

  if (confirmPassword !== undefined && confirmPassword !== password) {
    return res.status(400).json({
      success: false,
      message: 'Passwords do not match.'
    });
  }

  const trimmedRole = typeof role === 'string' ? role.trim() : '';
  const userRole = trimmedRole.length > 0 ? trimmedRole : 'admin';
  if (userRole.length > 30) {
    return res.status(400).json({
      success: false,
      message: 'Role must be 30 characters or fewer.'
    });
  }

  // 2. Check if user already exists
  let existing;
  try {
    [existing] = await queryWithRetry(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail]
    );
  } catch (err) {
    logAuthDbError('Register duplicate check', err);
    throw err;
  }

  if (existing.length > 0) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email address already exists.'
    });
  }

  // 3. Hash password (never store plain-text password)
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // 4. Insert new user into MySQL / TiDB
  let result;
  try {
    [result] = await queryWithRetry(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name.trim(), normalizedEmail, hashedPassword, userRole]
    );
  } catch (err) {
    if (err?.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists.'
      });
    }
    logAuthDbError('Register insert user', err);
    throw err;
  }

  const userId = result.insertId;

  // 5. Generate JWT token
  const token = signAuthToken({ id: userId, email: normalizedEmail, role: userRole });

  // 6. Return response (never return password)
  return res.status(201).json({
    success: true,
    message: 'Executive account registered successfully.',
    token,
    user: {
      id: userId,
      name: name.trim(),
      email: normalizedEmail,
      role: userRole
    }
  });
});

/**
 * Login an existing user
 * Route: POST /api/auth/login
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  // 1. Validation
  if (!email || typeof email !== 'string' || !password || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  // 2. Find user in database
  let rows;
  try {
    [rows] = await queryWithRetry(
      'SELECT id, name, email, password, role, created_at FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail]
    );
  } catch (err) {
    logAuthDbError('Login lookup user', err);
    throw err;
  }

  if (rows.length === 0) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  }

  const user = rows[0];

  // 3. Compare password
  if (!user.password || typeof user.password !== 'string') {
    console.warn('[Auth] Login failed: stored password hash is missing or invalid for user id:', user.id);
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  }

  // 4. Generate JWT
  const token = signAuthToken({ id: user.id, email: user.email, role: user.role });

  // 5. Return safe user data
  return res.status(200).json({
    success: true,
    message: 'Login successful.',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at
    }
  });
});

/**
 * Get current authenticated user profile
 * Route: GET /api/auth/me
 */
export const getMe = asyncHandler(async (req, res) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: 'Not authenticated.'
    });
  }

  const [rows] = await pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1',
    [userId]
  );

  if (rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'User profile not found.'
    });
  }

  const user = rows[0];

  return res.status(200).json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at
    }
  });
});

export default {
  register,
  login,
  getMe
};
