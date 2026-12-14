import express from 'express';
import { body } from 'express-validator';
import {
  createTimelineItem,
  deleteTimelineItem,
  getTimelineItems,
  updateTimelineItem,
} from '../controllers/timelineController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { TIMELINE_TYPES } from '../models/TimelineItem.js';

const router = express.Router();

router.get('/', getTimelineItems);

router.post(
  '/',
  authenticate,
  requireAdmin,
  [
    body('type').isIn(TIMELINE_TYPES).withMessage('Invalid timeline type.'),
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('organization').trim().notEmpty().withMessage('Organization is required.'),
  ],
  validateRequest,
  createTimelineItem
);

router.put(
  '/:id',
  authenticate,
  requireAdmin,
  [
    body('type').optional().isIn(TIMELINE_TYPES).withMessage('Invalid timeline type.'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty.'),
    body('organization').optional().trim().notEmpty().withMessage('Organization cannot be empty.'),
  ],
  validateRequest,
  updateTimelineItem
);

router.delete('/:id', authenticate, requireAdmin, deleteTimelineItem);

export default router;
