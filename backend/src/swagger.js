import path from 'path';
import { fileURLToPath } from 'url';

/**
 * Swagger/OpenAPI configuration for Hously CRM.
 * The `apis` glob picks up JSDoc comments from all route files.
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Hously CRM API',
      version: '1.0.0',
      description: 'Express API for Hously Real‑estate CRM (Health, Auth, Properties, Leads).',
    },
    servers: [{
      url: process.env.SERVER_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:5000',
      description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server',
    }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token obtained from /api/auth/login',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            role: { type: 'string', example: 'admin' },
            created_at: { type: 'string', format: 'date-time' }
          }
        },
        Property: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 10 },
            title: { type: 'string', example: 'Cozy Apartment' },
            property_type: { type: 'string', example: 'Apartment' },
            listing_type: { type: 'string', example: 'Rent' },
            location: { type: 'string', example: 'New York' },
            price: { type: 'number', example: 2500 },
            bedrooms: { type: 'integer', example: 2 },
            area: { type: 'number', example: 850 },
            description: { type: 'string' },
            status: { type: 'string', example: 'active' },
            featured: { type: 'boolean', example: false },
            created_by: { type: 'integer' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' }
          }
        },
        Lead: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 5 },
            customer_name: { type: 'string', example: 'Acme Corp' },
            phone: { type: 'string', example: '+1234567890' },
            email: { type: 'string', format: 'email', example: 'contact@acme.com' },
            source: { type: 'string', example: 'Website' },
            assigned_executive: { type: 'integer' },
            priority: { type: 'string', example: 'High' },
            stage: { type: 'string', example: 'New' },
            remarks: { type: 'string' },
            created_by: { type: 'integer' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' }
          }
        }
      }
    }
    // No global security – specify per‑endpoint
  },
  // Absolute path to route files for JSDoc extraction
  apis: [path.join(__dirname, 'routes', '**', '*.js').replace(/\\/g, '/')],
};

export default swaggerOptions;
