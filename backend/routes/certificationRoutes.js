import express from 'express';
import { body } from 'express-validator';
import {
  createCertification,
  deleteCertification,
  getCertifications,
  updateCertification,
} from '../controllers/certificationController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getCertifications);

router.post(
  '/',
  authenticate,
  requireAdmin,
  [
    body('title').trim().notEmpty().withMessage('Certification title is required.'),
    body('issuer').trim().notEmpty().withMessage('Issuer is required.'),
    body('status').optional().isIn(['Completed', 'In Progress']).withMessage('Invalid status.'),
  ],
  validateRequest,
  createCertification
);

router.put(
  '/:id',
  authenticate,
  requireAdmin,
  [
    body('title').optional().trim().notEmpty().withMessage('Certification title cannot be empty.'),
    body('issuer').optional().trim().notEmpty().withMessage('Issuer cannot be empty.'),
    body('status').optional().isIn(['Completed', 'In Progress']).withMessage('Invalid status.'),
  ],
  validateRequest,
  updateCertification
);

router.delete('/:id', authenticate, requireAdmin, deleteCertification);

export default router;
