import express from 'express';
import { authenticateToken } from '../middleware/authMiddleware.js';
import {
  getAllLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
} from '../controllers/leadController.js';

const router = express.Router();

// Protect all lead routes
router.use(authenticateToken);

router.get('/', getAllLeads);
router.get('/:id', getLeadById);
router.post('/', createLead);
router.put('/:id', updateLead);
router.delete('/:id', deleteLead);

export default router;
