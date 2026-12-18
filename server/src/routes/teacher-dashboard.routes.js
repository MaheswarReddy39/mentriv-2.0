import { Router } from 'express';
import { body, query } from 'express-validator';
import {
  createTeacherAssignment,
  createTeacherClass,
  createTeacherMcq,
  getTeacherAssignments,
  getTeacherClasses,
  getTeacherDashboard,
  getTeacherLeaderboard,
  getTeacherMcqs,
  getTeacherSubmissions,
} from '../controllers/teacher-dashboard.controller.js';
import validate from '../middleware/validate.middleware.js';
import requireAuth from '../middleware/auth.middleware.js';
import requireRole from '../middleware/role.middleware.js';

const router = Router();

const courseQueryRule = query('courseId')
  .optional({ values: 'falsy' })
  .trim()
  .custom((value) => value === 'all' || /^[a-f\d]{24}$/i.test(value))
  .withMessage('Invalid course id');

const submissionQueryRules = [
  query('search')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search cannot exceed 100 characters'),
  query('courseId')
    .optional({ values: 'falsy' })
    .trim()
    .custom((value) => value === 'all' || /^[a-f\d]{24}$/i.test(value))
    .withMessage('Invalid course id'),
  query('level')
    .optional({ values: 'falsy' })
    .trim()
    .isIn(['all', 'beginner', 'basic', 'intermediate', 'advanced'])
    .withMessage('Invalid level'),
];

const leaderboardQueryRules = [
  query('search')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search cannot exceed 100 characters'),
  query('courseId')
    .optional({ values: 'falsy' })
    .trim()
    .custom((value) => value === 'all' || /^[a-f\d]{24}$/i.test(value))
    .withMessage('Invalid course id'),
];

router.get('/dashboard', requireAuth, requireRole('teacher'), validate([courseQueryRule]), getTeacherDashboard);
router.get(
  '/classes',
  requireAuth,
  requireRole('teacher'),
  validate([courseQueryRule]),
  getTeacherClasses
);
router.get(
  '/assignments',
  requireAuth,
  requireRole('teacher'),
  validate([courseQueryRule]),
  getTeacherAssignments
);
router.get(
  '/mcqs',
  requireAuth,
  requireRole('teacher'),
  validate([courseQueryRule]),
  getTeacherMcqs
);
router.post(
  '/classes',
  requireAuth,
  requireRole('teacher'),
  validate([
    body('courseId').optional({ values: 'falsy' }).isMongoId().withMessage('Invalid course id'),
    body('selectedCourseId')
      .optional({ values: 'falsy' })
      .isMongoId()
      .withMessage('Invalid selected course id'),
    body('title').trim().notEmpty().withMessage('Title is required'),
  ]),
  createTeacherClass
);
router.post(
  '/assignments',
  requireAuth,
  requireRole('teacher'),
  validate([
    body('courseId').optional({ values: 'falsy' }).isMongoId().withMessage('Invalid course id'),
    body('selectedCourseId')
      .optional({ values: 'falsy' })
      .isMongoId()
      .withMessage('Invalid selected course id'),
    body('courseIds').optional().isArray({ min: 1 }).withMessage('Select at least one course'),
    body('courseIds.*').optional().isMongoId().withMessage('Invalid course id'),
    body('title').trim().notEmpty().withMessage('Title is required'),
  ]),
  createTeacherAssignment
);
router.post(
  '/mcqs',
  requireAuth,
  requireRole('teacher'),
  validate([
    body('courseId').optional({ values: 'falsy' }).isMongoId().withMessage('Invalid course id'),
    body('selectedCourseId')
      .optional({ values: 'falsy' })
      .isMongoId()
      .withMessage('Invalid selected course id'),
    body('courseIds').optional().isArray({ min: 1 }).withMessage('Select at least one course'),
    body('courseIds.*').optional().isMongoId().withMessage('Invalid course id'),
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('questions').optional().isArray().withMessage('Questions must be an array'),
  ]),
  createTeacherMcq
);
router.get(
  '/submissions',
  requireAuth,
  requireRole('teacher'),
  validate(submissionQueryRules),
  getTeacherSubmissions
);
router.get(
  '/leaderboard',
  requireAuth,
  requireRole('teacher'),
  validate(leaderboardQueryRules),
  getTeacherLeaderboard
);

export default router;
