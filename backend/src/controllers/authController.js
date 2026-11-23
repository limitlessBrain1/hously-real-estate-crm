import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'hously_fallback_secret_change_in_production';
const getJwtExpiresIn = () => process.env.JWT_EXPIRES_IN || '24h';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Register a new user
 * Route: POST /api/auth/register
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body;

  // 1. Validation checks
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Full name is required.'
    });
  }

  if (!email || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  if (!password || password.length < 6) {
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

  const normalizedEmail = email.trim().toLowerCase();

  // 2. Check if user already exists
  const [existing] = await pool.query(
    'SELECT id FROM users WHERE email = ? LIMIT 1',
    [normalizedEmail]
  );

  if (existing.length > 0) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email address already exists.'
    });
  }

  // 3. Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // 4. Default role: 'admin' or user provided role
  const userRole = role && typeof role === 'string' ? role.trim() : 'admin';

  // 5. Insert new user into MySQL
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name.trim(), normalizedEmail, hashedPassword, userRole]
  );

  const userId = result.insertId;

  // 6. Generate JWT token
  const token = jwt.sign(
    { id: userId, email: normalizedEmail, role: userRole },
    getJwtSecret(),
    { expiresIn: getJwtExpiresIn() }
  );

  // 7. Return response (never return password)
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
  const { email, password } = req.body;

  // 1. Validation
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  // 2. Find user in database
  const [rows] = await pool.query(
    'SELECT id, name, email, password, role, created_at FROM users WHERE email = ? LIMIT 1',
    [normalizedEmail]
  );

  if (rows.length === 0) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  }

  const user = rows[0];

  // 3. Compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  }

  // 4. Generate JWT
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    getJwtSecret(),
    { expiresIn: getJwtExpiresIn() }
  );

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
