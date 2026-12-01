/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Health check endpoint
 */

import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';

const router = Router();

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 */
router.get('/', getHealth);

export default router;
