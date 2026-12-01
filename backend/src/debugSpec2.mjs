import swaggerJsdoc from 'swagger-jsdoc';
import swaggerOptions from './swagger.js';
console.log('APIS CONFIG:', swaggerOptions.apis);
try {
  const spec = swaggerJsdoc(swaggerOptions);
  console.log('Spec paths count:', Object.keys(spec.paths||{}).length);
  console.log(JSON.stringify(spec.paths,null,2));
} catch (e) {
  console.error('Error generating spec:', e.message);
}
