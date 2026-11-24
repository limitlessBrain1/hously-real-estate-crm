import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import healthRoutes from './routes/healthRoutes.js';
import authRoutes from './routes/authRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { closePool, initializeDatabase } from './config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// 1. CORS Middleware - allowing the React + Vite frontend
app.use(cors({
  origin: CLIENT_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// 2. Request body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. API Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/leads', leadRoutes);

// Root informational endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Hously CRM API',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      health: '/api/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me'
      }
    }
  });
});

// 4. Fallback 404 handler for undefined routes
app.use(notFoundHandler);

// 5. Centralized Error Handling Middleware
app.use(errorHandler);

// 6. Start HTTP Server and initialize DB schema
const server = app.listen(PORT, async () => {
  console.log(`[Hously CRM Backend] Express server running on port ${PORT}`);
  console.log(`[Hously CRM Backend] Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[Hously CRM Backend] Health check: http://localhost:${PORT}/api/health`);

  // Ensure tables exist idempotently
  await initializeDatabase();
});

// 7. Graceful Shutdown Handlers
const handleShutdown = async (signal) => {
  console.log(`\n[Hously CRM Backend] Received ${signal}. Initiating graceful shutdown...`);

  server.close(async () => {
    console.log('[Hously CRM Backend] HTTP server closed.');
    await closePool();
    process.exit(0);
  });

  setTimeout(() => {
    console.error('[Hously CRM Backend] Could not close connections in time, forcefully shutting down.');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

export default app;
