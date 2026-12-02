import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env relative to backend root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const isSslEnabled = String(process.env.DB_SSL).toLowerCase() === 'true';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'hously_app',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hously_crm',
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: 0,
  connectTimeout: 15000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  ...(isSslEnabled && {
    ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true
    }
  })
};

/**
 * Logs database connection failures safely without exposing credentials or secrets
 */
const logDbError = (context, error) => {
  console.error(`[MySQL] ${context}:`, {
    code: error?.code || 'UNKNOWN',
    errno: error?.errno,
    sqlState: error?.sqlState,
    message: error?.message || 'Database connection error',
    host: dbConfig.host,
    port: dbConfig.port,
    database: dbConfig.database,
    sslEnabled: isSslEnabled
  });
};

// Create a connection pool for efficient reuse
export const pool = mysql.createPool(dbConfig);

const TRANSIENT_DB_ERROR_CODES = new Set([
  'ECONNRESET',
  'PROTOCOL_CONNECTION_LOST',
  'ETIMEDOUT',
  'EPIPE',
  'ECONNREFUSED',
  'ER_SERVER_SHUTDOWN'
]);

/**
 * Executes a parameterized query with a single retry on transient connection/cold-start errors
 * (e.g., when TiDB Cloud Serverless wakes from idle auto-pause or drops an idle socket).
 */
export const queryWithRetry = async (sql, params = []) => {
  try {
    return await pool.query(sql, params);
  } catch (error) {
    if (TRANSIENT_DB_ERROR_CODES.has(error?.code)) {
      logDbError('Transient DB error, retrying once', error);
      await new Promise((resolve) => setTimeout(resolve, 350));
      return await pool.query(sql, params);
    }
    throw error;
  }
};

const SEED_PROPERTIES = [
  {
    title: 'The Skyview Residences - Sea Facing 3BHK',
    property_type: 'Apartment',
    listing_type: 'Buy',
    price: 32500000,
    bedrooms: 3,
    area: 1850,
    location: 'Worli, Mumbai',
    status: 'Available',
    featured: 1,
    description: 'Ultra-luxurious sea-facing apartment on the 34th floor with panoramic Arabian Sea views, Italian marble flooring, and concierge service.',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
    ])
  },
  {
    title: 'Emerald Greens Villa Estate',
    property_type: 'Villa',
    listing_type: 'Buy',
    price: 58000000,
    bedrooms: 4,
    area: 3600,
    location: 'Whitefield, Bangalore',
    status: 'Available',
    featured: 1,
    description: 'Private 4-BHK duplex villa featuring private lap pool, landscaped private garden, solar-powered EV charging station, and clubhouse membership.',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80'
    ])
  },
  {
    title: 'Cyber Towers Executive Commercial Suite',
    property_type: 'Commercial',
    listing_type: 'Rent',
    price: 185000,
    bedrooms: 0,
    area: 2200,
    location: 'DLF CyberCity, Gurgaon',
    status: 'Available',
    featured: 0,
    description: 'Plug-and-play Grade A commercial workspace equipped with 40 workstations, 2 conference rooms, director cabin, and 100% power backup.',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80'
    ])
  },
  {
    title: 'The Grandeur Penthouse Suite',
    property_type: 'Penthouse',
    listing_type: 'Buy',
    price: 75000000,
    bedrooms: 4,
    area: 4200,
    location: 'Bandra West, Mumbai',
    status: 'Under Offer',
    featured: 1,
    description: 'Sprawling duplex penthouse with rooftop jacuzzi, private terrace deck, private elevator access, and 3 reserved basement parking spaces.',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ])
  },
  {
    title: 'Sobha Silicon Oasis 2BHK Urban Flat',
    property_type: 'Apartment',
    listing_type: 'Rent',
    price: 45000,
    bedrooms: 2,
    area: 1250,
    location: 'Electronic City, Bangalore',
    status: 'Available',
    featured: 0,
    description: 'Semi-furnished 2BHK with modular kitchen, wooden wardrobes, pool-facing balcony, and high-speed fiber connectivity.',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ])
  }
];

