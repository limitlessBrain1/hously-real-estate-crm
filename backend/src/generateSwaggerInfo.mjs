import swaggerJsdoc from 'swagger-jsdoc';
import swaggerOptions from './swagger.js';

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Resolved glob (for display) – we can compute using the same expression
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resolvedGlob = path.join(__dirname, 'routes', '**', '*.js').replace(/\\/g, '/');

console.log('Resolved route glob:', resolvedGlob);
const paths = swaggerSpec.paths || {};
const pathKeys = Object.keys(paths);
console.log('Path keys:', pathKeys);
console.log('Total documented paths:', pathKeys.length);
pathKeys.forEach(p => {
  const methods = Object.keys(paths[p]);
  console.log(`Path ${p} methods:`, methods);
});
