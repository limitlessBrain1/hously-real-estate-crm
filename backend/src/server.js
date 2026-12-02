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
app.set('trust proxy', 1);

const PORT = process.env.PORT || 5000;
const envClientUrls = [process.env.CLIENT_URL, process.env.FRONTEND_URL, process.env.SERVER_URL, process.env.RENDER_EXTERNAL_URL]
  .filter(Boolean)
  .flatMap((val) => val.split(','))
  .map((url) => url.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = new Set([
  ...envClientUrls,
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174'
]);

// 1. CORS Middleware - allowing the React + Vite frontend and same-origin Swagger UI
app.use(cors((req, callback) => {
  const origin = req.header('Origin');
  const host = req.get('host');
  const sameOriginHttp = host ? `http://${host}` : null;
  const sameOriginHttps = host ? `https://${host}` : null;

  // Allow requests with no origin (curl, mobile, server-to-server), same-origin (Swagger UI), or allowlisted origins
  if (
    !origin ||
    allowedOrigins.has(origin) ||
    origin === sameOriginHttp ||
    origin === sameOriginHttps
  ) {
    return callback(null, {
      origin: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true
    });
  }

  const corsError = new Error(`CORS policy does not allow access from origin: ${origin}`);
  corsError.statusCode = 403;
  corsError.isOperational = true;
  return callback(corsError);
}));

// 2. Request body parsing & static file serving
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

// 3. API Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/public/properties', (req, res, next) => {
  req.url = '/public';
  return propertyRoutes(req, res, next);
});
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

// 4. Swagger UI endpoint
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import swaggerOptions from './swagger.js';
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 5. Fallback 404 handler for undefined routes
app.use(notFoundHandler);

// 5. Centralized Error Handling Middleware
app.use(errorHandler);

// 6. Start HTTP Server and initialize DB schema
const server = app.listen(PORT, '0.0.0.0', async () => {
  console.log(`[Hously CRM Backend] Express server running on port ${PORT}`);
  console.log(`[Hously CRM Backend] Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[Hously CRM Backend] Health check: http://0.0.0.0:${PORT}/api/health`);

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
