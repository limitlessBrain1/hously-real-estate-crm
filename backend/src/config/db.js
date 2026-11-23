import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env relative to backend root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
// Fallback to process.cwd() .env if present
dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'hously_app',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hously_crm',
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

// Create a connection pool for efficient reuse
export const pool = mysql.createPool(dbConfig);

/**
 * Initializes required database tables idempotently
 */
export const initializeDatabase = async () => {
  const createUsersTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(30) NOT NULL DEFAULT 'admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  try {
    const connection = await pool.getConnection();
    try {
      await connection.query(createUsersTableQuery);
      console.log('[MySQL] Users table verified/initialized successfully.');
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('[MySQL] Database table initialization warning:', error.message);
  }
};

/**
 * Tests database connectivity by executing a lightweight query
 * @returns {Promise<{ connected: boolean, message?: string }>}
 */
export const testDatabaseConnection = async () => {
  try {
    const connection = await pool.getConnection();
    try {
      await connection.query('SELECT 1 AS health_check');
      return { connected: true, message: 'Database connection established successfully' };
    } finally {
      connection.release();
    }
  } catch (error) {
    return {
      connected: false,
      message: error.message || 'Failed to connect to MySQL database'
    };
  }
};

/**
 * Closes all connections in the pool gracefully
 */
export const closePool = async () => {
  try {
    await pool.end();
    console.log('[MySQL] Connection pool successfully closed.');
  } catch (error) {
    console.error('[MySQL] Error closing connection pool:', error.message);
  }
};

export default pool;