const SEED_LEADS = [
  {
    customer_name: 'Rajesh Singhania',
    phone: '9820199482',
    email: 'rajesh.singhania@corpfin.in',
    source: 'Website',
    assigned_executive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Site Visit Scheduled',
    budget: 35000000,
    remarks: 'Looking for a sea-facing 3BHK for immediate family relocation. Very serious investor.'
  },
  {
    customer_name: 'Pooja Kashyap',
    phone: '9871182341',
    email: 'pooja.kashyap@techstart.io',
    source: 'Referral',
    assigned_executive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Negotiation',
    budget: 60000000,
    remarks: 'Price negotiation underway for Whitefield villa. Expected closing this month.'
  },
  {
    customer_name: 'Amitabh Sen',
    phone: '9810455621',
    email: 'amitabh.sen@senassociates.com',
    source: 'Walk-in',
    assigned_executive: 'Vikram Malhotra',
    priority: 'Medium',
    stage: 'Contacted',
    budget: 200000,
    remarks: 'Inquired about CyberCity commercial floor space lease for 3 years.'
  },
  {
    customer_name: 'Neha Roy',
    phone: '9740233189',
    email: 'neha.roy@creativestudio.in',
    source: 'Facebook',
    assigned_executive: 'Vikram Malhotra',
    priority: 'Low',
    stage: 'New',
    budget: 45000,
    remarks: 'Registered via FB lead generation ad. Needs 2BHK rental in Bangalore.'
  },
  {
    customer_name: 'Sameer Merchant',
    phone: '9920144578',
    email: 'sameer.m@merchantventures.co',
    source: 'Website',
    assigned_executive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Converted',
    budget: 75000000,
    remarks: 'Deal finalized for Bandra Penthouse. Token deposit received.'
  }
];

/**
 * Initializes required database tables and default sample records idempotently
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

  const createPropertiesTableQuery = `
    CREATE TABLE IF NOT EXISTS properties (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      property_type VARCHAR(50) NOT NULL,
      listing_type VARCHAR(20) NOT NULL DEFAULT 'Buy',
      location VARCHAR(255) NOT NULL,
      price DECIMAL(15, 2) NOT NULL,
      bedrooms INT NOT NULL DEFAULT 0,
      area INT NOT NULL,
      description TEXT,
      status VARCHAR(50) NOT NULL DEFAULT 'Available',
      images JSON,
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      created_by INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
      INDEX idx_listing_type (listing_type),
      INDEX idx_status (status),
      INDEX idx_property_type (property_type)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  const createLeadsTableQuery = `
    CREATE TABLE IF NOT EXISTS leads (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(150) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      email VARCHAR(150),
      source VARCHAR(50) NOT NULL DEFAULT 'Website',
      assigned_executive VARCHAR(100) DEFAULT 'Vikram Malhotra',
      priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
      stage VARCHAR(50) NOT NULL DEFAULT 'New',
      budget DECIMAL(15, 2) DEFAULT 0,
      remarks TEXT,
      created_by INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
      INDEX idx_stage (stage),
      INDEX idx_priority (priority),
      INDEX idx_source (source)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  try {
    const connection = await pool.getConnection();
    try {
      await connection.query(createUsersTableQuery);
      await connection.query(createPropertiesTableQuery);
      await connection.query(createLeadsTableQuery);
      console.log('[MySQL] Core tables (users, properties, leads) verified successfully.');

      // Non-destructive column check for users table to surface schema mismatches in logs
      const [userColumns] = await connection.query('SHOW COLUMNS FROM users');
      const colNames = userColumns.map((c) => c.Field);
      const requiredUserCols = ['id', 'name', 'email', 'password', 'role'];
      const missingCols = requiredUserCols.filter((c) => !colNames.includes(c));
      if (missingCols.length > 0) {
        console.warn('[MySQL] Schema warning: users table is missing expected columns:', missingCols);
      }
      const idCol = userColumns.find((c) => c.Field === 'id');
      if (idCol && !String(idCol.Extra || '').toLowerCase().includes('auto_increment')) {
        console.warn('[MySQL] Schema warning: users.id does not have AUTO_INCREMENT enabled:', idCol.Extra);
      }

      // Check if properties need initial seed
      const [propCount] = await connection.query('SELECT COUNT(*) as total FROM properties');
      if (propCount[0].total === 0) {
        console.log('[MySQL] Seeding initial properties...');
        for (const p of SEED_PROPERTIES) {
          await connection.query(
            `INSERT INTO properties (title, property_type, listing_type, price, bedrooms, area, location, status, featured, description, images)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [p.title, p.property_type, p.listing_type, p.price, p.bedrooms, p.area, p.location, p.status, p.featured, p.description, p.images]
          );
        }
      }

      // Check if leads need initial seed
      const [leadCount] = await connection.query('SELECT COUNT(*) as total FROM leads');
      if (leadCount[0].total === 0) {
        console.log('[MySQL] Seeding initial customer leads...');
        for (const l of SEED_LEADS) {
          await connection.query(
            `INSERT INTO leads (customer_name, phone, email, source, assigned_executive, priority, stage, budget, remarks)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [l.customer_name, l.phone, l.email, l.source, l.assigned_executive, l.priority, l.stage, l.budget, l.remarks]
          );
        }
      }
    } finally {
      connection.release();
    }
  } catch (error) {
    logDbError('Database table initialization warning', error);
  }
};

/**
 * Tests database connectivity by executing a lightweight query
 * @returns {Promise<{ connected: boolean, message?: string }>}
 */
export const testDatabaseConnection = async () => {
  try {
    await queryWithRetry('SELECT 1 AS health_check');
    return { connected: true, message: 'Database connection established successfully' };
  } catch (error) {
    logDbError('Database connectivity check failed', error);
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
