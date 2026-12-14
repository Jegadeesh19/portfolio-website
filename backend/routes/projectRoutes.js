import express from 'express';
import { body } from 'express-validator';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject,
  uploadProjectImage,
} from '../controllers/projectController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/:id', getProjectById);

router.post(
  '/upload-image',
  authenticate,
  requireAdmin,
  uploadImage.single('image'),
  uploadProjectImage
);

router.post(
  '/',
  authenticate,
  requireAdmin,
  [
    body('title').trim().notEmpty().withMessage('Project title is required.'),
    body('shortDescription').trim().notEmpty().withMessage('Short description is required.'),
    body('description').trim().notEmpty().withMessage('Detailed description is required.'),
  ],
  validateRequest,
  createProject
);

router.put(
  '/:id',
  authenticate,
  requireAdmin,
  [
    body('title').optional().trim().notEmpty().withMessage('Project title cannot be empty.'),
    body('shortDescription').optional().trim().notEmpty().withMessage('Short description cannot be empty.'),
  ],
  validateRequest,
  updateProject
);

router.delete('/:id', authenticate, requireAdmin, deleteProject);

export default router;
