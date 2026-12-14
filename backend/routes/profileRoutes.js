import express from 'express';
import { body } from 'express-validator';
import {
  downloadResume,
  getProfile,
  updateProfile,
  uploadProfileImage,
  uploadResumeFile,
} from '../controllers/profileController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { uploadImage, uploadResume } from '../middleware/uploadMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getProfile);
router.get('/resume/download', downloadResume);

router.put(
  '/',
  authenticate,
  requireAdmin,
  [
    body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters.'),
    body('role').optional().trim().notEmpty().withMessage('Role cannot be empty.'),
    body('headline').optional().trim().notEmpty().withMessage('Headline cannot be empty.'),
    body('aboutMe').optional().trim().notEmpty().withMessage('About Me cannot be empty.'),
  ],
  validateRequest,
  updateProfile
);

router.post(
  '/image',
  authenticate,
  requireAdmin,
  uploadImage.single('image'),
  uploadProfileImage
);

router.post(
  '/resume',
  authenticate,
  requireAdmin,
  uploadResume.single('resume'),
  uploadResumeFile
);

export default router;
