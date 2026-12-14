import express from 'express';
import { body } from 'express-validator';
import {
  createSkill,
  deleteSkill,
  getSkills,
  updateSkill,
} from '../controllers/skillController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { SKILL_CATEGORIES } from '../models/Skill.js';

const router = express.Router();

router.get('/', getSkills);

router.post(
  '/',
  authenticate,
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Skill name is required.'),
    body('category').isIn(SKILL_CATEGORIES).withMessage('Invalid skill category.'),
    body('proficiency')
      .optional({ nullable: true, checkFalsy: true })
      .isInt({ min: 0, max: 100 })
      .withMessage('Proficiency must be between 0 and 100.'),
  ],
  validateRequest,
  createSkill
);

router.put(
  '/:id',
  authenticate,
  requireAdmin,
  [
    body('name').optional().trim().notEmpty().withMessage('Skill name cannot be empty.'),
    body('category').optional().isIn(SKILL_CATEGORIES).withMessage('Invalid skill category.'),
    body('proficiency')
      .optional({ nullable: true, checkFalsy: true })
      .isInt({ min: 0, max: 100 })
      .withMessage('Proficiency must be between 0 and 100.'),
  ],
  validateRequest,
  updateSkill
);

router.delete('/:id', authenticate, requireAdmin, deleteSkill);

export default router;
