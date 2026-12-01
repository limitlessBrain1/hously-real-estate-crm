import swaggerJsdoc from 'swagger-jsdoc';
import swaggerOptions from './swagger.js';
const spec = swaggerJsdoc(swaggerOptions);
console.log('PATH_COUNT', Object.keys(spec.paths || {}).length);
console.log(JSON.stringify(spec.paths, null, 2));
