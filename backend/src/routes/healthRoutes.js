import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';

const router = Router();

// Route: GET /api/health
router.get('/', getHealth);

export default router;
