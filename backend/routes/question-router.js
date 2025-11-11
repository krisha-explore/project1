// routes/question-router.js
const { Router } = require('express');
const questionController = require('../controller/question-controller');
const authMiddleware = require('../middlewares/auth-middleware');

const router = Router();

// ✅ All routes require authentication
router.use(authMiddleware);

// Get available levels for a category and difficulty
router.get('/levels/:category/:difficulty', questionController.getLevels);

// Get user's progress for a category and difficulty
router.get('/progress/:category/:difficulty', questionController.getUserProgress);

// Get questions for a specific category, difficulty and level
router.get('/:category/:difficulty/:level', questionController.getQuestions);

// Submit answers and get results
router.post('/submit', questionController.submitAnswers);

// Reset progress for a category/difficulty to start fresh
router.post('/reset/:category/:difficulty', questionController.resetProgress);
router.post('/submit', questionController.submitAnswers);

module.exports = router;
