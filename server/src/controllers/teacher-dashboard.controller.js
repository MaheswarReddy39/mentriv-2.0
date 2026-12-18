import asyncHandler from '../utils/async-handler.js';
import teacherDashboardService from '../services/teacher-dashboard.service.js';
import assignmentService from '../services/assignment.service.js';
import classService from '../services/class.service.js';
import mcqService from '../services/mcq.service.js';

const getTeacherDashboard = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getDashboard(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

const getTeacherClasses = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getTeacherClasses(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

const getTeacherAssignments = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getTeacherAssignments(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

const getTeacherMcqs = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getTeacherMcqs(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

const createTeacherClass = asyncHandler(async (req, res) => {
  const courseId = req.body.courseId || req.body.selectedCourseId;
  const { lesson } = await classService.createLesson(courseId, req.body);

  res.status(201).json({
    status: 'success',
    message: 'Class created successfully',
    data: { lesson },
  });
});

const createTeacherAssignment = asyncHandler(async (req, res) => {
  const courseIds = req.body.courseIds || req.body.courseId || req.body.selectedCourseId;
  const { assignments, courseIds: createdCourseIds } =
    await assignmentService.createAssignmentsForCourses(courseIds, req.body, req.user);

  res.status(201).json({
    status: 'success',
    message: 'Assignment created successfully',
    data: { assignments, courseIds: createdCourseIds },
  });
});

const createTeacherMcq = asyncHandler(async (req, res) => {
  const courseIds = req.body.courseIds || req.body.courseId || req.body.selectedCourseId;
  const { mcqTests, courseIds: createdCourseIds } =
    await mcqService.createMcqTestsForCourses(courseIds, req.body);

  res.status(201).json({
    status: 'success',
    message: 'MCQ test created successfully',
    data: { mcqTests, courseIds: createdCourseIds },
  });
});

const getTeacherSubmissions = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getTeacherSubmissions(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

const getTeacherLeaderboard = asyncHandler(async (req, res) => {
  const result = await teacherDashboardService.getTeacherLeaderboard(req.query);

  res.status(200).json({
    status: 'success',
    data: result,
  });
});

export {
  createTeacherAssignment,
  createTeacherClass,
  createTeacherMcq,
  getTeacherAssignments,
  getTeacherClasses,
  getTeacherDashboard,
  getTeacherMcqs,
  getTeacherSubmissions,
  getTeacherLeaderboard,
};
