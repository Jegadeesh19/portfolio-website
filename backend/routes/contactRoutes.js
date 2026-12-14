import express from 'express';
import rateLimit from 'express-rate-limit';
import { body } from 'express-validator';
import {
  deleteMessage,
  getMessages,
  submitContact,
  updateMessageStatus,
} from '../controllers/contactController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact messages sent. Please wait a few minutes before trying again.',
  },
});

router.post(
  '/',
  contactLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2 to 100 characters.'),
    body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email address.'),
    body('subject').trim().isLength({ min: 2, max: 160 }).withMessage('Subject must be 2 to 160 characters.'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 3000 })
      .withMessage('Message must be between 10 and 3000 characters.'),
  ],
  validateRequest,
  submitContact
);

router.get('/', authenticate, requireAdmin, getMessages);

router.patch(
  '/:id/status',
  authenticate,
  requireAdmin,
  [body('status').isIn(['unread', 'read', 'archived']).withMessage('Invalid message status.')],
  validateRequest,
  updateMessageStatus
);

router.delete('/:id', authenticate, requireAdmin, deleteMessage);

export default router;
