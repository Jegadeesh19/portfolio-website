import express from 'express';
import { getDashboardOverview } from '../controllers/dashboardController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/overview', authenticate, requireAdmin, getDashboardOverview);

export default router;
